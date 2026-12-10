#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const example = engine.calculate(engine.PRESETS.example);
assert.equal(example.ok, true);
assert.equal(example.network, "10.0.0.0/8");
assert.equal(example.maxVpcs, 256);
assert.equal(example.vpcSize, 65536);
assert.equal(example.fits, true);
assert.deepEqual(example.list, ["10.0.0.0/16", "10.1.0.0/16", "10.2.0.0/16"]);
assert.equal(example.subnets.max, 256);
assert.equal(example.subnets.size, 256);
assert.equal(example.subnets.usable, 254);
assert.equal(example.subnets.fits, true);
assert.deepEqual(example.subnets.list, ["10.0.0.0/24", "10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]);

const masked = engine.calculate({ parent: "10.1.2.3/8", vpcPrefix: "16", vpcCount: "1", subnetPrefix: "31", subnetCount: "1" });
assert.equal(masked.masked, true);
assert.equal(masked.network, "10.0.0.0/8");
assert.equal(masked.subnets.usable, 2);
assert.deepEqual(masked.subnets.list, ["10.0.0.0/31"]);

const one = engine.calculate({ parent: "192.168.1.10/24", vpcPrefix: "32", vpcCount: "1", subnetPrefix: "", subnetCount: "" });
assert.equal(one.network, "192.168.1.0/24");
assert.equal(one.vpcSize, 1);
assert.equal(one.subnets, null);

assert.equal(engine.calculate({ parent: "10.0.0.0/16", vpcPrefix: "16", vpcCount: "1" }).error, "vpcLonger");
assert.equal(engine.calculate({ parent: "not-a-cidr", vpcPrefix: "24", vpcCount: "1" }).error, "parent");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.example, { vpcCount: "300" })).fits, false);

console.log("vpc-cidr-planner engine PASS");
