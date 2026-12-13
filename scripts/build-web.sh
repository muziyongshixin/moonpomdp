#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "[1/3] Building MoonBit JS ESM foreign library (src/web)..."
moon build --target js --release --strip --deny-warn src/web

mkdir -p docs
cp _build/js/release/build/src/web/web.js docs/moonpomdp.mjs
cp _build/js/release/build/src/web/web.d.ts docs/moonpomdp.d.ts
cp _build/js/release/build/src/web/moonbit.d.ts docs/moonbit.d.ts

echo "[2/3] Verifying compiled MoonBit ESM bundle in Node.js..."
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

echo "[3/3] Done: docs/moonpomdp.mjs ($(du -h docs/moonpomdp.mjs | awk '{print $1}'))"
