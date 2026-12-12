///|
priv struct Parser {
  tokens : Array[Token]
  mut pos : Int32
}

///|
fn Parser::peek(self : Parser) -> Token {
  if self.pos < self.tokens.length() {
    self.tokens[self.pos]
  } else {
    self.tokens[self.tokens.length() - 1]
  }
}

///|
fn Parser::peek_at(self : Parser, offset : Int32) -> Token {
  let idx = self.pos + offset
  if idx < self.tokens.length() {
    self.tokens[idx]
  } else {
    self.tokens[self.tokens.length() - 1]
  }
}

///|
fn Parser::advance(self : Parser) -> Token {
  let tok = self.peek()
  if self.pos + 1 < self.tokens.length() {
    self.pos = self.pos + 1
  }
  tok
}

///|
fn Parser::expect_colon(self : Parser, ctx : String) -> Unit raise ParseError {
  let tok = self.advance()
  match tok.kind {
    Colon => ()
    _ => raise UnexpectedToken(tok.span, "expected ':' in \{ctx}")
  }
}

///|
fn is_statement_head(p : Parser) -> Bool {
  let t0 = p.peek()
  match t0.kind {
    Eof => true
    Word(w) =>
      if w == "discount" ||
        w == "values" ||
        w == "states" ||
        w == "actions" ||
        w == "observations" ||
        w == "T" ||
        w == "O" ||
        w == "R" {
        p.peek_at(1).kind is Colon
      } else if w == "start" {
        match p.peek_at(1).kind {
          Colon => true
          Word(sub) =>
            (sub == "include" || sub == "exclude") && p.peek_at(2).kind is Colon
          _ => false
        }
      } else {
        false
      }
    _ => false
  }
}

///|
fn Parser::parse_double(self : Parser, ctx : String) -> Double raise ParseError {
  let tok = self.advance()
  match tok.kind {
    Number(v, _) => v
    _ => raise UnexpectedToken(tok.span, "expected number in \{ctx}")
  }
}

///|
fn parse_nonneg_int(tok : Token) -> Int32? {
  match tok.kind {
    Number(v, raw) => {
      let chars = raw.to_array()
      if chars.length() == 0 {
        return None
      }
      for i = 0; i < chars.length(); i = i + 1 {
        if chars[i] < '0' || chars[i] > '9' {
          return None
        }
      }
      let iv = v.to_int()
      if iv >= 0 && iv.to_double() == v {
        Some(iv)
      } else {
        None
      }
    }
    _ => None
  }
}

///|
fn resolve_indices(
  tok : Token,
  names : Array[String],
  kind : String,
) -> Array[Int32] raise ParseError {
  match tok.kind {
    Star => {
      let all : Array[Int32] = []
      for i = 0; i < names.length(); i = i + 1 {
        all.push(i)
      }
      all
    }
    Word(w) => {
      for i = 0; i < names.length(); i = i + 1 {
        if names[i] == w {
          return [i]
        }
      }
      raise UnknownSymbol(tok.span, kind, w)
    }
    Number(_, raw) => {
      match parse_nonneg_int(tok) {
        Some(idx) => if idx >= 0 && idx < names.length() { return [idx] }
        None => ()
      }
      // Also allow numeric string state names
      for i = 0; i < names.length(); i = i + 1 {
        if names[i] == raw {
          return [i]
        }
      }
      raise UnknownSymbol(tok.span, kind, raw)
    }
    _ => raise UnexpectedToken(tok.span, "expected \{kind} identifier or '*'")
  }
}

///|
fn parse_name_list(
  p : Parser,
  prefix : String,
  kind : String,
) -> Array[String] raise ParseError {
  // Either a single positive integer count (e.g. `states: 4`) or a list of identifiers.
  let first = p.peek()
  if !is_statement_head(p) {
    match parse_nonneg_int(first) {
      Some(count) =>
        if count > 0 {
          // Check if next token is a statement head or EOF -> count form!
          let saved = p.pos
          ignore(p.advance())
          if is_statement_head(p) {
            let names : Array[String] = []
            for i = 0; i < count; i = i + 1 {
              names.push("\{prefix}\{i}")
            }
            return names
          } else {
            p.pos = saved
          }
        }
      None => ()
    }
  }
  let names : Array[String] = []
  while !is_statement_head(p) {
    let tok = p.advance()
    match tok.kind {
      Word(w) => names.push(w)
      Number(_, raw) => names.push(raw)
      _ => raise UnexpectedToken(tok.span, "expected \{kind} name")
    }
  }
  if names.length() == 0 {
    raise UnexpectedToken(p.peek().span, "empty \{kind} declaration")
  }
  names
}

///|
priv enum StartSpec {
  Unset
  Uniform
  Explicit(Array[Double])
  Include(Array[String])
  Exclude(Array[String])
  Single(Token)
}

///|
/// Parse a Cassandra `.pomdp` specification into a validated `@model.Pomdp`.
///
/// Supports:
/// - `discount`, `values` (`reward` or `cost`, automatically normalized to rewards),
/// - `states`, `actions`, `observations` (both integer counts and named lists),
/// - `start` (`uniform`, probability vector, single state, `start include:`, `start exclude:`),
/// - `T:`, `O:`, `R:` statements in any order with wildcards `*`, `uniform`, `identity`, `reset`,
///   single-entry, row-vector, and full matrix blocks.
pub fn parse_cassandra(
  input : String,
  name~ : String = "parsed-pomdp",
) -> @model.Pomdp raise ParseError {
  let tokens = tokenize(input)
  let p : Parser = { tokens, pos: 0, }

  let mut discount : Double? = None
  let mut is_cost = false
  let mut states : Array[String]? = None
  let mut actions : Array[String]? = None
  let mut observations : Array[String]? = None
  let mut start_spec : StartSpec = Unset

  // First pass parses preamble until we encounter T:/O:/R: or EOF.
  // Because T/O/R require known S, A, O dimensions, we lazily allocate tables on first T/O/R.
  let mut tables_init = false
  let mut t_table : Array[Double] = []
  let mut o_table : Array[Double] = []
  let mut r4_table : Array[Double] = []
  let mut s_arr : Array[String] = []
  let mut a_arr : Array[String] = []
  let mut o_arr : Array[String] = []

  fn ensure_tables() -> Unit raise ParseError {
    if tables_init {
      return
    }
    match (states, actions, observations) {
      (Some(ss), Some(aa), Some(oo)) => {
        s_arr = ss
        a_arr = aa
        o_arr = oo
        let ns = ss.length()
        let na = aa.length()
        let no = oo.length()
        t_table = Array::make(na * ns * ns, 0.0)
        o_table = Array::make(na * ns * no, 0.0)
        r4_table = Array::make(na * ns * ns * no, 0.0)
        tables_init = true
      }
      (None, _, _) => raise MissingSection("states")
      (_, None, _) => raise MissingSection("actions")
      (_, _, None) => raise MissingSection("observations")
    }
  }

  while !(p.peek().kind is Eof) {
    let head = p.advance()
    match head.kind {
      Word("discount") => {
        p.expect_colon("discount")
        discount = Some(p.parse_double("discount"))
      }
      Word("values") => {
        p.expect_colon("values")
        let tok = p.advance()
        match tok.kind {
          Word("reward") => is_cost = false
          Word("cost") => is_cost = true
          _ =>
            raise UnexpectedToken(
              tok.span,
              "expected 'reward' or 'cost' after 'values:'",
            )
        }
      }
      Word("states") => {
        p.expect_colon("states")
        states = Some(parse_name_list(p, "s", "state"))
      }
      Word("actions") => {
        p.expect_colon("actions")
        actions = Some(parse_name_list(p, "a", "action"))
      }
      Word("observations") => {
        p.expect_colon("observations")
        observations = Some(parse_name_list(p, "o", "observation"))
      }
      Word("start") =>
        match p.peek().kind {
          Word("include") => {
            ignore(p.advance())
            p.expect_colon("start include")
            let inc : Array[String] = []
            while !is_statement_head(p) {
              let t = p.advance()
              match t.kind {
                Word(w) => inc.push(w)
                Number(_, raw) => inc.push(raw)
                _ =>
                  raise UnexpectedToken(
                    t.span,
                    "expected state in start include",
                  )
              }
            }
            start_spec = Include(inc)
          }
          Word("exclude") => {
            ignore(p.advance())
            p.expect_colon("start exclude")
            let exc : Array[String] = []
            while !is_statement_head(p) {
              let t = p.advance()
              match t.kind {
                Word(w) => exc.push(w)
                Number(_, raw) => exc.push(raw)
                _ =>
                  raise UnexpectedToken(
                    t.span,
                    "expected state in start exclude",
                  )
              }
            }
            start_spec = Exclude(exc)
          }
          Colon => {
            ignore(p.advance())
            match p.peek().kind {
              Word("uniform") => {
                ignore(p.advance())
                start_spec = Uniform
              }
              Number(_, _) => {
                // Could be a vector of S probabilities or a single state index.
                let first_tok = p.advance()
                if is_statement_head(p) {
                  start_spec = Single(first_tok)
                } else {
                  let vals : Array[Double] = []
                  match first_tok.kind {
                    Number(v, _) => vals.push(v)
                    _ => ()
                  }
                  while !is_statement_head(p) {
                    vals.push(p.parse_double("start distribution"))
                  }
                  start_spec = Explicit(vals)
                }
              }
              Word(_) => {
                let st_tok = p.advance()
                start_spec = Single(st_tok)
              }
              _ =>
                raise UnexpectedToken(
                  p.peek().span,
                  "expected 'uniform', state, or probability distribution after 'start:'",
                )
            }
          }
          _ =>
            raise UnexpectedToken(
              p.peek().span,
              "expected ':', 'include:', or 'exclude:' after 'start'",
            )
        }
      Word("T") => {
        ensure_tables()
        let ns = s_arr.length()
        p.expect_colon("T")
        let act_tok = p.advance()
        let acts = resolve_indices(act_tok, a_arr, "action")
        if p.peek().kind is Colon {
          ignore(p.advance())
          let s_tok = p.advance()
          let starts = resolve_indices(s_tok, s_arr, "state")
          if p.peek().kind is Colon {
            // Form 1: T: <action> : <start> : <end> <prob>
            ignore(p.advance())
            let e_tok = p.advance()
            let ends = resolve_indices(e_tok, s_arr, "state")
            let prob = p.parse_double("T probability")
            for ia = 0; ia < acts.length(); ia = ia + 1 {
              let a = acts[ia]
              for is_ = 0; is_ < starts.length(); is_ = is_ + 1 {
                let s = starts[is_]
                for ie = 0; ie < ends.length(); ie = ie + 1 {
                  let sp = ends[ie]
                  t_table[a * ns * ns + s * ns + sp] = prob
                }
              }
            }
          } else {
            // Form 2: T: <action> : <start> \n (uniform | reset | p_0 ... p_{S-1})
            match p.peek().kind {
              Word("uniform") => {
                ignore(p.advance())
                let u = 1.0 / ns.to_double()
                for ia = 0; ia < acts.length(); ia = ia + 1 {
                  let a = acts[ia]
                  for is_ = 0; is_ < starts.length(); is_ = is_ + 1 {
                    let s = starts[is_]
                    for sp = 0; sp < ns; sp = sp + 1 {
                      t_table[a * ns * ns + s * ns + sp] = u
                    }
                  }
                }
              }
              _ => {
                let row : Array[Double] = []
                for _sp = 0; _sp < ns; _sp = _sp + 1 {
                  row.push(p.parse_double("T row"))
                }
                for ia = 0; ia < acts.length(); ia = ia + 1 {
                  let a = acts[ia]
                  for is_ = 0; is_ < starts.length(); is_ = is_ + 1 {
                    let s = starts[is_]
                    for sp = 0; sp < ns; sp = sp + 1 {
                      t_table[a * ns * ns + s * ns + sp] = row[sp]
                    }
                  }
                }
              }
            }
          }
        } else {
          // Form 3: T: <action> \n (uniform | identity | S*S matrix)
          match p.peek().kind {
            Word("uniform") => {
              ignore(p.advance())
              let u = 1.0 / ns.to_double()
              for ia = 0; ia < acts.length(); ia = ia + 1 {
                let a = acts[ia]
                for s = 0; s < ns; s = s + 1 {
                  for sp = 0; sp < ns; sp = sp + 1 {
                    t_table[a * ns * ns + s * ns + sp] = u
                  }
                }
              }
            }
            Word("identity") => {
              ignore(p.advance())
              for ia = 0; ia < acts.length(); ia = ia + 1 {
                let a = acts[ia]
                for s = 0; s < ns; s = s + 1 {
                  for sp = 0; sp < ns; sp = sp + 1 {
                    t_table[a * ns * ns + s * ns + sp] = if s == sp {
                      1.0
                    } else {
                      0.0
                    }
                  }
                }
              }
            }
            _ => {
              let mat : Array[Double] = []
              for _k = 0; _k < ns * ns; _k = _k + 1 {
                mat.push(p.parse_double("T matrix"))
              }
              for ia = 0; ia < acts.length(); ia = ia + 1 {
                let a = acts[ia]
                for idx = 0; idx < ns * ns; idx = idx + 1 {
                  t_table[a * ns * ns + idx] = mat[idx]
                }
              }
            }
          }
        }
      }
      Word("O") => {
        ensure_tables()
        let ns = s_arr.length()
        let no = o_arr.length()
        p.expect_colon("O")
        let act_tok = p.advance()
        let acts = resolve_indices(act_tok, a_arr, "action")
        if p.peek().kind is Colon {
          ignore(p.advance())
          let e_tok = p.advance()
          let ends = resolve_indices(e_tok, s_arr, "state")
          if p.peek().kind is Colon {
            // Form 1: O: <action> : <end-state> : <obs> <prob>
            ignore(p.advance())
            let o_tok = p.advance()
            let obss = resolve_indices(o_tok, o_arr, "observation")
            let prob = p.parse_double("O probability")
            for ia = 0; ia < acts.length(); ia = ia + 1 {
              let a = acts[ia]
              for ie = 0; ie < ends.length(); ie = ie + 1 {
                let sp = ends[ie]
                for io = 0; io < obss.length(); io = io + 1 {
                  let o = obss[io]
                  o_table[a * ns * no + sp * no + o] = prob
                }
              }
            }
          } else {
            // Form 2: O: <action> : <end-state> \n (uniform | p_0 ... p_{O-1})
            match p.peek().kind {
              Word("uniform") => {
                ignore(p.advance())
                let u = 1.0 / no.to_double()
                for ia = 0; ia < acts.length(); ia = ia + 1 {
                  let a = acts[ia]
                  for ie = 0; ie < ends.length(); ie = ie + 1 {
                    let sp = ends[ie]
                    for o = 0; o < no; o = o + 1 {
                      o_table[a * ns * no + sp * no + o] = u
                    }
                  }
                }
              }
              _ => {
                let row : Array[Double] = []
                for _o = 0; _o < no; _o = _o + 1 {
                  row.push(p.parse_double("O row"))
                }
                for ia = 0; ia < acts.length(); ia = ia + 1 {
                  let a = acts[ia]
                  for ie = 0; ie < ends.length(); ie = ie + 1 {
                    let sp = ends[ie]
                    for o = 0; o < no; o = o + 1 {
                      o_table[a * ns * no + sp * no + o] = row[o]
                    }
                  }
                }
              }
            }
          }
        } else {
          // Form 3: O: <action> \n (uniform | S*O matrix)
          match p.peek().kind {
            Word("uniform") => {
              ignore(p.advance())
              let u = 1.0 / no.to_double()
              for ia = 0; ia < acts.length(); ia = ia + 1 {
                let a = acts[ia]
                for sp = 0; sp < ns; sp = sp + 1 {
                  for o = 0; o < no; o = o + 1 {
                    o_table[a * ns * no + sp * no + o] = u
                  }
                }
              }
            }
            _ => {
              let mat : Array[Double] = []
              for _k = 0; _k < ns * no; _k = _k + 1 {
                mat.push(p.parse_double("O matrix"))
              }
              for ia = 0; ia < acts.length(); ia = ia + 1 {
                let a = acts[ia]
                for idx = 0; idx < ns * no; idx = idx + 1 {
                  o_table[a * ns * no + idx] = mat[idx]
                }
              }
            }
          }
        }
      }
      Word("R") => {
        ensure_tables()
        let ns = s_arr.length()
        let no = o_arr.length()
        let sign = if is_cost { -1.0 } else { 1.0 }
        p.expect_colon("R")
        let act_tok = p.advance()
        let acts = resolve_indices(act_tok, a_arr, "action")
        p.expect_colon("R start-state")
        let s_tok = p.advance()
        let starts = resolve_indices(s_tok, s_arr, "state")
        if p.peek().kind is Colon {
          ignore(p.advance())
          let e_tok = p.advance()
          let ends = resolve_indices(e_tok, s_arr, "state")
          if p.peek().kind is Colon {
            // Form 1: R: <a> : <s> : <s'> : <o> <val>
            ignore(p.advance())
            let o_tok = p.advance()
            let obss = resolve_indices(o_tok, o_arr, "observation")
            let val = sign * p.parse_double("R value")
            for ia = 0; ia < acts.length(); ia = ia + 1 {
              let a = acts[ia]
              for is_ = 0; is_ < starts.length(); is_ = is_ + 1 {
                let s = starts[is_]
                for ie = 0; ie < ends.length(); ie = ie + 1 {
                  let sp = ends[ie]
                  for io = 0; io < obss.length(); io = io + 1 {
                    let o = obss[io]
                    r4_table[((a * ns + s) * ns + sp) * no + o] = val
                  }
                }
              }
            }
          } else {
            // Form 2: R: <a> : <s> : <s'> \n v_0 ... v_{O-1}
            let row : Array[Double] = []
            for _o = 0; _o < no; _o = _o + 1 {
              row.push(sign * p.parse_double("R obs vector"))
            }
            for ia = 0; ia < acts.length(); ia = ia + 1 {
              let a = acts[ia]
              for is_ = 0; is_ < starts.length(); is_ = is_ + 1 {
                let s = starts[is_]
                for ie = 0; ie < ends.length(); ie = ie + 1 {
                  let sp = ends[ie]
                  for o = 0; o < no; o = o + 1 {
                    r4_table[((a * ns + s) * ns + sp) * no + o] = row[o]
                  }
                }
              }
            }
          }
        } else {
          // Form 3: R: <a> : <s> \n S*O matrix
          let mat : Array[Double] = []
          for _k = 0; _k < ns * no; _k = _k + 1 {
            mat.push(sign * p.parse_double("R matrix"))
          }
          for ia = 0; ia < acts.length(); ia = ia + 1 {
            let a = acts[ia]
            for is_ = 0; is_ < starts.length(); is_ = is_ + 1 {
              let s = starts[is_]
              for sp = 0; sp < ns; sp = sp + 1 {
                for o = 0; o < no; o = o + 1 {
                  r4_table[((a * ns + s) * ns + sp) * no + o] = mat[sp * no + o]
                }
              }
            }
          }
        }
      }
      _ =>
        raise UnexpectedToken(
          head.span,
          "expected preamble or T:/O:/R: statement",
        )
    }
  }

  ensure_tables()
  let gamma = match discount {
    Some(g) => g
    None => raise MissingSection("discount")
  }
  let ns = s_arr.length()
  let na = a_arr.length()
  let no = o_arr.length()

  // Resolve start belief
  let start_probs = match start_spec {
    Unset | Uniform => Array::make(ns, 1.0 / ns.to_double())
    Explicit(vals) => vals
    Single(tok) => {
      let idxs = resolve_indices(tok, s_arr, "state")
      let probs = Array::make(ns, 0.0)
      let p_each = 1.0 / idxs.length().to_double()
      for i = 0; i < idxs.length(); i = i + 1 {
        probs[idxs[i]] = p_each
      }
      probs
    }
    Include(names) => {
      let probs = Array::make(ns, 0.0)
      let mut cnt = 0
      for i = 0; i < names.length(); i = i + 1 {
        let mut found = false
        for s = 0; s < ns; s = s + 1 {
          if s_arr[s] == names[i] {
            probs[s] = 1.0
            cnt = cnt + 1
            found = true
            break
          }
        }
        if !found {
          raise UnknownSymbol({ line: 1, col: 1, }, "state", names[i])
        }
      }
      if cnt == 0 {
        raise UnexpectedToken({ line: 1, col: 1, }, "empty start include list")
      }
      for s = 0; s < ns; s = s + 1 {
        probs[s] = probs[s] / cnt.to_double()
      }
      probs
    }
    Exclude(names) => {
      let probs = Array::make(ns, 1.0)
      for i = 0; i < names.length(); i = i + 1 {
        let mut found = false
        for s = 0; s < ns; s = s + 1 {
          if s_arr[s] == names[i] {
            probs[s] = 0.0
            found = true
            break
          }
        }
        if !found {
          raise UnknownSymbol({ line: 1, col: 1, }, "state", names[i])
        }
      }
      let mut cnt = 0
      for s = 0; s < ns; s = s + 1 {
        if probs[s] > 0.5 {
          cnt = cnt + 1
        }
      }
      if cnt == 0 {
        raise UnexpectedToken(
          { line: 1, col: 1, },
          "start exclude removes all states",
        )
      }
      for s = 0; s < ns; s = s + 1 {
        probs[s] = probs[s] / cnt.to_double()
      }
      probs
    }
  }

  // Fold R(a, s, s', o) -> expected R(s, a) = sum_{s'} T(s'|s,a) sum_o O(o|s',a) R(a, s, s', o)
  let rewards = Array::make(na * ns, 0.0)
  for a = 0; a < na; a = a + 1 {
    for s = 0; s < ns; s = s + 1 {
      let mut acc = 0.0
      for sp = 0; sp < ns; sp = sp + 1 {
        let t_p = t_table[a * ns * ns + s * ns + sp]
        if t_p == 0.0 {
          continue
        }
        let mut obs_r = 0.0
        for o = 0; o < no; o = o + 1 {
          let o_p = o_table[a * ns * no + sp * no + o]
          if o_p != 0.0 {
            obs_r = obs_r + o_p * r4_table[((a * ns + s) * ns + sp) * no + o]
          }
        }
        acc = acc + t_p * obs_r
      }
      rewards[a * ns + s] = acc
    }
  }

  @model.Pomdp::new(
    name, s_arr, a_arr, o_arr, gamma, start_probs, t_table, o_table, rewards,
  ) catch {
    e => raise ValidationFailed(e)
  }
}
