#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "[1/4] Building MoonBit JS ESM foreign library (src/web)..."
moon build --target js --release --strip --deny-warn src/web

echo "[2/4] Injecting third-party license banner and syncing browser notices..."
mkdir -p docs
cp NOTICE docs/NOTICE
cp _build/js/release/build/src/web/web.d.ts docs/moonpomdp.d.ts
cp _build/js/release/build/src/web/moonbit.d.ts docs/moonbit.d.ts

node -e '
const fs = require("fs");

const noticeRaw = fs.readFileSync("NOTICE", "utf8");
const beginMarker = "BEGIN VERBATIM UPSTREAM moonbitlang/core NOTICE";
const endMarker = "END VERBATIM UPSTREAM moonbitlang/core NOTICE";
const beginIdx = noticeRaw.indexOf(beginMarker);
const endIdx = noticeRaw.indexOf(endMarker);
if (beginIdx === -1 || endIdx === -1 || endIdx <= beginIdx) {
  throw new Error("Could not locate verbatim moonbitlang/core NOTICE block in NOTICE");
}
const afterBeginHeader = noticeRaw.indexOf("--------------------------------------------------------------------------------", beginIdx);
const beforeEndHeader = noticeRaw.lastIndexOf("--------------------------------------------------------------------------------", endIdx);
if (afterBeginHeader === -1 || beforeEndHeader === -1 || beforeEndHeader <= afterBeginHeader) {
  throw new Error("Malformed verbatim NOTICE delimiters in NOTICE");
}
const coreNotice = noticeRaw
  .slice(afterBeginHeader + "--------------------------------------------------------------------------------".length, beforeEndHeader)
  .trim();

const goStart = coreNotice.indexOf("Copyright 2009 The Go Authors.");
const goEndMarker = "OF THE POSSIBILITY OF SUCH DAMAGE.";
const goEnd = coreNotice.indexOf(goEndMarker, goStart);
if (goStart === -1 || goEnd === -1) {
  throw new Error("Could not locate verbatim Go BSD-3-Clause license inside NOTICE");
}
const goBsdVerbatim = coreNotice.slice(goStart, goEnd + goEndMarker.length).trim();

const headerLines = [
  "MoonPOMDP — Compiled Browser ES Module Bundle (docs/moonpomdp.mjs)",
  "Copyright 2026 MoonPOMDP Authors — Licensed under the Apache License, Version 2.0.",
  "Full notices: ./NOTICE and ./THIRD_PARTY_NOTICES.txt",
  "",
  "Includes runtime code & numeric tables from moonbitlang/core (Apache-2.0,",
  "International Digital Economy Academy, https://github.com/moonbitlang/core),",
  "including the Go-derived Eisel-Lemire float parser & pow10 tables",
  "(internal/strconv/strconv_eisel_lemire.mbt & strconv_eisel_lemire_table.mbt,",
  "adapted from Go 1.26.2 internal/strconv/atofeisel.go & pow10tab.go).",
  "",
  "Go BSD-3-Clause License (applies to Go-derived strconv parser & tables):",
  "Copyright (c) 2009 The Go Authors. All rights reserved.",
  "Copyright 2025 The Go Authors. All rights reserved.",
  ...goBsdVerbatim.split("\n"),
  "",
  "================================================================================",
  "COMPLETE VERBATIM UPSTREAM moonbitlang/core NOTICE",
  "Source: https://github.com/moonbitlang/core/blob/main/NOTICE",
  "================================================================================",
  "",
  ...coreNotice.split("\n"),
];

for (const line of headerLines) {
  if (line.includes("*/")) {
    throw new Error("Unsafe block-comment terminator found in license banner");
  }
}

const banner = [
  "/*!",
  ...headerLines.map((l) => (l.length ? " * " + l : " *")),
  " */",
  "",
].join("\n");

const jsBody = fs.readFileSync("_build/js/release/build/src/web/web.js", "utf8");
fs.writeFileSync("docs/moonpomdp.mjs", banner + jsBody, "utf8");
'

echo "[3/4] Checking third-party license & notice compliance..."
bash scripts/check-notices.sh

echo "[4/4] Verifying compiled MoonBit ESM bundle in Node.js..."
node -e '
import("./docs/moonpomdp.mjs").then((m) => {
  const presets = JSON.parse(m.list_presets());
  if (!presets.ok || presets.presets.length !== 6) {
    throw new Error("list_presets failed");
  }
  const tiger = presets.presets[0].cassandra;
  const solved = JSON.parse(m.solve_cassandra(tiger, "", 4));
  if (!solved.ok || !solved.certificate.valid) {
    throw new Error("solve_cassandra failed or uncertified");
  }
  const stepped = JSON.parse(m.step_belief(tiger, "[0.5, 0.5]", 0, 0));
  if (!stepped.ok || Math.abs(stepped.next_belief[0] - 0.85) > 1e-6) {
    throw new Error("step_belief Bayesian update mismatch");
  }
  const pomcp = JSON.parse(m.plan_online_pomcp(tiger, "[0.5, 0.5]", 600, 42));
  if (!pomcp.ok || pomcp.best_action_name !== "listen") {
    throw new Error("plan_online_pomcp mismatch");
  }
  console.log("[PASS] Node ESM verification:", {
    presets: presets.presets.length,
    tiger_pbvi: solved.solvers.pbvi.start_value.toFixed(3),
    tiger_perseus: solved.solvers.perseus.start_value.toFixed(3),
    tiger_fib: solved.solvers.fib.start_value.toFixed(3),
    cert_valid: solved.certificate.valid,
    step_b0: stepped.next_belief[0],
    pomcp_best: pomcp.best_action_name,
  });
});
'

echo "[DONE] docs/moonpomdp.mjs ($(du -h docs/moonpomdp.mjs | awk '{print $1}'))"
