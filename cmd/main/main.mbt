///|
fn fmt3(x : Double) -> String {
  let neg = x < 0.0
  let ax = if neg { -x } else { x }
  let scaled = (ax * 1000.0 + 0.5).to_int()
  let whole = scaled / 1000
  let frac = scaled % 1000
  let frac_str = if frac < 10 {
    "00\{frac}"
  } else if frac < 100 {
    "0\{frac}"
  } else {
    "\{frac}"
  }
  if neg && scaled > 0 {
    "-\{whole}.\{frac_str}"
  } else {
    "\{whole}.\{frac_str}"
  }
}

///|
fn main {
  println("==================================================================")
  println(
    "  MoonPOMDP — Pure-MoonBit MDP & POMDP Planning & Certifying Suite",
  )
  println("==================================================================")

  // 1. Classic MDP verification (Russell & Norvig 4x3 GridWorld)
  let gw = @model.gridworld_4x3_mdp()
  let (gw_sol, gw_cert) = @moonpomdp.solve_and_certify_mdp(gw)
  println(
    "\n[1] MDP: \{gw.name} (S=\{gw.num_states()}, A=\{gw.num_actions()}, gamma=\{gw.discount})",
  )
  println(
    "    Howard PI iterations: \{gw_sol.iterations} | V*(0,0) = \{fmt3(gw_sol.values[0])} | action(0,0) = \{gw.actions[gw_sol.policy[0]]}",
  )
  println(
    "    Certificate valid: \{gw_cert.valid} | Bellman residual = \{gw_cert.bellman_residual} | error bound <= \{gw_cert.value_error_bound}",
  )

  // 2. Full POMDP suite across all 4 classic benchmarks
  let presets = [
    ("tiger", @model.tiger()),
    ("machine", @model.machine_maintenance()),
    ("corridor", @model.corridor_localization()),
    ("sensor", @model.sensor_tracking()),
  ]
  println("\n[2] POMDP Multi-Solver Certified Sandwich Benchmarks")
  println(
    "    Model                 | Blind    | PBVI     | Perseus  | FIB      | QMDP     | Gap      | Cert",
  )
  println(
    "    ----------------------+----------+----------+----------+----------+----------+----------+------",
  )
  for i = 0; i < presets.length(); i = i + 1 {
    let (_, p) = presets[i]
    let res = @moonpomdp.analyze_pomdp(p)
    let cert_tag = if res.certificate.valid { "PASS" } else { "FAIL" }
    println(
      "    \{p.name} (S=\{p.num_states()},A=\{p.num_actions()},O=\{p.num_observations()}) | \{fmt3(res.blind.start_value)} | \{fmt3(res.pbvi.start_value)} | \{fmt3(res.perseus.start_value)} | \{fmt3(res.fib.start_value)} | \{fmt3(res.qmdp.start_value)} | \{fmt3(res.certificate.start_gap)} | \{cert_tag}",
    )
  }

  // 3. Detailed Tiger demonstration: Exact VI + Online POMCP + Monte-Carlo + FSC Mermaid
  let tiger = @model.tiger()
  let exact5 = @moonpomdp.solve_exact(tiger, horizon=5)
  let tiger_res = @moonpomdp.analyze_pomdp(tiger)
  let pomcp = @moonpomdp.plan_online(
    tiger,
    tiger.start_belief(),
    simulations=1500,
  )
  let mc = @certify.evaluate_policy_mc(
    tiger,
    tiger_res.pbvi.alpha_set,
    episodes=200,
    horizon=80,
    seed=2026UL,
  )
  println("\n[3] Deep Dive — Cassandra (1994) Tiger Problem")
  println(
    "    Exact Incremental Pruning (H=5): V_5(b0) = \{fmt3(exact5.start_value)} (\{exact5.alpha_set.len()} parsimonious vectors)",
  )
  println(
    "    PBVI Infinite-Horizon Lower:     V(b0)   = \{fmt3(tiger_res.pbvi.start_value)} (\{tiger_res.pbvi.alpha_set.len()} vectors, action=\{tiger.actions[tiger_res.pbvi.start_action]})",
  )
  println(
    "    Online Bellman-POMCP (1500 sim): Q(b0)   = \{fmt3(pomcp.estimated_value)} (action=\{tiger.actions[pomcp.best_action]}, nodes=\{pomcp.tree_nodes})",
  )
  println(
    "    Monte-Carlo Eval (200 eps):      mean    = \{fmt3(mc.mean_return)} +/- \{fmt3(mc.ci95_half_width)} (95% CI)",
  )
  println("\n[4] Extracted Finite-State Controller (Mermaid):")
  println(tiger_res.fsc.to_mermaid(tiger))
}
