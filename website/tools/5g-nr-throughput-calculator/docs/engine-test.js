"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const defaults = {
  fr: "FR1", bandwidthMhz: 100, scsKhz: 30, layers: 4, modulation: "256qam",
  scaling: "1", duplex: "tdd", tddDlPercent: 70, caCount: 1, ohDl: "", ohUl: ""
};
const result = engine.calculate(defaults);
assert.equal(result.ok, true);
assert.equal(result.values.nPrb, 273);
assert.ok(Math.abs(result.values.peakDlMbps - 2337) < 1, result.values.peakDlMbps);
assert.ok(result.values.peakUlMbps > result.values.peakDlMbps);
assert.ok(Math.abs(result.values.netDlMbps - result.values.peakDlMbps * 0.7) < 1e-6);
assert.equal(result.display.verdict, "pass");

const fdd = engine.calculate(Object.assign({}, defaults, { duplex: "fdd" }));
assert.equal(fdd.values.netDlMbps, fdd.values.peakDlMbps);
assert.equal(fdd.values.netUlMbps, fdd.values.peakUlMbps);

const ca = engine.calculate(Object.assign({}, defaults, { caCount: 2, duplex: "fdd" }));
assert.ok(Math.abs(ca.values.peakDlMbps - result.values.peakDlMbps * 2) < 1e-6);

const fr2 = engine.calculate({
  fr: "FR2", bandwidthMhz: 400, scsKhz: 120, layers: 2, modulation: "64qam",
  scaling: "1", duplex: "fdd", caCount: 1
});
assert.equal(fr2.ok, true);
assert.equal(fr2.values.nPrb, 264);

assert.equal(engine.calculate(Object.assign({}, defaults, { bandwidthMhz: 400 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { scsKhz: 120 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { layers: 9 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { tddDlPercent: 0 })).ok, false);
console.log("5g-nr-throughput-calculator engine tests PASS");
