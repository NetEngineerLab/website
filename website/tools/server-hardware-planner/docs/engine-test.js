#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");

require("../../memory-bandwidth-calculator/js/engine.js");
const raid = require("../../raid-storage-capacity-calculator/js/engine.js");
const engine = require("../js/engine.js");

const nasInput = engine.PRESETS.nas;
const nas = engine.calculate(nasInput);
const nasRaid = raid.forward({
  calcMode: "forward",
  raidLevel: nasInput.raidLevel,
  driveCount: nasInput.driveCount,
  spanCount: nasInput.spanCount,
  hotSpares: nasInput.hotSpares,
  driveCapacity: nasInput.driveCapacity,
  capacityUnit: nasInput.driveUnit,
  driveType: nasInput.driveType,
  fsPreset: nasInput.fsPreset,
  fsCustom: nasInput.fsCustom,
  zfsHeadroom: false
});
const bandwidth = global.NELMemoryBandwidth.theoreticalBytesPerSecond(3200, 64, 2);

assert.equal(nas.ok, true);
assert.equal(nas.installed, 32 * 1e9);
assert.equal(Number((nas.installed / 1073741824).toFixed(4)), 29.8023);
assert.equal(nas.remainingSlots, 2);
assert.equal(nas.bytesPerSecond, bandwidth);
assert.equal(nas.megabytesPerSecond, 51200);
assert.equal(Number(nas.gigabytesPerSecond.toFixed(2)), 51.2);
assert.equal(Number(nas.gibibytesPerSecond.toFixed(2)), 47.68);
assert.equal(nas.storageOk, true);
assert.equal(nas.usable, nasRaid.usable);
assert.equal(nas.usableAfter, nasRaid.usableAfter);
assert.equal(nas.usable, 24 * 1e12);
assert.equal(nas.usableAfter, 22.8 * 1e12);
assert.equal(nas.parity, 8 * 1e12);
assert.equal(nas.guaranteed, 1);
assert.equal(nas.faultKind, "parity");
assert.equal(nas.risk.level, nasRaid.risk.level);
assert.equal(nas.risk.level, "critical");
assert.equal(nas.cpuWatts, 65);
assert.equal(nas.memoryWatts, 6);
assert.equal(nas.driveWatts, 32);
assert.equal(nas.driveWattsEach, raid.DRIVES["sata-7200"].watts);
assert.equal(nas.boardWatts, 30);
assert.equal(nas.totalWatts, 133);
assert.equal(nas.psuStatus, "ok");
assert.deepEqual(nas.warnings, ["rebuild"]);

const virt = engine.calculate(engine.PRESETS.virt);
assert.equal(virt.installed, 512 * 1e9);
assert.equal(virt.vmDemand, 384 * 1e9);
assert.equal(virt.vmExceedsUsable, false);
assert.equal(virt.megabytesPerSecond, 307200);
assert.equal(Number(virt.gigabytesPerSecond.toFixed(1)), 307.2);
assert.equal(virt.usableAfter, 7.68e12 * 0.98);
assert.equal(virt.guaranteed, 1);
assert.equal(virt.totalWatts, 586);
assert.equal(virt.psuStatus, "ok");
assert.deepEqual(virt.warnings, []);

const short = engine.calculate(Object.assign({}, engine.PRESETS.nas, {
  driveCount: "2",
  slotCount: "1",
  vmCount: "4",
  vmMemory: "16",
  psuWatts: "100"
}));
assert.equal(short.ok, true);
assert.equal(short.storageOk, false);
assert.equal(short.storageError, "drives");
assert.equal(short.remainingSlots, -1);
assert.equal(short.vmExceedsUsable, true);
assert.equal(short.psuStatus, "over");
assert.ok(short.warnings.includes("slots"));
assert.ok(short.warnings.includes("vm"));
assert.ok(short.warnings.includes("raid"));
assert.ok(short.warnings.includes("psu-over"));

const tight = engine.calculate(Object.assign({}, engine.PRESETS.nas, { psuWatts: "150" }));
assert.equal(tight.psuStatus, "tight");
assert.ok(tight.warnings.includes("psu-tight"));
assert.ok(tight.totalWatts / 150 > engine.PSU_HEADROOM);

const override = engine.calculate(Object.assign({}, engine.PRESETS.nas, { driveWatts: "4", cpuTdp: "40", tdpExample: "" }));
assert.equal(override.driveWattsEach, 4);
assert.equal(override.cpuWatts, 40);
assert.equal(override.totalWatts, 40 + 6 + 16 + 30);

assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.nas, { cpuTdp: "0" })).ok, false);
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.nas, { moduleCount: "8", slotCount: "4" })).warnings.includes("slots"), true);

console.log("Server hardware planner engine PASS");
