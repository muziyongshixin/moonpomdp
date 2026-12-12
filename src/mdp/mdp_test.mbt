///|
fn approx_eq(a : Double, b : Double, tol~ : Double = 1.0e-7) -> Bool {
  let d = if a > b { a - b } else { b - a }
  d <= tol
}

///|
test "Tiger underlying MDP: VI and Howard PI agree with exact analytical 10/(1-0.95)=200" {
  let mdp = @model.tiger().to_mdp()
  let vi = @mdp.value_iteration(mdp, tol=1.0e-12)
  let pi = @mdp.policy_iteration(mdp)
  assert_true(vi.converged)
  assert_true(pi.converged)
  // Fully observable Tiger: always open the treasure door for +10 every step -> V* = 10 / 0.05 = 200.0
  assert_true(approx_eq(vi.values[0], 200.0, tol=1.0e-6))
  assert_true(approx_eq(vi.values[1], 200.0, tol=1.0e-6))
  assert_true(approx_eq(pi.values[0], 200.0, tol=1.0e-9))
  assert_true(approx_eq(pi.values[1], 200.0, tol=1.0e-9))
  assert_eq(pi.policy, [2, 1]) // tiger-left -> open-right (2), tiger-right -> open-left (1)
  assert_eq(vi.policy, pi.policy)
  assert_true(pi.bellman_residual < 1.0e-11)
}

///|
test "Russell & Norvig 4x3 GridWorld: synchronous VI, Gauss-Seidel VI, and PI all match" {
  let mdp = @model.gridworld_4x3_mdp(discount=0.99, step_cost=-0.04)
  let vi_gs = @mdp.value_iteration(mdp, tol=1.0e-12, gauss_seidel=true)
  let vi_sync = @mdp.value_iteration(mdp, tol=1.0e-12, gauss_seidel=false)
  let pi = @mdp.policy_iteration(mdp)
  assert_true(vi_gs.converged)
  assert_true(vi_sync.converged)
  assert_true(pi.converged)
  assert_true(pi.iterations <= 10)
  assert_true(vi_gs.iterations <= vi_sync.iterations)
  for s = 0; s < mdp.num_states(); s = s + 1 {
    assert_true(approx_eq(vi_gs.values[s], pi.values[s], tol=1.0e-7))
    assert_true(approx_eq(vi_sync.values[s], pi.values[s], tol=1.0e-7))
  }
  // Check start cell (0,0) heads north (0) and (2,2) heads east (1) toward goal (3,2)
  assert_eq(pi.policy[0], 0) // (0,0) -> north
  assert_eq(pi.policy[9], 1) // (2,2) -> east toward (3,2)
  assert_true(pi.values[0] > 0.65 && pi.values[0] < 0.75)
  assert_true(pi.bellman_residual < 1.0e-12)
}

///|
test "all POMDP underlying MDPs satisfy Bellman fixed point under PI" {
  let mdps = [
    @model.machine_maintenance().to_mdp(),
    @model.corridor_localization().to_mdp(),
    @model.sensor_tracking().to_mdp(),
  ]
  for i = 0; i < mdps.length(); i = i + 1 {
    let m = mdps[i]
    let pi = @mdp.policy_iteration(m)
    let vi = @mdp.value_iteration(m, tol=1.0e-11)
    assert_true(pi.converged)
    assert_true(pi.bellman_residual < 1.0e-10)
    for s = 0; s < m.num_states(); s = s + 1 {
      assert_true(approx_eq(pi.values[s], vi.values[s], tol=1.0e-7))
    }
  }
}
