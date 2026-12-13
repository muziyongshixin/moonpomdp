///|
fn solver_summary_json(
  pomdp : @model.Pomdp,
  sol : @solver.AlphaSolution,
) -> Json {
  let obj : Map[String, Json] = Map([])
  obj["algorithm"] = Json::string(sol.algorithm)
  obj["start_value"] = Json::number(sol.start_value)
  obj["start_action"] = Json::number(sol.start_action.to_double())
  obj["start_action_name"] = Json::string(pomdp.actions[sol.start_action])
  obj["num_vectors"] = Json::number(sol.alpha_set.len().to_double())
  obj["iterations"] = Json::number(sol.iterations.to_double())
  obj["converged"] = Json::boolean(sol.converged)
  obj["num_beliefs"] = Json::number(sol.num_beliefs.to_double())
  Json::object(obj)
}

///|
/// Export a `FullAnalysis` (with optional `SarsopResult`) as a versioned JSON
/// certification report (`schema: "moonpomdp-report-v1"`), including CSR sparsity
/// statistics, solver bounds, sandwich certificate status, and FSC Mermaid/DOT exports.
pub fn format_analysis_json(
  analysis : FullAnalysis,
  sarsop~ : @solver.SarsopResult? = None,
) -> String {
  let p = analysis.pomdp
  let sp_stats = @model.SparsePomdp::from_pomdp(p).stats()

  let sparse_obj : Map[String, Json] = Map([])
  sparse_obj["transition_nnz"] = Json::number(
    sp_stats.transition_nnz.to_double(),
  )
  sparse_obj["transition_total"] = Json::number(
    sp_stats.transition_total.to_double(),
  )
  sparse_obj["transition_density"] = Json::number(sp_stats.transition_density)
  sparse_obj["fused_nnz"] = Json::number(sp_stats.fused_nnz.to_double())
  sparse_obj["fused_total"] = Json::number(sp_stats.fused_total.to_double())
  sparse_obj["fused_density"] = Json::number(sp_stats.fused_density)

  let model_obj : Map[String, Json] = Map([])
  model_obj["name"] = Json::string(p.name)
  model_obj["states"] = Json::number(p.num_states().to_double())
  model_obj["actions"] = Json::number(p.num_actions().to_double())
  model_obj["observations"] = Json::number(p.num_observations().to_double())
  model_obj["discount"] = Json::number(p.discount)
  model_obj["sparse"] = Json::object(sparse_obj)

  let solvers_obj : Map[String, Json] = Map([])
  solvers_obj["blind"] = solver_summary_json(p, analysis.blind)
  solvers_obj["pbvi"] = solver_summary_json(p, analysis.pbvi)
  solvers_obj["perseus"] = solver_summary_json(p, analysis.perseus)
  solvers_obj["fib"] = solver_summary_json(p, analysis.fib)
  solvers_obj["qmdp"] = solver_summary_json(p, analysis.qmdp)
  match sarsop {
    Some(sr) => {
      let s_obj : Map[String, Json] = Map([])
      s_obj["algorithm"] = Json::string(sr.solution.algorithm)
      s_obj["start_value"] = Json::number(sr.solution.start_value)
      s_obj["upper_bound"] = Json::number(sr.upper_bound)
      s_obj["gap"] = Json::number(sr.gap)
      s_obj["trials"] = Json::number(sr.trials.to_double())
      s_obj["sawtooth_points"] = Json::number(sr.sawtooth_points.to_double())
      s_obj["start_action_name"] = Json::string(
        p.actions[sr.solution.start_action],
      )
      s_obj["num_vectors"] = Json::number(
        sr.solution.alpha_set.len().to_double(),
      )
      solvers_obj["sarsop"] = Json::object(s_obj)
    }
    None => ()
  }

  let cert_obj : Map[String, Json] = Map([])
  cert_obj["valid"] = Json::boolean(analysis.certificate.valid)
  cert_obj["start_lower"] = Json::number(analysis.certificate.start_lower)
  cert_obj["start_upper"] = Json::number(analysis.certificate.start_upper)
  cert_obj["start_gap"] = Json::number(analysis.certificate.start_gap)

  let fsc_obj : Map[String, Json] = Map([])
  fsc_obj["num_nodes"] = Json::number(analysis.fsc.nodes.length().to_double())
  fsc_obj["mermaid"] = Json::string(analysis.fsc.to_mermaid(p))
  fsc_obj["dot"] = Json::string(analysis.fsc.to_dot(p))

  let root : Map[String, Json] = Map([])
  root["schema"] = Json::string("moonpomdp-report-v1")
  root["model"] = Json::object(model_obj)
  root["solvers"] = Json::object(solvers_obj)
  root["certificate"] = Json::object(cert_obj)
  root["fsc"] = Json::object(fsc_obj)
  Json::object(root).stringify()
}

///|
/// Format a `FullAnalysis` (with optional `SarsopResult`) as a concise Markdown
/// report suitable for CLI logs, CI artifacts, or documentation tables.
pub fn format_analysis_markdown(
  analysis : FullAnalysis,
  sarsop~ : @solver.SarsopResult? = None,
) -> String {
  let p = analysis.pomdp
  let sp = @model.SparsePomdp::from_pomdp(p).stats()
  let buf = StringBuilder()
  buf.write_string("# MoonPOMDP Report: \{p.name}\n\n")
  buf.write_string(
    "- Dimensions: S=\{p.num_states()}, A=\{p.num_actions()}, O=\{p.num_observations()}, gamma=\{p.discount}\n",
  )
  buf.write_string(
    "- CSR Sparsity: transitions \{sp.transition_nnz}/\{sp.transition_total}, fused \{sp.fused_nnz}/\{sp.fused_total}\n",
  )
  buf.write_string(
    "- Sandwich Certificate: valid=\{analysis.certificate.valid}, gap=\{analysis.certificate.start_gap}\n\n",
  )
  buf.write_string("| Solver | V(b0) | Action | Vectors |\n")
  buf.write_string("|---|---:|---|---:|\n")
  let rows = [
    analysis.blind,
    analysis.pbvi,
    analysis.perseus,
    analysis.fib,
    analysis.qmdp,
  ]
  for i = 0; i < rows.length(); i = i + 1 {
    let r = rows[i]
    buf.write_string(
      "| \{r.algorithm} | \{r.start_value} | \{p.actions[r.start_action]} | \{r.alpha_set.len()} |\n",
    )
  }
  match sarsop {
    Some(sr) =>
      buf.write_string(
        "| SARSOP (L / U) | \{sr.solution.start_value} / \{sr.upper_bound} (gap=\{sr.gap}) | \{p.actions[sr.solution.start_action]} | \{sr.solution.alpha_set.len()} |\n",
      )
    None => ()
  }
  buf.write_string("\n```mermaid\n")
  buf.write_string(analysis.fsc.to_mermaid(p))
  buf.write_string("```\n")
  buf.to_string()
}
