"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const defaults = {
  bandMhz: "3500", environment: "uma", los: "nlos",
  gnbTxDbm: 46, gnbGainDbi: 18, ueTxDbm: 23, ueGainDbi: 0,
  cableLossDb: 2, bodyLossDb: 3, penLossDb: 0, foliageLossDb: 0, shadowMarginDb: 8,
  gnbNfDb: 3.5, ueNfDb: 7, bandwidthMhz: 100, sinrDb: 0, implMarginDb: 2,
  hBsM: 25, hUtM: 1.5
};
const result = engine.calculate(defaults);
assert.equal(result.ok, true);
assert.ok(result.values.maplDl > 100);
assert.ok(result.values.maplUl > 80);
assert.ok(result.values.radiusKm > 0.05);
assert.ok(result.values.areaKm2 > 0);
assert.ok(["ul", "dl", "balanced"].includes(result.display.bottleneck));
assert.equal(result.display.bottleneck, result.values.maplUl < result.values.maplDl ? "ul" : result.display.bottleneck);

const indoor = engine.calculate(Object.assign({}, defaults, { penLossDb: 20 }));
assert.ok(indoor.values.radiusKm < result.values.radiusKm);

const los = engine.calculate(Object.assign({}, defaults, { los: "los" }));
assert.ok(los.values.radiusKm > result.values.radiusKm);

assert.equal(engine.calculate(Object.assign({}, defaults, { bandMhz: "900" })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { environment: "rma", bandMhz: "28000", hBsM: 35 })).ok, true);
assert.equal(engine.calculate(Object.assign({}, defaults, { bandwidthMhz: 0 })).ok, false);
console.log("5g-nr-link-budget-coverage-calculator engine tests PASS");
console.log("default", result.display);
