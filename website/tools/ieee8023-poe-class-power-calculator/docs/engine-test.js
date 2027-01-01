"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= 1e-9 * Math.max(1, Math.abs(expected)), label + " " + actual + " != " + expected);
}

function reference(poeClass, pdVoltage) {
  const table = {
    0: { pdMaxW: 12.95, pseMinW: 15.4, pairs: 2 },
    1: { pdMaxW: 3.84, pseMinW: 4.0, pairs: 2 },
    2: { pdMaxW: 6.49, pseMinW: 7.0, pairs: 2 },
    3: { pdMaxW: 12.95, pseMinW: 15.4, pairs: 2 },
    4: { pdMaxW: 25.5, pseMinW: 30.0, pairs: 2 },
    5: { pdMaxW: 40.0, pseMinW: 45.0, pairs: 4 },
    6: { pdMaxW: 51.0, pseMinW: 60.0, pairs: 4 },
    7: { pdMaxW: 62.0, pseMinW: 75.0, pairs: 4 },
    8: { pdMaxW: 71.3, pseMinW: 90.0, pairs: 4 }
  };
  const row = table[poeClass];
  const pdCurrentA = row.pdMaxW / pdVoltage;
  return { pdMaxW: row.pdMaxW, pseMinW: row.pseMinW, pdCurrentA, pairCurrentA: pdCurrentA / row.pairs, pairCount: row.pairs };
}

const normal = engine.calculate({ poeClass: 4, pdVoltage: 50 });
assert.equal(normal.ok, true);
const expected = reference(4, 50);
for (const [key, value] of Object.entries(expected)) close(normal.values[key], value, key);
assert.equal(normal.display.pdMaxW, "25.5");
assert.equal(normal.display.pseMinW, "30");

const changed = engine.calculate({ poeClass: 6, pdVoltage: 50 });
assert.equal(changed.ok, true);
assert.notStrictEqual(changed.values.pdMaxW, normal.values.pdMaxW);
close(changed.values.pdCurrentA, 51 / 50, "class6-current");

const boundary = engine.calculate({ poeClass: 8, pdVoltage: 37 });
assert.equal(boundary.ok, true);
close(boundary.values.pdCurrentA, 71.3 / 37, "boundary-current");

for (const bad of [
  { poeClass: 9, pdVoltage: 50 },
  { poeClass: -1, pdVoltage: 50 },
  { poeClass: 4.5, pdVoltage: 50 },
  { poeClass: 4, pdVoltage: 36 },
  { poeClass: 4, pdVoltage: 58 },
  { poeClass: "", pdVoltage: 50 },
  { poeClass: "bad", pdVoltage: 50 },
  { poeClass: 4, pdVoltage: "" }
]) assert.equal(engine.calculate(bad).ok, false, JSON.stringify(bad));

console.log("ieee8023-poe-class-power-calculator engine tests PASS");
