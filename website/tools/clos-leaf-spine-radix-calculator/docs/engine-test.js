"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= 1e-9 * Math.max(1, Math.abs(expected)), label + " " + actual + " != " + expected);
}

function reference(down, up, leaves, spines, radix) {
  const fabricLinks = leaves * up;
  return {
    oversub: down / up,
    hostPorts: leaves * down,
    fabricLinks,
    requiredSpineRadix: Math.ceil(fabricLinks / spines),
    maxLeaves: radix
  };
}

const input = { leafDownlinks: 48, leafUplinks: 8, leafCount: 8, spineCount: 8, spineRadix: 32 };
const normal = engine.calculate(input);
assert.equal(normal.ok, true);
const expected = reference(48, 8, 8, 8, 32);
for (const [key, value] of Object.entries(expected)) close(normal.values[key], value, key);
assert.equal(normal.display.fit, "fits");
assert.equal(normal.display.oversub, "6");

const changed = engine.calculate({ leafDownlinks: 48, leafUplinks: 6, leafCount: 8, spineCount: 8, spineRadix: 32 });
assert.equal(changed.ok, true);
assert.notStrictEqual(changed.values.oversub, normal.values.oversub);

const unfit = engine.calculate({ leafDownlinks: 48, leafUplinks: 4, leafCount: 16, spineCount: 8, spineRadix: 8 });
assert.equal(unfit.ok, true);
assert.equal(unfit.display.fit, "does-not-fit");

for (const bad of [
  { leafDownlinks: 0, leafUplinks: 8, leafCount: 8, spineCount: 8, spineRadix: 32 },
  { leafDownlinks: 48, leafUplinks: 0, leafCount: 8, spineCount: 8, spineRadix: 32 },
  { leafDownlinks: 48.5, leafUplinks: 8, leafCount: 8, spineCount: 8, spineRadix: 32 },
  { leafDownlinks: 48, leafUplinks: 8, leafCount: 8, spineCount: 0, spineRadix: 32 },
  { leafDownlinks: "", leafUplinks: 8, leafCount: 8, spineCount: 8, spineRadix: 32 },
  { leafDownlinks: "bad", leafUplinks: 8, leafCount: 8, spineCount: 8, spineRadix: 32 }
]) assert.equal(engine.calculate(bad).ok, false, JSON.stringify(bad));

console.log("clos-leaf-spine-radix-calculator engine tests PASS");
