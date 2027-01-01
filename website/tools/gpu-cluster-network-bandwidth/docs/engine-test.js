#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const example = engine.calculate(engine.PRESETS.example);
assert.equal(example.ok, true);
assert.equal(example.servers, 8);
assert.equal(example.partial, false);
assert.equal(example.nics, 8);
assert.equal(example.aggregateGbps, 3200);
assert.equal(example.decimalGBps, 400);
assert.equal(example.perGpuGbps, 50);
assert.equal(example.effectiveGbps, 3200);
assert.equal(example.balancedPerRail, 8);
assert.equal(example.remainderNics, 0);

const rails = engine.calculate(engine.PRESETS.rails);
assert.equal(rails.servers, 8);
assert.equal(rails.nics, 64);
assert.equal(rails.aggregateGbps, 25600);
assert.equal(rails.perGpuGbps, 400);
assert.equal(rails.balancedPerRail, 8);
assert.equal(rails.perRailGbps, 3200);
assert.equal(rails.remainderNics, 0);

const partial = engine.calculate(engine.PRESETS.partial);
assert.equal(partial.servers, 2);
assert.equal(partial.partial, true);
assert.equal(partial.nics, 2);
assert.equal(partial.aggregateGbps, 800);
assert.equal(partial.effectiveGbps, 640);
assert.equal(partial.perGpuGbps, 80);

assert.equal(engine.calculate({ gpuCount: "0", gpusPerServer: "8", nicsPerServer: "1", nicGbps: "400", railCount: "1", efficiencyPct: "100" }).error, "gpus");
assert.equal(engine.calculate({ gpuCount: "8", gpusPerServer: "8", nicsPerServer: "8", nicGbps: "400", railCount: "3", efficiencyPct: "100" }).remainderNics, 2);
assert.equal(engine.calculate({ gpuCount: "4", gpusPerServer: "8", nicsPerServer: "1", nicGbps: "0", railCount: "1", efficiencyPct: "100" }).error, "rate");

console.log("gpu-cluster-network-bandwidth engine PASS");
