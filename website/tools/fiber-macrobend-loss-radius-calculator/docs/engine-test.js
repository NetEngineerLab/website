"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const defaults = {
  fiberGrade: "g657a2", wavelengthNm: 1550, bendRadiusMm: 7.5, turns: 1, lossBudgetDb: 0.5
};
const result = engine.calculate(defaults);
assert.equal(result.ok, true);
assert.ok(Math.abs(result.values.perTurnDb - 0.5) < 1e-9, result.values.perTurnDb);
assert.ok(Math.abs(result.values.totalDb - 0.5) < 1e-9);
assert.equal(result.values.staticMm, 7.5);
assert.equal(result.values.dynamicMm, 10);
assert.equal(result.display.verdict, "warn");

const half = engine.calculate(Object.assign({}, defaults, { turns: 0.5, bendRadiusMm: 15, lossBudgetDb: 0.5 }));
assert.equal(half.ok, true);
assert.ok(half.values.totalDb < result.values.totalDb);
assert.equal(half.display.verdict, "pass");

const tight = engine.calculate(Object.assign({}, defaults, { bendRadiusMm: 5 }));
assert.equal(tight.ok, true);
assert.equal(tight.display.verdict, "fail");

const g652 = engine.calculate({
  fiberGrade: "g652d", wavelengthNm: 1625, bendRadiusMm: 30, turns: 100, lossBudgetDb: 0.2
});
assert.equal(g652.ok, true);
assert.ok(Math.abs(g652.values.totalDb - 0.10) < 1e-9);
assert.equal(g652.values.staticMm, 30);

const moreTurns = engine.calculate(Object.assign({}, defaults, { turns: 10, bendRadiusMm: 15, lossBudgetDb: 2 }));
assert.ok(Math.abs(moreTurns.values.totalDb - half.values.perTurnDb * 10) < 1e-9);

assert.equal(engine.calculate(Object.assign({}, defaults, { fiberGrade: "g651" })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { wavelengthNm: 1490 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { bendRadiusMm: 0 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { turns: 0 })).ok, false);
console.log("fiber-macrobend-loss-radius-calculator engine tests PASS");
