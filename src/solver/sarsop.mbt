///|
/// Sawtooth convex upper-bound representation (Hauskrecht 2000; Smith & Simmons 2004;
/// Kurniawati, Hsu & Lee 2008 SARSOP).
///
/// Combines:
/// - Global FIB hyperplane upper bound `fib_set`,
/// - Simplex corner upper bounds `corners[s] >= V*(e_s)`, and
/// - Interior witness points `(belief, u_val)` with `u_val >= V*(belief)`.
///
/// By convexity of `V*`, every sawtooth tooth evaluates to a valid upper bound:
///   `U(b) = min(V_FIB(b), min_j [U_corner(b) + phi(b, b_j) * (u_j - U_corner(b_j))]) >= V*(b)`
/// where `phi(b, b_j) = min_{s : b_j(s) > 0} b(s) / b_j(s)`.
pub struct SawtoothUpper {
  fib_set : @alpha.AlphaSet
  corners : Array[Double]
  points : Array[@model.Belief]
  values : Array[Double]
  corner_vals : Array[Double]
}

///|
/// Result returned by SARSOP including both the certified lower-bound `AlphaSolution`
/// and the tightened sawtooth upper bound at `b_0`.
#derive(Eq, Debug)
pub struct SarsopResult {
  solution : AlphaSolution
  upper_bound : Double
  gap : Double
  trials : Int32
  sawtooth_points : Int32
}

///|
fn SawtoothUpper::from_fib(
  pomdp : @model.Pomdp,
  fib_set : @alpha.AlphaSet,
) -> SawtoothUpper {
  let n = pomdp.num_states()
  let corners = Array::make(n, -1.0e300)
  for s = 0; s < n; s = s + 1 {
    let mut best = -1.0e300
    for i = 0; i < fib_set.len(); i = i + 1 {
      let v = fib_set.vectors[i].values[s]
      if v > best {
        best = v
      }
    }
    corners[s] = best
  }
  { fib_set, corners, points: [], values: [], corner_vals: [], }
}

///|
fn SawtoothUpper::corner_eval(
  self : SawtoothUpper,
  belief : @model.Belief,
) -> Double {
  belief.dot(self.corners)
}

///|
/// Evaluate the sawtooth upper bound `U(b)` at `belief`.
pub fn SawtoothUpper::eval(
  self : SawtoothUpper,
  belief : @model.Belief,
) -> Double {
  let u_corner = self.corner_eval(belief)
  let mut best = self.fib_set.value(belief)
  if u_corner < best {
    best = u_corner
  }
  let n = belief.len()
  for j = 0; j < self.points.length(); j = j + 1 {
    let pj = self.points[j]
    let diff = self.values[j] - self.corner_vals[j]
    if diff >= -1.0e-12 {
      continue
    }
    // Compute phi(b, pj) = min_{s : pj[s] > 1e-12} b[s] / pj[s]
    let mut phi = 1.0
    for s = 0; s < n; s = s + 1 {
      let ps = pj.probs[s]
      if ps > 1.0e-12 {
        let ratio = belief.probs[s] / ps
        if ratio < phi {
          phi = ratio
          if phi <= 0.0 {
            break
          }
        }
      }
    }
    if phi > 0.0 {
      let cand = u_corner + phi * diff
      if cand < best {
        best = cand
      }
    }
  }
  best
}

///|
/// Insert or tighten an upper-bound point `(belief, new_val)` if it improves `U(belief)`.
///
/// Note: `self.corners` is kept immutable at the exact FIB simplex vertices `V_FIB(e_s)`
/// (or tightened only by `tighten_corners` which refreshes all `corner_vals`), guaranteeing
/// `corner_vals[j] == corner_eval(points[j])` holds as a strict invariant.
fn SawtoothUpper::update(
  self : SawtoothUpper,
  belief : @model.Belief,
  new_val : Double,
  max_points : Int32,
  tol~ : Double = 1.0e-7,
) -> Unit {
  let cur = self.eval(belief)
  if new_val >= cur - tol {
    return
  }
  // Check if a very close witness point already exists; tighten it in place.
  for j = 0; j < self.points.length(); j = j + 1 {
    if belief.l1_distance(self.points[j]) < 1.0e-5 {
      if new_val < self.values[j] {
        self.values[j] = new_val
      }
      return
    }
  }
  if self.points.length() < max_points {
    self.points.push(belief)
    self.values.push(new_val)
    self.corner_vals.push(self.corner_eval(belief))
  } else {
    // Replace the least informative (smallest corner improvement) witness point.
    let mut worst_idx = 0
    let mut worst_gain = self.corner_vals[0] - self.values[0]
    for j = 1; j < self.points.length(); j = j + 1 {
      let gain = self.corner_vals[j] - self.values[j]
      if gain < worst_gain {
        worst_gain = gain
        worst_idx = j
      }
    }
    let new_corner = self.corner_eval(belief)
    if new_corner - new_val > worst_gain {
      self.points[worst_idx] = belief
      self.values[worst_idx] = new_val
      self.corner_vals[worst_idx] = new_corner
    }
  }
}

///|
/// Tighten exact simplex corner upper bounds `U(e_s)` via exact 1-step Bellman backups
/// at each exact unit vector `e_s`, refreshing `corner_vals` immediately to preserve
/// the sawtooth convexity invariant.
fn SawtoothUpper::tighten_corners(
  self : SawtoothUpper,
  pomdp : @model.Pomdp,
) -> Unit {
  let n = pomdp.num_states()
  let mut changed = false
  for s = 0; s < n; s = s + 1 {
    let probs = Array::make(n, 0.0)
    probs[s] = 1.0
    let e_s = @model.Belief::new_unchecked(probs)
    let (u_new, _) = bellman_upper_backup(pomdp, self, e_s)
    if u_new < self.corners[s] - 1.0e-7 {
      self.corners[s] = u_new
      changed = true
    }
  }
  if changed {
    for j = 0; j < self.points.length(); j = j + 1 {
      let cj = self.corner_eval(self.points[j])
      self.corner_vals[j] = cj
      if self.values[j] > cj {
        self.values[j] = cj
      }
    }
  }
}

///|
/// Compute upper-bound Q-value `Q_U(b, a) = R(b, a) + gamma * sum_o P(o|b,a) U(b^{a,o})`.
fn upper_q_value(
  pomdp : @model.Pomdp,
  upper : SawtoothUpper,
  belief : @model.Belief,
  action : Int32,
) -> Double {
  let k = pomdp.num_observations()
  let mut q = pomdp.expected_reward(belief, action)
  for o = 0; o < k; o = o + 1 {
    match pomdp.update_belief(belief, action, o) {
      Some((b_next, po)) => q = q + pomdp.discount * po * upper.eval(b_next)
      None => ()
    }
  }
  q
}

///|
/// Compute one-step Bellman upper backup `H U(b) = max_a Q_U(b, a)`.
fn bellman_upper_backup(
  pomdp : @model.Pomdp,
  upper : SawtoothUpper,
  belief : @model.Belief,
) -> (Double, Int32) {
  let m = pomdp.num_actions()
  let mut best_a = 0
  let mut best_q = upper_q_value(pomdp, upper, belief, 0)
  for a = 1; a < m; a = a + 1 {
    let q = upper_q_value(pomdp, upper, belief, a)
    if q > best_q {
      best_q = q
      best_a = a
    }
  }
  (best_q, best_a)
}

///|
/// SARSOP (Successive Approximations of the Reachable Space under Optimal Policies,
/// Kurniawati, Hsu & Lee 2008).
///
/// Runs gap-guided trials from `b_0`, selecting optimistic upper-bound actions and
/// maximum-uncertainty observations, then performs bottom-up lower (monotone-union
/// alpha-vector) and upper (sawtooth) Bellman backups along each trial trajectory.
///
/// Invariant: The returned `solution.alpha_set` starts from `Blind` and only applies
/// monotone-union exact Bellman backups + LP pruning, so `V_SARSOP(b) <= V*(b) <= U(b)`
/// holds across the simplex and passes `@certify.certify_sandwich`.
pub fn solve_sarsop_detailed(
  pomdp : @model.Pomdp,
  max_trials~ : Int32 = 80,
  max_depth~ : Int32 = 16,
  target_gap~ : Double = 0.05,
  max_upper_points~ : Int32 = 128,
  prune_interval~ : Int32 = 12,
  seed~ : UInt64 = 202608UL,
) -> SarsopResult {
  let rng = Rng::new(seed)
  let b0 = pomdp.start_belief()
  let fib = solve_fib(pomdp)
  let upper = SawtoothUpper::from_fib(pomdp, fib.alpha_set)
  let mut gamma_set = solve_blind(pomdp).alpha_set

  let m = pomdp.num_actions()
  let k = pomdp.num_observations()
  let gamma = pomdp.discount
  let visited : Array[@model.Belief] = [b0]

  // Seed initial 1-step reachable beliefs from b_0 so both symmetric observations are represented early.
  for a = 0; a < m; a = a + 1 {
    for o = 0; o < k; o = o + 1 {
      match pomdp.update_belief(b0, a, o) {
        Some((bn, po)) =>
          if po > 1.0e-6 &&
            visited.length() < max_upper_points &&
            min_l1_to_set(bn, visited) > 1.0e-3 {
            visited.push(bn)
          }
        None => ()
      }
    }
  }

  // Seed one initial backup across seeded beliefs.
  let seed_projs = @alpha.precompute_projections(pomdp, gamma_set)
  let seed_vecs = gamma_set.vectors.copy()
  for i = 0; i < visited.length(); i = i + 1 {
    let b = visited[i]
    let cand = @alpha.point_backup_fast(pomdp, b, seed_projs)
    if cand.eval(b) > gamma_set.value(b) + 1.0e-10 {
      seed_vecs.push(cand)
    }
    let (u0, _) = bellman_upper_backup(pomdp, upper, b)
    upper.update(b, u0, max_upper_points)
  }
  gamma_set = @alpha.AlphaSet::new(
    @alpha.prune_pointwise(dedup_alphas(seed_vecs)),
  )

  let mut trials_run = 0
  let mut converged = false

  for trial = 0; trial < max_trials; trial = trial + 1 {
    let root_l = gamma_set.value(b0)
    let root_u = upper.eval(b0)
    if root_u - root_l <= target_gap {
      converged = true
      break
    }
    trials_run = trials_run + 1

    // Forward phase: sample a gap-guided trajectory from b_0.
    let path : Array[@model.Belief] = [b0]
    let mut cur = b0
    let mut discount_pow = 1.0

    for _depth = 0; _depth < max_depth; _depth = _depth + 1 {
      // Choose action maximizing upper Q-value (with tiny deterministic tie-break).
      let mut best_a = 0
      let mut best_q = -1.0e300
      for a = 0; a < m; a = a + 1 {
        let q = upper_q_value(pomdp, upper, cur, a) + rng.next_double() * 1.0e-9
        if q > best_q {
          best_q = q
          best_a = a
        }
      }

      // Add all reachable sibling observations of the optimistic action to visited beliefs
      // and pick the observation with largest weighted excess uncertainty P(o|b,a)*(U-L).
      let mut best_next : @model.Belief? = None
      let mut best_score = 0.0
      let next_discount = discount_pow * gamma
      let threshold = target_gap * 0.25

      for o = 0; o < k; o = o + 1 {
        match pomdp.update_belief(cur, best_a, o) {
          Some((b_next, po)) => {
            if po > 1.0e-6 &&
              visited.length() < max_upper_points &&
              min_l1_to_set(b_next, visited) > 1.0e-3 {
              visited.push(b_next)
            }
            let gap_next = upper.eval(b_next) - gamma_set.value(b_next)
            let weighted_excess = next_discount * po * gap_next - threshold
            let score = if weighted_excess > 0.0 {
              weighted_excess + rng.next_double() * 1.0e-9
            } else {
              0.0
            }
            if score > best_score {
              best_score = score
              best_next = Some(b_next)
            }
          }
          None => ()
        }
      }

      match best_next {
        Some(bn) => {
          path.push(bn)
          cur = bn
          discount_pow = next_discount
        }
        None => break
      }
    }

    // Backward phase: bottom-up lower & upper backups along the sampled path.
    for idx = path.length() - 1; idx >= 0; idx = idx - 1 {
      let b = path[idx]
      let (u_new, _) = bellman_upper_backup(pomdp, upper, b)
      upper.update(b, u_new, max_upper_points)

      let old_l = gamma_set.value(b)
      let cand_alpha = @alpha.point_backup(pomdp, b, gamma_set)
      if cand_alpha.eval(b) > old_l + 1.0e-8 {
        let vecs = gamma_set.vectors.copy()
        vecs.push(cand_alpha)
        gamma_set = @alpha.AlphaSet::new(
          @alpha.prune_pointwise(dedup_alphas(vecs)),
        )
      }
    }

    // Periodic synchronous lower + upper sweep over the reachable belief set
    // (propagates discounted value rapidly across cyclic belief trees like Tiger).
    if (trial + 1) % 4 == 0 {
      for _sweep = 0; _sweep < 8; _sweep = _sweep + 1 {
        upper.tighten_corners(pomdp)
        let projs = @alpha.precompute_projections(pomdp, gamma_set)
        let batch = gamma_set.vectors.copy()
        let mut max_delta = 0.0
        for i = visited.length() - 1; i >= 0; i = i - 1 {
          let b = visited[i]
          let old_l = gamma_set.value(b)
          let cand = @alpha.point_backup_fast(pomdp, b, projs)
          let new_l = cand.eval(b)
          if new_l > old_l + 1.0e-8 {
            batch.push(cand)
            if new_l - old_l > max_delta {
              max_delta = new_l - old_l
            }
          }
          let old_u = upper.eval(b)
          let (u_new, _) = bellman_upper_backup(pomdp, upper, b)
          if u_new < old_u - 1.0e-7 {
            upper.update(b, u_new, max_upper_points)
            if old_u - u_new > max_delta {
              max_delta = old_u - u_new
            }
          }
        }
        gamma_set = @alpha.AlphaSet::new(
          @alpha.prune_pointwise(dedup_alphas(batch)),
        )
        if max_delta <= 1.0e-5 {
          break
        }
      }
    }

    // Periodic exact LP prune to keep the lower-bound alpha set compact.
    if prune_interval > 0 &&
      (trial + 1) % prune_interval == 0 &&
      gamma_set.len() > 24 {
      let compact = @alpha.prune_lp(gamma_set.vectors, tol=1.0e-7)
      gamma_set = @alpha.AlphaSet::new(compact)
    }
  }

  // Final refinement pass over unique visited beliefs and exact LP pruning.
  let projs = @alpha.precompute_projections(pomdp, gamma_set)
  let refined = gamma_set.vectors.copy()
  for i = 0; i < visited.length(); i = i + 1 {
    let b = visited[i]
    let cand = @alpha.point_backup_fast(pomdp, b, projs)
    if cand.eval(b) > gamma_set.value(b) + 1.0e-8 {
      refined.push(cand)
    }
    let (u_new, _) = bellman_upper_backup(pomdp, upper, b)
    upper.update(b, u_new, max_upper_points)
  }
  let pruned = @alpha.prune_lp(
    @alpha.prune_pointwise(dedup_alphas(refined)),
    tol=1.0e-7,
  )
  let final_set = @alpha.AlphaSet::new(pruned)
  let (v0, a0, _) = final_set.evaluate(b0)
  let final_u0 = upper.eval(b0)
  let raw_gap = final_u0 - v0
  let final_gap = if raw_gap < 0.0 { 0.0 } else { raw_gap }
  let solution : AlphaSolution = {
    algorithm: "SARSOP",
    alpha_set: final_set,
    iterations: trials_run,
    start_value: v0,
    start_action: a0,
    converged: converged || final_gap <= target_gap,
    num_beliefs: visited.length(),
  }
  {
    solution,
    upper_bound: final_u0,
    gap: final_gap,
    trials: trials_run,
    sawtooth_points: upper.points.length(),
  }
}

///|
/// Convenience SARSOP entry point returning a standard `AlphaSolution`.
pub fn solve_sarsop(
  pomdp : @model.Pomdp,
  max_trials~ : Int32 = 80,
  max_depth~ : Int32 = 16,
  target_gap~ : Double = 0.05,
  seed~ : UInt64 = 202608UL,
) -> AlphaSolution {
  solve_sarsop_detailed(pomdp, max_trials~, max_depth~, target_gap~, seed~).solution
}
