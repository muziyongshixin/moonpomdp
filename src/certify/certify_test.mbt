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
