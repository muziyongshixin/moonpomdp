///|
fn json_err(message : String) -> String {
  let obj : Map[String, Json] = Map([])
  obj["ok"] = Json::boolean(false)
  obj["error"] = Json::string(message)
  Json::object(obj).stringify()
}

///|
fn str_array_json(arr : Array[String]) -> Json {
  let out : Array[Json] = []
  for i = 0; i < arr.length(); i = i + 1 {
    out.push(Json::string(arr[i]))
  }
  Json::array(out)
}

///|
fn num_array_json(arr : Array[Double]) -> Json {
  let out : Array[Json] = []
  for i = 0; i < arr.length(); i = i + 1 {
    out.push(Json::number(arr[i]))
  }
  Json::array(out)
}

///|
fn int_array_json(arr : Array[Int32]) -> Json {
  let out : Array[Json] = []
  for i = 0; i < arr.length(); i = i + 1 {
    out.push(Json::number(arr[i].to_double()))
  }
  Json::array(out)
}

///|
fn parse_belief_override(
  pomdp : @model.Pomdp,
  belief_json : String,
) -> @model.Belief {
  if belief_json == "" {
    return pomdp.start_belief()
  }
  let parsed = Some(@json.parse(belief_json)) catch { _ => None }
  match parsed {
    Some(Array(arr)) =>
      if arr.length() == pomdp.num_states() {
        let probs : Array[Double] = []
        for i = 0; i < arr.length(); i = i + 1 {
          match arr[i] {
            Number(v, ..) => probs.push(v)
            _ => return pomdp.start_belief()
          }
        }
        @model.Belief::from_probs(probs) catch {
          _ => pomdp.start_belief()
        }
      } else {
        pomdp.start_belief()
      }
    _ => pomdp.start_belief()
  }
}

///|
fn alpha_solution_json(
  pomdp : @model.Pomdp,
  sol : @solver.AlphaSolution,
  belief : @model.Belief,
) -> Json {
  let (cur_v, cur_a, cur_idx) = sol.alpha_set.evaluate(belief)
  let vecs_json : Array[Json] = []
  for i = 0; i < sol.alpha_set.len(); i = i + 1 {
    let av = sol.alpha_set.vectors[i]
    let m : Map[String, Json] = Map([])
    m["action"] = Json::number(av.action.to_double())
    m["action_name"] = Json::string(pomdp.actions[av.action])
    m["values"] = num_array_json(av.values)
    vecs_json.push(Json::object(m))
  }
  let obj : Map[String, Json] = Map([])
  obj["algorithm"] = Json::string(sol.algorithm)
  obj["start_value"] = Json::number(sol.start_value)
  obj["start_action"] = Json::number(sol.start_action.to_double())
  obj["start_action_name"] = Json::string(pomdp.actions[sol.start_action])
  obj["belief_value"] = Json::number(cur_v)
  obj["belief_action"] = Json::number(cur_a.to_double())
  obj["belief_action_name"] = Json::string(pomdp.actions[cur_a])
  obj["winning_vector_idx"] = Json::number(cur_idx.to_double())
  obj["num_vectors"] = Json::number(sol.alpha_set.len().to_double())
  obj["iterations"] = Json::number(sol.iterations.to_double())
  obj["converged"] = Json::boolean(sol.converged)
  obj["num_beliefs"] = Json::number(sol.num_beliefs.to_double())
  obj["vectors"] = Json::array(vecs_json)
  Json::object(obj)
}

///|
/// List built-in POMDP benchmark presets together with canonical Cassandra `.pomdp` source text.
#export_name("list_presets")
pub fn list_presets() -> String {
  let items : Array[(String, String, String, @model.Pomdp)] = [
    (
      "tiger",
      "Cassandra Tiger (1994)",
      "Classic 2-state active-sensing benchmark: listen (85% accuracy, -1) vs open doors (+10 / -100). Analytical V*(b0) = 19.37.",
      @model.tiger(),
    ),
    (
      "machine",
      "Predictive Machine Maintenance",
      "3-state industrial reliability POMDP: balance operating profit (+12/+5), noisy sensors, active inspection (-2), and overhaul (-12).",
      @model.machine_maintenance(),
    ),
    (
      "corridor",
      "4-Cell Active Localization Corridor",
      "Uncertain 4-cell robot corridor: actively navigate to a wall landmark to collapse belief entropy before claiming target c2.",
      @model.corridor_localization(),
    ),
    (
      "sensor",
      "Active Sensor Target Tracking",
      "4-quadrant moving target: choose northern/southern radar pings vs high-stakes capture under lateral drift.",
      @model.sensor_tracking(),
    ),
    (
      "shuttle",
      "Chrisman Space Shuttle (8-State)",
      "Classic 8-state orbital cargo docking POMDP between LRV and MRV stations with sparse transitions and noisy attitude sensors.",
      @model.shuttle(),
    ),
    (
      "maze4x3",
      "Russell & Norvig 4x3 Maze (11-State)",
      "Classic 11-state partially observable 4x3 stochastic maze with noisy wall-configuration sensors, +1 goal, and -1 pit.",
      @model.maze_4x3(),
    ),
  ]
  let arr : Array[Json] = []
  for i = 0; i < items.length(); i = i + 1 {
    let (id, title, summary, p) = items[i]
    let m : Map[String, Json] = Map([])
    m["id"] = Json::string(id)
    m["title"] = Json::string(title)
    m["summary"] = Json::string(summary)
    m["states"] = Json::number(p.num_states().to_double())
    m["actions"] = Json::number(p.num_actions().to_double())
    m["observations"] = Json::number(p.num_observations().to_double())
    m["discount"] = Json::number(p.discount)
    m["cassandra"] = Json::string(@format.to_cassandra_string(p))
    arr.push(Json::object(m))
  }
  let root : Map[String, Json] = Map([])
  root["ok"] = Json::boolean(true)
  root["presets"] = Json::array(arr)
  Json::object(root).stringify()
}

///|
/// Parse a Cassandra `.pomdp` source, run Blind / PBVI / Perseus / FIB / QMDP (+ Exact VI on small models),
/// independently verify the lower/upper sandwich certificate, extract a Finite-State Controller,
/// evaluate via deterministic Monte-Carlo, and render pure-MoonBit SVGs.
#export_name("solve_cassandra")
pub fn solve_cassandra(
  source : String,
  belief_json : String,
  exact_horizon : Int32,
) -> String {
  let pomdp = @format.parse_cassandra(source, name="studio-model") catch {
    e => return json_err(Show::to_string(e))
  }
  let belief = parse_belief_override(pomdp, belief_json)

  let blind = @solver.solve_blind(pomdp)
  let pbvi = @solver.solve_pbvi(
    pomdp,
    max_beliefs=40,
    expansion_rounds=4,
    backups_per_round=45,
  )
  let perseus = @solver.solve_perseus(pomdp, num_beliefs=50, max_iters=100)
  let fib = @solver.solve_fib(pomdp)
  let qmdp = @solver.solve_qmdp(pomdp)

  let best_lower = if pbvi.start_value >= perseus.start_value {
    pbvi
  } else {
    perseus
  }
  let cert = @certify.certify_sandwich(
    pomdp,
    best_lower.alpha_set,
    fib.alpha_set,
  )
  let fsc = @solver.extract_fsc(pomdp, best_lower.alpha_set)
  let mc = @certify.evaluate_policy_mc(
    pomdp,
    best_lower.alpha_set,
    episodes=100,
    horizon=60,
    seed=2026UL,
  )

  let exact_json : Json = if exact_horizon > 0 &&
    pomdp.num_states() <= 4 &&
    pomdp.num_observations() <= 3 {
    let clamped_h = if exact_horizon > 5 { 5 } else { exact_horizon }
    let ex = @solver.solve_exact_vi(
      pomdp,
      horizon=clamped_h,
      init_zero=true,
      max_vectors=96,
    )
    alpha_solution_json(pomdp, ex, belief)
  } else {
    Json::null()
  }

  let pwlc_svg = @viz.render_pwlc_2d_svg(
    pomdp,
    best_lower.alpha_set,
    upper_set=Some(fib.alpha_set),
    current_belief=Some(belief),
  )
  let belief_svg = @viz.render_belief_bars_svg(pomdp, belief)
  let fsc_svg = @viz.render_fsc_svg(pomdp, fsc)

  let cert_map : Map[String, Json] = Map([])
  cert_map["valid"] = Json::boolean(cert.valid)
  cert_map["upper_superharmonic_violation"] = Json::number(
    cert.upper_superharmonic_violation,
  )
  cert_map["lower_subharmonic_violation"] = Json::number(
    cert.lower_subharmonic_violation,
  )
  cert_map["max_order_violation"] = Json::number(cert.max_order_violation)
  cert_map["start_lower"] = Json::number(cert.start_lower)
  cert_map["start_upper"] = Json::number(cert.start_upper)
  cert_map["start_gap"] = Json::number(cert.start_gap)
  cert_map["probes_checked"] = Json::number(cert.probes_checked.to_double())
  cert_map["reason"] = Json::string(cert.reason)

  let mc_map : Map[String, Json] = Map([])
  mc_map["episodes"] = Json::number(mc.episodes.to_double())
  mc_map["horizon"] = Json::number(mc.horizon.to_double())
  mc_map["mean_return"] = Json::number(mc.mean_return)
  mc_map["std_dev"] = Json::number(mc.std_dev)
  mc_map["ci95_half_width"] = Json::number(mc.ci95_half_width)

  let model_map : Map[String, Json] = Map([])
  model_map["states"] = str_array_json(pomdp.states)
  model_map["actions"] = str_array_json(pomdp.actions)
  model_map["observations"] = str_array_json(pomdp.observations)
  model_map["discount"] = Json::number(pomdp.discount)
  model_map["start"] = num_array_json(pomdp.start)

  let solvers_map : Map[String, Json] = Map([])
  solvers_map["blind"] = alpha_solution_json(pomdp, blind, belief)
  solvers_map["pbvi"] = alpha_solution_json(pomdp, pbvi, belief)
  solvers_map["perseus"] = alpha_solution_json(pomdp, perseus, belief)
  solvers_map["fib"] = alpha_solution_json(pomdp, fib, belief)
  solvers_map["qmdp"] = alpha_solution_json(pomdp, qmdp, belief)
  solvers_map["exact"] = exact_json

  let root : Map[String, Json] = Map([])
  root["ok"] = Json::boolean(true)
  root["model"] = Json::object(model_map)
  root["belief"] = num_array_json(belief.probs)
  root["belief_entropy"] = Json::number(belief.entropy())
  root["solvers"] = Json::object(solvers_map)
  root["certificate"] = Json::object(cert_map)
  root["mc"] = Json::object(mc_map)
  root["fsc_mermaid"] = Json::string(fsc.to_mermaid(pomdp))
  root["fsc_dot"] = Json::string(fsc.to_dot(pomdp))
  root["fsc_nodes"] = Json::number(fsc.nodes.length().to_double())
  root["pwlc_svg"] = Json::string(pwlc_svg)
  root["belief_svg"] = Json::string(belief_svg)
  root["fsc_svg"] = Json::string(fsc_svg)
  Json::object(root).stringify()
}

///|
/// Execute one exact Bayesian belief update step `(belief, action_idx, obs_idx) -> next_belief`
/// and return observation likelihood, immediate expected reward, entropy change, and updated SVG.
#export_name("step_belief")
pub fn step_belief(
  source : String,
  belief_json : String,
  action_idx : Int32,
  obs_idx : Int32,
) -> String {
  let pomdp = @format.parse_cassandra(source, name="studio-model") catch {
    e => return json_err(Show::to_string(e))
  }
  if action_idx < 0 || action_idx >= pomdp.num_actions() {
    return json_err("action index out of bounds")
  }
  if obs_idx < 0 || obs_idx >= pomdp.num_observations() {
    return json_err("observation index out of bounds")
  }
  let belief = parse_belief_override(pomdp, belief_json)
  let exp_r = pomdp.expected_reward(belief, action_idx)
  match pomdp.update_belief(belief, action_idx, obs_idx) {
    None =>
      json_err(
        "observation '\{pomdp.observations[obs_idx]}' has zero probability under current belief and action '\{pomdp.actions[action_idx]}'",
      )
    Some((next_b, obs_prob)) => {
      let root : Map[String, Json] = Map([])
      root["ok"] = Json::boolean(true)
      root["action_name"] = Json::string(pomdp.actions[action_idx])
      root["obs_name"] = Json::string(pomdp.observations[obs_idx])
      root["obs_prob"] = Json::number(obs_prob)
      root["expected_reward"] = Json::number(exp_r)
      root["entropy_before"] = Json::number(belief.entropy())
      root["entropy_after"] = Json::number(next_b.entropy())
      root["next_belief"] = num_array_json(next_b.probs)
      root["belief_svg"] = Json::string(
        @viz.render_belief_bars_svg(pomdp, next_b),
      )
      Json::object(root).stringify()
    }
  }
}

///|
/// Run online Bellman-Backup POMCP directly from the current belief and return action Q-values & visits.
#export_name("plan_online_pomcp")
pub fn plan_online_pomcp(
  source : String,
  belief_json : String,
  simulations : Int32,
  seed : Int32,
) -> String {
  let pomdp = @format.parse_cassandra(source, name="studio-model") catch {
    e => return json_err(Show::to_string(e))
  }
  let belief = parse_belief_override(pomdp, belief_json)
  let sims = if simulations < 50 {
    50
  } else if simulations > 8000 {
    8000
  } else {
    simulations
  }
  let plan = @solver.plan_pomcp(
    pomdp,
    belief,
    simulations=sims,
    max_depth=15,
    seed=seed.to_uint64() + 1UL,
  )
  let root : Map[String, Json] = Map([])
  root["ok"] = Json::boolean(true)
  root["best_action"] = Json::number(plan.best_action.to_double())
  root["best_action_name"] = Json::string(pomdp.actions[plan.best_action])
  root["estimated_value"] = Json::number(plan.estimated_value)
  root["action_names"] = str_array_json(pomdp.actions)
  root["action_values"] = num_array_json(plan.action_values)
  root["action_visits"] = int_array_json(plan.action_visits)
  root["total_simulations"] = Json::number(plan.total_simulations.to_double())
  root["tree_nodes"] = Json::number(plan.tree_nodes.to_double())
  Json::object(root).stringify()
}
