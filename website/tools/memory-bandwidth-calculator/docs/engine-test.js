#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const example = engine.calculate({
  transferRate: "5600",
  busWidth: "64",
  channels: "2",
  dataSize: "1",
  dataUnit: "gib"
});
assert.equal(example.ok, true);
assert.equal(example.megabytesPerSecond, 89600);
assert.equal(example.gigabytesPerSecond.toFixed(2), "89.60");
assert.equal(example.bytesPerSecond, 5600 * 64 * 2 / 8 * 1e6);
assert.equal(example.gibibytesPerSecond.toFixed(2), "83.45");
assert.ok(Math.abs(example.theoreticalSeconds - (1073741824 / example.bytesPerSecond)) < 1e-12);

const preset = engine.calculate(Object.assign({ dataSize: "1", dataUnit: "gb" }, engine.PRESETS["ddr5-5600"]));
assert.equal(preset.gigabytesPerSecond.toFixed(2), "89.60");

const used = engine.calculate({
  transferRate: "5600",
  busWidth: "64",
  channels: "2",
  dataSize: "1",
  dataUnit: "gib",
  actualMBps: "70000"
});
assert.equal((used.utilization * 100).toFixed(3), "78.125");
assert.ok(used.effectiveSeconds > used.theoreticalSeconds);

const eight = engine.calculate(Object.assign({ dataSize: "1", dataUnit: "gib" }, engine.PRESETS["server-8ch"]));
assert.equal(eight.megabytesPerSecond, 4800 * 64 * 8 / 8);

assert.equal(engine.calculate({ transferRate: "0", busWidth: "64", channels: "2", dataSize: "1", dataUnit: "gib" }).error, "rate");
assert.equal(engine.calculate({ transferRate: "5600", busWidth: "72", channels: "2", dataSize: "1", dataUnit: "gib" }).error, "width");

console.log("Memory bandwidth engine PASS");
