"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

assert.ok(Math.abs(engine.berFromQ(7) - 1.28e-12) < 2e-13, engine.berFromQ(7));
assert.ok(Math.abs(engine.qFromBer(engine.berFromQ(6.5)) - 6.5) < 1e-4);

const defaults = {
  mode: "osnr-to-q", modulation: "dp-qpsk-100g", fec: "sd", symbolRateGbaud: 32, osnrDb: 16, qFactorDb: 9, preFecBer: "1e-3"
};
const result = engine.calculate(defaults);
assert.equal(result.ok, true);
assert.ok(result.values.qLin > 1);
assert.ok(result.values.ber > 0 && result.values.ber < 0.5);
assert.ok(result.values.requiredOsnr > 0);
assert.equal(result.display.verdict, "pass");

const fromQ = engine.calculate(Object.assign({}, defaults, { mode: "q-to-osnr", qFactorDb: result.values.qDb }));
assert.equal(fromQ.ok, true);
assert.ok(Math.abs(fromQ.values.osnrDb - 16) < 0.05, fromQ.values.osnrDb);

const fromBer = engine.calculate(Object.assign({}, defaults, { mode: "ber-to-osnr", preFecBer: result.values.ber }));
assert.equal(fromBer.ok, true);
assert.ok(Math.abs(fromBer.values.qLin - result.values.qLin) < 0.02);

const weak = engine.calculate(Object.assign({}, defaults, { osnrDb: 8, fec: "none" }));
assert.equal(weak.ok, true);
assert.equal(weak.display.verdict, "fail");

const nrz = engine.calculate(Object.assign({}, defaults, { modulation: "nrz-10g", symbolRateGbaud: 10.7, osnrDb: 18, fec: "none" }));
assert.equal(nrz.ok, true);
assert.ok(nrz.values.qLin > 0);

assert.equal(engine.calculate(Object.assign({}, defaults, { modulation: "ook" })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { fec: "foo" })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { osnrDb: -1 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { symbolRateGbaud: 0 })).ok, false);
assert.equal(engine.calculate({ mode: "ber-to-osnr", modulation: "dp-qpsk-100g", fec: "sd", symbolRateGbaud: 32, preFecBer: 0.6 }).ok, false);
console.log("optical-osnr-q-factor-ber-calculator engine tests PASS");
