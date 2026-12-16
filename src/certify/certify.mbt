///|
/// Machine-checkable optimality certificate for a finite MDP solution.
#derive(Eq, Debug)
pub struct MdpCertificate {
  valid : Bool
  /// Bellman optimality residual `r = ||T V - V||_inf`.
  bellman_residual : Double
  /// Banach contraction bound `||V - V*||_inf <= r / (1 - gamma)`.
  value_error_bound : Double
  /// Policy suboptimality bound `||V* - V^pi||_inf <= (2 * gamma * r + delta) / (1 - gamma)`,
  /// where `delta = max_s (max_a Q_V(s, a) - Q_V(s, pi(s)))` is the greedy defect.
  policy_loss_bound : Double
  greedy_consistent : Bool
  reason : String
}

///|
/// Machine-checkable lower/upper sandwich bound certificate for POMDP solvers.
#derive(Eq, Debug)
pub struct PomdpCertificate {
  valid : Bool
  /// Global super-harmonicity violation of upper bound (`<= tol` proves `V*(b) <= V_upper(b)` for ALL `b in Delta(S)`).
  upper_superharmonic_violation : Double
  /// Sub-harmonicity violation of lower bound across witness/corner/probe beliefs (`<= tol` confirms `V_lower <= H V_lower`).
  lower_subharmonic_violation : Double
  /// Maximum ordering violation `max_b (V_lower(b) - V_upper(b))` across all probes.
  max_order_violation : Double
  start_lower : Double
  start_upper : Double
  start_gap : Double
  probes_checked : Int32
  reason : String
}

///|
/// Single step recorded during a simulated POMDP episode.
#derive(Eq, Debug)
pub struct TraceStep {
  step : Int32
  true_state : Int32
  action : Int32
  observation : Int32
  reward : Double
  belief_before : @model.Belief
  belief_after : @model.Belief
  entropy_before : Double
  entropy_after : Double
}

///|
/// Summary of deterministic Monte-Carlo policy evaluation.
#derive(Eq, Debug)
pub struct EvalStats {
  episodes : Int32
  horizon : Int32
  mean_return : Double
  std_dev : Double
  ci95_half_width : Double
  min_return : Double
  max_return : Double
}

///|
fn is_finite(x : Double) -> Bool {
  !(x.is_nan() || x.is_inf())
}

///|
fn is_valid_alpha_set(
  set : @alpha.AlphaSet,
  num_states : Int32,
  num_actions : Int32,
) -> Bool {
  let nv = set.len()
  if nv == 0 {
    return false
  }
  for i = 0; i < nv; i = i + 1 {
    let av = set.vectors[i]
    if av.action < 0 || av.action >= num_actions {
      return false
    }
    if av.values.length() != num_states {
      return false
    }
    for s = 0; s < num_states; s = s + 1 {
      if !is_finite(av.values[s]) {
        return false
      }
    }
  }
  true
}

///|
/// Independently verify an MDP solution `(V, pi)` using Banach contraction theory.
///
/// For any discounted MDP with `0 <= gamma < 1`, Bellman residual `r = ||T V - V||_inf`,
/// and greedy defect `delta = max_s (max_a Q_V(s, a) - Q_V(s, pi(s))) >= 0`:
/// - `||V - V*||_inf <= r / (1 - gamma)` (Banach fixed-point theorem),
/// - `||V* - V^pi||_inf <= (2 * gamma * r + delta) / (1 - gamma)` (Williams-Baird + delta-greedy bound).
///
/// `tol` sets the acceptance threshold on both `r <= tol` and `delta <= tol`.
/// Fails closed (`valid = false`) on invalid models, `gamma` outside `[0, 1)`,
/// negative/non-finite `tol`, non-finite solution values or bounds, or out-of-range actions.
pub fn verify_mdp(
  mdp : @model.Mdp,
  sol : @mdp.MdpSolution,
  tol~ : Double = 1.0e-6,
) -> MdpCertificate {
  let valid_model = try {
    mdp.validate()
    true
  } catch {
    _ => false
  }
  if !valid_model {
    return {
      valid: false,
      bellman_residual: 1.0e300,
      value_error_bound: 1.0e300,
      policy_loss_bound: 1.0e300,
      greedy_consistent: false,
      reason: "invalid MDP model",
    }
  }
  if !is_finite(tol) || tol < 0.0 {
    return {
      valid: false,
      bellman_residual: 1.0e300,
      value_error_bound: 1.0e300,
      policy_loss_bound: 1.0e300,
      greedy_consistent: false,
      reason: "tolerance must be finite and non-negative",
    }
  }
  let gamma = mdp.discount
  if !is_finite(gamma) || gamma < 0.0 || gamma >= 1.0 {
    return {
      valid: false,
      bellman_residual: 1.0e300,
      value_error_bound: 1.0e300,
      policy_loss_bound: 1.0e300,
      greedy_consistent: false,
      reason: "discount factor must satisfy 0 <= gamma < 1 for Banach contraction",
    }
  }
  let n = mdp.num_states()
  if sol.values.length() != n || sol.policy.length() != n {
    return {
      valid: false,
      bellman_residual: 1.0e300,
      value_error_bound: 1.0e300,
      policy_loss_bound: 1.0e300,
      greedy_consistent: false,
      reason: "solution vector dimension mismatch",
    }
  }
  for s = 0; s < n; s = s + 1 {
    if !is_finite(sol.values[s]) {
      return {
        valid: false,
        bellman_residual: 1.0e300,
        value_error_bound: 1.0e300,
        policy_loss_bound: 1.0e300,
        greedy_consistent: false,
        reason: "non-finite value in solution vector",
      }
    }
  }

  let res = @mdp.bellman_residual(mdp, sol.values)
  let one_minus_gamma = 1.0 - gamma
  let val_bound = res / one_minus_gamma

  // Compute Q_V(s, a) and exact greedy defect delta = max_s (max_a Q_V(s, a) - Q_V(s, pi(s)))
  let q = @mdp.compute_q_values(mdp, sol.values)
  let m = mdp.num_actions()
  let mut policy_in_range = true
  let mut q_all_finite = true
  let mut greedy_defect = 0.0
  for s = 0; s < n; s = s + 1 {
    let a_pol = sol.policy[s]
    if a_pol < 0 || a_pol >= m {
      policy_in_range = false
      break
    }
    let mut best_q = q[s]
    if !is_finite(best_q) {
      q_all_finite = false
      break
    }
    for a = 1; a < m; a = a + 1 {
      let qa = q[a * n + s]
      if !is_finite(qa) {
        q_all_finite = false
        break
      }
      if qa > best_q {
        best_q = qa
      }
    }
    if !q_all_finite {
      break
    }
    let q_pol = q[a_pol * n + s]
    let defect = best_q - q_pol
    if defect > greedy_defect {
      greedy_defect = defect
    }
  }

  let pol_bound = if policy_in_range && q_all_finite {
    (2.0 * gamma * res + greedy_defect) / one_minus_gamma
  } else {
    1.0e300
  }

  let finite_bounds = is_finite(res) &&
    is_finite(val_bound) &&
    is_finite(pol_bound) &&
    is_finite(greedy_defect) &&
    q_all_finite
  if !finite_bounds {
    return {
      valid: false,
      bellman_residual: if is_finite(res) {
        res
      } else {
        1.0e300
      },
      value_error_bound: if is_finite(val_bound) {
        val_bound
      } else {
        1.0e300
      },
      policy_loss_bound: if is_finite(pol_bound) {
        pol_bound
      } else {
        1.0e300
      },
      greedy_consistent: false,
      reason: "non-finite Bellman residual or error bound",
    }
  }

  let greedy_ok = policy_in_range && greedy_defect <= tol
  let ok = res <= tol && greedy_ok
  let reason = if ok {
    "certified optimal within Banach contraction bound"
  } else if !policy_in_range {
    "policy action index out of bounds"
  } else if !greedy_ok {
    "policy action is not greedy with respect to value vector"
  } else {
    "Bellman residual exceeds tolerance"
  }
  {
    valid: ok,
    bellman_residual: res,
    value_error_bound: val_bound,
    policy_loss_bound: pol_bound,
    greedy_consistent: greedy_ok,
    reason,
  }
}

///|
/// Check global super-harmonicity of an upper-bound alpha set (e.g., QMDP or FIB)
/// under the exact FIB Bellman operator:
///   `max_{a, s} [ R(s, a) + gamma * sum_o max_j sum_{s'} T(s'|s,a) O(o|s',a) alpha_j(s') - alpha_a(s) ]`
///
/// For action-indexed upper bounds (`alpha_a(s)` for each action `a`) on a discounted
/// POMDP (`0 <= gamma < 1`), checking
/// `R(s, a) + gamma * sum_o max_{j} sum_{s'} T(s'|s,a) O(o|s',a) alpha_j(s') <= alpha_a(s) + tol`
/// for every `(a, s)` rigorously proves `H V_upper <= V_upper + tol` GLOBALLY on the entire
/// continuous belief simplex `Delta(S)`.
pub fn upper_bound_superharmonic_violation(
  pomdp : @model.Pomdp,
  upper : @alpha.AlphaSet,
) -> Double {
  let n = pomdp.num_states()
  let m = pomdp.num_actions()
  let k = pomdp.num_observations()
  let gamma = pomdp.discount
  let nv = upper.len()
  if n == 0 || m == 0 || nv == 0 || !is_valid_alpha_set(upper, n, m) {
    return 1.0e300
  }

  // Map each action to its upper-bound alpha vector (if present)
  let mut max_viol = 0.0
  for a = 0; a < m; a = a + 1 {
    let mut action_vec : @alpha.AlphaVector? = None
    for i = 0; i < nv; i = i + 1 {
      if upper.vectors[i].action == a {
        action_vec = Some(upper.vectors[i])
        break
      }
    }
    match action_vec {
      None => return 1.0e300
      Some(av) =>
        for s = 0; s < n; s = s + 1 {
          let mut obs_sum = 0.0
          for o = 0; o < k; o = o + 1 {
            let mut best_j = 0.0
            for j = 0; j < nv; j = j + 1 {
              let mut val = 0.0
              for sp = 0; sp < n; sp = sp + 1 {
                let tp = pomdp.transition(s, a, sp)
                if tp == 0.0 {
                  continue
                }
                let op = pomdp.obs_prob_given_state(a, sp, o)
                if op != 0.0 {
                  val = val + tp * op * upper.vectors[j].values[sp]
                }
              }
              if !is_finite(val) {
                return 1.0e300
              }
              if j == 0 || val > best_j {
                best_j = val
              }
            }
            obs_sum = obs_sum + best_j
          }
          let backed = pomdp.reward(s, a) + gamma * obs_sum
          let viol = backed - av.values[s]
          if !is_finite(viol) {
            return 1.0e300
          }
          if viol > max_viol {
            max_viol = viol
          }
        }
    }
  }
  max_viol
}

///|
/// Independently certify a lower/upper POMDP value-function sandwich (`V_lower <= V* <= V_upper`).
///
/// Checks:
/// 1. Model validity (`0 <= gamma < 1`), finite non-negative `tol`, and finite well-formed alpha sets.
/// 2. **Global** super-harmonicity of `upper` (proves `H V_upper <= V_upper + tol` for ALL `b in Delta(S)`).
/// 3. Bellman sub-harmonicity `V_lower(b) <= (H V_lower)(b) + tol` across start belief,
///    all simplex corners, all LP witness beliefs of `lower`, and `num_probes` random simplex probes.
/// 4. Ordering `V_lower(b) <= V_upper(b) + tol` across all probes.
pub fn certify_sandwich(
  pomdp : @model.Pomdp,
  lower : @alpha.AlphaSet,
  upper : @alpha.AlphaSet,
  num_probes~ : Int32 = 64,
  tol~ : Double = 1.0e-3,
  seed~ : UInt64 = 9001UL,
) -> PomdpCertificate {
  let valid_model = try {
    pomdp.validate()
    true
  } catch {
    _ => false
  }
  if !valid_model || lower.len() == 0 || upper.len() == 0 {
    return {
      valid: false,
      upper_superharmonic_violation: 1.0e300,
      lower_subharmonic_violation: 1.0e300,
      max_order_violation: 1.0e300,
      start_lower: 0.0,
      start_upper: 0.0,
      start_gap: 0.0,
      probes_checked: 0,
      reason: "invalid POMDP model or empty alpha set",
    }
  }
  if !is_finite(tol) || tol < 0.0 {
    return {
      valid: false,
      upper_superharmonic_violation: 1.0e300,
      lower_subharmonic_violation: 1.0e300,
      max_order_violation: 1.0e300,
      start_lower: 0.0,
      start_upper: 0.0,
      start_gap: 0.0,
      probes_checked: 0,
      reason: "tolerance must be finite and non-negative",
    }
  }
  if !is_finite(pomdp.discount) || pomdp.discount < 0.0 || pomdp.discount >= 1.0 {
    return {
      valid: false,
      upper_superharmonic_violation: 1.0e300,
      lower_subharmonic_violation: 1.0e300,
      max_order_violation: 1.0e300,
      start_lower: 0.0,
      start_upper: 0.0,
      start_gap: 0.0,
      probes_checked: 0,
      reason: "discount factor must satisfy 0 <= gamma < 1",
    }
  }

  let n = pomdp.num_states()
  let m = pomdp.num_actions()
  if !is_valid_alpha_set(lower, n, m) || !is_valid_alpha_set(upper, n, m) {
    return {
      valid: false,
      upper_superharmonic_violation: 1.0e300,
      lower_subharmonic_violation: 1.0e300,
      max_order_violation: 1.0e300,
      start_lower: 0.0,
      start_upper: 0.0,
      start_gap: 0.0,
      probes_checked: 0,
      reason: "invalid alpha set dimensions, action index, or non-finite values",
    }
  }
  let upper_viol = upper_bound_superharmonic_violation(pomdp, upper)

  // Assemble probe belief set: start, simplex corners, LP witnesses of lower, plus Dirichlet-like probes
  let probes : Array[@model.Belief] = [pomdp.start_belief()]
  for s = 0; s < n; s = s + 1 {
    let probs = Array::make(n, 0.0)
    probs[s] = 1.0
    probes.push(@model.Belief::new_unchecked(probs))
  }
  let witnesses = @alpha.extract_witnesses(lower, tol=1.0e-8)
  for i = 0; i < witnesses.length(); i = i + 1 {
    let (_, w) = witnesses[i]
    probes.push(w.belief)
  }
  let rng = @solver.Rng::new(seed)
  for _p = 0; _p < num_probes; _p = _p + 1 {
    let raw = Array::make(n, 0.0)
    let mut sum = 0.0
    for s = 0; s < n; s = s + 1 {
      let x = rng.next_double() + 1.0e-6
      raw[s] = x
      sum = sum + x
    }
    for s = 0; s < n; s = s + 1 {
      raw[s] = raw[s] / sum
    }
    probes.push(@model.Belief::new_unchecked(raw))
  }

  let projs = @alpha.precompute_projections(pomdp, lower)
  let mut lower_viol = 0.0
  let mut order_viol = 0.0
  for i = 0; i < probes.length(); i = i + 1 {
    let b = probes[i]
    let v_low = lower.value(b)
    let v_up = upper.value(b)
    let backed = @alpha.point_backup_fast(pomdp, b, projs).eval(b)
    if !is_finite(v_low) || !is_finite(v_up) || !is_finite(backed) {
      return {
        valid: false,
        upper_superharmonic_violation: upper_viol,
        lower_subharmonic_violation: 1.0e300,
        max_order_violation: 1.0e300,
        start_lower: 0.0,
        start_upper: 0.0,
        start_gap: 0.0,
        probes_checked: i + 1,
        reason: "non-finite value encountered during sandwich verification",
      }
    }
    // Valid lower bound must satisfy V_lower(b) <= (H V_lower)(b) + tol
    let lv = v_low - backed
    if lv > lower_viol {
      lower_viol = lv
    }
    let ov = v_low - v_up
    if ov > order_viol {
      order_viol = ov
    }
  }

  let b0 = pomdp.start_belief()
  let start_lower = lower.value(b0)
  let start_upper = upper.value(b0)
  let start_gap = start_upper - start_lower

  let ok = is_finite(upper_viol) &&
    is_finite(lower_viol) &&
    is_finite(order_viol) &&
    upper_viol <= tol &&
    lower_viol <= tol &&
    order_viol <= tol
  let reason = if ok {
    "certified: global upper super-harmonicity, lower Bellman sub-harmonicity, and sandwich ordering hold"
  } else if !is_finite(upper_viol) || upper_viol > tol {
    "upper bound failed global super-harmonicity check"
  } else if !is_finite(lower_viol) || lower_viol > tol {
    "lower bound failed Bellman sub-harmonicity check (over-estimated value)"
  } else {
    "lower bound exceeded upper bound on probe belief"
  }
  {
    valid: ok,
    upper_superharmonic_violation: upper_viol,
    lower_subharmonic_violation: lower_viol,
    max_order_violation: order_viol,
    start_lower,
    start_upper,
    start_gap,
    probes_checked: probes.length(),
    reason,
  }
}

///|
fn sample_index(probs : Array[Double], rng : @solver.Rng) -> Int32 {
  rng.sample_categorical(probs)
}

///|
/// Run a single deterministic simulated episode following an `AlphaSet` policy
/// and return `(discounted_return, trace_steps)`.
pub fn simulate_episode(
  pomdp : @model.Pomdp,
  policy : @alpha.AlphaSet,
  horizon~ : Int32 = 40,
  seed~ : UInt64 = 1001UL,
) -> (Double, Array[TraceStep]) {
  let rng = @solver.Rng::new(seed)
  let n = pomdp.num_states()
  let k = pomdp.num_observations()
  let gamma = pomdp.discount
  let mut belief = pomdp.start_belief()
  let mut state = sample_index(belief.probs, rng)
  let mut total_return = 0.0
  let mut disc = 1.0
  let trace : Array[TraceStep] = []

  for step = 0; step < horizon; step = step + 1 {
    let action = policy.best_action(belief)
    let reward = pomdp.reward(state, action)
    total_return = total_return + disc * reward
    disc = disc * gamma

    // Sample next state s' ~ T(. | s, a)
    let t_row = Array::make(n, 0.0)
    for sp = 0; sp < n; sp = sp + 1 {
      t_row[sp] = pomdp.transition(state, action, sp)
    }
    let next_state = sample_index(t_row, rng)

    // Sample observation o ~ O(. | s', a)
    let o_row = Array::make(k, 0.0)
    for o = 0; o < k; o = o + 1 {
      o_row[o] = pomdp.obs_prob_given_state(action, next_state, o)
    }
    let obs = sample_index(o_row, rng)

    let next_belief = match pomdp.update_belief(belief, action, obs) {
      Some((nb, _)) => nb
      None => pomdp.start_belief()
    }
    trace.push({
      step,
      true_state: state,
      action,
      observation: obs,
      reward,
      belief_before: belief,
      belief_after: next_belief,
      entropy_before: belief.entropy(),
      entropy_after: next_belief.entropy(),
    })
    state = next_state
    belief = next_belief
  }
  (total_return, trace)
}

///|
/// Deterministic Monte-Carlo evaluation of an `AlphaSet` policy across `episodes` episodes.
pub fn evaluate_policy_mc(
  pomdp : @model.Pomdp,
  policy : @alpha.AlphaSet,
  episodes~ : Int32 = 200,
  horizon~ : Int32 = 80,
  seed~ : UInt64 = 2026UL,
) -> EvalStats {
  let returns : Array[Double] = []
  let mut sum = 0.0
  let mut min_r = 1.0e300
  let mut max_r = -1.0e300
  let master_rng = @solver.Rng::new(seed)
  for _ep = 0; _ep < episodes; _ep = _ep + 1 {
    let ep_seed = master_rng.next_u64()
    let (ret, _) = simulate_episode(pomdp, policy, horizon~, seed=ep_seed)
    returns.push(ret)
    sum = sum + ret
    if ret < min_r {
      min_r = ret
    }
    if ret > max_r {
      max_r = ret
    }
  }
  let n_f = episodes.to_double()
  let mean = sum / n_f
  let mut sq = 0.0
  for i = 0; i < episodes; i = i + 1 {
    let d = returns[i] - mean
    sq = sq + d * d
  }
  let variance = if episodes > 1 {
    sq / (episodes - 1).to_double()
  } else {
    0.0
  }
  let std_dev = variance.sqrt()
  let ci95 = 1.96 * std_dev / n_f.sqrt()
  {
    episodes,
    horizon,
    mean_return: mean,
    std_dev,
    ci95_half_width: ci95,
    min_return: min_r,
    max_return: max_r,
  }
}
