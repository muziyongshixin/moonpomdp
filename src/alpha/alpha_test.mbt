///|
fn approx_eq(a : Double, b : Double, tol~ : Double = 1.0e-6) -> Bool {
  let d = if a > b { a - b } else { b - a }
  d <= tol
}

///|
test "LP witness pruner eliminates convex-combination-dominated vector that pointwise misses" {
  // v0 = [10, 0], v1 = [0, 10], v2 = [4.5, 4.5] (convexly dominated by 0.5*v0 + 0.5*v1 = [5, 5])
  // v3 = [6, 6] (strictly undominated at b = [0.5, 0.5] with margin 1.0!)
  let v0 = @alpha.AlphaVector::new(0, [10.0, 0.0])
  let v1 = @alpha.AlphaVector::new(1, [0.0, 10.0])
  let v2 = @alpha.AlphaVector::new(2, [4.5, 4.5])
  let v3 = @alpha.AlphaVector::new(2, [6.0, 6.0])

  // Pointwise pruning CANNOT remove v2 because neither v0 nor v1 dominates v2 alone
  let pw = @alpha.prune_pointwise([v0, v1, v2])
  assert_eq(pw.length(), 3)

  // Exact LP pruning removes v2 completely
  let lp1 = @alpha.prune_lp([v0, v1, v2])
  assert_eq(lp1.length(), 2)

  // v3 IS strictly useful at b=[0.5, 0.5] with margin 1.0
  guard @alpha.find_witness(v3, [v0, v1]) is Some(w) else {
    fail("expected witness for v3")
  }
  assert_true(approx_eq(w.margin, 1.0, tol=1.0e-6))
  assert_true(approx_eq(w.belief.get(0), 0.5, tol=1.0e-6))
  assert_true(approx_eq(w.belief.get(1), 0.5, tol=1.0e-6))

  let lp2 = @alpha.prune_lp([v0, v1, v2, v3])
  assert_eq(lp2.length(), 3)
}

///|
test "LP witness pruner works in 3D belief simplex" {
  let v0 = @alpha.AlphaVector::new(0, [10.0, 0.0, 0.0])
  let v1 = @alpha.AlphaVector::new(1, [0.0, 10.0, 0.0])
  let v2 = @alpha.AlphaVector::new(2, [0.0, 0.0, 10.0])
  // Strictly dominated interior vector: [3, 3, 3] < max(10*b0, 10*b1, 10*b2) >= 10/3 = 3.3333
  let dom = @alpha.AlphaVector::new(0, [3.0, 3.0, 3.0])
  // Strictly undominated interior vector: [4, 4, 4] beats all corners at b=[1/3,1/3,1/3] by 2/3
  let undom = @alpha.AlphaVector::new(0, [4.0, 4.0, 4.0])

  assert_true(@alpha.find_witness(dom, [v0, v1, v2]) is None)
  guard @alpha.find_witness(undom, [v0, v1, v2]) is Some(w) else {
    fail("expected 3D witness")
  }
  assert_true(approx_eq(w.margin, 2.0 / 3.0, tol=1.0e-6))
  assert_true(approx_eq(w.belief.get(0), 1.0 / 3.0, tol=1.0e-5))
  assert_true(approx_eq(w.belief.get(1), 1.0 / 3.0, tol=1.0e-5))
  assert_true(approx_eq(w.belief.get(2), 1.0 / 3.0, tol=1.0e-5))

  let pruned = @alpha.prune_lp([v0, v1, v2, dom, undom])
  assert_eq(pruned.length(), 4)
}

///|
test "point_backup reproduces exact Tiger horizon-1 and horizon-2 optimal alpha vectors" {
  let p = @model.tiger(discount=0.95, accuracy=0.85)
  // Horizon 0: single zero vector
  let g0 = @alpha.AlphaSet::new([@alpha.AlphaVector::new(0, [0.0, 0.0])])
  let b_mid = p.start_belief()
  // Horizon 1 at b=[0.5, 0.5]: best action is listen -> [-1, -1]
  let a1_mid = @alpha.point_backup(p, b_mid, g0)
  assert_eq(a1_mid.action, 0)
  assert_true(approx_eq(a1_mid.values[0], -1.0))
  assert_true(approx_eq(a1_mid.values[1], -1.0))
  // Horizon 1 at b=[1, 0]: open-right -> [10, -100]
  let b_left = @model.Belief::point(2, 0)
  let a1_left = @alpha.point_backup(p, b_left, g0)
  assert_eq(a1_left.action, 2)
  assert_true(approx_eq(a1_left.values[0], 10.0))
  assert_true(approx_eq(a1_left.values[1], -100.0))
  // Horizon 1 at b=[0, 1]: open-left -> [-100, 10]
  let b_right = @model.Belief::point(2, 1)
  let a1_right = @alpha.point_backup(p, b_right, g0)
  assert_eq(a1_right.action, 1)
  assert_true(approx_eq(a1_right.values[0], -100.0))
  assert_true(approx_eq(a1_right.values[1], 10.0))

  // Horizon 2 at b=[0.5, 0.5]: listen and pick open-right on hear-left, open-left on hear-right
  // Exact value: -1 + 0.95 * (0.85 * 10 + 0.15 * (-100)) = -1 + 0.95 * (-6.5)?
  // No! At b=[0.85, 0.15], open-right gives 0.85*10 + 0.15*(-100) = -6.5 < -1 (listen)!
  // So for H=2 at b=[0.5,0.5], optimal is listen -> listen = -1 + 0.95*(-1) = -1.95!
  let g1 = @alpha.AlphaSet::new([a1_mid, a1_left, a1_right])
  let a2_mid = @alpha.point_backup(p, b_mid, g1)
  assert_eq(a2_mid.action, 0)
  assert_true(approx_eq(a2_mid.eval(b_mid), -1.95, tol=1.0e-6))
}

///|
test "sparse CSR back_project and point_backup match dense exact kernels to 1e-12" {
  let models = [
    @model.tiger(),
    @model.machine_maintenance(),
    @model.corridor_localization(),
    @model.sensor_tracking(),
  ]
  for i = 0; i < models.length(); i = i + 1 {
    let p = models[i]
    let sp = @model.SparsePomdp::from_pomdp(p)
    let n = p.num_states()
    let v0 = Array::make(n, 0.0)
    let v1 = Array::make(n, 0.0)
    for s = 0; s < n; s = s + 1 {
      v0[s] = (s + 1).to_double() * 2.5 - 3.0
      v1[s] = -s.to_double() * 1.25 + 4.0
    }
    let gamma_set = @alpha.AlphaSet::new([
      @alpha.AlphaVector::new(0, v0),
      @alpha.AlphaVector::new(1, v1),
    ])
    for a = 0; a < p.num_actions(); a = a + 1 {
      for o = 0; o < p.num_observations(); o = o + 1 {
        let d = @alpha.back_project(p, a, o, gamma_set.vectors[0])
        let s = @alpha.back_project_sparse(sp, a, o, gamma_set.vectors[0])
        for st = 0; st < n; st = st + 1 {
          assert_true(approx_eq(d[st], s[st], tol=1.0e-12))
        }
      }
    }
    let b = p.start_belief()
    let dense_b = @alpha.point_backup(p, b, gamma_set)
    let sparse_b = @alpha.point_backup_sparse(sp, b, gamma_set)
    assert_eq(dense_b.action, sparse_b.action)
    assert_true(dense_b.linf_diff(sparse_b) <= 1.0e-12)
  }
}
