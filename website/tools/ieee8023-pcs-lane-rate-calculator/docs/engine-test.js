"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= 1e-9 * Math.max(1, Math.abs(expected)), label + " " + actual + " != " + expected);
}

const normal = engine.calculate({ aggregateGbps: 100, laneCount: 4, modulation: "nrz" });
assert.equal(normal.ok, true);
close(normal.values.laneRateGbps, 25, "lane");
close(normal.values.baudGBd, 25, "nrz-baud");

const pam4 = engine.calculate({ aggregateGbps: 400, laneCount: 8, modulation: "pam4" });
assert.equal(pam4.ok, true);
close(pam4.values.laneRateGbps, 50, "400g-lane");
close(pam4.values.baudGBd, 25, "pam4-baud");

const changed = engine.calculate({ aggregateGbps: 40, laneCount: 4, modulation: "nrz" });
assert.equal(changed.ok, true);
assert.notStrictEqual(changed.values.laneRateGbps, normal.values.laneRateGbps);

const boundary = engine.calculate({ aggregateGbps: 10, laneCount: 1, modulation: "nrz" });
assert.equal(boundary.ok, true);
close(boundary.values.laneRateGbps, 10, "single-lane");

for (const bad of [
  { aggregateGbps: 0, laneCount: 4, modulation: "nrz" },
  { aggregateGbps: 100, laneCount: 0, modulation: "nrz" },
  { aggregateGbps: 100, laneCount: 4.5, modulation: "nrz" },
  { aggregateGbps: 100, laneCount: 17, modulation: "nrz" },
  { aggregateGbps: 100, laneCount: 4, modulation: "qam" },
  { aggregateGbps: "", laneCount: 4, modulation: "nrz" },
  { aggregateGbps: "bad", laneCount: 4, modulation: "nrz" }
]) assert.equal(engine.calculate(bad).ok, false, JSON.stringify(bad));

console.log("ieee8023-pcs-lane-rate-calculator engine tests PASS");
