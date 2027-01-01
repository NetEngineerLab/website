#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const plan = engine.calculate(engine.PRESETS.overcommit);
assert.equal(plan.ok, true);
assert.equal(plan.physical, 256e9);
assert.equal(plan.usable, 232e9);
assert.equal(plan.allocated, 320e9);
assert.equal(plan.overcommitRatio, 320 / 256);
assert.equal(plan.overcommitDenominator, "physical");
assert.equal(plan.density, 14);
assert.equal(plan.fitsWithoutOvercommit, false);
assert.equal(plan.ratioAboveOne, true);

const fits = engine.calculate(engine.PRESETS.fits);
assert.equal(fits.allocated, 192e9);
assert.equal(fits.overcommitRatio, 192 / 256);
assert.equal(fits.density, 14);
assert.equal(fits.fitsWithoutOvercommit, true);
assert.equal(fits.ratioAboveOne, false);

const gib = engine.calculate(Object.assign({}, engine.PRESETS.overcommit, {
  capacityUnit: "gib",
  physical: "256",
  systemReserve: "8",
  workloadReserve: "16",
  vmMemory: "16"
}));
assert.equal(gib.physical, 256 * 1073741824);
assert.equal(gib.usable, gib.physical - 24 * 1073741824);
assert.equal(gib.overcommitRatio, (20 * 16) / 256);

const equalPhysical = engine.calculate(Object.assign({}, engine.PRESETS.fits, {
  vmCount: "16",
  vmMemory: "16"
}));
assert.equal(equalPhysical.overcommitRatio, 1);
assert.equal(equalPhysical.ratioAboveOne, false);
assert.equal(equalPhysical.fitsWithoutOvercommit, false);

assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.overcommit, { systemReserve: "" })).error, "system");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.overcommit, { systemReserve: "200", workloadReserve: "80" })).error, "reserves");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.overcommit, { vmMemory: "0" })).error, "each");
assert.equal(engine.calculate({ capacityUnit: "gb" }).error, "physical");

console.log("VM memory planner engine PASS");
console.log(JSON.stringify({
  physicalGB: plan.physical / 1e9,
  usableGB: plan.usable / 1e9,
  allocatedGB: plan.allocated / 1e9,
  overcommitRatio: plan.overcommitRatio,
  density: plan.density,
  fitsWithoutOvercommit: plan.fitsWithoutOvercommit
}));
