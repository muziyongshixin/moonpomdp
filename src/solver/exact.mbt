///|
/// Minkowski cross-sum of two alpha vector sets followed by exact LP pruning.
fn cross_sum_pruned(
  action : Int32,
  left : Array[@alpha.AlphaVector],
  right : Array[@alpha.AlphaVector],
  tol : Double,
) -> Array[@alpha.AlphaVector] {
  let n = left[0].values.length()
  let combined : Array[@alpha.AlphaVector] = []
  for i = 0; i < left.length(); i = i + 1 {
    let lv = left[i].values
    for j = 0; j < right.length(); j = j + 1 {
      let rv = right[j].values
      let sum = Array::make(n, 0.0)
      for s = 0; s < n; s = s + 1 {
        sum[s] = lv[s] + rv[s]
      }
      combined.push(@alpha.AlphaVector::new(action, sum))
    }
  }
  @alpha.prune_lp(combined, tol~)
}

///|
/// Exact Finite-Horizon POMDP Value Iteration via Incremental Pruning
/// (Cassandra, Littman & Zhang 1997) backed by Lark's Simplex LP dominance pruner.
///
/// Computes the exact parsimonious piecewise-linear convex value function `Gamma_H`
/// over the entire continuous belief simplex `Delta(S)`.
///
/// Parameters:
/// - `horizon`: exact planning horizon `H` (or max sweeps if converging to infinite horizon).
/// - `init_zero`: if `true`, initializes `Gamma_0 = {0}` (exact finite-horizon H-step return);
///   if `false`, initializes from the Blind lower bound for faster infinite-horizon convergence.
/// - `tol`: stopping tolerance on Hausdorff distance between successive parsimonious sets.
/// - `max_vectors`: safety cap to prevent exponential blowup on large state/observation spaces.
pub fn solve_exact_vi(
  pomdp : @model.Pomdp,
  horizon~ : Int32 = 10,
  init_zero~ : Bool = true,
  tol~ : Double = 1.0e-6,
  prune_tol~ : Double = 1.0e-8,
  max_vectors~ : Int32 = 256,
) -> AlphaSolution {
  let n = pomdp.num_states()
  let m = pomdp.num_actions()
  let k = pomdp.num_observations()

  let mut gamma_set = if init_zero {
    @alpha.AlphaSet::new([@alpha.AlphaVector::new(0, Array::make(n, 0.0))])
  } else {
    solve_blind(pomdp).alpha_set
  }

  let mut iters = 0
  let mut converged = false
  for step = 1; step <= horizon; step = step + 1 {
    iters = step
    let all_action_vecs : Array[@alpha.AlphaVector] = []
    let mut cap_exceeded = false

    for a = 0; a < m; a = a + 1 {
      // Build projected & pruned observation sets Gamma^{a, o}
      let obs_sets : Array[Array[@alpha.AlphaVector]] = []
      for o = 0; o < k; o = o + 1 {
        let proj_vecs : Array[@alpha.AlphaVector] = []
        for i = 0; i < gamma_set.len(); i = i + 1 {
          let pv = @alpha.back_project(pomdp, a, o, gamma_set.vectors[i])
          proj_vecs.push(@alpha.AlphaVector::new(a, pv))
        }
        obs_sets.push(@alpha.prune_lp(proj_vecs, tol=prune_tol))
      }

      // Incremental cross-sum across observations: S_0 = Gamma^{a,0}, S_o = Prune(S_{o-1} (+) Gamma^{a,o})
      let mut acc = obs_sets[0]
      for o = 1; o < k; o = o + 1 {
        if acc.length() * obs_sets[o].length() > max_vectors * max_vectors {
          cap_exceeded = true
          break
        }
        acc = cross_sum_pruned(a, acc, obs_sets[o], prune_tol)
        if acc.length() > max_vectors {
          cap_exceeded = true
          break
        }
      }
      if cap_exceeded {
        break
      }

      // Add immediate reward R(s, a) to each vector in acc
      for i = 0; i < acc.length(); i = i + 1 {
        let vals = Array::make(n, 0.0)
        for s = 0; s < n; s = s + 1 {
          vals[s] = pomdp.reward(s, a) + acc[i].values[s]
        }
        all_action_vecs.push(@alpha.AlphaVector::new(a, vals))
      }
    }

    if cap_exceeded {
      break
    }

    let next_vecs = @alpha.prune_lp(all_action_vecs, tol=prune_tol)
    let next_set = @alpha.AlphaSet::new(next_vecs)

    // Check convergence via max value change on simplex corners and start belief
    let mut max_diff = abs_f(
      next_set.value(pomdp.start_belief()) -
      gamma_set.value(pomdp.start_belief()),
    )
    for s = 0; s < n; s = s + 1 {
      let probs = Array::make(n, 0.0)
      probs[s] = 1.0
      let corner = @model.Belief::new_unchecked(probs)
      let d = abs_f(next_set.value(corner) - gamma_set.value(corner))
      if d > max_diff {
        max_diff = d
      }
    }
    // Also check at witnesses of the new set
    let witnesses = @alpha.extract_witnesses(next_set, tol=prune_tol)
    for i = 0; i < witnesses.length(); i = i + 1 {
      let (_, w) = witnesses[i]
      let d = abs_f(next_set.value(w.belief) - gamma_set.value(w.belief))
      if d > max_diff {
        max_diff = d
      }
    }

    gamma_set = next_set
    if max_diff <= tol && step > 1 {
      converged = true
      break
    }
  }

  let (v0, a0, _) = gamma_set.evaluate(pomdp.start_belief())
  {
    algorithm: "Exact-VI",
    alpha_set: gamma_set,
    iterations: iters,
    start_value: v0,
    start_action: a0,
    converged,
    num_beliefs: 0,
  }
}
