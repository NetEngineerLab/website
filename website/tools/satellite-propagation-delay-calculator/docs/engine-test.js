"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
function reference(altitudeKm, elevationDeg, processingMs) {
  const Re = 6378.137;
  const c = 299792.458;
  const elev = elevationDeg * Math.PI / 180;
  const sinEl = Math.sin(elev);
  const slant = Math.sqrt(Re * Re * sinEl * sinEl + 2 * Re * altitudeKm + altitudeKm * altitudeKm) - Re * sinEl;
  const oneWayMs = slant / c * 1000;
  return { slantRangeKm: slant, oneWayMs, roundTripMs: oneWayMs * 2, totalRttMs: oneWayMs * 2 + processingMs };
}
const input = { altitudeKm: 35786, elevationDeg: 30, processingMs: 0 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
const expected = reference(35786, 30, 0);
for (const [key, value] of Object.entries(expected)) close(result.values[key], value, key);
const changed = engine.calculate({ altitudeKm: 550, elevationDeg: 45, processingMs: 20 });
assert.equal(changed.ok, true);
assert.ok(changed.values.oneWayMs < result.values.oneWayMs);
close(changed.values.totalRttMs, reference(550, 45, 20).totalRttMs, "leo");
const overhead = engine.calculate({ altitudeKm: 35786, elevationDeg: 90, processingMs: 0 });
assert.equal(overhead.ok, true);
close(overhead.values.slantRangeKm, 35786, "overhead");
assert.equal(engine.calculate({ altitudeKm: 0, elevationDeg: 30, processingMs: 0 }).ok, false);
assert.equal(engine.calculate({ altitudeKm: 35786, elevationDeg: 91, processingMs: 0 }).ok, false);
assert.equal(engine.calculate({ altitudeKm: 35786, elevationDeg: 30, processingMs: -1 }).ok, false);
assert.equal(engine.calculate({ altitudeKm: "", elevationDeg: 30, processingMs: 0 }).ok, false);
console.log("satellite-propagation-delay-calculator engine tests PASS");
