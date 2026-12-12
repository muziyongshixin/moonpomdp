///|
/// Errors raised when constructing or validating an MDP, POMDP, or Belief.
#derive(Eq, Debug)
pub(all) suberror ValidationError {
  EmptyStates
  EmptyActions
  EmptyObservations
  InvalidDiscount(Double)
  DimensionMismatch(String)
  NegativeProbability(String, Double)
  DistributionNotNormalized(String, Double)
  NonFiniteValue(String)
  DuplicateName(String, String)
  OutOfRange(String, Int32)
}

///|
pub impl Show for ValidationError with fn output(self, logger) {
  match self {
    EmptyStates => logger.write_string("model must contain at least one state")
    EmptyActions =>
      logger.write_string("model must contain at least one action")
    EmptyObservations =>
      logger.write_string("model must contain at least one observation")
    InvalidDiscount(g) =>
      logger.write_string("discount factor must lie in [0, 1], got \{g}")
    DimensionMismatch(msg) => logger.write_string("dimension mismatch: \{msg}")
    NegativeProbability(ctx, p) =>
      logger.write_string("negative probability \{p} at \{ctx}")
    DistributionNotNormalized(ctx, sum) =>
      logger.write_string("distribution at \{ctx} sums to \{sum}, expected 1.0")
    NonFiniteValue(ctx) =>
      logger.write_string("non-finite floating-point value at \{ctx}")
    DuplicateName(kind, name) =>
      logger.write_string("duplicate \{kind} name '\{name}'")
    OutOfRange(kind, idx) =>
      logger.write_string("\{kind} index \{idx} out of range")
  }
}

///|
/// A finite discrete-time Markov Decision Process (MDP).
///
/// Storage layout:
/// - `transitions`: flat array of length `A * S * S`, indexed by `a * S * S + s * S + s_next`.
/// - `rewards`: flat array of length `A * S`, indexed by `a * S + s`.
#derive(Eq, Debug)
pub struct Mdp {
  name : String
  states : Array[String]
  actions : Array[String]
  discount : Double
  transitions : Array[Double]
  rewards : Array[Double]
}

///|
/// A finite discrete-time Partially Observable Markov Decision Process (POMDP).
///
/// Storage layout:
/// - `start`: initial belief distribution of length `S`.
/// - `transitions`: flat array of length `A * S * S`, `T(s' | s, a)` at `a * S * S + s * S + s'`.
/// - `observations_prob`: flat array of length `A * S * O`, `O(o | s', a)` at `a * S * O + s' * O + o`.
/// - `rewards`: flat array of length `A * S`, expected immediate reward `R(s, a)` at `a * S + s`.
#derive(Eq, Debug)
pub struct Pomdp {
  name : String
  states : Array[String]
  actions : Array[String]
  observations : Array[String]
  discount : Double
  start : Array[Double]
  transitions : Array[Double]
  observations_prob : Array[Double]
  rewards : Array[Double]
}

///|
/// A probability distribution over hidden states `b in Delta(S)`.
#derive(Eq, Debug)
pub struct Belief {
  probs : Array[Double]
}

///|
fn is_finite(x : Double) -> Bool {
  !(x.is_nan() || x.is_inf())
}

///|
fn abs_f(x : Double) -> Double {
  if x < 0.0 {
    -x
  } else {
    x
  }
}

///|
fn check_unique_names(
  kind : String,
  names : Array[String],
) -> Unit raise ValidationError {
  for i = 0; i < names.length(); i = i + 1 {
    for j = i + 1; j < names.length(); j = j + 1 {
      if names[i] == names[j] {
        raise DuplicateName(kind, names[i])
      }
    }
  }
}

///|
/// Create a uniform belief over `num_states` states.
pub fn Belief::uniform(num_states : Int32) -> Belief raise ValidationError {
  if num_states <= 0 {
    raise EmptyStates
  }
  let p = 1.0 / num_states.to_double()
  let probs = Array::make(num_states, p)
  { probs, }
}

///|
/// Create a point-mass (deterministic) belief concentrated on `state`.
pub fn Belief::point(
  num_states : Int32,
  state : Int32,
) -> Belief raise ValidationError {
  if num_states <= 0 {
    raise EmptyStates
  }
  if state < 0 || state >= num_states {
    raise OutOfRange("state", state)
  }
  let probs = Array::make(num_states, 0.0)
  probs[state] = 1.0
  { probs, }
}

///|
/// Construct and validate a belief from raw probabilities (clamping tiny negative noise <= 1e-12).
pub fn Belief::from_probs(
  probs : Array[Double],
) -> Belief raise ValidationError {
  if probs.length() == 0 {
    raise EmptyStates
  }
  let copied = Array::make(probs.length(), 0.0)
  let mut sum = 0.0
  for i = 0; i < probs.length(); i = i + 1 {
    let v = probs[i]
    if !is_finite(v) {
      raise NonFiniteValue("belief[\{i}]")
    }
    if v < -1.0e-12 {
      raise NegativeProbability("belief[\{i}]", v)
    }
    let clean = if v < 0.0 { 0.0 } else { v }
    copied[i] = clean
    sum = sum + clean
  }
  if abs_f(sum - 1.0) > 1.0e-5 {
    raise DistributionNotNormalized("belief", sum)
  }
  // Renormalize to eliminate rounding drift.
  for i = 0; i < copied.length(); i = i + 1 {
    copied[i] = copied[i] / sum
  }
  { probs: copied, }
}

///|
/// Construct a belief without re-validating (for internal fast paths where simplex invariant holds).
pub fn Belief::new_unchecked(probs : Array[Double]) -> Belief {
  { probs, }
}

///|
pub fn Belief::len(self : Belief) -> Int32 {
  self.probs.length()
}

///|
pub fn Belief::get(self : Belief, state : Int32) -> Double {
  self.probs[state]
}

///|
/// Inner product `b · v`.
pub fn Belief::dot(self : Belief, vec : Array[Double]) -> Double {
  let mut acc = 0.0
  let n = self.probs.length()
  for i = 0; i < n; i = i + 1 {
    acc = acc + self.probs[i] * vec[i]
  }
  acc
}

///|
/// Shannon entropy in bits: `H(b) = -sum_s b(s) log2 b(s)`.
pub fn Belief::entropy(self : Belief) -> Double {
  let mut h = 0.0
  for i = 0; i < self.probs.length(); i = i + 1 {
    let p = self.probs[i]
    if p > 1.0e-15 {
      h = h - p * @math.log2(p)
    }
  }
  if h < 0.0 {
    0.0
  } else {
    h
  }
}

///|
/// L1 (total variation * 2) distance between two beliefs.
pub fn Belief::l1_distance(self : Belief, other : Belief) -> Double {
  let mut acc = 0.0
  for i = 0; i < self.probs.length(); i = i + 1 {
    acc = acc + abs_f(self.probs[i] - other.probs[i])
  }
  acc
}

///|
/// L-infinity distance between two beliefs.
pub fn Belief::linf_distance(self : Belief, other : Belief) -> Double {
  let mut best = 0.0
  for i = 0; i < self.probs.length(); i = i + 1 {
    let d = abs_f(self.probs[i] - other.probs[i])
    if d > best {
      best = d
    }
  }
  best
}

///|
/// Most probable state index (ties broken by lowest index).
pub fn Belief::argmax(self : Belief) -> Int32 {
  let mut best_idx = 0
  let mut best_val = self.probs[0]
  for i = 1; i < self.probs.length(); i = i + 1 {
    if self.probs[i] > best_val {
      best_val = self.probs[i]
      best_idx = i
    }
  }
  best_idx
}

///|
/// Check whether the belief lies on the probability simplex within `tol`.
pub fn Belief::is_valid(self : Belief, tol~ : Double = 1.0e-6) -> Bool {
  if self.probs.length() == 0 {
    return false
  }
  let mut sum = 0.0
  for i = 0; i < self.probs.length(); i = i + 1 {
    let p = self.probs[i]
    if !is_finite(p) || p < -tol {
      return false
    }
    sum = sum + p
  }
  abs_f(sum - 1.0) <= tol
}

///|
/// Construct and validate an MDP.
pub fn Mdp::new(
  name : String,
  states : Array[String],
  actions : Array[String],
  discount : Double,
  transitions : Array[Double],
  rewards : Array[Double],
) -> Mdp raise ValidationError {
  let mdp : Mdp = { name, states, actions, discount, transitions, rewards, }
  mdp.validate()
  mdp
}

///|
pub fn Mdp::num_states(self : Mdp) -> Int32 {
  self.states.length()
}

///|
pub fn Mdp::num_actions(self : Mdp) -> Int32 {
  self.actions.length()
}

///|
pub fn Mdp::transition(
  self : Mdp,
  s : Int32,
  a : Int32,
  s_next : Int32,
) -> Double {
  let n = self.states.length()
  self.transitions[a * n * n + s * n + s_next]
}

///|
pub fn Mdp::reward(self : Mdp, s : Int32, a : Int32) -> Double {
  let n = self.states.length()
  self.rewards[a * n + s]
}

///|
pub fn Mdp::validate(self : Mdp) -> Unit raise ValidationError {
  let n = self.states.length()
  let m = self.actions.length()
  if n == 0 {
    raise EmptyStates
  }
  if m == 0 {
    raise EmptyActions
  }
  check_unique_names("state", self.states)
  check_unique_names("action", self.actions)
  if !is_finite(self.discount) || self.discount < 0.0 || self.discount > 1.0 {
    raise InvalidDiscount(self.discount)
  }
  if self.transitions.length() != m * n * n {
    raise DimensionMismatch(
      "transitions length \{self.transitions.length()} != A*S*S (\{m * n * n})",
    )
  }
  if self.rewards.length() != m * n {
    raise DimensionMismatch(
      "rewards length \{self.rewards.length()} != A*S (\{m * n})",
    )
  }
  for a = 0; a < m; a = a + 1 {
    for s = 0; s < n; s = s + 1 {
      let r = self.reward(s, a)
      if !is_finite(r) {
        raise NonFiniteValue("R(\{self.states[s]}, \{self.actions[a]})")
      }
      let mut row_sum = 0.0
      for sp = 0; sp < n; sp = sp + 1 {
        let p = self.transition(s, a, sp)
        if !is_finite(p) {
          raise NonFiniteValue(
            "T(\{self.states[s]}, \{self.actions[a]}, \{self.states[sp]})",
          )
        }
        if p < -1.0e-12 {
          raise NegativeProbability(
            "T(\{self.states[s]}, \{self.actions[a]}, \{self.states[sp]})",
            p,
          )
        }
        row_sum = row_sum + p
      }
      if abs_f(row_sum - 1.0) > 1.0e-5 {
        raise DistributionNotNormalized(
          "T(\{self.states[s]}, \{self.actions[a]}, *)",
          row_sum,
        )
      }
    }
  }
}

///|
/// Construct and validate a POMDP.
pub fn Pomdp::new(
  name : String,
  states : Array[String],
  actions : Array[String],
  observations : Array[String],
  discount : Double,
  start : Array[Double],
  transitions : Array[Double],
  observations_prob : Array[Double],
  rewards : Array[Double],
) -> Pomdp raise ValidationError {
  let pomdp : Pomdp = {
    name,
    states,
    actions,
    observations,
    discount,
    start,
    transitions,
    observations_prob,
    rewards,
  }
  pomdp.validate()
  pomdp
}

///|
pub fn Pomdp::num_states(self : Pomdp) -> Int32 {
  self.states.length()
}

///|
pub fn Pomdp::num_actions(self : Pomdp) -> Int32 {
  self.actions.length()
}

///|
pub fn Pomdp::num_observations(self : Pomdp) -> Int32 {
  self.observations.length()
}

///|
pub fn Pomdp::transition(
  self : Pomdp,
  s : Int32,
  a : Int32,
  s_next : Int32,
) -> Double {
  let n = self.states.length()
  self.transitions[a * n * n + s * n + s_next]
}

///|
pub fn Pomdp::obs_prob_given_state(
  self : Pomdp,
  a : Int32,
  s_next : Int32,
  obs : Int32,
) -> Double {
  let n = self.states.length()
  let k = self.observations.length()
  self.observations_prob[a * n * k + s_next * k + obs]
}

///|
pub fn Pomdp::reward(self : Pomdp, s : Int32, a : Int32) -> Double {
  let n = self.states.length()
  self.rewards[a * n + s]
}

///|
pub fn Pomdp::start_belief(self : Pomdp) -> Belief {
  { probs: self.start.copy(), }
}

///|
/// Minimum immediate reward over all `(s, a)`.
pub fn Pomdp::min_reward(self : Pomdp) -> Double {
  let mut best = self.rewards[0]
  for i = 1; i < self.rewards.length(); i = i + 1 {
    if self.rewards[i] < best {
      best = self.rewards[i]
    }
  }
  best
}

///|
/// Maximum immediate reward over all `(s, a)`.
pub fn Pomdp::max_reward(self : Pomdp) -> Double {
  let mut best = self.rewards[0]
  for i = 1; i < self.rewards.length(); i = i + 1 {
    if self.rewards[i] > best {
      best = self.rewards[i]
    }
  }
  best
}

///|
/// Extract the underlying fully-observable MDP.
pub fn Pomdp::to_mdp(self : Pomdp) -> Mdp {
  {
    name: self.name,
    states: self.states.copy(),
    actions: self.actions.copy(),
    discount: self.discount,
    transitions: self.transitions.copy(),
    rewards: self.rewards.copy(),
  }
}

///|
/// Validate all dimensions, finiteness, and simplex normalization constraints.
pub fn Pomdp::validate(self : Pomdp) -> Unit raise ValidationError {
  let n = self.states.length()
  let m = self.actions.length()
  let k = self.observations.length()
  if n == 0 {
    raise EmptyStates
  }
  if m == 0 {
    raise EmptyActions
  }
  if k == 0 {
    raise EmptyObservations
  }
  check_unique_names("state", self.states)
  check_unique_names("action", self.actions)
  check_unique_names("observation", self.observations)
  if !is_finite(self.discount) || self.discount < 0.0 || self.discount > 1.0 {
    raise InvalidDiscount(self.discount)
  }
  if self.start.length() != n {
    raise DimensionMismatch(
      "start belief length \{self.start.length()} != S (\{n})",
    )
  }
  ignore(Belief::from_probs(self.start))
  if self.transitions.length() != m * n * n {
    raise DimensionMismatch(
      "transitions length \{self.transitions.length()} != A*S*S (\{m * n * n})",
    )
  }
  if self.observations_prob.length() != m * n * k {
    raise DimensionMismatch(
      "observations_prob length \{self.observations_prob.length()} != A*S*O (\{m * n * k})",
    )
  }
  if self.rewards.length() != m * n {
    raise DimensionMismatch(
      "rewards length \{self.rewards.length()} != A*S (\{m * n})",
    )
  }
  for a = 0; a < m; a = a + 1 {
    for s = 0; s < n; s = s + 1 {
      let r = self.reward(s, a)
      if !is_finite(r) {
        raise NonFiniteValue("R(\{self.states[s]}, \{self.actions[a]})")
      }
      let mut t_sum = 0.0
      for sp = 0; sp < n; sp = sp + 1 {
        let p = self.transition(s, a, sp)
        if !is_finite(p) {
          raise NonFiniteValue(
            "T(\{self.states[s]}, \{self.actions[a]}, \{self.states[sp]})",
          )
        }
        if p < -1.0e-12 {
          raise NegativeProbability(
            "T(\{self.states[s]}, \{self.actions[a]}, \{self.states[sp]})",
            p,
          )
        }
        t_sum = t_sum + p
      }
      if abs_f(t_sum - 1.0) > 1.0e-5 {
        raise DistributionNotNormalized(
          "T(\{self.states[s]}, \{self.actions[a]}, *)",
          t_sum,
        )
      }
    }
    for sp = 0; sp < n; sp = sp + 1 {
      let mut o_sum = 0.0
      for o = 0; o < k; o = o + 1 {
        let p = self.obs_prob_given_state(a, sp, o)
        if !is_finite(p) {
          raise NonFiniteValue(
            "O(\{self.actions[a]}, \{self.states[sp]}, \{self.observations[o]})",
          )
        }
        if p < -1.0e-12 {
          raise NegativeProbability(
            "O(\{self.actions[a]}, \{self.states[sp]}, \{self.observations[o]})",
            p,
          )
        }
        o_sum = o_sum + p
      }
      if abs_f(o_sum - 1.0) > 1.0e-5 {
        raise DistributionNotNormalized(
          "O(\{self.actions[a]}, \{self.states[sp]}, *)",
          o_sum,
        )
      }
    }
  }
}

///|
/// Expected immediate reward `R(b, a) = sum_s b(s) R(s, a)`.
pub fn Pomdp::expected_reward(
  self : Pomdp,
  belief : Belief,
  action : Int32,
) -> Double {
  let n = self.num_states()
  let mut acc = 0.0
  for s = 0; s < n; s = s + 1 {
    acc = acc + belief.probs[s] * self.reward(s, action)
  }
  acc
}

///|
/// Exact Bayesian belief update given `(belief, action, observation)`.
///
/// Returns `Some((next_belief, obs_probability))` when `Pr(o | b, a) > 1e-15`,
/// or `None` if observation `o` has zero likelihood under `(b, a)`.
pub fn Pomdp::update_belief(
  self : Pomdp,
  belief : Belief,
  action : Int32,
  obs : Int32,
) -> (Belief, Double)? {
  let n = self.num_states()
  let unnorm = Array::make(n, 0.0)
  let mut z = 0.0
  for sp = 0; sp < n; sp = sp + 1 {
    let o_prob = self.obs_prob_given_state(action, sp, obs)
    if o_prob == 0.0 {
      continue
    }
    let mut predicted = 0.0
    for s = 0; s < n; s = s + 1 {
      let bs = belief.probs[s]
      if bs != 0.0 {
        predicted = predicted + bs * self.transition(s, action, sp)
      }
    }
    let val = o_prob * predicted
    unnorm[sp] = val
    z = z + val
  }
  if z <= 1.0e-15 {
    None
  } else {
    for sp = 0; sp < n; sp = sp + 1 {
      unnorm[sp] = unnorm[sp] / z
    }
    Some(({ probs: unnorm, }, z))
  }
}

///|
/// Observation probability `Pr(o | b, a)`.
pub fn Pomdp::obs_prob(
  self : Pomdp,
  belief : Belief,
  action : Int32,
  obs : Int32,
) -> Double {
  let n = self.num_states()
  let mut z = 0.0
  for sp = 0; sp < n; sp = sp + 1 {
    let o_prob = self.obs_prob_given_state(action, sp, obs)
    if o_prob == 0.0 {
      continue
    }
    let mut predicted = 0.0
    for s = 0; s < n; s = s + 1 {
      predicted = predicted + belief.probs[s] * self.transition(s, action, sp)
    }
    z = z + o_prob * predicted
  }
  z
}

///|
/// Look up state index by name.
pub fn Pomdp::state_index(self : Pomdp, name : String) -> Int32? {
  for i = 0; i < self.states.length(); i = i + 1 {
    if self.states[i] == name {
      return Some(i)
    }
  }
  None
}

///|
/// Look up action index by name.
pub fn Pomdp::action_index(self : Pomdp, name : String) -> Int32? {
  for i = 0; i < self.actions.length(); i = i + 1 {
    if self.actions[i] == name {
      return Some(i)
    }
  }
  None
}

///|
/// Look up observation index by name.
pub fn Pomdp::obs_index(self : Pomdp, name : String) -> Int32? {
  for i = 0; i < self.observations.length(); i = i + 1 {
    if self.observations[i] == name {
      return Some(i)
    }
  }
  None
}
