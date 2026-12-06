#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const desktop = engine.calculate(engine.PRESETS.desktop);
assert.equal(desktop.ok, true);
assert.equal(desktop.installed, 2 * 16 * 1e9);
assert.equal(desktop.boardMax, 4 * 32 * 1e9);
assert.equal(desktop.utilization, 11 / 32);
assert.equal(desktop.remaining, 21 * 1e9);
assert.equal(desktop.fleet, desktop.installed);
assert.equal(desktop.vmExceedsUsable, false);
assert.equal(desktop.balanced, true);

const gib = engine.calculate(Object.assign({}, engine.PRESETS.desktop, {
  capacityUnit: "gib",
  moduleCapacity: "16",
  maxModule: "32",
  usedCapacity: "8",
  reservedCapacity: "1"
}));
assert.equal(gib.installed, 2 * 16 * 1073741824);
assert.equal(gib.usable, gib.installed - 1073741824);

const server = engine.calculate(engine.PRESETS.server);
assert.equal(server.installed, 16 * 32 * 1e9);
assert.equal(server.usable, server.installed - 32 * 1e9);
assert.equal(server.vmDemand, 12 * 32 * 1e9);
assert.equal(server.vmExceedsUsable, false);
assert.equal(server.fleet, (512 + 512 + 256) * 1e9);
assert.equal(server.modulesPerChannel, 2);
assert.equal(server.balanced, true);

const over = engine.calculate(Object.assign({}, engine.PRESETS.desktop, { vmCount: "8", vmMemory: "8" }));
assert.equal(over.vmDemand, 64 * 1e9);
assert.equal(over.vmExceedsPhysical, true);
assert.equal(over.vmExceedsUsable, true);

const unbalanced = engine.calculate(Object.assign({}, engine.PRESETS.desktop, { channels: "4" }));
assert.equal(unbalanced.balanced, false);

assert.equal(engine.calculate({ capacityUnit: "gb", moduleCount: "0" }).error, "modules");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.desktop, { reservedCapacity: "40" })).error, "reserved");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.desktop, { server2: "0" })).error, "server");

console.log("RAM capacity engine PASS");
