///|
test "SVG renderers produce valid well-formed markup for PWLC, Belief bars, and FSC" {
  let p = @model.tiger()
  let pbvi = @solver.solve_pbvi(
    p,
    max_beliefs=32,
    expansion_rounds=4,
    backups_per_round=40,
  )
  let fib = @solver.solve_fib(p)
  let fsc = @solver.extract_fsc(p, pbvi.alpha_set)

  let pwlc_svg = @viz.render_pwlc_2d_svg(
    p,
    pbvi.alpha_set,
    upper_set=Some(fib.alpha_set),
    current_belief=Some(p.start_belief()),
  )
  assert_true(pwlc_svg.has_prefix("<svg"))
  assert_true(pwlc_svg.has_suffix("</svg>"))
  assert_true(pwlc_svg.contains("PWLC Value Function"))
  assert_true(pwlc_svg.contains("listen"))

  let belief_svg = @viz.render_belief_bars_svg(p, p.start_belief())
  assert_true(belief_svg.has_prefix("<svg"))
  assert_true(belief_svg.contains("H(b) = 1.00 bits"))

  let fsc_svg = @viz.render_fsc_svg(p, fsc)
  assert_true(fsc_svg.has_prefix("<svg"))
  assert_true(fsc_svg.contains("Finite-State Controller"))
}
