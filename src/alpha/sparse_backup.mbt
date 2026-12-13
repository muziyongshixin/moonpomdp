///|
/// Sparse back-projection `g^{a, o}_alpha(s) = gamma * sum_{s'} T(s'|s,a) O(o|s',a) alpha(s')`
/// using the pre-fused CSR kernel of `SparsePomdp`.
pub fn back_project_sparse(
  sp : @model.SparsePomdp,
  action : Int32,
  obs : Int32,
  alpha : AlphaVector,
) -> Array[Double] {
  let n = sp.base.num_states()
  let k = sp.base.num_observations()
  let row_base = (action * k + obs) * n
  let out = Array::make(n, 0.0)
  for s = 0; s < n; s = s + 1 {
    let row = row_base + s
    let start = sp.fused_row_ptr[row]
    let end = sp.fused_row_ptr[row + 1]
    let mut acc = 0.0
    for idx = start; idx < end; idx = idx + 1 {
      acc = acc + sp.fused_val[idx] * alpha.values[sp.fused_col[idx]]
    }
    out[s] = acc
  }
  out
}

///|
/// Precompute exact projected tables `proj[a][o][i][s]` via the sparse CSR kernel.
/// Compatible drop-in input for `point_backup_fast`.
pub fn precompute_projections_sparse(
  sp : @model.SparsePomdp,
  gamma_set : AlphaSet,
) -> Array[Array[Array[Array[Double]]]] {
  let m = sp.base.num_actions()
  let k = sp.base.num_observations()
  let nv = gamma_set.len()
  let by_a : Array[Array[Array[Array[Double]]]] = []
  for a = 0; a < m; a = a + 1 {
    let by_o : Array[Array[Array[Double]]] = []
    for o = 0; o < k; o = o + 1 {
      let by_i : Array[Array[Double]] = []
      for i = 0; i < nv; i = i + 1 {
        by_i.push(back_project_sparse(sp, a, o, gamma_set.vectors[i]))
      }
      by_o.push(by_i)
    }
    by_a.push(by_o)
  }
  by_a
}

///|
/// Exact single-belief point backup using sparse CSR back-projection.
pub fn point_backup_sparse(
  sp : @model.SparsePomdp,
  belief : @model.Belief,
  gamma_set : AlphaSet,
) -> AlphaVector {
  let projs = precompute_projections_sparse(sp, gamma_set)
  point_backup_fast(sp.base, belief, projs)
}
