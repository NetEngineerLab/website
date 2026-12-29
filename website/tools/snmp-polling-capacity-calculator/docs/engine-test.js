"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
const input = { devices: 200, oidsPerDevice: 25, pollIntervalSec: 60, requestBytes: 80, responseBytes: 120 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
const operations = 200 * 25;
const bytes = operations * (80 + 120);
assert.equal(result.values.operations, operations);
close(result.values.pollsPerSec, operations / 60, "rate");
assert.equal(result.values.bytesPerCycle, bytes);
close(result.values.bitsPerSec, bytes * 8 / 60, "bits");
close(result.values.mbps, bytes * 8 / 60 / 1e6, "mbps");
const changed = engine.calculate({ ...input, pollIntervalSec: 30 });
assert.equal(changed.ok, true);
assert.ok(changed.values.mbps > result.values.mbps);
assert.equal(engine.calculate({ ...input, devices: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, pollIntervalSec: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, requestBytes: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, devices: 1.5 }).ok, false);
console.log("snmp-polling-capacity-calculator engine tests PASS");
