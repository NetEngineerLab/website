"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const coeff = engine.coefficients(10, "horizontal");
assert.ok(Math.abs(coeff.kH - 0.01217) < 0.001, coeff.kH);
assert.ok(Math.abs(coeff.aH - 1.2571) < 0.02, coeff.aH);
assert.ok(Math.abs(coeff.kV - 0.01129) < 0.001, coeff.kV);

const defaults = {
  frequencyGhz: 18, pathKm: 5, polarization: "vertical", rainRate: 42, fadeMarginDb: 28, targetAvailability: 99.99
};
const result = engine.calculate(defaults);
assert.equal(result.ok, true);
assert.ok(result.values.gamma > 0);
assert.ok(result.values.pathReduction > 0 && result.values.pathReduction <= 1);
assert.ok(result.values.deffKm < defaults.pathKm);
assert.ok(Math.abs(result.values.a001 - result.values.gamma * result.values.deffKm) < 1e-9);
assert.ok(result.values.availability > 99);
assert.ok(result.values.minutes > 0);

const dry = engine.calculate(Object.assign({}, defaults, { rainRate: 8, fadeMarginDb: 40, pathKm: 2 }));
assert.equal(dry.ok, true);
assert.ok(dry.values.a001 < result.values.a001);
assert.ok(dry.values.availability >= result.values.availability);

const shortMargin = engine.calculate(Object.assign({}, defaults, { fadeMarginDb: 5, targetAvailability: 99.995 }));
assert.equal(shortMargin.ok, true);
assert.equal(shortMargin.display.verdict, "fail");

assert.equal(engine.calculate(Object.assign({}, defaults, { frequencyGhz: 5 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { pathKm: 0 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { polarization: "circular" })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { rainRate: 0 })).ok, false);
assert.equal(engine.calculate(Object.assign({}, defaults, { targetAvailability: 100 })).ok, false);
console.log("microwave-rain-fade-availability-calculator engine tests PASS");
