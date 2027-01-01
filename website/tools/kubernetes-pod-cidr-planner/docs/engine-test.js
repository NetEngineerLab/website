#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const example = engine.calculate(engine.PRESETS.example);
assert.equal(example.ok, true);
assert.equal(example.network, "10.244.0.0/16");
assert.equal(example.needed, 64);
assert.equal(example.block, 64);
assert.equal(example.nodeLength, 26);
assert.equal(example.fit, 1024);
assert.equal(example.fits, true);
assert.equal(example.list[0], "10.244.0.0/26");
assert.equal(example.list[1], "10.244.0.64/26");
assert.equal(example.list.length, 10);

const reserved = engine.calculate(engine.PRESETS.reserved);
assert.equal(reserved.needed, 112);
assert.equal(reserved.block, 128);
assert.equal(reserved.nodeLength, 25);
assert.equal(reserved.fit, 512);
assert.equal(reserved.list[0], "10.244.0.0/25");
assert.equal(reserved.list.length, 4);

const explicit = engine.calculate(engine.PRESETS.explicit);
assert.equal(explicit.explicit, true);
assert.equal(explicit.nodeLength, 24);
assert.equal(explicit.block, 256);
assert.equal(explicit.fit, 256);
assert.equal(explicit.list[0], "10.244.0.0/24");

const small = engine.calculate({ parent: "10.0.0.0/24", nodeCount: "2", podsPerNode: "64", reserve: "0", nodePrefix: "27" });
assert.equal(small.error, "blockSmall");
assert.equal(engine.calculate({ parent: "10.0.0.0/28", nodeCount: "1", podsPerNode: "32", reserve: "0", nodePrefix: "" }).error, "blockLarger");
assert.equal(engine.calculate({ parent: "10.244.1.5/16", nodeCount: "1", podsPerNode: "1", reserve: "0", nodePrefix: "" }).network, "10.244.0.0/16");

console.log("kubernetes-pod-cidr-planner engine PASS");
