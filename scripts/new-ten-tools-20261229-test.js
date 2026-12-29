"use strict";
const { spawnSync } = require("child_process");
const path = require("path");
const ids = [
  "isis-metric-calculator",
  "satellite-propagation-delay-calculator",
  "satellite-doppler-shift-calculator",
  "dhcp-scope-capacity-calculator",
  "snmp-polling-capacity-calculator",
  "ipfix-storage-calculator",
  "qos-queue-bandwidth-allocator",
  "erlang-b-blocking-calculator",
  "voip-delay-budget-calculator",
  "nyquist-symbol-rate-calculator"
];
let failed = 0;
for (const id of ids) {
  const file = path.join(__dirname, "..", "website/tools", id, "docs/engine-test.js");
  const run = spawnSync(process.execPath, [file], { encoding: "utf8" });
  process.stdout.write(run.stdout || "");
  process.stderr.write(run.stderr || "");
  if (run.status !== 0) failed += 1;
}
if (failed) {
  console.error(failed + " new-tool engine tests failed");
  process.exit(1);
}
console.log("New ten tools 2026-12-29 PASS (10 engines)");
