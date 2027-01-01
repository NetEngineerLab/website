"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= 1e-9 * Math.max(1, Math.abs(expected)), label + " " + actual + " != " + expected);
}

function avgToOma(avgDbm, erDb) {
  const erLin = Math.pow(10, erDb / 10);
  const avgMw = Math.pow(10, avgDbm / 10);
  const omaMw = 2 * avgMw * (erLin - 1) / (erLin + 1);
  return { erLin, avgMw, omaMw, omaDbm: 10 * Math.log10(omaMw), avgDbm };
}

const normal = engine.calculate({ mode: "avg-to-oma", avgDbm: -2, erDb: 9 });
assert.equal(normal.ok, true);
const expected = avgToOma(-2, 9);
close(normal.values.erLin, expected.erLin, "er");
close(normal.values.omaDbm, expected.omaDbm, "oma");
close(normal.values.avgDbm, -2, "avg");

const back = engine.calculate({ mode: "oma-to-avg", omaDbm: expected.omaDbm, erDb: 9 });
assert.equal(back.ok, true);
close(back.values.avgDbm, -2, "roundtrip");

const changed = engine.calculate({ mode: "avg-to-oma", avgDbm: -3, erDb: 9 });
assert.equal(changed.ok, true);
assert.notStrictEqual(changed.values.omaDbm, normal.values.omaDbm);

for (const bad of [
  { mode: "other", avgDbm: -2, erDb: 9 },
  { mode: "avg-to-oma", avgDbm: -2, erDb: 0 },
  { mode: "avg-to-oma", avgDbm: -2, erDb: 21 },
  { mode: "avg-to-oma", avgDbm: -41, erDb: 9 },
  { mode: "avg-to-oma", avgDbm: "", erDb: 9 },
  { mode: "oma-to-avg", omaDbm: "bad", erDb: 9 }
]) assert.equal(engine.calculate(bad).ok, false, JSON.stringify(bad));

console.log("ieee8023-oma-power-calculator engine tests PASS");
