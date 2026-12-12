///|
fn xml_escape(s : String) -> String {
  let buf = StringBuilder()
  let chars = s.to_array()
  for i = 0; i < chars.length(); i = i + 1 {
    match chars[i] {
      '&' => buf.write_string("&amp;")
      '<' => buf.write_string("&lt;")
      '>' => buf.write_string("&gt;")
      '"' => buf.write_string("&quot;")
      '\'' => buf.write_string("&apos;")
      c => buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
fn fmt2(x : Double) -> String {
  let neg = x < 0.0
  let ax = if neg { -x } else { x }
  let scaled = (ax * 100.0 + 0.5).to_int()
  let whole = scaled / 100
  let frac = scaled % 100
  let frac_str = if frac < 10 { "0\{frac}" } else { "\{frac}" }
  if neg && scaled > 0 {
    "-\{whole}.\{frac_str}"
  } else {
    "\{whole}.\{frac_str}"
  }
}

///|
fn action_color(action : Int32) -> String {
  let palette = [
    "#38bdf8", "#f43f5e", "#10b981", "#f59e0b", "#a855f7", "#06b6d4", "#ec4899",
    "#84cc16",
  ]
  palette[action % palette.length()]
}

///|
/// Render a 2-state POMDP's Piecewise-Linear Convex (PWLC) Value Function `V(b)`
/// over `b(s_0) in [0, 1]` as a self-contained SVG graphic.
///
/// Plots every alpha-vector hyperplane, highlights the action-colored upper envelope,
/// optionally overlays an upper bound (e.g. FIB), and marks `current_belief`.
pub fn render_pwlc_2d_svg(
  pomdp : @model.Pomdp,
  alpha_set : @alpha.AlphaSet,
  upper_set~ : @alpha.AlphaSet? = None,
  current_belief~ : @model.Belief? = None,
  width~ : Int32 = 680,
  height~ : Int32 = 360,
) -> String {
  let w = width.to_double()
  let h = height.to_double()
  let pad_l = 64.0
  let pad_r = 24.0
  let pad_t = 42.0
  let pad_b = 58.0
  let plot_w = w - pad_l - pad_r
  let plot_h = h - pad_t - pad_b

  if pomdp.num_states() != 2 || alpha_set.len() == 0 {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \{width} \{height}\"><rect width=\"100%\" height=\"100%\" rx=\"12\" fill=\"#0f172a\"/><text x=\"\{width / 2}\" y=\"\{height / 2}\" text-anchor=\"middle\" fill=\"#94a3b8\" font-family=\"system-ui,sans-serif\" font-size=\"14\">2D PWLC curve requires a 2-state POMDP (current S=\{pomdp.num_states()})</text></svg>"
  }

  // Sample envelope across 100 grid points to compute crisp Y range
  let samples = 100
  let mut y_min = 1.0e300
  let mut y_max = -1.0e300
  for i = 0; i <= samples; i = i + 1 {
    let p0 = i.to_double() / samples.to_double()
    let b = @model.Belief::new_unchecked([p0, 1.0 - p0])
    let v = alpha_set.value(b)
    if v < y_min {
      y_min = v
    }
    if v > y_max {
      y_max = v
    }
    match upper_set {
      Some(u) => {
        let vu = u.value(b)
        if vu > y_max {
          y_max = vu
        }
        if vu < y_min {
          y_min = vu
        }
      }
      None => ()
    }
  }
  let span = if y_max - y_min < 1.0 { 1.0 } else { y_max - y_min }
  y_min = y_min - span * 0.14
  y_max = y_max + span * 0.14

  fn sx(p0 : Double) -> Double {
    pad_l + p0 * plot_w
  }

  fn sy(v : Double) -> Double {
    let clamped = if v < y_min { y_min } else if v > y_max { y_max } else { v }
    pad_t + (1.0 - (clamped - y_min) / (y_max - y_min)) * plot_h
  }

  let buf = StringBuilder()
  buf.write_string(
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \{width} \{height}\" width=\"100%\" role=\"img\" aria-label=\"PWLC Value Function\">\n",
  )
  buf.write_string(
    "  <rect width=\"\{width}\" height=\"\{height}\" rx=\"12\" fill=\"#0b1120\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n",
  )
  buf.write_string(
    "  <text x=\"\{fmt2(pad_l)}\" y=\"24\" fill=\"#e2e8f0\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"13\" font-weight=\"600\">PWLC Value Function V(b) — \{xml_escape(pomdp.name)} (\{alpha_set.len()} alpha-vectors)</text>\n",
  )

  // Grid lines and Y ticks
  for t = 0; t <= 4; t = t + 1 {
    let frac = t.to_double() / 4.0
    let yv = y_min + frac * (y_max - y_min)
    let py = sy(yv)
    buf.write_string(
      "  <line x1=\"\{fmt2(pad_l)}\" y1=\"\{fmt2(py)}\" x2=\"\{fmt2(pad_l + plot_w)}\" y2=\"\{fmt2(py)}\" stroke=\"#1e293b\" stroke-width=\"1\"/>\n",
    )
    buf.write_string(
      "  <text x=\"\{fmt2(pad_l - 8.0)}\" y=\"\{fmt2(py + 4.0)}\" text-anchor=\"end\" fill=\"#94a3b8\" font-family=\"ui-monospace,monospace\" font-size=\"11\">\{fmt2(yv)}</text>\n",
    )
  }

  // X ticks
  for t = 0; t <= 4; t = t + 1 {
    let p0 = t.to_double() / 4.0
    let px = sx(p0)
    buf.write_string(
      "  <line x1=\"\{fmt2(px)}\" y1=\"\{fmt2(pad_t)}\" x2=\"\{fmt2(px)}\" y2=\"\{fmt2(pad_t + plot_h)}\" stroke=\"#1e293b\" stroke-width=\"1\"/>\n",
    )
    buf.write_string(
      "  <text x=\"\{fmt2(px)}\" y=\"\{fmt2(pad_t + plot_h + 18.0)}\" text-anchor=\"middle\" fill=\"#94a3b8\" font-family=\"ui-monospace,monospace\" font-size=\"11\">\{fmt2(p0)}</text>\n",
    )
  }
  buf.write_string(
    "  <text x=\"\{fmt2(pad_l + plot_w / 2.0)}\" y=\"\{fmt2(pad_t + plot_h + 36.0)}\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"11\">Belief P(\{xml_escape(pomdp.states[0])})</text>\n",
  )

  // Clip path for hyperplanes
  buf.write_string(
    "  <defs><clipPath id=\"pwlc-clip\"><rect x=\"\{fmt2(pad_l)}\" y=\"\{fmt2(pad_t)}\" width=\"\{fmt2(plot_w)}\" height=\"\{fmt2(plot_h)}\"/></clipPath></defs>\n",
  )
  buf.write_string("  <g clip-path=\"url(#pwlc-clip)\">\n")

  // Draw individual alpha-vector hyperplanes subtly
  for i = 0; i < alpha_set.len(); i = i + 1 {
    let av = alpha_set.vectors[i]
    let y0 = pad_t + (1.0 - (av.values[1] - y_min) / (y_max - y_min)) * plot_h
    let y1 = pad_t + (1.0 - (av.values[0] - y_min) / (y_max - y_min)) * plot_h
    let col = action_color(av.action)
    buf.write_string(
      "    <line x1=\"\{fmt2(sx(0.0))}\" y1=\"\{fmt2(y0)}\" x2=\"\{fmt2(sx(1.0))}\" y2=\"\{fmt2(y1)}\" stroke=\"\{col}\" stroke-opacity=\"0.28\" stroke-width=\"1.2\" stroke-dasharray=\"4 4\"/>\n",
    )
  }

  // Optional upper-bound curve (FIB / QMDP)
  match upper_set {
    Some(u) => {
      let pts = StringBuilder()
      for i = 0; i <= samples; i = i + 1 {
        let p0 = i.to_double() / samples.to_double()
        let b = @model.Belief::new_unchecked([p0, 1.0 - p0])
        if i > 0 {
          pts.write_char(' ')
        }
        pts.write_string("\{fmt2(sx(p0))},\{fmt2(sy(u.value(b)))}")
      }
      buf.write_string(
        "    <polyline fill=\"none\" stroke=\"#94a3b8\" stroke-opacity=\"0.75\" stroke-width=\"1.8\" stroke-dasharray=\"6 3\" points=\"\{pts.to_string()}\"/>\n",
      )
    }
    None => ()
  }

  // Bold upper envelope colored by winning action
  let env_n = 200
  let mut prev_x = sx(0.0)
  let b_start = @model.Belief::new_unchecked([0.0, 1.0])
  let (v0, a0, _) = alpha_set.evaluate(b_start)
  let mut prev_y = sy(v0)
  let mut prev_a = a0
  for i = 1; i <= env_n; i = i + 1 {
    let p0 = i.to_double() / env_n.to_double()
    let b = @model.Belief::new_unchecked([p0, 1.0 - p0])
    let (v, a, _) = alpha_set.evaluate(b)
    let cx = sx(p0)
    let cy = sy(v)
    let col = action_color(a)
    buf.write_string(
      "    <line x1=\"\{fmt2(prev_x)}\" y1=\"\{fmt2(prev_y)}\" x2=\"\{fmt2(cx)}\" y2=\"\{fmt2(cy)}\" stroke=\"\{col}\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n",
    )
    if a != prev_a {
      buf.write_string(
        "    <circle cx=\"\{fmt2(cx)}\" cy=\"\{fmt2(cy)}\" r=\"3.2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n",
      )
    }
    prev_x = cx
    prev_y = cy
    prev_a = a
  }

  // Optional current belief marker
  match current_belief {
    Some(cb) => {
      let p0 = cb.get(0)
      let (v, a, _) = alpha_set.evaluate(cb)
      let cx = sx(p0)
      let cy = sy(v)
      let col = action_color(a)
      buf.write_string(
        "    <line x1=\"\{fmt2(cx)}\" y1=\"\{fmt2(pad_t)}\" x2=\"\{fmt2(cx)}\" y2=\"\{fmt2(pad_t + plot_h)}\" stroke=\"#f8fafc\" stroke-opacity=\"0.5\" stroke-width=\"1.2\" stroke-dasharray=\"3 3\"/>\n",
      )
      buf.write_string(
        "    <circle cx=\"\{fmt2(cx)}\" cy=\"\{fmt2(cy)}\" r=\"6\" fill=\"\{col}\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n",
      )
    }
    None => ()
  }
  buf.write_string("  </g>\n")

  // Legend along bottom
  let mut lx = pad_l
  let ly = h - 10.0
  for a = 0; a < pomdp.num_actions(); a = a + 1 {
    let col = action_color(a)
    let label = xml_escape(pomdp.actions[a])
    buf.write_string(
      "  <rect x=\"\{fmt2(lx)}\" y=\"\{fmt2(ly - 9.0)}\" width=\"10\" height=\"10\" rx=\"2\" fill=\"\{col}\"/>\n",
    )
    buf.write_string(
      "  <text x=\"\{fmt2(lx + 15.0)}\" y=\"\{fmt2(ly)}\" fill=\"#cbd5e1\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"11\">\{label}</text>\n",
    )
    lx = lx + 115.0
  }
  buf.write_string("</svg>")
  buf.to_string()
}

///|
/// Render a belief probability distribution bar chart + Shannon entropy gauge for ANY S-state POMDP.
pub fn render_belief_bars_svg(
  pomdp : @model.Pomdp,
  belief : @model.Belief,
  width~ : Int32 = 460,
  height~ : Int32 = 0,
) -> String {
  let n = pomdp.num_states()
  let row_h = 30
  let computed_h = if height > 0 { height } else { 58 + n * row_h }
  let pad_l = 128.0
  let pad_r = 68.0
  let bar_max = width.to_double() - pad_l - pad_r
  let h_bits = belief.entropy()

  let buf = StringBuilder()
  buf.write_string(
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \{width} \{computed_h}\" width=\"100%\" role=\"img\" aria-label=\"Belief Distribution\">\n",
  )
  buf.write_string(
    "  <rect width=\"\{width}\" height=\"\{computed_h}\" rx=\"12\" fill=\"#0b1120\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n",
  )
  buf.write_string(
    "  <text x=\"16\" y=\"25\" fill=\"#e2e8f0\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"13\" font-weight=\"600\">Belief Distribution b(s)</text>\n",
  )
  buf.write_string(
    "  <text x=\"\{width - 16}\" y=\"25\" text-anchor=\"end\" fill=\"#38bdf8\" font-family=\"ui-monospace,monospace\" font-size=\"11\">H(b) = \{fmt2(h_bits)} bits</text>\n",
  )

  for s = 0; s < n; s = s + 1 {
    let y = 44.0 + (s * row_h).to_double()
    let p = belief.get(s)
    let bw = p * bar_max
    let col = action_color(s)
    buf.write_string(
      "  <text x=\"\{fmt2(pad_l - 10.0)}\" y=\"\{fmt2(y + 13.0)}\" text-anchor=\"end\" fill=\"#cbd5e1\" font-family=\"ui-monospace,monospace\" font-size=\"11\">\{xml_escape(pomdp.states[s])}</text>\n",
    )
    buf.write_string(
      "  <rect x=\"\{fmt2(pad_l)}\" y=\"\{fmt2(y)}\" width=\"\{fmt2(bar_max)}\" height=\"18\" rx=\"4\" fill=\"#1e293b\"/>\n",
    )
    buf.write_string(
      "  <rect x=\"\{fmt2(pad_l)}\" y=\"\{fmt2(y)}\" width=\"\{fmt2(bw)}\" height=\"18\" rx=\"4\" fill=\"\{col}\"/>\n",
    )
    buf.write_string(
      "  <text x=\"\{fmt2(pad_l + bar_max + 8.0)}\" y=\"\{fmt2(y + 13.0)}\" fill=\"#f8fafc\" font-family=\"ui-monospace,monospace\" font-size=\"11\">\{fmt2(p * 100.0)}%</text>\n",
    )
  }
  buf.write_string("</svg>")
  buf.to_string()
}

///|
/// Render a circular Finite-State Controller (Policy Graph) SVG diagram.
pub fn render_fsc_svg(
  pomdp : @model.Pomdp,
  fsc : @solver.FiniteStateController,
  width~ : Int32 = 520,
  height~ : Int32 = 340,
) -> String {
  let k = fsc.nodes.length()
  let cx = width.to_double() / 2.0
  let cy = height.to_double() / 2.0 + 12.0
  let radius = if k <= 1 {
    0.0
  } else {
    let min_dim = if width < height { width } else { height }
    min_dim.to_double() * 0.34
  }
  let xs = Array::make(k, cx)
  let ys = Array::make(k, cy)
  for i = 0; i < k; i = i + 1 {
    let ang = -@math.PI / 2.0 + 2.0 * @math.PI * i.to_double() / k.to_double()
    xs[i] = cx + radius * @math.cos(ang)
    ys[i] = cy + radius * @math.sin(ang)
  }

  let buf = StringBuilder()
  buf.write_string(
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \{width} \{height}\" width=\"100%\" role=\"img\" aria-label=\"Finite State Controller\">\n",
  )
  buf.write_string(
    "  <defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#64748b\"/></marker></defs>\n",
  )
  buf.write_string(
    "  <rect width=\"\{width}\" height=\"\{height}\" rx=\"12\" fill=\"#0b1120\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n",
  )
  buf.write_string(
    "  <text x=\"16\" y=\"24\" fill=\"#e2e8f0\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"13\" font-weight=\"600\">Finite-State Controller (\{k} nodes, start=#\{fsc.start_node})</text>\n",
  )

  // Edges
  let node_r = 24.0
  for i = 0; i < k; i = i + 1 {
    let node = fsc.nodes[i]
    for o = 0; o < node.next_node.length(); o = o + 1 {
      let dst = node.next_node[o]
      let x1 = xs[i]
      let y1 = ys[i]
      let x2 = xs[dst]
      let y2 = ys[dst]
      if i == dst {
        // Self loop
        buf.write_string(
          "  <circle cx=\"\{fmt2(x1)}\" cy=\"\{fmt2(y1 - node_r - 10.0)}\" r=\"10\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.3\"/>\n",
        )
      } else {
        let dx = x2 - x1
        let dy = y2 - y1
        let dist = (dx * dx + dy * dy).sqrt()
        if dist > 1.0 {
          let ux = dx / dist
          let uy = dy / dist
          // Slight quadratic curve offset so bidirectional edges separate cleanly
          let mx = (x1 + x2) / 2.0 - uy * 18.0
          let my = (y1 + y2) / 2.0 + ux * 18.0
          let sx = x1 + ux * node_r
          let sy = y1 + uy * node_r
          let ex = x2 - ux * (node_r + 3.0)
          let ey = y2 - uy * (node_r + 3.0)
          buf.write_string(
            "  <path d=\"M \{fmt2(sx)} \{fmt2(sy)} Q \{fmt2(mx)} \{fmt2(my)} \{fmt2(ex)} \{fmt2(ey)}\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.3\" marker-end=\"url(#arrow)\"/>\n",
          )
          buf.write_string(
            "  <text x=\"\{fmt2(mx)}\" y=\"\{fmt2(my - 3.0)}\" text-anchor=\"middle\" fill=\"#94a3b8\" font-family=\"ui-monospace,monospace\" font-size=\"9\">\{xml_escape(pomdp.observations[o])}</text>\n",
          )
        }
      }
    }
  }

  // Nodes
  for i = 0; i < k; i = i + 1 {
    let node = fsc.nodes[i]
    let col = action_color(node.action)
    let stroke_col = if i == fsc.start_node { "#ffffff" } else { col }
    let stroke_w = if i == fsc.start_node { "2.8" } else { "1.6" }
    buf.write_string(
      "  <circle cx=\"\{fmt2(xs[i])}\" cy=\"\{fmt2(ys[i])}\" r=\"\{fmt2(node_r)}\" fill=\"#0f172a\" stroke=\"\{stroke_col}\" stroke-width=\"\{stroke_w}\"/>\n",
    )
    buf.write_string(
      "  <text x=\"\{fmt2(xs[i])}\" y=\"\{fmt2(ys[i] - 2.0)}\" text-anchor=\"middle\" fill=\"\{col}\" font-family=\"ui-monospace,monospace\" font-size=\"10\" font-weight=\"700\">#\{i}</text>\n",
    )
    buf.write_string(
      "  <text x=\"\{fmt2(xs[i])}\" y=\"\{fmt2(ys[i] + 10.0)}\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"9\">\{xml_escape(node.action_name)}</text>\n",
    )
  }
  buf.write_string("</svg>")
  buf.to_string()
}
