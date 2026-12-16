///|
test "MDP certificate verifies exact solution and rejects tampered value or policy" {
  let mdp = @model.gridworld_4x3_mdp()
  let sol = @mdp.policy_iteration(mdp)
  let cert = @certify.verify_mdp(mdp, sol, tol=1.0e-8)
  assert_true(cert.valid)
  assert_true(cert.greedy_consistent)
  assert_true(cert.value_error_bound < 1.0e-9)

  // Adversarial tamper #1: inflate a state value
  let bad_vals = sol.values.copy()
  bad_vals[0] = bad_vals[0] + 5.0
  let tampered_val : @mdp.MdpSolution = { ..sol, values: bad_vals, }
  let cert_bad_v = @certify.verify_mdp(mdp, tampered_val, tol=1.0e-6)
  assert_true(!cert_bad_v.valid)

  // Adversarial tamper #2: flip policy action at cell (2,2) from east (1) to south (2)
  let bad_pol = sol.policy.copy()
  bad_pol[9] = 2
  let tampered_pol : @mdp.MdpSolution = { ..sol, policy: bad_pol, }
  let cert_bad_p = @certify.verify_mdp(mdp, tampered_pol, tol=1.0e-6)
  assert_true(!cert_bad_p.valid)
  assert_true(!cert_bad_p.greedy_consistent)
}

///|
test "POMDP sandwich certificate passes for PBVI/Perseus vs FIB/QMDP and rejects tampered bounds" {
  let p = @model.tiger()
  let pbvi = @solver.solve_pbvi(
    p,
    max_beliefs=40,
    expansion_rounds=4,
    backups_per_round=60,
  )
  let fib = @solver.solve_fib(p)
  let qmdp = @solver.solve_qmdp(p)

  let cert_fib = @certify.certify_sandwich(p, pbvi.alpha_set, fib.alpha_set)
  assert_true(cert_fib.valid)
  assert_true(cert_fib.start_gap >= 0.0)
  assert_true(cert_fib.upper_superharmonic_violation <= 1.0e-4)

  let cert_qmdp = @certify.certify_sandwich(p, pbvi.alpha_set, qmdp.alpha_set)
  assert_true(cert_qmdp.valid)
  assert_true(cert_fib.start_gap < cert_qmdp.start_gap)

  // Adversarial tamper #1: artificially inflate a lower-bound vector by +50 -> MUST REJECT!
  let fake_low_vecs = pbvi.alpha_set.vectors.copy()
  let inflated = fake_low_vecs[0].values.copy()
  for s = 0; s < inflated.length(); s = s + 1 {
    inflated[s] = inflated[s] + 50.0
  }
  fake_low_vecs[0] = @alpha.AlphaVector::new(fake_low_vecs[0].action, inflated)
  let cert_tamper_low = @certify.certify_sandwich(
    p,
    @alpha.AlphaSet::new(fake_low_vecs),
    fib.alpha_set,
  )
  assert_true(!cert_tamper_low.valid)

  // Adversarial tamper #2: artificially deflate upper-bound vectors by -100 -> MUST REJECT!
  let fake_up_vecs : Array[@alpha.AlphaVector] = []
  for i = 0; i < fib.alpha_set.len(); i = i + 1 {
    let v = fib.alpha_set.vectors[i]
    let d = v.values.copy()
    for s = 0; s < d.length(); s = s + 1 {
      d[s] = d[s] - 100.0
    }
    fake_up_vecs.push(@alpha.AlphaVector::new(v.action, d))
  }
  let cert_tamper_up = @certify.certify_sandwich(
    p,
    pbvi.alpha_set,
    @alpha.AlphaSet::new(fake_up_vecs),
  )
  assert_true(!cert_tamper_up.valid)
}

///|
test "Monte-Carlo policy evaluation matches PBVI value on Tiger within statistical confidence" {
  let p = @model.tiger()
  let pbvi = @solver.solve_pbvi(
    p,
    max_beliefs=40,
    expansion_rounds=4,
    backups_per_round=60,
  )
  let blind = @solver.solve_blind(p)
  let stats_pbvi = @certify.evaluate_policy_mc(
    p,
    pbvi.alpha_set,
    episodes=300,
    horizon=100,
    seed=42UL,
  )
  let stats_blind = @certify.evaluate_policy_mc(
    p,
    blind.alpha_set,
    episodes=50,
    horizon=100,
    seed=42UL,
  )
  // PBVI empirical return should dramatically beat Blind (-20) and sit near V*(b0) ≈ 19.37
  assert_true(stats_blind.mean_return < -15.0)
  assert_true(stats_pbvi.mean_return > 14.0 && stats_pbvi.mean_return < 25.0)
}

///|
fn abs_d(x : Double) -> Double {
  if x < 0.0 {
    -x
  } else {
    x
  }
}

///|
fn linf_err(a : Array[Double], b : Array[Double]) -> Double {
  let mut best = 0.0
  for i = 0; i < a.length(); i = i + 1 {
    let d = abs_d(a[i] - b[i])
    if d > best {
      best = d
    }
  }
  best
}

///|
test "MDP Banach bound matches exact 1/(1-gamma)*residual on 0.0625 counterexample and all discounts" {
  // Exact counterexample: 1-state MDP, gamma = 0.5, R = 0 => V* = 0.
  // Candidate V = 0.0625 has T V = 0.03125, residual = 0.03125, true error = 0.0625.
  // True Banach bound: (1 / (1 - 0.5)) * 0.03125 = 0.0625 (never 0.03125).
  let mdp_zero = @model.Mdp::new("one-state-zero", ["s0"], ["a0"], 0.5, [1.0], [
    0.0,
  ])
  let sol_cex : @mdp.MdpSolution = {
    values: [0.0625],
    q_values: [0.03125],
    policy: [0],
    iterations: 4,
    bellman_residual: 0.03125,
    converged: true,
  }
  let cert_cex = @certify.verify_mdp(mdp_zero, sol_cex, tol=0.05)
  assert_true(cert_cex.valid)
  assert_true(cert_cex.greedy_consistent)
  assert_eq(cert_cex.bellman_residual, 0.03125)
  assert_eq(cert_cex.value_error_bound, 0.0625)
  assert_true(cert_cex.value_error_bound >= 0.0625)
  assert_eq(cert_cex.policy_loss_bound, 0.0625)

  // Tighter residual tolerance still reports true bound 0.0625 while rejecting valid=false
  let cert_tight = @certify.verify_mdp(mdp_zero, sol_cex, tol=0.01)
  assert_true(!cert_tight.valid)
  assert_eq(cert_tight.value_error_bound, 0.0625)

  // Equivalent Value Iteration stop: R = 1, gamma = 0.5 => V* = 2.0.
  // VI(tol=0.1) stops at V_5 = 1.9375 (true error = 0.0625, residual = 0.03125).
  let mdp_one = @model.Mdp::new("one-state-one", ["s0"], ["a0"], 0.5, [1.0], [
    1.0,
  ])
  let vi_sol = @mdp.value_iteration(mdp_one, tol=0.1)
  let true_err_vi = abs_d(vi_sol.values[0] - 2.0)
  assert_eq(true_err_vi, 0.0625)
  let cert_vi = @certify.verify_mdp(mdp_one, vi_sol, tol=0.05)
  assert_true(cert_vi.valid)
  assert_eq(cert_vi.bellman_residual, 0.03125)
  assert_eq(cert_vi.value_error_bound, 0.0625)
  assert_true(cert_vi.value_error_bound >= true_err_vi)

  // Verify value_error_bound NEVER under-reports true error across gamma in {0.0, 0.5, 0.9, 0.99}
  let gammas = [0.0, 0.5, 0.9, 0.99]
  let candidates = [0.0625, 1.0]
  for gi = 0; gi < gammas.length(); gi = gi + 1 {
    let g = gammas[gi]
    let m = @model.Mdp::new("sweep", ["s0"], ["a0"], g, [1.0], [0.0])
    for ci = 0; ci < candidates.length(); ci = ci + 1 {
      let v0 = candidates[ci]
      let cand : @mdp.MdpSolution = {
        values: [v0],
        q_values: [g * v0],
        policy: [0],
        iterations: 1,
        bellman_residual: (1.0 - g) * v0,
        converged: true,
      }
      let c = @certify.verify_mdp(m, cand, tol=2.0)
      assert_true(c.valid)
      assert_true(c.value_error_bound >= v0)
      assert_true(abs_d(c.value_error_bound - v0) <= 1.0e-12)
    }
  }

  // Multi-state check: truncated VI on GridWorld 4x3 must always obey both Banach & policy bounds
  let gw = @model.gridworld_4x3_mdp()
  let v_star = @mdp.policy_iteration(gw).values
  let iters_list = [5, 15, 40]
  for i = 0; i < iters_list.length(); i = i + 1 {
    let approx = @mdp.value_iteration(gw, tol=0.0, max_iters=iters_list[i])
    let c = @certify.verify_mdp(gw, approx, tol=10.0)
    assert_true(c.valid)
    let true_val_err = linf_err(approx.values, v_star)
    let v_pi = @mdp.evaluate_policy(gw, approx.policy)
    let true_pol_loss = linf_err(v_star, v_pi)
    assert_true(c.value_error_bound + 1.0e-12 >= true_val_err)
    assert_true(c.policy_loss_bound + 1.0e-12 >= true_pol_loss)
  }
}

///|
test "MDP policy_loss_bound rigorously bounds delta-greedy and non-greedy policy suboptimality" {
  // 1-state 2-action MDP: a0 gives R=1, a1 gives R=0.
  // With V = V* (residual = 0) and suboptimal policy pi = [1] (greedy defect delta = 1):
  // true policy loss = V* - V^pi = 1 / (1 - gamma), and bound must equal delta / (1 - gamma).
  let gammas = [0.0, 0.5, 0.9]
  for gi = 0; gi < gammas.length(); gi = gi + 1 {
    let g = gammas[gi]
    let mdp = @model.Mdp::new(
      "delta-greedy",
      ["s0"],
      ["good", "bad"],
      g,
      [1.0, 1.0],
      [1.0, 0.0],
    )
    let v_star = 1.0 / (1.0 - g)
    let subopt : @mdp.MdpSolution = {
      values: [v_star],
      q_values: [v_star, g * v_star],
      policy: [1],
      iterations: 1,
      bellman_residual: 0.0,
      converged: true,
    }
    // Strict tolerance rejects non-greedy policy, yet policy_loss_bound is still exact
    let c_strict = @certify.verify_mdp(mdp, subopt, tol=1.0e-6)
    assert_true(!c_strict.valid)
    assert_true(!c_strict.greedy_consistent)
    assert_true(c_strict.policy_loss_bound + 1.0e-12 >= v_star)
    assert_true(abs_d(c_strict.policy_loss_bound - v_star) <= 1.0e-12)

    // Loose tolerance (tol >= delta = 1.0) accepts delta-greedy policy and STILL bounds true loss!
    let c_loose = @certify.verify_mdp(mdp, subopt, tol=1.5)
    assert_true(c_loose.valid)
    assert_true(c_loose.greedy_consistent)
    assert_true(c_loose.policy_loss_bound + 1.0e-12 >= v_star)
    assert_true(abs_d(c_loose.policy_loss_bound - v_star) <= 1.0e-12)
  }

  // Combined non-zero residual AND non-zero greedy defect on a 2-state 2-action MDP
  let mdp2 = @model.Mdp::new(
    "two-state-combined",
    ["s0", "s1"],
    ["a0", "a1"],
    0.8,
    [0.7, 0.3, 0.2, 0.8, 0.1, 0.9, 0.6, 0.4],
    [2.0, 0.5, 0.2, 3.0],
  )
  let exact_pi = @mdp.policy_iteration(mdp2)
  let noisy_v = [exact_pi.values[0] + 0.4, exact_pi.values[1] - 0.3]
  let subopt_pol = [1, 0]
  let sol2 : @mdp.MdpSolution = {
    values: noisy_v,
    q_values: @mdp.compute_q_values(mdp2, noisy_v),
    policy: subopt_pol,
    iterations: 1,
    bellman_residual: @mdp.bellman_residual(mdp2, noisy_v),
    converged: false,
  }
  let c2 = @certify.verify_mdp(mdp2, sol2, tol=10.0)
  assert_true(c2.valid)
  let true_val_err = linf_err(noisy_v, exact_pi.values)
  let v_pol = @mdp.evaluate_policy(mdp2, subopt_pol)
  let true_pol_loss = linf_err(exact_pi.values, v_pol)
  assert_true(c2.value_error_bound + 1.0e-12 >= true_val_err)
  assert_true(c2.policy_loss_bound + 1.0e-12 >= true_pol_loss)
}

///|
test "certifiers fail closed on NaN, Inf, undiscounted gamma=1, negative tol, and invalid actions" {
  let mdp = @model.Mdp::new("one-state", ["s0"], ["a0"], 0.5, [1.0], [0.0])
  let nan = 0.0 / 0.0
  let pos_inf = 1.0 / 0.0
  let neg_inf = -1.0 / 0.0

  // NaN value vector MUST be rejected (not silently treated as 0.0 residual!)
  let sol_nan : @mdp.MdpSolution = {
    values: [nan],
    q_values: [nan],
    policy: [0],
    iterations: 1,
    bellman_residual: 0.0,
    converged: true,
  }
  let c_nan = @certify.verify_mdp(mdp, sol_nan, tol=1.0)
  assert_true(!c_nan.valid)
  assert_true(!c_nan.greedy_consistent)
  assert_true(@mdp.bellman_residual(mdp, [nan]).is_nan())

  // +Inf and -Inf value vectors MUST be rejected
  let sol_pinf : @mdp.MdpSolution = { ..sol_nan, values: [pos_inf], }
  let c_pinf = @certify.verify_mdp(mdp, sol_pinf, tol=1.0)
  assert_true(!c_pinf.valid)
  let sol_ninf : @mdp.MdpSolution = { ..sol_nan, values: [neg_inf], }
  let c_ninf = @certify.verify_mdp(mdp, sol_ninf, tol=1.0)
  assert_true(!c_ninf.valid)

  // Undiscounted gamma = 1.0 is NOT a contraction and MUST fail closed
  let mdp_undisc = @model.Mdp::new("undiscounted", ["s0"], ["a0"], 1.0, [1.0], [
    0.0,
  ])
  let sol_undisc : @mdp.MdpSolution = {
    values: [5.0],
    q_values: [5.0],
    policy: [0],
    iterations: 1,
    bellman_residual: 0.0,
    converged: true,
  }
  let c_undisc = @certify.verify_mdp(mdp_undisc, sol_undisc, tol=1.0)
  assert_true(!c_undisc.valid)

  // Negative or NaN tolerance MUST fail closed
  let sol_ok : @mdp.MdpSolution = {
    values: [0.0],
    q_values: [0.0],
    policy: [0],
    iterations: 1,
    bellman_residual: 0.0,
    converged: true,
  }
  assert_true(!@certify.verify_mdp(mdp, sol_ok, tol=-1.0e-6).valid)
  assert_true(!@certify.verify_mdp(mdp, sol_ok, tol=nan).valid)

  // Out-of-bounds policy action MUST fail closed
  let sol_oob : @mdp.MdpSolution = { ..sol_ok, policy: [3], }
  let c_oob = @certify.verify_mdp(mdp, sol_oob, tol=1.0)
  assert_true(!c_oob.valid)
  assert_true(!c_oob.greedy_consistent)

  // POMDP sandwich certifier MUST reject NaN alpha vectors
  let tiger = @model.tiger()
  let fib = @solver.solve_fib(tiger)
  let blind = @solver.solve_blind(tiger)
  let nan_alpha = @alpha.AlphaSet::new([@alpha.AlphaVector::new(0, [nan, 0.0])])
  assert_true(!@certify.certify_sandwich(tiger, nan_alpha, fib.alpha_set).valid)
  let bad_up = fib.alpha_set.vectors.copy()
  bad_up[0] = @alpha.AlphaVector::new(bad_up[0].action, [nan, 0.0])
  assert_true(
    !@certify.certify_sandwich(
      tiger,
      blind.alpha_set,
      @alpha.AlphaSet::new(bad_up),
    ).valid,
  )
}
