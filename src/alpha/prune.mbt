///|
/// Witness result from exact Simplex LP dominance checking:
/// `(margin, witness_belief)` where `margin = min_{u in against} (candidate - u) · witness_belief`.
#derive(Eq, Debug)
pub struct Witness {
  margin : Double
  belief : @model.Belief
}

///|
/// Solve the exact dominance-witness Linear Program using a Single-Phase Bland's-Rule Simplex solver:
///
///   maximize   delta
///   subject to sum_{s=0}^{S-1} b_s = 1,  b_s >= 0,
///              (candidate - u) · b >= delta   for all u in against.
///
/// Substituting `b_0 = 1 - sum_{j=1}^{S-1} b_j` and shifting `t = delta + M` where
/// `M = 1 + max_{u, s} |u_s - candidate_s|` guarantees that `(b_1=...=b_{S-1}=0, t=0)`
/// is strictly feasible with positive RHS on every constraint — requiring zero Phase-I
/// artificial variables and guaranteeing termination via Bland's anti-cycling rule.
///
/// Returns `Some(Witness)` iff `margin > tol`, otherwise `None` (candidate is LP-dominated).
pub fn find_witness(
  candidate : AlphaVector,
  against : Array[AlphaVector],
  tol~ : Double = 1.0e-9,
) -> Witness? {
  let n = candidate.values.length()
  let m = against.length()
  if m == 0 {
    let p = 1.0 / n.to_double()
    return Some({
      margin: 1.0,
      belief: @model.Belief::new_unchecked(Array::make(n, p)),
    })
  }
  if n == 1 {
    let mut min_margin = 1.0e300
    for i = 0; i < m; i = i + 1 {
      let diff = candidate.values[0] - against[i].values[0]
      if diff < min_margin {
        min_margin = diff
      }
    }
    if min_margin > tol {
      return Some({
        margin: min_margin,
        belief: @model.Belief::new_unchecked([1.0]),
      })
    } else {
      return None
    }
  }

  // Fast rejection: if any single vector in `against` pointwise dominates `candidate`, return None.
  for i = 0; i < m; i = i + 1 {
    if against[i].dominates_pointwise(candidate, tol~) {
      return None
    }
  }

  // Compute shift M so all RHS values are >= 1.0.
  let mut max_diff = 0.0
  for i = 0; i < m; i = i + 1 {
    for s = 0; s < n; s = s + 1 {
      let d = abs_f(against[i].values[s] - candidate.values[s])
      if d > max_diff {
        max_diff = d
      }
    }
  }
  let shift = 1.0 + max_diff

  let d = n - 1 // b_1 .. b_{n-1}
  let t_col = d // shifted objective variable t = delta + M
  let num_rows = m + 1 // m dominance inequalities + 1 simplex constraint
  let num_vars = d + 1 + num_rows // b_1..b_{n-1}, t, slack_0..slack_m
  let cols = num_vars + 1 // + RHS column
  let rhs_col = num_vars

  // Tableau has (num_rows + 1) rows: 0..num_rows-1 are constraints, row `num_rows` is objective.
  let tab = Array::make((num_rows + 1) * cols, 0.0)
  let basis = Array::make(num_rows, 0)

  // Fill dominance constraint rows 0..m-1
  for i = 0; i < m; i = i + 1 {
    let u = against[i].values
    let diff0 = u[0] - candidate.values[0]
    let row_off = i * cols
    for j = 0; j < d; j = j + 1 {
      let diff_j = u[j + 1] - candidate.values[j + 1]
      tab[row_off + j] = diff_j - diff0
    }
    tab[row_off + t_col] = 1.0
    tab[row_off + (d + 1 + i)] = 1.0
    tab[row_off + rhs_col] = shift - diff0
    basis[i] = d + 1 + i
  }

  // Fill simplex constraint row m: sum_{j=0}^{d-1} b_{j+1} + s_m = 1.0
  let simplex_off = m * cols
  for j = 0; j < d; j = j + 1 {
    tab[simplex_off + j] = 1.0
  }
  tab[simplex_off + (d + 1 + m)] = 1.0
  tab[simplex_off + rhs_col] = 1.0
  basis[m] = d + 1 + m

  // Objective row: maximize t  <=>  z - t = 0
  let obj_off = num_rows * cols
  tab[obj_off + t_col] = -1.0

  // Simplex iterations with Bland's rule
  let max_pivots = (num_rows + num_vars + 4) * 20
  for _iter = 0; _iter < max_pivots; _iter = _iter + 1 {
    // Entering column: smallest index with reduced cost < -1e-11 (Bland's rule)
    let mut enter = -1
    for c = 0; c < num_vars; c = c + 1 {
      if tab[obj_off + c] < -1.0e-11 {
        enter = c
        break
      }
    }
    if enter < 0 {
      break
    }

    // Leaving row: minimum ratio test with Bland's tie-breaking on basis[r]
    let mut leave = -1
    let mut best_ratio = 1.0e300
    for r = 0; r < num_rows; r = r + 1 {
      let a_re = tab[r * cols + enter]
      if a_re > 1.0e-11 {
        let rhs = tab[r * cols + rhs_col]
        let ratio = if rhs <= 0.0 { 0.0 } else { rhs / a_re }
        if leave < 0 ||
          ratio < best_ratio - 1.0e-12 ||
          (abs_f(ratio - best_ratio) <= 1.0e-12 && basis[r] < basis[leave]) {
          best_ratio = ratio
          leave = r
        }
      }
    }
    if leave < 0 {
      break
    }

    // Pivot on (leave, enter)
    let leave_off = leave * cols
    let piv = tab[leave_off + enter]
    for c = 0; c < cols; c = c + 1 {
      tab[leave_off + c] = tab[leave_off + c] / piv
    }
    for r = 0; r <= num_rows; r = r + 1 {
      if r == leave {
        continue
      }
      let r_off = r * cols
      let factor = tab[r_off + enter]
      if abs_f(factor) > 1.0e-15 {
        for c = 0; c < cols; c = c + 1 {
          tab[r_off + c] = tab[r_off + c] - factor * tab[leave_off + c]
        }
        tab[r_off + enter] = 0.0
      }
    }
    basis[leave] = enter
  }

  // Extract primal witness belief b*
  let probs = Array::make(n, 0.0)
  let mut sum_tail = 0.0
  for r = 0; r < num_rows; r = r + 1 {
    let v_idx = basis[r]
    if v_idx < d {
      let val = tab[r * cols + rhs_col]
      let clean = if val < 0.0 { 0.0 } else { val }
      probs[v_idx + 1] = clean
      sum_tail = sum_tail + clean
    }
  }
  probs[0] = if 1.0 - sum_tail < 0.0 { 0.0 } else { 1.0 - sum_tail }
  let mut norm = 0.0
  for s = 0; s < n; s = s + 1 {
    norm = norm + probs[s]
  }
  if norm > 0.0 {
    for s = 0; s < n; s = s + 1 {
      probs[s] = probs[s] / norm
    }
  } else {
    probs[0] = 1.0
  }

  // Independently verify exact margin at witness belief b*
  let belief = @model.Belief::new_unchecked(probs)
  let cand_val = candidate.eval(belief)
  let mut verified_margin = 1.0e300
  for i = 0; i < m; i = i + 1 {
    let margin = cand_val - against[i].eval(belief)
    if margin < verified_margin {
      verified_margin = margin
    }
  }
  if verified_margin > tol {
    Some({ margin: verified_margin, belief, })
  } else {
    None
  }
}

///|
/// Lexicographic tie-breaker for two vectors at equal belief value (ensures determinism).
fn lex_greater(a : AlphaVector, b : AlphaVector) -> Bool {
  for s = 0; s < a.values.length(); s = s + 1 {
    if a.values[s] > b.values[s] + 1.0e-12 {
      return true
    }
    if b.values[s] > a.values[s] + 1.0e-12 {
      return false
    }
  }
  a.action < b.action
}

///|
/// Remove exact duplicates and pointwise-dominated alpha vectors in O(k^2 S).
pub fn prune_pointwise(
  vectors : Array[AlphaVector],
  tol~ : Double = 1.0e-10,
) -> Array[AlphaVector] {
  let k = vectors.length()
  let kept : Array[AlphaVector] = []
  let removed = Array::make(k, false)
  for i = 0; i < k; i = i + 1 {
    if removed[i] {
      continue
    }
    for j = i + 1; j < k; j = j + 1 {
      if removed[j] {
        continue
      }
      if vectors[i].dominates_pointwise(vectors[j], tol~) {
        removed[j] = true
      } else if vectors[j].dominates_pointwise(vectors[i], tol~) {
        removed[i] = true
        break
      }
    }
    if !removed[i] {
      kept.push(vectors[i])
    }
  }
  kept
}

///|
/// Lark's Algorithm (White 1991 / Cassandra, Littman & Zhang 1997):
/// Computes the exact minimal parsimonious set of non-dominated alpha vectors
/// using pointwise pre-filtering followed by exact Simplex LP witness discovery.
pub fn prune_lp(
  vectors : Array[AlphaVector],
  tol~ : Double = 1.0e-8,
) -> Array[AlphaVector] {
  let work = prune_pointwise(vectors, tol=tol * 0.1)
  if work.length() <= 1 {
    return work
  }
  let n = work[0].values.length()
  let parsimonious : Array[AlphaVector] = []
  let active = Array::make(work.length(), true)

  // Seed parsimonious set with the corner-optimal vectors at each simplex vertex e_s.
  for s = 0; s < n; s = s + 1 {
    let mut best_idx = -1
    for i = 0; i < work.length(); i = i + 1 {
      if !active[i] {
        continue
      }
      if best_idx < 0 ||
        work[i].values[s] > work[best_idx].values[s] + 1.0e-12 ||
        (
          abs_f(work[i].values[s] - work[best_idx].values[s]) <= 1.0e-12 &&
          lex_greater(work[i], work[best_idx])
        ) {
        best_idx = i
      }
    }
    if best_idx >= 0 {
      active[best_idx] = false
      parsimonious.push(work[best_idx])
    }
  }

  // Iteratively test remaining candidates against `parsimonious` via witness LP.
  let mut idx = 0
  while idx < work.length() {
    if !active[idx] {
      idx = idx + 1
      continue
    }
    match find_witness(work[idx], parsimonious, tol~) {
      None => {
        active[idx] = false
        idx = idx + 1
      }
      Some(w) => {
        // Find the globally best remaining candidate at witness belief `w.belief`.
        let mut best_i = idx
        let mut best_v = work[idx].eval(w.belief)
        for j = 0; j < work.length(); j = j + 1 {
          if !active[j] {
            continue
          }
          let v = work[j].eval(w.belief)
          if v > best_v + 1.0e-12 ||
            (abs_f(v - best_v) <= 1.0e-12 && lex_greater(work[j], work[best_i])) {
            best_v = v
            best_i = j
          }
        }
        active[best_i] = false
        parsimonious.push(work[best_i])
        // If `best_i != idx`, re-check `work[idx]` on the next iteration against expanded `parsimonious`.
        if best_i == idx {
          idx = idx + 1
        }
      }
    }
  }
  parsimonious
}

///|
/// Return each vector in `set` paired with an explicit witness belief where it strictly
/// achieves the maximum margin over all other vectors in `set`.
pub fn extract_witnesses(
  set : AlphaSet,
  tol~ : Double = 1.0e-9,
) -> Array[(Int32, Witness)] {
  let result : Array[(Int32, Witness)] = []
  let k = set.len()
  for i = 0; i < k; i = i + 1 {
    let others : Array[AlphaVector] = []
    for j = 0; j < k; j = j + 1 {
      if j != i {
        others.push(set.vectors[j])
      }
    }
    match find_witness(set.vectors[i], others, tol~) {
      Some(w) => result.push((i, w))
      None => ()
    }
  }
  result
}
