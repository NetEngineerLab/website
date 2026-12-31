"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
function idd(ta) {
  if (ta <= 100) return 0;
  const x = Math.log(ta / 100) / Math.log(2);
  return 25 * (Math.pow(1 + Math.pow(x, 6), 1 / 6) - 3 * Math.pow(1 + Math.pow(x / 3, 6), 1 / 6) + 2);
}
function mos(r) {
  if (r < 0) return 1;
  if (r > 100) return 4.5;
  return 1 + 0.035 * r + r * (r - 60) * (100 - r) * 7e-6;
}
const input = { oneWayDelayMs: 150, packetLossPercent: 0, burstRatio: 1, advantageFactor: 0, codec: "g711-plc" };
const result = engine.calculate(input);
assert.equal(result.ok, true);
const delay = idd(150);
const r = 93.2 - delay;
close(result.values.delayImpairment, delay, "idd");
close(result.values.equipmentImpairment, 0, "ie");
close(result.values.rFactor, r, "r");
close(result.values.mos, mos(r), "mos");
assert.equal(result.display.qualityGrade, "good");
const short = engine.calculate({ ...input, oneWayDelayMs: 80 });
assert.equal(short.ok, true);
assert.equal(short.values.delayImpairment, 0);
assert.equal(short.values.rFactor, 93.2);
const lossy = engine.calculate({ ...input, packetLossPercent: 1, codec: "g729a" });
assert.equal(lossy.ok, true);
assert.ok(lossy.values.mos < result.values.mos);
assert.equal(engine.calculate({ ...input, oneWayDelayMs: -1 }).ok, false);
assert.equal(engine.calculate({ ...input, packetLossPercent: 21 }).ok, false);
assert.equal(engine.calculate({ ...input, burstRatio: 0.5 }).ok, false);
assert.equal(engine.calculate({ ...input, codec: "other" }).ok, false);
assert.equal(engine.calculate({ ...input, oneWayDelayMs: "" }).ok, false);
console.log("itu-e-model-mos-calculator engine tests PASS");
