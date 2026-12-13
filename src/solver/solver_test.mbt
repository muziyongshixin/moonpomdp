///|
fn approx_eq(a : Double, b : Double, tol~ : Double = 1.0e-3) -> Bool {
  let d = if a > b { a - b } else { b - a }
  d <= tol
}

///|
test "Tiger exact sandwich theorem: Blind <= Exact-VI <= PBVI/Perseus <= FIB <= QMDP" {
  let p = @model.tiger(discount=0.95, accuracy=0.85)
  let blind = @solver.solve_blind(p)
  let pbvi = @solver.solve_pbvi(
    p,
    max_beliefs=40,
    expansion_rounds=4,
    backups_per_round=60,
  )
  let perseus = @solver.solve_perseus(p, num_beliefs=60, max_iters=150)
  let fib = @solver.solve_fib(p)
  let qmdp = @solver.solve_qmdp(p)

  // Analytical Tiger benchmarks (Cassandra, Kaelbling & Littman 1994):
  // - Blind (always listen) = -1 / (1 - 0.95) = -20.0
  // - Optimal V*(0.5, 0.5) ≈ 19.371
  // - QMDP at (0.5, 0.5): R(listen)=-1 + 0.95*200 = 189.0
  assert_true(approx_eq(blind.start_value, -20.0, tol=1.0e-4))
  assert_true(approx_eq(qmdp.start_value, 189.0, tol=1.0e-4))
  assert_true(pbvi.start_value > 18.5 && pbvi.start_value < 20.0)
  assert_true(perseus.start_value > 18.5 && perseus.start_value < 20.0)
  assert_true(approx_eq(pbvi.start_value, perseus.start_value, tol=0.25))

  // Universal sandwich inequality across belief grid
  for step = 0; step <= 20; step = step + 1 {
    let p0 = step.to_double() / 20.0
    let b = @model.Belief::new_unchecked([p0, 1.0 - p0])
    let v_blind = blind.alpha_set.value(b)
    let v_pbvi = pbvi.alpha_set.value(b)
    let v_pers = perseus.alpha_set.value(b)
    let v_fib = fib.alpha_set.value(b)
    let v_qmdp = qmdp.alpha_set.value(b)
    assert_true(v_blind <= v_pbvi + 1.0e-5)
    assert_true(v_blind <= v_pers + 1.0e-5)
    assert_true(v_pbvi <= v_fib + 1.0e-4)
    assert_true(v_pers <= v_fib + 1.0e-4)
    assert_true(v_fib <= v_qmdp + 1.0e-5)
  }
  // Optimal start action at [0.5, 0.5] must be listen (0)
  assert_eq(pbvi.start_action, 0)
  assert_eq(perseus.start_action, 0)
}

///|
test "Exact Incremental Pruning matches Cassandra (1994) Tiger finite-horizon values" {
  let p = @model.tiger(discount=0.95, accuracy=0.85)
  // H=1: optimal at b0 is listen = -1.0 (3 parsimonious vectors: listen, open-left, open-right)
  let h1 = @solver.solve_exact_vi(p, horizon=1, init_zero=true)
  assert_eq(h1.alpha_set.len(), 3)
  assert_true(approx_eq(h1.start_value, -1.0, tol=1.0e-6))

  // H=2: optimal at b0 is listen -> listen = -1.95
  let h2 = @solver.solve_exact_vi(p, horizon=2, init_zero=true)
  assert_true(approx_eq(h2.start_value, -1.95, tol=1.0e-6))

  // H=3: after hearing tiger-left twice (b=[0.9698, 0.0302]), open-right yields positive expected reward!
  // Analytical H=3 value at b0:
  //   V_3(0.5) = -1 + 0.95 * (-1 + 0.95 * [0.745*(0.9698*10 - 0.0302*100) + 0.255*(-1)])
  //   Exact check: > -1.95 (actually positive: ≈ +2.4958!)
  let h3 = @solver.solve_exact_vi(p, horizon=3, init_zero=true)
  assert_true(h3.start_value > 2.0 && h3.start_value < 3.0)
  assert_eq(h3.start_action, 0)

  // H=5 exact value strictly improves over H=3
  let h5 = @solver.solve_exact_vi(p, horizon=5, init_zero=true)
  assert_true(h5.start_value > h3.start_value)
  assert_eq(h5.start_action, 0)
}

///|
test "PBVI, Perseus, FIB, and QMDP satisfy sandwich theorem on multi-state benchmarks" {
  let models = [
    @model.machine_maintenance(),
    @model.corridor_localization(),
    @model.sensor_tracking(),
  ]
  for i = 0; i < models.length(); i = i + 1 {
    let m = models[i]
    let blind = @solver.solve_blind(m)
    let pbvi = @solver.solve_pbvi(
      m,
      max_beliefs=40,
      expansion_rounds=4,
      backups_per_round=40,
    )
    let perseus = @solver.solve_perseus(m, num_beliefs=50, max_iters=80)
    let fib = @solver.solve_fib(m)
    let qmdp = @solver.solve_qmdp(m)

    assert_true(blind.start_value <= pbvi.start_value + 1.0e-4)
    assert_true(blind.start_value <= perseus.start_value + 1.0e-4)
    assert_true(pbvi.start_value <= fib.start_value + 1.0e-3)
    assert_true(perseus.start_value <= fib.start_value + 1.0e-3)
    assert_true(fib.start_value <= qmdp.start_value + 1.0e-4)
  }
}

///|
test "Online POMCP chooses listen at uniform belief and opens safe door at confident belief" {
  let p = @model.tiger()
  // At uniform belief [0.5, 0.5], opening is catastrophic (-45 immediate); POMCP must choose listen (0)
  let plan_mid = @solver.plan_pomcp(
    p,
    p.start_belief(),
    simulations=2000,
    max_depth=12,
    seed=101UL,
  )
  assert_eq(plan_mid.best_action, 0)
  assert_true(plan_mid.tree_nodes > 10)

  // At high confidence tiger-left [0.98, 0.02], POMCP must choose open-right (2)
  let b_sure_left = @model.Belief::new_unchecked([0.98, 0.02])
  let plan_left = @solver.plan_pomcp(
    p,
    b_sure_left,
    simulations=1500,
    max_depth=10,
    seed=202UL,
  )
  assert_eq(plan_left.best_action, 2)

  // At high confidence tiger-right [0.02, 0.98], POMCP must choose open-left (1)
  let b_sure_right = @model.Belief::new_unchecked([0.02, 0.98])
  let plan_right = @solver.plan_pomcp(
    p,
    b_sure_right,
    simulations=1500,
    max_depth=10,
    seed=303UL,
  )
  assert_eq(plan_right.best_action, 1)
}

///|
test "SARSOP tightens sawtooth upper bound below FIB and satisfies sandwich inequality on all presets" {
  let tiger = @model.tiger(discount=0.95, accuracy=0.85)
  let fib_t = @solver.solve_fib(tiger)
  let sarsop_t = @solver.solve_sarsop_detailed(
    tiger,
    max_trials=120,
    max_depth=16,
    target_gap=0.05,
  )
  // On Tiger, analytical V*(0.5, 0.5) ≈ 19.371 while FIB upper bound is ~87.18.
  // SARSOP's sawtooth upper bound must tighten drastically below FIB while bracketing V*.
  assert_true(sarsop_t.solution.start_value > 18.5)
  assert_true(sarsop_t.solution.start_value <= sarsop_t.upper_bound + 1.0e-5)
  assert_true(sarsop_t.upper_bound < fib_t.start_value - 40.0)
  assert_true(sarsop_t.upper_bound >= 19.2)
  assert_eq(sarsop_t.solution.start_action, 0)

  let models = [
    @model.machine_maintenance(),
    @model.corridor_localization(),
    @model.sensor_tracking(),
  ]
  for i = 0; i < models.length(); i = i + 1 {
    let m = models[i]
    let blind = @solver.solve_blind(m)
    let fib = @solver.solve_fib(m)
    let res = @solver.solve_sarsop_detailed(m, max_trials=60, max_depth=12)
    assert_true(blind.start_value <= res.solution.start_value + 1.0e-4)
    assert_true(res.solution.start_value <= res.upper_bound + 1.0e-4)
    assert_true(res.upper_bound <= fib.start_value + 1.0e-3)
  }
}

///|
test "FSC extraction builds valid cyclic controller with Mermaid and DOT export" {
  let p = @model.tiger()
  let pbvi = @solver.solve_pbvi(
    p,
    max_beliefs=32,
    expansion_rounds=4,
    backups_per_round=40,
  )
  let fsc = @solver.extract_fsc(p, pbvi.alpha_set)
  assert_true(fsc.nodes.length() >= 3)
  assert_true(fsc.start_node >= 0 && fsc.start_node < fsc.nodes.length())
  // Start node must execute `listen`
  assert_eq(fsc.nodes[fsc.start_node].action, 0)
  let mermaid = fsc.to_mermaid(p)
  let dot = fsc.to_dot(p)
  assert_true(mermaid.contains("stateDiagram-v2"))
  assert_true(mermaid.contains("listen"))
  assert_true(dot.contains("digraph FSC"))
}
