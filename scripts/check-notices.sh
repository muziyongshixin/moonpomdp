#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

required_files=(
  "LICENSE"
  "NOTICE"
  "THIRD_PARTY_NOTICES.md"
  "docs/NOTICE"
  "docs/THIRD_PARTY_NOTICES.txt"
  "docs/moonpomdp.mjs"
  "docs/index.html"
)

for f in "${required_files[@]}"; do
  if [ ! -s "$f" ]; then
    echo "[FAIL] Required compliance file missing or empty: $f" >&2
    exit 1
  fi
done

if ! cmp -s "NOTICE" "docs/NOTICE"; then
  echo "[FAIL] docs/NOTICE does not match root NOTICE. Run bash scripts/build-web.sh to sync." >&2
  exit 1
fi

first_line="$(head -n 1 docs/moonpomdp.mjs)"
if [ "$first_line" != "/*!" ]; then
  echo "[FAIL] docs/moonpomdp.mjs must start with '/*!' license banner on line 1 (got: $first_line)" >&2
  exit 1
fi

require_pattern() {
  local file="$1"
  local pattern="$2"
  if ! grep -Fq "$pattern" "$file"; then
    echo "[FAIL] Missing required notice text in $file: $pattern" >&2
    exit 1
  fi
}

# Verify top-of-file Go BSD-3-Clause notice inside the first 45 lines of docs/moonpomdp.mjs
banner_head="$(head -n 45 docs/moonpomdp.mjs)"
for pat in \
  "moonbitlang/core" \
  "International Digital Economy Academy" \
  "strconv_eisel_lemire.mbt" \
  "strconv_eisel_lemire_table.mbt" \
  "atofeisel.go" \
  "pow10tab.go" \
  "Copyright (c) 2009 The Go Authors. All rights reserved." \
  "Copyright 2009 The Go Authors." \
  "Redistributions of source code must retain the above copyright" \
  "Redistributions in binary form must reproduce the above" \
  "Neither the name of Google LLC nor the names of its" \
  "THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS" \
  "OF THE POSSIBILITY OF SUCH DAMAGE." \
  "./NOTICE" \
  "./THIRD_PARTY_NOTICES.txt"; do
  if ! printf '%s\n' "$banner_head" | grep -Fq "$pat"; then
    echo "[FAIL] Missing required text in top 45 lines of docs/moonpomdp.mjs: $pat" >&2
    exit 1
  fi
done

# Verify full upstream moonbitlang/core notices in all notice files and JS bundle
notice_targets=(
  "NOTICE"
  "THIRD_PARTY_NOTICES.md"
  "docs/NOTICE"
  "docs/THIRD_PARTY_NOTICES.txt"
  "docs/moonpomdp.mjs"
)

for target in "${notice_targets[@]}"; do
  for pat in \
    "International Digital Economy Academy" \
    "Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved." \
    "Copyright 2016, the V8 project authors. All rights reserved." \
    "strconv_eisel_lemire.mbt" \
    "strconv_eisel_lemire_table.mbt" \
    "internal/strconv/atofeisel.go" \
    "internal/strconv/pow10tab.go" \
    "Copyright 2009 The Go Authors." \
    "Redistributions of source code must retain the above copyright" \
    "Redistributions in binary form must reproduce the above" \
    "Neither the name of Google LLC nor the names of its" \
    "THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS" \
    "OF THE POSSIBILITY OF SUCH DAMAGE." \
    "Copyright (c) 2017-2018 Arm Limited." \
    "Copyright (c) 2005-2020 Rich Felker, et al." \
    "Copyright (c) 1992-2026 The FreeBSD Project." \
    "Copyright (c) 2024 Orson Peters"; do
    require_pattern "$target" "$pat"
  done
done

# Verify UI footer links to browser notice files
require_pattern "docs/index.html" "./NOTICE"
require_pattern "docs/index.html" "./THIRD_PARTY_NOTICES.txt"

echo "[PASS] Third-party license & notice compliance verified across repo and docs/ distribution."
