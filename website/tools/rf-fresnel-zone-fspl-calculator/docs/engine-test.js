"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const defaults = {
  frequency: 5, freqUnit: "ghz", distanceKm: 10, txHeightM: 30, rxHeightM: 30,
  obstacleKm: 5, obstacleHeightM: 10, kFactor: 1.333
};
const result = engine.calculate(defaults);
assert.equal(result.ok, true);
assert.ok(Math.abs(result.values.fspl - (20 * Math.log10(10) + 20 * Math.log10(5000) + 32.44)) < 1e-9);
assert.ok(result.values.fresnelMid > 10);
assert.ok(Math.abs(result.values.fresnelObs - result.values.fresnelMid) < 1e-9);
assert.ok(Math.abs(result.values.clear60 - 0.6 * result.values.fresnelObs) < 1e-9);
assert.equal(result.display.verdict, "pass");

const blocked = engine.calculate(Object.assign({}, defaults, { obstacleHeightM: 40 }));
assert.equal(blocked.display.verdict, "fail");

const tight = engine.calculate(Object.assign({}, defaults, { obstacleHeightM: 22 }));
assert.ok(tight.display.verdict === "warn" || tight.display.verdict === "fail");

const mhz = engine.calculate(Object.assign({}, defaults, { frequency: 5000, freqUnit: "mhz" }));
assert.ok(Math.abs(mhz.values.fspl - result.values.fspl) < 1e-9);

assert.equal(engine.calculate(Object.assign({}, defaults, { obstacleKm: 10 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { frequency: 0 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { kFactor: 0 })).ok, false);
console.log("rf-fresnel-zone-fspl-calculator engine tests PASS");
console.log("default", result.display);
