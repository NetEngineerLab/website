"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
function reference(lengthM, velocity, linkGbps, processingUs, mtu) {
  const oneWay = lengthM / (299792458 * velocity);
  const reaction = 2 * oneWay + processingUs * 1e-6;
  const inflight = linkGbps * 1e9 * reaction / 8;
  return { oneWayUs: oneWay * 1e6, reactionUs: reaction * 1e6, inflightBytes: inflight, headroomBytes: inflight + mtu, headroomKiB: (inflight + mtu) / 1024 };
}
const input = { cableLengthM: 100, velocityFactor: 0.67, linkGbps: 25, processingUs: 1, mtuBytes: 9000 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
const expected = reference(100, 0.67, 25, 1, 9000);
for (const [key, value] of Object.entries(expected)) close(result.values[key], value, key);
const faster = engine.calculate({ ...input, linkGbps: 100 });
assert.equal(faster.ok, true);
assert.ok(faster.values.headroomBytes > result.values.headroomBytes);
assert.equal(engine.calculate({ ...input, cableLengthM: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, velocityFactor: 0.4 }).ok, false);
assert.equal(engine.calculate({ ...input, linkGbps: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, processingUs: -1 }).ok, false);
assert.equal(engine.calculate({ ...input, mtuBytes: 32 }).ok, false);
console.log("roce-pfc-headroom-calculator engine tests PASS");
