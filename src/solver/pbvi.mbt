///|
/// Minimum L1 distance from `candidate` to any belief currently in `beliefs`.
fn min_l1_to_set(
  candidate : @model.Belief,
  beliefs : Array[@model.Belief],
) -> Double {
  let mut best = 1.0e300
  for i = 0; i < beliefs.length(); i = i + 1 {
    let d = candidate.l1_distance(beliefs[i])
    if d < best {
      best = d
    }
  }
  best
}

///|
/// PBVI Belief-Set Expansion (SSRA — Stochastic Simulation with Exploratory Actions,
/// Pineau, Gordon & Thrun 2003):
///
/// For each belief `b` in `beliefs`, generates reachable successor beliefs across all
/// actions `a` (sampling one observation per action or testing reachable observations),
/// and adds the farthest reachable belief in L1 norm (up to `max_beliefs`).
pub fn expand_beliefs_ssra(
  pomdp : @model.Pomdp,
  beliefs : Array[@model.Belief],
  max_beliefs : Int32,
  rng : Rng,
  min_dist~ : Double = 1.0e-4,
) -> Unit {
  let m = pomdp.num_actions()
  let k = pomdp.num_observations()
  let current_len = beliefs.length()
  for i = 0; i < current_len; i = i + 1 {
    if beliefs.length() >= max_beliefs {
      break
    }
    let b = beliefs[i]
    let mut best_cand : @model.Belief? = None
    let mut best_dist = min_dist
    for a = 0; a < m; a = a + 1 {
      // Sample an observation proportional to Pr(o | b, a) AND also check deterministic extremes
      let obs_probs = Array::make(k, 0.0)
      for o = 0; o < k; o = o + 1 {
        obs_probs[o] = pomdp.obs_prob(b, a, o)
      }
      // Check all observations with non-trivial probability so sparse informative observations are discovered
      for o = 0; o < k; o = o + 1 {
        if obs_probs[o] > 1.0e-6 {
          match pomdp.update_belief(b, a, o) {
            Some((b_next, _)) => {
              let dist = min_l1_to_set(b_next, beliefs)
              // Tiny deterministic tie-breaker jitter from rng
              let score = dist + rng.next_double() * 1.0e-9
              if score > best_dist {
                best_dist = score
                best_cand = Some(b_next)
              }
            }
            None => ()
          }
        }
      }
    }
    match best_cand {
      Some(nb) => beliefs.push(nb)
      None => ()
    }
  }
}

///|
/// Sample a diverse set of reachable beliefs via random exploratory rollouts from `b_0`.
pub fn sample_reachable_beliefs(
  pomdp : @model.Pomdp,
  target_size : Int32,
  seed~ : UInt64 = 42UL,
  min_dist~ : Double = 1.0e-3,
) -> Array[@model.Belief] {
  let rng = Rng::new(seed)
  let beliefs : Array[@model.Belief] = [pomdp.start_belief()]
  let m = pomdp.num_actions()
  let k = pomdp.num_observations()

  // First add 1-step deterministic reachable beliefs from b_0
  expand_beliefs_ssra(pomdp, beliefs, target_size, rng, min_dist~)

  // Rollout episodes to populate diverse interior reachable beliefs
  let max_steps = target_size * 20
  let mut b = pomdp.start_belief()
  for step = 0
      step < max_steps && beliefs.length() < target_size
      step = step + 1 {
    if step % 25 == 0 {
      b = pomdp.start_belief()
    }
    let a = rng.next_int(m)
    let obs_probs = Array::make(k, 0.0)
    for o = 0; o < k; o = o + 1 {
      obs_probs[o] = pomdp.obs_prob(b, a, o)
    }
    let o = rng.sample_categorical(obs_probs)
    match pomdp.update_belief(b, a, o) {
      Some((b_next, _)) => {
        if min_l1_to_set(b_next, beliefs) > min_dist {
          beliefs.push(b_next)
        }
        b = b_next
      }
      None => b = pomdp.start_belief()
    }
  }
  beliefs
}

///|
/// Deduplicate a set of alpha vectors up to `tol` in L-infinity norm.
fn dedup_alphas(
  vectors : Array[@alpha.AlphaVector],
  tol~ : Double = 1.0e-8,
) -> Array[@alpha.AlphaVector] {
  let out : Array[@alpha.AlphaVector] = []
  for i = 0; i < vectors.length(); i = i + 1 {
    let v = vectors[i]
    let mut dup = false
    for j = 0; j < out.length(); j = j + 1 {
      if out[j].action == v.action && out[j].linf_diff(v) <= tol {
        dup = true
        break
      }
    }
    if !dup {
      out.push(v)
    }
  }
  out
}

///|
/// Point-Based Value Iteration (PBVI — Pineau, Gordon & Thrun 2003).
///
/// Alternates:
/// 1. Point-based Bellman backup sweeps across the belief set `B`, and
/// 2. SSRA farthest-point belief-set expansion up to `max_beliefs`.
///
/// Starts from the valid Blind lower bound so every intermediate and final `AlphaSet`
/// is a mathematically sound lower bound `V_PBVI(b) <= V*(b)` everywhere on `Delta(S)`.
pub fn solve_pbvi(
  pomdp : @model.Pomdp,
  max_beliefs~ : Int32 = 64,
  expansion_rounds~ : Int32 = 5,
  backups_per_round~ : Int32 = 40,
  tol~ : Double = 1.0e-6,
  seed~ : UInt64 = 1337UL,
) -> AlphaSolution {
  let rng = Rng::new(seed)
  let beliefs : Array[@model.Belief] = [pomdp.start_belief()]
  // Seed initial expansion before first backup
  expand_beliefs_ssra(pomdp, beliefs, max_beliefs, rng)

  // Initialize from universal Blind lower bound (valid lower bound invariant!)
  let mut gamma_set = solve_blind(pomdp).alpha_set
  let mut total_iters = 0
  let mut converged = false

  for round = 0; round < expansion_rounds; round = round + 1 {
    if round > 0 && beliefs.length() < max_beliefs {
      expand_beliefs_ssra(pomdp, beliefs, max_beliefs, rng)
    }
    let mut round_converged = false
    for _iter = 0; _iter < backups_per_round; _iter = _iter + 1 {
      total_iters = total_iters + 1
      let projs = @alpha.precompute_projections(pomdp, gamma_set)
      let next_raw : Array[@alpha.AlphaVector] = gamma_set.vectors.copy()
      let mut max_delta = 0.0

      for bi = 0; bi < beliefs.length(); bi = bi + 1 {
        let b = beliefs[bi]
        let old_v = gamma_set.value(b)
        let new_alpha = @alpha.point_backup_fast(pomdp, b, projs)
        let new_v = new_alpha.eval(b)
        let delta = abs_f(new_v - old_v)
        if delta > max_delta {
          max_delta = delta
        }
        next_raw.push(new_alpha)
      }

      let deduped = dedup_alphas(next_raw)
      let pruned = @alpha.prune_pointwise(deduped)
      let compact = if pruned.length() > max_beliefs * 2 {
        @alpha.prune_lp(pruned, tol=1.0e-7)
      } else {
        pruned
      }
      gamma_set = @alpha.AlphaSet::new(compact)

      if max_delta <= tol {
        round_converged = true
        break
      }
    }
    converged = round_converged
  }

  // Final exact LP prune for a maximally compact representation
  let final_vecs = @alpha.prune_lp(gamma_set.vectors, tol=1.0e-7)
  let final_set = @alpha.AlphaSet::new(final_vecs)
  let (v0, a0, _) = final_set.evaluate(pomdp.start_belief())
  {
    algorithm: "PBVI",
    alpha_set: final_set,
    iterations: total_iters,
    start_value: v0,
    start_action: a0,
    converged,
    num_beliefs: beliefs.length(),
  }
}
