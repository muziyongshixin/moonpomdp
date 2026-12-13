///|
test "end-to-end analyze_pomdp certifies all four preset benchmarks" {
  let slugs = ["tiger", "machine", "corridor", "sensor"]
  for i = 0; i < slugs.length(); i = i + 1 {
    guard @moonpomdp.preset_pomdp(slugs[i]) is Some(p) else {
      fail("missing preset \{slugs[i]}")
    }
    // Round-trip through Cassandra .pomdp text
    let text = @moonpomdp.to_pomdp_string(p)
    let reparsed = @moonpomdp.parse_pomdp(text, name=p.name)
    let analysis = @moonpomdp.analyze_pomdp(reparsed)
    assert_true(analysis.certificate.valid)
    assert_true(analysis.certificate.start_gap >= -1.0e-4)
    assert_true(analysis.fsc.nodes.length() >= 1)
    assert_true(
      analysis.blind.start_value <= analysis.pbvi.start_value + 1.0e-3,
    )
    assert_true(analysis.fib.start_value <= analysis.qmdp.start_value + 1.0e-3)
  }
}

///|
test "end-to-end Tiger PWLC SVG, exact H=4, online POMCP, and GridWorld MDP certification" {
  guard @moonpomdp.preset_pomdp("tiger") is Some(tiger) else {
    fail("missing tiger")
  }
  let analysis = @moonpomdp.analyze_pomdp(tiger)
  let svg = @moonpomdp.render_analysis_pwlc_svg(analysis)
  assert_true(svg.has_prefix("<svg"))
  assert_true(svg.contains("tiger"))

  let exact = @moonpomdp.solve_exact(tiger, horizon=5)
  assert_true(exact.start_value > 2.5 && exact.start_value < 3.5)
  assert_eq(exact.start_action, 0)

  let (v0, a0) = @moonpomdp.evaluate_alpha(
    analysis.pbvi.alpha_set,
    tiger.start_belief(),
  )
  assert_true(v0 > 18.5 && a0 == 0)

  let plan = @moonpomdp.plan_online(
    tiger,
    tiger.start_belief(),
    simulations=1000,
  )
  assert_eq(plan.best_action, 0)

  let (sol, cert) = @moonpomdp.solve_and_certify_mdp(@model.gridworld_4x3_mdp())
  assert_true(cert.valid)
  assert_true(sol.values[0] > 0.65)

  let sarsop = @moonpomdp.solve_sarsop(tiger, max_trials=80, max_depth=14)
  assert_true(sarsop.solution.start_value > 18.5)
  assert_true(sarsop.upper_bound < analysis.fib.start_value)
  let sarsop_cert = @certify.certify_sandwich(
    tiger,
    sarsop.solution.alpha_set,
    analysis.fib.alpha_set,
  )
  assert_true(sarsop_cert.valid)
}

///|
test "bench: Tiger SARSOP solver" (b : @bench.T) {
  let tiger = @model.tiger()
  b.bench(fn() {
    b.keep(@solver.solve_sarsop(tiger, max_trials=40, max_depth=12))
  })
}

///|
test "bench: Tiger PBVI solver" (b : @bench.T) {
  let tiger = @model.tiger()
  b.bench(fn() {
    b.keep(
      @solver.solve_pbvi(
        tiger,
        max_beliefs=24,
        expansion_rounds=3,
        backups_per_round=30,
      ),
    )
  })
}

///|
test "bench: Tiger Exact Incremental Pruning H=4" (b : @bench.T) {
  let tiger = @model.tiger()
  b.bench(fn() {
    b.keep(@solver.solve_exact_vi(tiger, horizon=4, init_zero=true))
  })
}

///|
test "bench: GridWorld 4x3 Howard Policy Iteration" (b : @bench.T) {
  let gw = @model.gridworld_4x3_mdp()
  b.bench(fn() { b.keep(@mdp.policy_iteration(gw)) })
}
