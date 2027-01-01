#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const partial = engine.calculate(engine.PRESETS.partial);
assert.equal(partial.ok, true);
assert.equal(partial.installed, 384e9);
assert.equal(partial.maximum, 512e9);
assert.equal(partial.freeSlots, 4);
assert.equal(partial.usable, 336e9);
assert.equal(partial.balanced, false);
assert.equal(partial.exceedsSlots, false);
assert.equal(partial.modulesPerChannel, 1.5);
assert.equal(partial.installed, 12 * 32 * 1e9);

const balanced = engine.calculate(engine.PRESETS.balanced);
assert.equal(balanced.installed, 512e9);
assert.equal(balanced.maximum, 512e9);
assert.equal(balanced.freeSlots, 0);
assert.equal(balanced.usable, 464e9);
assert.equal(balanced.balanced, true);

const overSlots = engine.calculate(Object.assign({}, engine.PRESETS.partial, { moduleCount: "18" }));
assert.equal(overSlots.exceedsSlots, true);
assert.equal(overSlots.freeSlots, -2);
assert.equal(overSlots.installed, 18 * 32 * 1e9);

const gib = engine.calculate(Object.assign({}, engine.PRESETS.balanced, {
  capacityUnit: "gib",
  moduleCapacity: "32",
  systemReserve: "0",
  workloadReserve: "0"
}));
assert.equal(gib.installed, 16 * 32 * 1073741824);
assert.equal(gib.usable, gib.installed);

assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.partial, { channels: "3" })).error, "channels");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.partial, { systemReserve: "300", workloadReserve: "300" })).error, "reserves");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.partial, { moduleCount: "12.5" })).error, "modules");

console.log("Server memory planner engine PASS");
console.log(JSON.stringify({
  installedGB: partial.installed / 1e9,
  maximumGB: partial.maximum / 1e9,
  freeSlots: partial.freeSlots,
  usableGB: partial.usable / 1e9,
  balanced: partial.balanced
}));
