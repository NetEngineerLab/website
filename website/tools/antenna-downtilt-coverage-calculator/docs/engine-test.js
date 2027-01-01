"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const defaults = {
  antennaHeightM: 30, ueHeightM: 1.5, vHpbwDeg: 7, mechTiltDeg: 2, elecTiltDeg: 4, targetRadiusM: 400
};
const result = engine.calculate(defaults);
assert.equal(result.ok, true);
assert.equal(result.values.totalTiltDeg, 6);
const expected = 28.5 / Math.tan(6 * Math.PI / 180);
assert.ok(Math.abs(result.values.mainM - expected) < 1e-9, result.values.mainM);
assert.ok(result.values.innerM < result.values.mainM);
assert.ok(result.values.outerM > result.values.mainM);
assert.ok(result.values.stripM > 0);

const noTarget = engine.calculate(Object.assign({}, defaults, { targetRadiusM: "" }));
assert.equal(noTarget.ok, true);
assert.equal(noTarget.display.fit, "na");

const under = engine.calculate(Object.assign({}, defaults, { mechTiltDeg: 12, elecTiltDeg: 8, targetRadiusM: 800 }));
assert.equal(under.ok, true);
assert.equal(under.display.verdict, "fail");
assert.equal(under.display.fit, "undershoot");

const over = engine.calculate(Object.assign({}, defaults, { mechTiltDeg: 0, elecTiltDeg: 1, targetRadiusM: 200 }));
assert.equal(over.ok, true);
assert.equal(over.display.verdict, "fail");
assert.equal(over.display.fit, "overshoot");

assert.equal(engine.calculate(Object.assign({}, defaults, { antennaHeightM: 0 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { ueHeightM: 40 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { mechTiltDeg: -2, elecTiltDeg: 1 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { vHpbwDeg: 0 })).ok, false);
console.log("antenna-downtilt-coverage-calculator engine tests PASS");
