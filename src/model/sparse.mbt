///|
/// Summary of nonzero density in a `SparsePomdp` CSR representation.
#derive(Eq, Debug)
pub struct SparseStats {
  states : Int32
  actions : Int32
  observations : Int32
  transition_total : Int32
  transition_nnz : Int32
  transition_density : Double
  fused_total : Int32
  fused_nnz : Int32
  fused_density : Double
}

///|
/// Compressed Sparse Row (CSR) representation of a `Pomdp` for fast belief updates
/// and back-projection on sparse transition / observation graphs.
///
/// Layouts:
/// - Forward transitions: row `r = a * S + s` holds nonzero `(s', T(s'|s,a))` in
///   `t_col[t_row_ptr[r] .. t_row_ptr[r+1]]` / `t_val[...]`.
/// - Fused discounted kernel: row `r = (a * O + o) * S + s` holds nonzero
///   `(s', gamma * T(s'|s,a) * O(o|s',a))` in `fused_col[fused_row_ptr[r] .. fused_row_ptr[r+1]]`
///   / `fused_val[...]`.
pub struct SparsePomdp {
  base : Pomdp
  t_row_ptr : Array[Int32]
  t_col : Array[Int32]
  t_val : Array[Double]
  fused_row_ptr : Array[Int32]
  fused_col : Array[Int32]
  fused_val : Array[Double]
}

///|
/// Compile a dense `Pomdp` into a CSR `SparsePomdp`, dropping strictly zero entries.
pub fn SparsePomdp::from_pomdp(
  pomdp : Pomdp,
  zero_tol~ : Double = 1.0e-15,
) -> SparsePomdp {
  let n = pomdp.num_states()
  let m = pomdp.num_actions()
  let k = pomdp.num_observations()
  let gamma = pomdp.discount

  let t_row_ptr : Array[Int32] = [0]
  let t_col : Array[Int32] = []
  let t_val : Array[Double] = []
  for a = 0; a < m; a = a + 1 {
    for s = 0; s < n; s = s + 1 {
      for sp = 0; sp < n; sp = sp + 1 {
        let p = pomdp.transition(s, a, sp)
        if p > zero_tol {
          t_col.push(sp)
          t_val.push(p)
        }
      }
      t_row_ptr.push(t_col.length())
    }
  }

  let fused_row_ptr : Array[Int32] = [0]
  let fused_col : Array[Int32] = []
  let fused_val : Array[Double] = []
  for a = 0; a < m; a = a + 1 {
    for o = 0; o < k; o = o + 1 {
      for s = 0; s < n; s = s + 1 {
        let row = a * n + s
        let start = t_row_ptr[row]
        let end = t_row_ptr[row + 1]
        for idx = start; idx < end; idx = idx + 1 {
          let sp = t_col[idx]
          let op = pomdp.obs_prob_given_state(a, sp, o)
          if op > zero_tol {
            let w = gamma * t_val[idx] * op
            if w > zero_tol {
              fused_col.push(sp)
              fused_val.push(w)
            }
          }
        }
        fused_row_ptr.push(fused_col.length())
      }
    }
  }

  { base: pomdp, t_row_ptr, t_col, t_val, fused_row_ptr, fused_col, fused_val, }
}

///|
/// Return sparsity diagnostics for transitions and fused `(a, o, s -> s')` edges.
pub fn SparsePomdp::stats(self : SparsePomdp) -> SparseStats {
  let n = self.base.num_states()
  let m = self.base.num_actions()
  let k = self.base.num_observations()
  let t_total = m * n * n
  let t_nnz = self.t_col.length()
  let f_total = m * k * n * n
  let f_nnz = self.fused_col.length()
  {
    states: n,
    actions: m,
    observations: k,
    transition_total: t_total,
    transition_nnz: t_nnz,
    transition_density: t_nnz.to_double() / t_total.to_double(),
    fused_total: f_total,
    fused_nnz: f_nnz,
    fused_density: f_nnz.to_double() / f_total.to_double(),
  }
}

///|
/// Sparse exact Bayesian belief update `b' = tau(b, a, o)` traversing only nonzero
/// belief support and nonzero transition edges.
pub fn SparsePomdp::update_belief(
  self : SparsePomdp,
  belief : Belief,
  action : Int32,
  obs : Int32,
) -> (Belief, Double)? {
  let n = self.base.num_states()
  let unnorm = Array::make(n, 0.0)
  for s = 0; s < n; s = s + 1 {
    let bs = belief.probs[s]
    if bs <= 1.0e-15 {
      continue
    }
    let row = action * n + s
    let start = self.t_row_ptr[row]
    let end = self.t_row_ptr[row + 1]
    for idx = start; idx < end; idx = idx + 1 {
      let sp = self.t_col[idx]
      unnorm[sp] = unnorm[sp] + bs * self.t_val[idx]
    }
  }
  let mut z = 0.0
  for sp = 0; sp < n; sp = sp + 1 {
    let pred = unnorm[sp]
    if pred > 0.0 {
      let val = pred * self.base.obs_prob_given_state(action, sp, obs)
      unnorm[sp] = val
      z = z + val
    }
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
/// Sparse observation likelihood `Pr(o | b, a)`.
pub fn SparsePomdp::obs_prob(
  self : SparsePomdp,
  belief : Belief,
  action : Int32,
  obs : Int32,
) -> Double {
  match self.update_belief(belief, action, obs) {
    Some((_, z)) => z
    None => 0.0
  }
}
