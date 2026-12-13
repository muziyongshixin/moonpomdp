///|
/// Complete multi-solver analysis bundle for a POMDP instance.
#derive(Eq, Debug)
pub struct FullAnalysis {
  pomdp : @model.Pomdp
  blind : @solver.AlphaSolution
  pbvi : @solver.AlphaSolution
  perseus : @solver.AlphaSolution
  fib : @solver.AlphaSolution
  qmdp : @solver.AlphaSolution
  certificate : @certify.PomdpCertificate
  fsc : @solver.FiniteStateController
}

///|
/// Parse a Cassandra `.pomdp` specification into a validated `@model.Pomdp`.
pub fn parse_pomdp(
  source : String,
  name~ : String = "custom",
) -> @model.Pomdp raise @format.ParseError {
  @format.parse_cassandra(source, name~)
}

///|
/// Serialize a `@model.Pomdp` into canonical Cassandra `.pomdp` format.
pub fn to_pomdp_string(pomdp : @model.Pomdp) -> String {
  @format.to_cassandra_string(pomdp)
}

///|
/// Run the full offline analysis suite (Blind, PBVI, Perseus, FIB, QMDP),
/// independently certify the tighter lower/upper sandwich bound, and extract
/// a Finite-State Controller from the best lower-bound solution.
pub fn analyze_pomdp(
  pomdp : @model.Pomdp,
  max_beliefs~ : Int32 = 48,
  expansion_rounds~ : Int32 = 4,
  backups_per_round~ : Int32 = 50,
) -> FullAnalysis {
  let blind = @solver.solve_blind(pomdp)
  let pbvi = @solver.solve_pbvi(
    pomdp,
    max_beliefs~,
    expansion_rounds~,
    backups_per_round~,
  )
  let perseus = @solver.solve_perseus(
    pomdp,
    num_beliefs=max_beliefs,
    max_iters=120,
  )
  let fib = @solver.solve_fib(pomdp)
  let qmdp = @solver.solve_qmdp(pomdp)

  let best_lower = if pbvi.start_value >= perseus.start_value {
    pbvi
  } else {
    perseus
  }
  let certificate = @certify.certify_sandwich(
    pomdp,
    best_lower.alpha_set,
    fib.alpha_set,
  )
  let fsc = @solver.extract_fsc(pomdp, best_lower.alpha_set)
  { pomdp, blind, pbvi, perseus, fib, qmdp, certificate, fsc, }
}

///|
/// Convenience preset lookup by slug: `"tiger"`, `"machine"`, `"corridor"`, `"sensor"`, `"shuttle"`, or `"maze4x3"`.
pub fn preset_pomdp(slug : String) -> @model.Pomdp? {
  match slug {
    "tiger" => Some(@model.tiger())
    "machine" | "machine-maintenance" => Some(@model.machine_maintenance())
    "corridor" | "corridor-localization" => Some(@model.corridor_localization())
    "sensor" | "sensor-tracking" => Some(@model.sensor_tracking())
    "shuttle" => Some(@model.shuttle())
    "maze4x3" | "maze-4x3" | "4x3" => Some(@model.maze_4x3())
    _ => None
  }
}

///|
/// Solve the classic Russell & Norvig 4x3 GridWorld MDP and independently verify its certificate.
pub fn solve_and_certify_mdp(
  mdp : @model.Mdp,
) -> (@mdp.MdpSolution, @certify.MdpCertificate) {
  let sol = @mdp.policy_iteration(mdp)
  let cert = @certify.verify_mdp(mdp, sol)
  (sol, cert)
}

///|
/// Render a 2D PWLC value-function SVG for a 2-state POMDP analysis.
pub fn render_analysis_pwlc_svg(
  analysis : FullAnalysis,
  belief~ : @model.Belief? = None,
) -> String {
  let b = match belief {
    Some(x) => x
    None => analysis.pomdp.start_belief()
  }
  @viz.render_pwlc_2d_svg(
    analysis.pomdp,
    analysis.pbvi.alpha_set,
    upper_set=Some(analysis.fib.alpha_set),
    current_belief=Some(b),
  )
}

///|
/// Re-export exact finite-horizon Incremental Pruning solver for root consumers.
pub fn solve_exact(
  pomdp : @model.Pomdp,
  horizon~ : Int32 = 5,
) -> @solver.AlphaSolution {
  @solver.solve_exact_vi(pomdp, horizon~, init_zero=true)
}

///|
/// Re-export SARSOP gap-guided belief-tree solver (returns lower-bound alpha set + tightened sawtooth upper bound).
pub fn solve_sarsop(
  pomdp : @model.Pomdp,
  max_trials~ : Int32 = 80,
  max_depth~ : Int32 = 16,
  target_gap~ : Double = 0.05,
) -> @solver.SarsopResult {
  @solver.solve_sarsop_detailed(pomdp, max_trials~, max_depth~, target_gap~)
}

///|
/// Re-export online Bellman-Backup POMCP planner for root consumers.
pub fn plan_online(
  pomdp : @model.Pomdp,
  belief : @model.Belief,
  simulations~ : Int32 = 2000,
) -> @solver.PomcpPlan {
  @solver.plan_pomcp(pomdp, belief, simulations~)
}

///|
/// Re-export AlphaSet type alias helper via direct evaluation.
pub fn evaluate_alpha(
  set : @alpha.AlphaSet,
  belief : @model.Belief,
) -> (Double, Int32) {
  let (v, a, _) = set.evaluate(belief)
  (v, a)
}
