"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const defaults = {
  gponClass: "c+", xgsClass: "n2", element: "wdm1r",
  fiberKm: 10, splitRatio: 32, spliceCount: 6, connectorCount: 4,
  spliceLossDb: 0.1, connectorLossDb: 0.3, safetyMarginDb: 3,
  gponIlDb: "", xgsIlDb: ""
};
const result = engine.calculate(defaults);
assert.equal(result.ok, true);
assert.equal(result.values.splitLoss, 17.5);
assert.ok(result.values.gpon1310 > result.values.gpon1490);
assert.ok(result.values.xgs1270 > result.values.xgs1577);
assert.equal(result.values.gponBudget, 32);
assert.equal(result.values.xgsBudget, 31);
assert.ok(["gpon", "xgs", "balanced"].includes(result.display.bottleneck));

const tight = engine.calculate(Object.assign({}, defaults, { splitRatio: 128, fiberKm: 20, gponClass: "b+", xgsClass: "n1" }));
assert.equal(tight.display.verdict, "fail");

const cex = engine.calculate(Object.assign({}, defaults, { element: "cex" }));
assert.ok(cex.values.gpon1490 > result.values.gpon1490);

assert.equal(engine.calculate(Object.assign({}, defaults, { splitRatio: 24 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { gponClass: "b" })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { fiberKm: -1 })).ok, false);
console.log("pon-coexistence-wdm-budget-calculator engine tests PASS");
console.log("default", result.display);
