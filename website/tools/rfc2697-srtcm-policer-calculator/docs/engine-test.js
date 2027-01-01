"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
const input = { cirMbps: 8, cbsBytes: 2000, ebsBytes: 2000, packetBytes: 1500, idleSeconds: 0 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
assert.equal(result.display.packetColor, "green");
close(result.values.cirBytesPerSec, 8e6 / 8, "cir");
assert.equal(result.values.tcAfter, 500);
assert.equal(result.values.teAfter, 2000);
close(result.values.cbsFillSeconds, 2000 / (8e6 / 8), "fill");
const yellow = engine.calculate({ ...input, cbsBytes: 1000, packetBytes: 1500 });
assert.equal(yellow.ok, true);
assert.equal(yellow.display.packetColor, "yellow");
assert.equal(yellow.values.tcAfter, 1000);
assert.equal(yellow.values.teAfter, 500);
const red = engine.calculate({ ...input, packetBytes: 4500 });
assert.equal(red.ok, true);
assert.equal(red.display.packetColor, "red");
assert.equal(engine.calculate({ ...input, cirMbps: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, cbsBytes: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, packetBytes: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, idleSeconds: -1 }).ok, false);
assert.equal(engine.calculate({ ...input, packetBytes: 1500.5 }).ok, false);
console.log("rfc2697-srtcm-policer-calculator engine tests PASS");
