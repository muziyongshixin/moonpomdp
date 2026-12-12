///|
/// A linear hyperplane `alpha(s)` associated with a committed POMDP action.
#derive(Eq, Debug)
pub struct AlphaVector {
  action : Int32
  values : Array[Double]
}

///|
/// A Piecewise-Linear Convex (PWLC) value function `V(b) = max_{alpha in Gamma} alpha · b`.
#derive(Eq, Debug)
pub struct AlphaSet {
  vectors : Array[AlphaVector]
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
pub fn AlphaVector::new(action : Int32, values : Array[Double]) -> AlphaVector {
  { action, values, }
}

///|
pub fn AlphaVector::eval(self : AlphaVector, belief : @model.Belief) -> Double {
  belief.dot(self.values)
}

///|
pub fn AlphaVector::eval_probs(
  self : AlphaVector,
  probs : Array[Double],
) -> Double {
  let mut acc = 0.0
  for i = 0; i < probs.length(); i = i + 1 {
    acc = acc + probs[i] * self.values[i]
  }
  acc
}

///|
/// Returns true iff `self(s) >= other(s) - tol` for every state `s`.
pub fn AlphaVector::dominates_pointwise(
  self : AlphaVector,
  other : AlphaVector,
  tol~ : Double = 1.0e-10,
) -> Bool {
  for s = 0; s < self.values.length(); s = s + 1 {
    if self.values[s] + tol < other.values[s] {
      return false
    }
  }
  true
}

///|
/// L-infinity distance between two alpha vectors.
pub fn AlphaVector::linf_diff(
  self : AlphaVector,
  other : AlphaVector,
) -> Double {
  let mut best = 0.0
  for s = 0; s < self.values.length(); s = s + 1 {
    let d = abs_f(self.values[s] - other.values[s])
    if d > best {
      best = d
    }
  }
  best
}

///|
pub fn AlphaSet::new(vectors : Array[AlphaVector]) -> AlphaSet {
  { vectors, }
}

///|
pub fn AlphaSet::len(self : AlphaSet) -> Int32 {
  self.vectors.length()
}

///|
/// Evaluate `V(b) = max_i (alpha_i · b)`.
/// Returns `(best_value, best_action, winning_vector_index)`.
pub fn AlphaSet::evaluate(
  self : AlphaSet,
  belief : @model.Belief,
) -> (Double, Int32, Int32) {
  let mut best_idx = 0
  let mut best_val = self.vectors[0].eval(belief)
  for i = 1; i < self.vectors.length(); i = i + 1 {
    let v = self.vectors[i].eval(belief)
    if v > best_val {
      best_val = v
      best_idx = i
    }
  }
  (best_val, self.vectors[best_idx].action, best_idx)
}

///|
pub fn AlphaSet::value(self : AlphaSet, belief : @model.Belief) -> Double {
  let (v, _, _) = self.evaluate(belief)
  v
}

///|
pub fn AlphaSet::best_action(self : AlphaSet, belief : @model.Belief) -> Int32 {
  let (_, a, _) = self.evaluate(belief)
  a
}

///|
/// Compute back-projected vector `g^{a, o}_alpha(s) = gamma * sum_{s'} T(s'|s,a) O(o|s',a) alpha(s')`.
pub fn back_project(
  pomdp : @model.Pomdp,
  action : Int32,
  obs : Int32,
  alpha : AlphaVector,
) -> Array[Double] {
  let n = pomdp.num_states()
  let gamma = pomdp.discount
  let out = Array::make(n, 0.0)
  for s = 0; s < n; s = s + 1 {
    let mut acc = 0.0
    for sp = 0; sp < n; sp = sp + 1 {
      let tp = pomdp.transition(s, action, sp)
      if tp == 0.0 {
        continue
      }
      let op = pomdp.obs_prob_given_state(action, sp, obs)
      if op != 0.0 {
        acc = acc + tp * op * alpha.values[sp]
      }
    }
    out[s] = gamma * acc
  }
  out
}

///|
/// Exact point-based Bellman backup `tau(b, Gamma)` at a single belief point `b`.
///
/// For each action `a`, selects for every observation `o` the vector in `gamma_set`
/// maximizing `g^{a, o}_alpha · b`, sums over `o` plus immediate reward `R(., a)`,
/// and returns the resulting alpha vector for the action maximizing value at `b`.
pub fn point_backup(
  pomdp : @model.Pomdp,
  belief : @model.Belief,
  gamma_set : AlphaSet,
) -> AlphaVector {
  let n = pomdp.num_states()
  let m = pomdp.num_actions()
  let k = pomdp.num_observations()
  let nv = gamma_set.len()

  let mut best_action = 0
  let mut best_vec : Array[Double] = Array::make(n, 0.0)
  let mut best_val = -1.0e300

  for a = 0; a < m; a = a + 1 {
    let acc = Array::make(n, 0.0)
    for s = 0; s < n; s = s + 1 {
      acc[s] = pomdp.reward(s, a)
    }
    for o = 0; o < k; o = o + 1 {
      let mut best_o_val = -1.0e300
      let mut best_proj : Array[Double] = Array::make(n, 0.0)
      for i = 0; i < nv; i = i + 1 {
        let proj = back_project(pomdp, a, o, gamma_set.vectors[i])
        let score = belief.dot(proj)
        if score > best_o_val {
          best_o_val = score
          best_proj = proj
        }
      }
      for s = 0; s < n; s = s + 1 {
        acc[s] = acc[s] + best_proj[s]
      }
    }
    let val = belief.dot(acc)
    if val > best_val {
      best_val = val
      best_action = a
      best_vec = acc
    }
  }
  { action: best_action, values: best_vec, }
}

///|
/// Exact point-based backup with precomputed projected tables `proj[a][o][i][s]`
/// for fast repeated backups across large belief sets (PBVI / Perseus).
pub fn precompute_projections(
  pomdp : @model.Pomdp,
  gamma_set : AlphaSet,
) -> Array[Array[Array[Array[Double]]]] {
  let m = pomdp.num_actions()
  let k = pomdp.num_observations()
  let nv = gamma_set.len()
  let projs : Array[Array[Array[Array[Double]]]] = []
  for a = 0; a < m; a = a + 1 {
    let by_o : Array[Array[Array[Double]]] = []
    for o = 0; o < k; o = o + 1 {
      let by_i : Array[Array[Double]] = []
      for i = 0; i < nv; i = i + 1 {
        by_i.push(back_project(pomdp, a, o, gamma_set.vectors[i]))
      }
      by_o.push(by_i)
    }
    projs.push(by_o)
  }
  projs
}

///|
/// Fast point-based Bellman backup using precomputed `projs = precompute_projections(pomdp, gamma_set)`.
pub fn point_backup_fast(
  pomdp : @model.Pomdp,
  belief : @model.Belief,
  projs : Array[Array[Array[Array[Double]]]],
) -> AlphaVector {
  let n = pomdp.num_states()
  let m = pomdp.num_actions()
  let k = pomdp.num_observations()

  let mut best_action = 0
  let mut best_vec : Array[Double] = Array::make(n, 0.0)
  let mut best_val = -1.0e300

  for a = 0; a < m; a = a + 1 {
    let acc = Array::make(n, 0.0)
    for s = 0; s < n; s = s + 1 {
      acc[s] = pomdp.reward(s, a)
    }
    for o = 0; o < k; o = o + 1 {
      let candidates = projs[a][o]
      let mut best_idx = 0
      let mut best_score = belief.dot(candidates[0])
      for i = 1; i < candidates.length(); i = i + 1 {
        let sc = belief.dot(candidates[i])
        if sc > best_score {
          best_score = sc
          best_idx = i
        }
      }
      let chosen = candidates[best_idx]
      for s = 0; s < n; s = s + 1 {
        acc[s] = acc[s] + chosen[s]
      }
    }
    let val = belief.dot(acc)
    if val > best_val {
      best_val = val
      best_action = a
      best_vec = acc
    }
  }
  { action: best_action, values: best_vec, }
}
