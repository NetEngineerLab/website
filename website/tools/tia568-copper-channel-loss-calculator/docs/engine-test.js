"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= 1e-9 * Math.max(1, Math.abs(expected)), label + " " + actual + " != " + expected);
}

function reference(category, lengthM, freqMHz, measuredDb) {
  const limit100 = { cat5e: 24.0, cat6: 21.3, cat6a: 20.9 }[category];
  const limitDb = limit100 * Math.sqrt(freqMHz / 100) * (lengthM / 100);
  const marginDb = measuredDb == null ? null : limitDb - measuredDb;
  return { limit100Db: limit100, limitDb, marginDb };
}

const normal = engine.calculate({ category: "cat6", lengthM: 100, freqMHz: 100, measuredDb: 18 });
assert.equal(normal.ok, true);
const expected = reference("cat6", 100, 100, 18);
close(normal.values.limitDb, expected.limitDb, "limit");
close(normal.values.marginDb, 3.3, "margin");
assert.equal(normal.display.status, "within-limit");

const changed = engine.calculate({ category: "cat5e", lengthM: 90, freqMHz: 100, measuredDb: 18 });
assert.equal(changed.ok, true);
assert.notStrictEqual(changed.values.limitDb, normal.values.limitDb);

const converted = engine.calculate({ category: "cat6a", lengthM: 50, freqMHz: 250 });
assert.equal(converted.ok, true);
close(converted.values.limitDb, reference("cat6a", 50, 250).limitDb, "freq-scale");
assert.equal(converted.display.marginDb, "—");

const failCase = engine.calculate({ category: "cat6", lengthM: 100, freqMHz: 100, measuredDb: 22 });
assert.equal(failCase.ok, true);
assert.equal(failCase.display.status, "exceeds-limit");

for (const bad of [
  { category: "cat7", lengthM: 100, freqMHz: 100 },
  { category: "cat6", lengthM: 0, freqMHz: 100 },
  { category: "cat6", lengthM: 101, freqMHz: 100 },
  { category: "cat6", lengthM: 100, freqMHz: 0 },
  { category: "cat6", lengthM: 100, freqMHz: 501 },
  { category: "cat6", lengthM: "", freqMHz: 100 },
  { category: "cat6", lengthM: "bad", freqMHz: 100 },
  { category: "cat6", lengthM: 100, freqMHz: 100, measuredDb: -1 }
]) assert.equal(engine.calculate(bad).ok, false, JSON.stringify(bad));

console.log("tia568-copper-channel-loss-calculator engine tests PASS");
