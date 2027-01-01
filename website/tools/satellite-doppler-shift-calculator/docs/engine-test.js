"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
function reference(carrierMHz, radialSpeedKmS, sense) {
  const c = 299792458;
  const carrierHz = carrierMHz * 1e6;
  const shiftHz = carrierHz * (radialSpeedKmS * 1000) / c;
  const signedHz = sense === "approaching" ? shiftHz : -shiftHz;
  return { shiftHz, signedHz, rxHz: carrierHz + signedHz, shiftPpm: shiftHz / carrierHz * 1e6 };
}
const result = engine.calculate({ carrierMHz: 2000, radialSpeedKmS: 7.5, sense: "approaching" });
assert.equal(result.ok, true);
const expected = reference(2000, 7.5, "approaching");
for (const [key, value] of Object.entries(expected)) close(result.values[key], value, key);
const receding = engine.calculate({ carrierMHz: 2000, radialSpeedKmS: 7.5, sense: "receding" });
assert.equal(receding.ok, true);
close(receding.values.signedHz, -expected.shiftHz, "receding");
assert.ok(receding.values.rxHz < 2000e6);
assert.equal(engine.calculate({ carrierMHz: 0, radialSpeedKmS: 7.5, sense: "approaching" }).ok, false);
assert.equal(engine.calculate({ carrierMHz: 2000, radialSpeedKmS: -1, sense: "approaching" }).ok, false);
assert.equal(engine.calculate({ carrierMHz: 2000, radialSpeedKmS: 7.5, sense: "sideways" }).ok, false);
const zero = engine.calculate({ carrierMHz: 2000, radialSpeedKmS: 0, sense: "approaching" });
assert.equal(zero.ok, true);
assert.equal(zero.values.shiftHz, 0);
console.log("satellite-doppler-shift-calculator engine tests PASS");
