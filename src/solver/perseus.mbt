///|
/// Perseus: Randomized Point-Based Value Iteration (Spaan & Vlassis 2005).
///
/// Key property: On a fixed reachable belief set `B`, each backup sweep repeatedly
/// samples an unimproved belief `b in B_tilde`, computes `alpha' = tau(b, Gamma_n)`,
/// and removes EVERY belief in `B_tilde` whose value is improved by `alpha'`.
/// This guarantees monotonic improvement `V_{n+1}(b) >= V_n(b)` for all `b in B`
/// while producing dramatically smaller alpha-vector sets than synchronous PBVI.
pub fn solve_perseus(
  pomdp : @model.Pomdp,
  num_beliefs~ : Int32 = 80,
  max_iters~ : Int32 = 200,
  tol~ : Double = 1.0e-6,
  seed~ : UInt64 = 2026UL,
) -> AlphaSolution {
  let beliefs = sample_reachable_beliefs(pomdp, num_beliefs, seed~)
  let nb = beliefs.length()
  let rng = Rng::new(seed ^ 0xA5A5A5A5A5A5A5A5UL)

  // Start from universal Blind lower bound (valid lower bound invariant!)
  let mut gamma_set = solve_blind(pomdp).alpha_set
  let mut iters = 0
  let mut converged = false

  for it = 1; it <= max_iters; it = it + 1 {
    iters = it
    let projs = @alpha.precompute_projections(pomdp, gamma_set)
    let old_vals = Array::make(nb, 0.0)
    let old_best_idx = Array::make(nb, 0)
    for i = 0; i < nb; i = i + 1 {
      let (v, _, widx) = gamma_set.evaluate(beliefs[i])
      old_vals[i] = v
      old_best_idx[i] = widx
    }

    // Track unimproved belief indices B_tilde
    let unimproved : Array[Int32] = []
    for i = 0; i < nb; i = i + 1 {
      unimproved.push(i)
    }
    let next_vecs : Array[@alpha.AlphaVector] = gamma_set.vectors.copy()

    while unimproved.length() > 0 {
      let pick_pos = rng.next_int(unimproved.length())
      let b_idx = unimproved[pick_pos]
      let b = beliefs[b_idx]
      let cand = @alpha.point_backup_fast(pomdp, b, projs)
      let cand_val = cand.eval(b)

      let chosen = if cand_val + 1.0e-12 >= old_vals[b_idx] {
        cand
      } else {
        gamma_set.vectors[old_best_idx[b_idx]]
      }
      next_vecs.push(chosen)

      // Remove `b_idx` plus any other beliefs in `unimproved` STRICTLY improved by `chosen`.
      // (Using strict improvement prevents an unchanged Blind vector from prematurely clearing
      // unimproved beliefs that still have positive Bellman backup gain.)
      let still : Array[Int32] = []
      for k = 0; k < unimproved.length(); k = k + 1 {
        let idx = unimproved[k]
        if idx == b_idx {
          continue
        }
        if chosen.eval(beliefs[idx]) <= old_vals[idx] + 1.0e-9 {
          still.push(idx)
        }
      }
      // Replace unimproved contents
      unimproved.clear()
      for k = 0; k < still.length(); k = k + 1 {
        unimproved.push(still[k])
      }
    }

    let deduped = dedup_alphas(next_vecs)
    let pruned = @alpha.prune_pointwise(deduped)
    let compact = if pruned.length() > num_beliefs * 2 {
      @alpha.prune_lp(pruned, tol=1.0e-7)
    } else {
      pruned
    }
    let next_set = @alpha.AlphaSet::new(compact)

    let mut max_delta = 0.0
    for i = 0; i < nb; i = i + 1 {
      let d = abs_f(next_set.value(beliefs[i]) - old_vals[i])
      if d > max_delta {
        max_delta = d
      }
    }
    gamma_set = next_set
    if max_delta <= tol {
      converged = true
      break
    }
  }

  let final_vecs = @alpha.prune_lp(gamma_set.vectors, tol=1.0e-7)
  let final_set = @alpha.AlphaSet::new(final_vecs)
  let (v0, a0, _) = final_set.evaluate(pomdp.start_belief())
  {
    algorithm: "Perseus",
    alpha_set: final_set,
    iterations: iters,
    start_value: v0,
    start_action: a0,
    converged,
    num_beliefs: nb,
  }
}
