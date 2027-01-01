#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const example = engine.calculate(engine.PRESETS.example);
assert.equal(example.ok, true);
assert.equal(example.demand, 102400);
assert.equal(example.downlinkPorts, 256);
assert.equal(example.hostsFit, 32);
assert.equal(example.hostsFitInPorts, true);
assert.equal(example.downlinkGbps, 102400);
assert.equal(example.demandFitsDownlinks, true);
assert.equal(example.uplinkPorts, 64);
assert.equal(example.uplinkGbpsTotal, 25600);
assert.equal(example.oversubscription, 4);
assert.equal(example.n1Gbps, 22400);
assert.equal(example.n1Oversubscription, 102400 / 22400);
assert.equal(example.portsPerSpine, 8);
assert.equal(example.spineEven, true);

const tight = engine.calculate(engine.PRESETS.tight);
assert.equal(tight.demand, 3200);
assert.equal(tight.uplinkGbpsTotal, 400);
assert.equal(tight.oversubscription, 8);
assert.equal(tight.n1Gbps, 200);
assert.equal(tight.hostsFit, 16);

assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.example, { spineCount: "3" })).spineRemainder, 64 % 3);
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.example, { hostCount: "0" })).error, "hosts");

console.log("ai-training-fabric-capacity-planner engine PASS");
