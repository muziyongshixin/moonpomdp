///|
fn approx_eq(a : Double, b : Double, tol~ : Double = 1.0e-9) -> Bool {
  let d = if a > b { a - b } else { b - a }
  d <= tol
}

///|
test "parse canonical Cassandra tiger.pomdp matches built-in tiger exactly" {
  let src =
    #|# Classic Cassandra (1994) Tiger problem
    #|discount: 0.95
    #|values: reward
    #|states: tiger-left tiger-right
    #|actions: listen open-left open-right
    #|observations: tiger-left tiger-right
    #|start: uniform
    #|
    #|T: listen
    #|identity
    #|
    #|T: open-left
    #|uniform
    #|
    #|T: open-right
    #|uniform
    #|
    #|O: listen
    #|0.85 0.15
    #|0.15 0.85
    #|
    #|O: open-left
    #|uniform
    #|
    #|O: open-right
    #|uniform
    #|
    #|R: listen : * : * : * -1
    #|R: open-left : tiger-left : * : * -100
    #|R: open-left : tiger-right : * : * 10
    #|R: open-right : tiger-left : * : * 10
    #|R: open-right : tiger-right : * : * -100
  let parsed = @format.parse_cassandra(src, name="tiger")
  let builtin = @model.tiger()
  assert_eq(parsed.states, builtin.states)
  assert_eq(parsed.actions, builtin.actions)
  assert_eq(parsed.observations, builtin.observations)
  assert_true(approx_eq(parsed.discount, builtin.discount))
  for i = 0; i < builtin.transitions.length(); i = i + 1 {
    assert_true(approx_eq(parsed.transitions[i], builtin.transitions[i]))
  }
  for i = 0; i < builtin.observations_prob.length(); i = i + 1 {
    assert_true(
      approx_eq(parsed.observations_prob[i], builtin.observations_prob[i]),
    )
  }
  for i = 0; i < builtin.rewards.length(); i = i + 1 {
    assert_true(approx_eq(parsed.rewards[i], builtin.rewards[i]))
  }
}

///|
test "round-trip serialization preserves all built-in POMDP benchmarks" {
  let benchmarks = [
    @model.tiger(),
    @model.machine_maintenance(),
    @model.corridor_localization(),
    @model.sensor_tracking(),
  ]
  for b = 0; b < benchmarks.length(); b = b + 1 {
    let orig = benchmarks[b]
    let text = @format.to_cassandra_string(orig)
    let reparsed = @format.parse_cassandra(text, name=orig.name)
    assert_eq(reparsed.states, orig.states)
    assert_eq(reparsed.actions, orig.actions)
    assert_eq(reparsed.observations, orig.observations)
    assert_true(approx_eq(reparsed.discount, orig.discount))
    for i = 0; i < orig.start.length(); i = i + 1 {
      assert_true(approx_eq(reparsed.start[i], orig.start[i], tol=1.0e-7))
    }
    for i = 0; i < orig.transitions.length(); i = i + 1 {
      assert_true(
        approx_eq(reparsed.transitions[i], orig.transitions[i], tol=1.0e-7),
      )
    }
    for i = 0; i < orig.observations_prob.length(); i = i + 1 {
      assert_true(
        approx_eq(
          reparsed.observations_prob[i],
          orig.observations_prob[i],
          tol=1.0e-7,
        ),
      )
    }
    for i = 0; i < orig.rewards.length(); i = i + 1 {
      assert_true(approx_eq(reparsed.rewards[i], orig.rewards[i], tol=1.0e-7))
    }
  }
}

///|
test "parse cost mode, numeric state counts, start exclude, and wildcard rewards" {
  let src =
    #|discount: 0.9
    #|values: cost
    #|states: 3
    #|actions: 2
    #|observations: 2
    #|start exclude: s2
    #|T: *
    #|identity
    #|O: *
    #|uniform
    #|R: 0 : 0 : * : * 5.0
    #|R: 1 : * : * : * 2.5
  let p = @format.parse_cassandra(src)
  assert_eq(p.states, ["s0", "s1", "s2"])
  assert_true(approx_eq(p.start[0], 0.5))
  assert_true(approx_eq(p.start[1], 0.5))
  assert_true(approx_eq(p.start[2], 0.0))
  // Costs are negated to canonical rewards
  assert_true(approx_eq(p.reward(0, 0), -5.0))
  assert_true(approx_eq(p.reward(1, 0), 0.0))
  assert_true(approx_eq(p.reward(2, 1), -2.5))
}

///|
test "parser reports accurate line/column diagnostics on syntax and semantic errors" {
  let bad_syntax = "discount: 0.9\nstates: a b\n@invalid"
  let r1 = Ok(@format.parse_cassandra(bad_syntax)) catch { e => Err(e) }
  assert_true(r1 is Err(@format.UnexpectedChar({ line: 3, col: 1, }, '@')))

  let unknown_state =
    #|discount: 0.9
    #|states: s0 s1
    #|actions: a0
    #|observations: o0
    #|T: a0 : ghost : s0 1.0
  let r2 = Ok(@format.parse_cassandra(unknown_state)) catch { e => Err(e) }
  assert_true(r2 is Err(@format.UnknownSymbol(_, "state", "ghost")))
}
