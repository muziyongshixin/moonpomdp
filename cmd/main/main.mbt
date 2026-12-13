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

  // 2. Full POMDP suite across all 6 classic benchmarks (including sparse 8-state Shuttle & 11-state 4x3 Maze)
  let presets = [
    ("tiger", @model.tiger()),
    ("machine", @model.machine_maintenance()),
    ("corridor", @model.corridor_localization()),
    ("sensor", @model.sensor_tracking()),
    ("shuttle", @model.shuttle()),
    ("maze4x3", @model.maze_4x3()),
  ]
  println(
    "\n[2] POMDP Multi-Solver Certified Sandwich & CSR Sparsity Benchmarks",
  )
  println(
    "    Model                      | T-nnz   | Blind   | PBVI    | SARSOP L/U        | FIB     | Cert",
  )
  println(
    "    ---------------------------+---------+---------+---------+-------------------+---------+-----",
  )
  for i = 0; i < presets.length(); i = i + 1 {
    let (_, p) = presets[i]
    let sp = @model.SparsePomdp::from_pomdp(p).stats()
    let max_b = if p.num_states() >= 8 { 24 } else { 48 }
    let res = @moonpomdp.analyze_pomdp(
      p,
      max_beliefs=max_b,
      expansion_rounds=3,
      backups_per_round=30,
    )
    let sr = @moonpomdp.solve_sarsop(
      p,
      max_trials=if p.num_states() >= 8 { 24 } else { 80 },
      max_depth=if p.num_states() >= 8 { 10 } else { 14 },
    )
    let cert_tag = if res.certificate.valid { "PASS" } else { "FAIL" }
    println(
      "    \{p.name} (S=\{p.num_states()},A=\{p.num_actions()},O=\{p.num_observations()}) | \{sp.transition_nnz}/\{sp.transition_total} | \{fmt3(res.blind.start_value)} | \{fmt3(res.pbvi.start_value)} | \{fmt3(sr.solution.start_value)}/\{fmt3(sr.upper_bound)} | \{fmt3(res.fib.start_value)} | \{cert_tag}",
    )
  }

  // 3. Detailed Tiger demonstration: Exact VI + SARSOP + Online POMCP + Monte-Carlo + JSON Report + FSC Mermaid
  let tiger = @model.tiger()
  let exact5 = @moonpomdp.solve_exact(tiger, horizon=5)
  let tiger_res = @moonpomdp.analyze_pomdp(tiger)
  let tiger_sarsop = @moonpomdp.solve_sarsop(
    tiger,
    max_trials=100,
    max_depth=16,
  )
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
    "    SARSOP Sawtooth Sandwich:        [L, U]  = [\{fmt3(tiger_sarsop.solution.start_value)}, \{fmt3(tiger_sarsop.upper_bound)}] (gap=\{fmt3(tiger_sarsop.gap)}, trials=\{tiger_sarsop.trials})",
  )
  println(
    "    Online Bellman-POMCP (1500 sim): Q(b0)   = \{fmt3(pomcp.estimated_value)} (action=\{tiger.actions[pomcp.best_action]}, nodes=\{pomcp.tree_nodes})",
  )
  println(
    "    Monte-Carlo Eval (200 eps):      mean    = \{fmt3(mc.mean_return)} +/- \{fmt3(mc.ci95_half_width)} (95% CI)",
  )
  let report_json = @moonpomdp.format_analysis_json(
    tiger_res,
    sarsop=Some(tiger_sarsop),
  )
  println(
    "    JSON Certificate Report:         \{report_json.length()} bytes (schema=moonpomdp-report-v1)",
  )
  println("\n[4] Extracted Finite-State Controller (Mermaid):")
  println(tiger_res.fsc.to_mermaid(tiger))
}
