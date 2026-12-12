///|
test "web bridge exports valid JSON across presets, solve, step_belief, and online POMCP" {
  let presets_str = @web.list_presets()
  assert_true(presets_str.contains("\"ok\":true"))
  assert_true(presets_str.contains("\"tiger\""))

  let tiger_src = @format.to_cassandra_string(@model.tiger())
  let solved = @web.solve_cassandra(tiger_src, "", 4)
  assert_true(solved.contains("\"ok\":true"))
  assert_true(solved.contains("\"valid\":true"))
  assert_true(solved.contains("<svg"))

  let stepped = @web.step_belief(tiger_src, "[0.5, 0.5]", 0, 0)
  assert_true(stepped.contains("\"ok\":true"))
  assert_true(stepped.contains("0.85"))

  let planned = @web.plan_online_pomcp(tiger_src, "[0.5, 0.5]", 500, 42)
  assert_true(planned.contains("\"ok\":true"))
  assert_true(planned.contains("\"best_action_name\":\"listen\""))

  let bad = @web.solve_cassandra("invalid syntax !!!", "", 3)
  assert_true(bad.contains("\"ok\":false"))
}
