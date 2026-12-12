///|
/// Unified solution record returned by offline alpha-vector POMDP solvers.
#derive(Eq, Debug)
pub struct AlphaSolution {
  algorithm : String
  alpha_set : @alpha.AlphaSet
  iterations : Int32
  start_value : Double
  start_action : Int32
  converged : Bool
  num_beliefs : Int32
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
/// Deterministic SplitMix64 PRNG (zero external FFI, identical bit-for-bit across all backends).
pub struct Rng {
  mut state : UInt64
}

///|
pub fn Rng::new(seed : UInt64) -> Rng {
  { state: seed, }
}

///|
pub fn Rng::next_u64(self : Rng) -> UInt64 {
  self.state = self.state + 0x9E3779B97F4A7C15UL
  let mut z = self.state
  z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9UL
  z = (z ^ (z >> 27)) * 0x94D049BB133111EBUL
  z ^ (z >> 31)
}

///|
/// Uniform double in `[0, 1)`.
pub fn Rng::next_double(self : Rng) -> Double {
  // Use top 53 bits for full IEEE-754 mantissa precision
  let bits = self.next_u64() >> 11
  bits.to_double() / 9007199254740992.0
}

///|
/// Uniform integer in `[0, bound)`.
pub fn Rng::next_int(self : Rng, bound : Int32) -> Int32 {
  if bound <= 1 {
    return 0
  }
  (self.next_u64() % bound.to_uint64()).to_int()
}

///|
/// Sample an index from a discrete probability distribution `probs`.
pub fn Rng::sample_categorical(self : Rng, probs : Array[Double]) -> Int32 {
  let u = self.next_double()
  let mut acc = 0.0
  let n = probs.length()
  for i = 0; i < n; i = i + 1 {
    acc = acc + probs[i]
    if u < acc {
      return i
    }
  }
  n - 1
}

///|
/// Blind Policy Lower Bound (Hauskrecht 2000):
/// Evaluates each constant action `a` exactly via `(I - gamma * T_a) alpha_a = R_a`.
///
/// Theorem: Every constant-action vector is an achievable infinite-horizon policy,
/// hence `V_Blind(b) <= V*(b)` for all `b in Delta(S)`.
pub fn solve_blind(pomdp : @model.Pomdp) -> AlphaSolution {
  let mdp = pomdp.to_mdp()
  let n = pomdp.num_states()
  let m = pomdp.num_actions()
  let vecs : Array[@alpha.AlphaVector] = []
  for a = 0; a < m; a = a + 1 {
    let const_pol = Array::make(n, a)
    let vals = @mdp.evaluate_policy(mdp, const_pol)
    vecs.push(@alpha.AlphaVector::new(a, vals))
  }
  let pruned = @alpha.prune_lp(vecs)
  let alpha_set = @alpha.AlphaSet::new(pruned)
  let (v0, a0, _) = alpha_set.evaluate(pomdp.start_belief())
  {
    algorithm: "Blind",
    alpha_set,
    iterations: 1,
    start_value: v0,
    start_action: a0,
    converged: true,
    num_beliefs: 0,
  }
}

///|
/// QMDP Upper Bound (Littman, Cassandra & Kaelbling 1995):
/// Solves the underlying fully-observable MDP via Howard Policy Iteration and sets
/// `alpha_a(s) = Q*(s, a)`.
///
/// Theorem: Assuming full state observability after one step cannot lower optimal value,
/// hence `V*(b) <= V_QMDP(b)` for all `b in Delta(S)`.
pub fn solve_qmdp(pomdp : @model.Pomdp) -> AlphaSolution {
  let mdp = pomdp.to_mdp()
  let sol = @mdp.policy_iteration(mdp)
  let n = pomdp.num_states()
  let m = pomdp.num_actions()
  let vecs : Array[@alpha.AlphaVector] = []
  for a = 0; a < m; a = a + 1 {
    let vals = Array::make(n, 0.0)
    for s = 0; s < n; s = s + 1 {
      vals[s] = sol.q_values[a * n + s]
    }
    vecs.push(@alpha.AlphaVector::new(a, vals))
  }
  let alpha_set = @alpha.AlphaSet::new(vecs)
  let (v0, a0, _) = alpha_set.evaluate(pomdp.start_belief())
  {
    algorithm: "QMDP",
    alpha_set,
    iterations: sol.iterations,
    start_value: v0,
    start_action: a0,
    converged: sol.converged,
    num_beliefs: 0,
  }
}

///|
/// Fast Informed Bound (FIB, Hauskrecht 2000):
/// Iteratively computes one alpha vector per action incorporating observation likelihoods:
///   `alpha_a^{k+1}(s) = R(s, a) + gamma * sum_o max_{a'} sum_{s'} O(o|s',a) T(s'|s,a) alpha_{a'}^k(s')`
///
/// Theorem: For all beliefs `b in Delta(S)`, `V*(b) <= V_FIB(b) <= V_QMDP(b)`.
pub fn solve_fib(
  pomdp : @model.Pomdp,
  tol~ : Double = 1.0e-9,
  max_iters~ : Int32 = 2000,
) -> AlphaSolution {
  let n = pomdp.num_states()
  let m = pomdp.num_actions()
  let k = pomdp.num_observations()
  let gamma = pomdp.discount

  // Initialize from QMDP upper bound for rapid monotonic descent to the FIB fixed point.
  let qmdp = solve_qmdp(pomdp)
  let alphas : Array[Array[Double]] = []
  for a = 0; a < m; a = a + 1 {
    alphas.push(qmdp.alpha_set.vectors[a].values.copy())
  }
  let next_alphas : Array[Array[Double]] = []
  for _a = 0; _a < m; _a = _a + 1 {
    next_alphas.push(Array::make(n, 0.0))
  }

  let mut iters = 0
  let mut converged = false
  for it = 1; it <= max_iters; it = it + 1 {
    iters = it
    let mut max_delta = 0.0
    for a = 0; a < m; a = a + 1 {
      for s = 0; s < n; s = s + 1 {
        let mut obs_sum = 0.0
        for o = 0; o < k; o = o + 1 {
          let mut best_ap = -1.0e300
          for ap = 0; ap < m; ap = ap + 1 {
            let mut val = 0.0
            for sp = 0; sp < n; sp = sp + 1 {
              let tp = pomdp.transition(s, a, sp)
              if tp == 0.0 {
                continue
              }
              let op = pomdp.obs_prob_given_state(a, sp, o)
              if op != 0.0 {
                val = val + tp * op * alphas[ap][sp]
              }
            }
            if val > best_ap {
              best_ap = val
            }
          }
          obs_sum = obs_sum + best_ap
        }
        let updated = pomdp.reward(s, a) + gamma * obs_sum
        let d = abs_f(updated - alphas[a][s])
        if d > max_delta {
          max_delta = d
        }
        next_alphas[a][s] = updated
      }
    }
    for a = 0; a < m; a = a + 1 {
      for s = 0; s < n; s = s + 1 {
        alphas[a][s] = next_alphas[a][s]
      }
    }
    if max_delta <= tol {
      converged = true
      break
    }
  }

  let vecs : Array[@alpha.AlphaVector] = []
  for a = 0; a < m; a = a + 1 {
    vecs.push(@alpha.AlphaVector::new(a, alphas[a]))
  }
  let alpha_set = @alpha.AlphaSet::new(vecs)
  let (v0, a0, _) = alpha_set.evaluate(pomdp.start_belief())
  {
    algorithm: "FIB",
    alpha_set,
    iterations: iters,
    start_value: v0,
    start_action: a0,
    converged,
    num_beliefs: 0,
  }
}
