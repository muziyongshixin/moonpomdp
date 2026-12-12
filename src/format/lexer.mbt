///|
/// Source span (1-based line and column) for parser diagnostics.
#derive(Eq, Debug)
pub struct Span {
  line : Int32
  col : Int32
}

///|
/// Errors raised while lexing or parsing a Cassandra `.pomdp` specification.
#derive(Eq, Debug)
pub(all) suberror ParseError {
  UnexpectedChar(Span, Char)
  UnexpectedToken(Span, String)
  UnexpectedEof(String)
  InvalidNumber(Span, String)
  UnknownSymbol(Span, String, String)
  MissingSection(String)
  ValidationFailed(@model.ValidationError)
}

///|
pub impl Show for ParseError with fn output(self, logger) {
  match self {
    UnexpectedChar(sp, ch) =>
      logger.write_string(
        "line \{sp.line}:\{sp.col}: unexpected character '\{ch}'",
      )
    UnexpectedToken(sp, msg) =>
      logger.write_string("line \{sp.line}:\{sp.col}: \{msg}")
    UnexpectedEof(msg) => logger.write_string("unexpected end of file: \{msg}")
    InvalidNumber(sp, raw) =>
      logger.write_string(
        "line \{sp.line}:\{sp.col}: invalid numeric literal '\{raw}'",
      )
    UnknownSymbol(sp, kind, name) =>
      logger.write_string(
        "line \{sp.line}:\{sp.col}: unknown \{kind} '\{name}'",
      )
    MissingSection(sec) =>
      logger.write_string("missing required preamble field '\{sec}'")
    ValidationFailed(err) =>
      logger.write_string("model validation failed: \{err}")
  }
}

///|
#derive(Eq, Debug)
enum TokenKind {
  Colon
  Star
  Word(String)
  Number(Double, String)
  Eof
}

///|
#derive(Eq, Debug)
struct Token {
  kind : TokenKind
  span : Span
}

///|
fn is_whitespace(ch : Char) -> Bool {
  ch == ' ' || ch == '\t' || ch == '\r' || ch == '\n'
}

///|
fn is_ident_char(ch : Char) -> Bool {
  (ch >= 'a' && ch <= 'z') ||
  (ch >= 'A' && ch <= 'Z') ||
  (ch >= '0' && ch <= '9') ||
  ch == '_' ||
  ch == '-' ||
  ch == '.' ||
  ch == '+' ||
  ch == '/'
}

///|
fn try_parse_number(raw : String) -> Double? {
  // Fast check: must start with digit, '+', '-', or '.' and contain at least one digit
  let chars = raw.to_array()
  if chars.length() == 0 {
    return None
  }
  let c0 = chars[0]
  let valid_start = (c0 >= '0' && c0 <= '9') ||
    c0 == '-' ||
    c0 == '+' ||
    c0 == '.'
  if !valid_start {
    return None
  }
  let mut has_digit = false
  for i = 0; i < chars.length(); i = i + 1 {
    let c = chars[i]
    if c >= '0' && c <= '9' {
      has_digit = true
    } else if c != '.' && c != '-' && c != '+' && c != 'e' && c != 'E' {
      return None
    }
  }
  if !has_digit {
    return None
  }
  let normalized = if c0 == '+' {
    let buf = StringBuilder()
    for i = 1; i < chars.length(); i = i + 1 {
      buf.write_char(chars[i])
    }
    buf.to_string()
  } else {
    raw
  }
  Some(@string.parse_double(normalized)) catch {
    _ => None
  }
}

///|
/// Tokenize a Cassandra `.pomdp` source string.
fn tokenize(input : String) -> Array[Token] raise ParseError {
  let chars = input.to_array()
  let n = chars.length()
  let tokens : Array[Token] = []
  let mut i = 0
  let mut line = 1
  let mut col = 1
  while i < n {
    let ch = chars[i]
    if ch == '#' {
      while i < n && chars[i] != '\n' {
        i = i + 1
        col = col + 1
      }
      continue
    }
    if is_whitespace(ch) {
      if ch == '\n' {
        line = line + 1
        col = 1
      } else {
        col = col + 1
      }
      i = i + 1
      continue
    }
    let span : Span = { line, col, }
    if ch == ':' {
      tokens.push({ kind: Colon, span, })
      i = i + 1
      col = col + 1
      continue
    }
    if ch == '*' {
      tokens.push({ kind: Star, span, })
      i = i + 1
      col = col + 1
      continue
    }
    if is_ident_char(ch) {
      let buf = StringBuilder()
      while i < n && is_ident_char(chars[i]) {
        buf.write_char(chars[i])
        i = i + 1
        col = col + 1
      }
      let raw = buf.to_string()
      match try_parse_number(raw) {
        Some(v) => tokens.push({ kind: Number(v, raw), span, })
        None => tokens.push({ kind: Word(raw), span, })
      }
      continue
    }
    raise UnexpectedChar(span, ch)
  }
  tokens.push({ kind: Eof, span: { line, col, }, })
  tokens
}
