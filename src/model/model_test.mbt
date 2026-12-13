///|
fn approx_eq(a : Double, b : Double, tol~ : Double = 1.0e-9) -> Bool {
  let d = if a > b { a - b } else { b - a }
  d <= tol
}

///|
test "all built-in benchmarks pass strict validation" {
  @model.tiger().validate()
  @model.machine_maintenance().validate()
  @model.corridor_localization().validate()
  @model.sensor_tracking().validate()
  @model.gridworld_4x3_mdp().validate()
}

///|
test "tiger exact Bayes belief update matches analytical formula" {
  let p = @model.tiger()
  let b0 = p.start_belief()
  assert_true(approx_eq(b0.entropy(), 1.0, tol=1.0e-9))
  // Listen and hear tiger-left (obs=0): P(tiger-left | hear-left) = 0.85
  guard p.update_belief(b0, 0, 0) is Some((b1, p_obs1)) else {
    fail("expected reachable observation")
  }
  assert_true(approx_eq(p_obs1, 0.5))
  assert_true(approx_eq(b1.get(0), 0.85))
  assert_true(approx_eq(b1.get(1), 0.15))
  assert_true(b1.entropy() < b0.entropy())
  // Listen again and hear tiger-left: 0.85^2 / (0.85^2 + 0.15^2) = 0.7225 / 0.745
  guard p.update_belief(b1, 0, 0) is Some((b2, p_obs2)) else {
    fail("expected reachable observation")
  }
  assert_true(approx_eq(p_obs2, 0.745))
  assert_true(approx_eq(b2.get(0), 0.7225 / 0.745))
  // Listen again and hear tiger-right cancels one left observation back to 0.85
  guard p.update_belief(b2, 0, 1) is Some((b3, _)) else {
    fail("expected reachable observation")
  }
  assert_true(approx_eq(b3.get(0), 0.85, tol=1.0e-9))
  // Opening a door resets belief back to [0.5, 0.5]
  guard p.update_belief(b2, 2, 0) is Some((b_reset, _)) else {
    fail("expected reset observation")
  }
  assert_true(approx_eq(b_reset.get(0), 0.5))
  assert_true(approx_eq(b_reset.get(1), 0.5))
}

///|
test "observation probabilities sum to 1 across all observations" {
  let models = [
    @model.tiger(),
    @model.machine_maintenance(),
    @model.corridor_localization(),
    @model.sensor_tracking(),
  ]
  for i = 0; i < models.length(); i = i + 1 {
    let m = models[i]
    let b = m.start_belief()
    for a = 0; a < m.num_actions(); a = a + 1 {
      let mut total = 0.0
      for o = 0; o < m.num_observations(); o = o + 1 {
        total = total + m.obs_prob(b, a, o)
      }
      assert_true(approx_eq(total, 1.0, tol=1.0e-9))
    }
  }
}

///|
test "validation rejects malformed distributions and duplicate names" {
  let bad_belief = Ok(@model.Belief::from_probs([0.3, 0.3])) catch {
    e => Err(e)
  }
  assert_true(bad_belief is Err(@model.DistributionNotNormalized(_, _)))
  let neg_belief = Ok(@model.Belief::from_probs([-0.2, 1.2])) catch {
    e => Err(e)
  }
  assert_true(neg_belief is Err(@model.NegativeProbability(_, _)))
  let dup_pomdp = Ok(
    @model.Pomdp::new(
      "dup",
      ["s0", "s0"],
      ["a0"],
      ["o0"],
      0.9,
      [0.5, 0.5],
      [1.0, 0.0, 0.0, 1.0],
      [1.0, 1.0],
      [0.0, 0.0],
    ),
  ) catch {
    e => Err(e)
  }
  assert_true(dup_pomdp is Err(@model.DuplicateName("state", "s0")))
  let bad_disc = Ok(
    @model.Pomdp::new(
      "bad-disc",
      ["s0"],
      ["a0"],
      ["o0"],
      1.5,
      [1.0],
      [1.0],
      [1.0],
      [0.0],
    ),
  ) catch {
    e => Err(e)
  }
  assert_true(bad_disc is Err(@model.InvalidDiscount(_)))
}

///|
test "SparsePomdp CSR belief updates and obs_prob match dense Pomdp to 1e-12" {
  let models = [
    @model.tiger(),
    @model.machine_maintenance(),
    @model.corridor_localization(),
    @model.sensor_tracking(),
  ]
  for i = 0; i < models.length(); i = i + 1 {
    let p = models[i]
    let sp = @model.SparsePomdp::from_pomdp(p)
    let stats = sp.stats()
    assert_true(stats.transition_nnz > 0)
    assert_true(stats.transition_density <= 1.0)
    assert_true(stats.fused_density <= 1.0)
    let b = p.start_belief()
    for a = 0; a < p.num_actions(); a = a + 1 {
      for o = 0; o < p.num_observations(); o = o + 1 {
        let dense = p.update_belief(b, a, o)
        let sparse = sp.update_belief(b, a, o)
        match (dense, sparse) {
          (Some((bd, pd)), Some((bs, ps))) => {
            assert_true(approx_eq(pd, ps, tol=1.0e-12))
            assert_true(bd.linf_distance(bs) <= 1.0e-12)
          }
          (None, None) => ()
          _ => fail("dense/sparse update_belief presence mismatch")
        }
        assert_true(
          approx_eq(p.obs_prob(b, a, o), sp.obs_prob(b, a, o), tol=1.0e-12),
        )
      }
    }
  }
}
