///|
/// Result of solving a finite discrete-time MDP.
#derive(Eq, Debug)
pub(all) struct MdpSolution {
  values : Array[Double]
  q_values : Array[Double]
  policy : Array[Int32]
  iterations : Int32
  bellman_residual : Double
  converged : Bool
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
/// Compute the Q-value table `Q(s, a) = R(s, a) + gamma * sum_{s'} T(s'|s,a) V(s')`.
/// Stored flat as `[a * S + s]`.
pub fn compute_q_values(
  mdp : @model.Mdp,
  values : Array[Double],
) -> Array[Double] {
  let n = mdp.num_states()
  let m = mdp.num_actions()
  let gamma = mdp.discount
  let q = Array::make(m * n, 0.0)
  for a = 0; a < m; a = a + 1 {
    for s = 0; s < n; s = s + 1 {
      let mut fut = 0.0
      for sp = 0; sp < n; sp = sp + 1 {
        let p = mdp.transition(s, a, sp)
        if p != 0.0 {
          fut = fut + p * values[sp]
        }
      }
      q[a * n + s] = mdp.reward(s, a) + gamma * fut
    }
  }
  q
}

///|
/// Compute the Bellman optimality residual `||T V - V||_inf` for a value vector `values`.
pub fn bellman_residual(mdp : @model.Mdp, values : Array[Double]) -> Double {
  let n = mdp.num_states()
  let m = mdp.num_actions()
  if n == 0 || m == 0 {
    return 0.0
  }
  let gamma = mdp.discount
  let mut max_err = 0.0
  for s = 0; s < n; s = s + 1 {
    let mut best = 0.0
    for a = 0; a < m; a = a + 1 {
      let mut fut = 0.0
      for sp = 0; sp < n; sp = sp + 1 {
        let p = mdp.transition(s, a, sp)
        if p != 0.0 {
          fut = fut + p * values[sp]
        }
      }
      let q = mdp.reward(s, a) + gamma * fut
      if a == 0 || q.is_nan() || q > best {
        best = q
      }
    }
    let err = abs_f(best - values[s])
    if err.is_nan() {
      return err
    }
    if err > max_err {
      max_err = err
    }
  }
  max_err
}

///|
/// Extract greedy deterministic policy `pi(s) = argmax_a Q(s, a)`.
pub fn greedy_policy(mdp : @model.Mdp, values : Array[Double]) -> Array[Int32] {
  let n = mdp.num_states()
  let m = mdp.num_actions()
  let gamma = mdp.discount
  let pol = Array::make(n, 0)
  for s = 0; s < n; s = s + 1 {
    let mut best_a = 0
    let mut best_q = -1.0e300
    for a = 0; a < m; a = a + 1 {
      let mut fut = 0.0
      for sp = 0; sp < n; sp = sp + 1 {
        let p = mdp.transition(s, a, sp)
        if p != 0.0 {
          fut = fut + p * values[sp]
        }
      }
      let q = mdp.reward(s, a) + gamma * fut
      if q > best_q {
        best_q = q
        best_a = a
      }
    }
    pol[s] = best_a
  }
  pol
}

///|
/// Solve an `n x n` linear system `A x = b` using Gaussian elimination with partial pivoting.
/// Returns `None` if matrix is numerically singular.
pub fn solve_linear_system(
  mat : Array[Double],
  rhs : Array[Double],
  n : Int32,
) -> Array[Double]? {
  // Build augmented copy
  let a = mat.copy()
  let b = rhs.copy()
  for col = 0; col < n; col = col + 1 {
    // Partial pivot search
    let mut pivot_row = col
    let mut pivot_abs = abs_f(a[col * n + col])
    for row = col + 1; row < n; row = row + 1 {
      let v = abs_f(a[row * n + col])
      if v > pivot_abs {
        pivot_abs = v
        pivot_row = row
      }
    }
    if pivot_abs < 1.0e-14 {
      return None
    }
    if pivot_row != col {
      for k = col; k < n; k = k + 1 {
        let tmp = a[col * n + k]
        a[col * n + k] = a[pivot_row * n + k]
        a[pivot_row * n + k] = tmp
      }
      let tmp_b = b[col]
      b[col] = b[pivot_row]
      b[pivot_row] = tmp_b
    }
    let diag = a[col * n + col]
    for row = col + 1; row < n; row = row + 1 {
      let factor = a[row * n + col] / diag
      if factor == 0.0 {
        continue
      }
      a[row * n + col] = 0.0
      for k = col + 1; k < n; k = k + 1 {
        a[row * n + k] = a[row * n + k] - factor * a[col * n + k]
      }
      b[row] = b[row] - factor * b[col]
    }
  }
  // Back substitution
  let x = Array::make(n, 0.0)
  for row = n - 1; row >= 0; row = row - 1 {
    let mut sum = b[row]
    for k = row + 1; k < n; k = k + 1 {
      sum = sum - a[row * n + k] * x[k]
    }
    x[row] = sum / a[row * n + row]
  }
  Some(x)
}

///|
/// Exact policy evaluation: solves `(I - gamma * P^pi) V^pi = R^pi`.
/// Falls back to iterative evaluation if linear system is near-singular.
pub fn evaluate_policy(
  mdp : @model.Mdp,
  policy : Array[Int32],
  tol~ : Double = 1.0e-11,
  max_iters~ : Int32 = 10000,
) -> Array[Double] {
  let n = mdp.num_states()
  let gamma = mdp.discount
  let mat = Array::make(n * n, 0.0)
  let rhs = Array::make(n, 0.0)
  for s = 0; s < n; s = s + 1 {
    let a = policy[s]
    rhs[s] = mdp.reward(s, a)
    for sp = 0; sp < n; sp = sp + 1 {
      let diag = if s == sp { 1.0 } else { 0.0 }
      mat[s * n + sp] = diag - gamma * mdp.transition(s, a, sp)
    }
  }
  match solve_linear_system(mat, rhs, n) {
    Some(v) => v
    None => {
      let v = Array::make(n, 0.0)
      for _it = 0; _it < max_iters; _it = _it + 1 {
        let mut diff = 0.0
        for s = 0; s < n; s = s + 1 {
          let a = policy[s]
          let mut fut = 0.0
          for sp = 0; sp < n; sp = sp + 1 {
            fut = fut + mdp.transition(s, a, sp) * v[sp]
          }
          let nv = mdp.reward(s, a) + gamma * fut
          let d = abs_f(nv - v[s])
          if d > diff {
            diff = d
          }
          v[s] = nv
        }
        if diff <= tol {
          break
        }
      }
      v
    }
  }
}

///|
/// Solve an MDP via Value Iteration (Gauss-Seidel in-place by default, or synchronous).
pub fn value_iteration(
  mdp : @model.Mdp,
  tol~ : Double = 1.0e-10,
  max_iters~ : Int32 = 10000,
  gauss_seidel~ : Bool = true,
) -> MdpSolution {
  let n = mdp.num_states()
  let m = mdp.num_actions()
  let gamma = mdp.discount
  let values = Array::make(n, 0.0)
  let next_vals = Array::make(n, 0.0)
  let mut iters = 0
  let mut converged = false
  for it = 1; it <= max_iters; it = it + 1 {
    iters = it
    let mut delta = 0.0
    for s = 0; s < n; s = s + 1 {
      let mut best = -1.0e300
      for a = 0; a < m; a = a + 1 {
        let mut fut = 0.0
        for sp = 0; sp < n; sp = sp + 1 {
          let p = mdp.transition(s, a, sp)
          if p != 0.0 {
            fut = fut + p * values[sp]
          }
        }
        let q = mdp.reward(s, a) + gamma * fut
        if q > best {
          best = q
        }
      }
      let d = abs_f(best - values[s])
      if d > delta {
        delta = d
      }
      if gauss_seidel {
        values[s] = best
      } else {
        next_vals[s] = best
      }
    }
    if !gauss_seidel {
      for s = 0; s < n; s = s + 1 {
        values[s] = next_vals[s]
      }
    }
    if delta <= tol {
      converged = true
      break
    }
  }
  let res = bellman_residual(mdp, values)
  let q_values = compute_q_values(mdp, values)
  let policy = greedy_policy(mdp, values)
  {
    values,
    q_values,
    policy,
    iterations: iters,
    bellman_residual: res,
    converged,
  }
}

///|
/// Solve an MDP via Howard's Exact Policy Iteration (exact linear evaluation + policy improvement).
pub fn policy_iteration(
  mdp : @model.Mdp,
  max_iters~ : Int32 = 500,
) -> MdpSolution {
  let n = mdp.num_states()
  let m = mdp.num_actions()
  let gamma = mdp.discount
  let policy = Array::make(n, 0)
  let mut values = Array::make(n, 0.0)
  let mut iters = 0
  let mut converged = false
  for it = 1; it <= max_iters; it = it + 1 {
    iters = it
    values = evaluate_policy(mdp, policy)
    let mut changed = false
    for s = 0; s < n; s = s + 1 {
      let cur_a = policy[s]
      let mut cur_q = mdp.reward(s, cur_a)
      for sp = 0; sp < n; sp = sp + 1 {
        cur_q = cur_q + gamma * mdp.transition(s, cur_a, sp) * values[sp]
      }
      let mut best_a = cur_a
      let mut best_q = cur_q
      for a = 0; a < m; a = a + 1 {
        let mut q = mdp.reward(s, a)
        for sp = 0; sp < n; sp = sp + 1 {
          let p = mdp.transition(s, a, sp)
          if p != 0.0 {
            q = q + gamma * p * values[sp]
          }
        }
        // Require strict improvement above numerical noise to prevent cycling
        if q > best_q + 1.0e-12 {
          best_q = q
          best_a = a
        }
      }
      if best_a != cur_a {
        policy[s] = best_a
        changed = true
      }
    }
    if !changed {
      converged = true
      break
    }
  }
  let res = bellman_residual(mdp, values)
  let q_values = compute_q_values(mdp, values)
  {
    values,
    q_values,
    policy,
    iterations: iters,
    bellman_residual: res,
    converged,
  }
}
