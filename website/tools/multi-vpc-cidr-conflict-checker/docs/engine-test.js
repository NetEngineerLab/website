#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const example = engine.calculate(engine.PRESETS.example);
assert.equal(example.ok, true);
assert.equal(example.entries.length, 3);
assert.equal(example.conflicts.length, 1);
assert.equal(example.conflicts[0].a.name, "vpc-a");
assert.equal(example.conflicts[0].b.name, "vpc-b");
assert.equal(example.conflicts[0].relation, "contains");
assert.equal(example.clear, false);

const clear = engine.calculate(engine.PRESETS.clear);
assert.equal(clear.clear, true);
assert.equal(clear.conflicts.length, 0);

const equal = engine.calculate({ list: "a 10.1.0.0/16\nb 10.1.1.9/16" });
assert.equal(equal.entries[1].cidr.network, "10.1.0.0/16");
assert.equal(equal.entries[1].cidr.masked, true);
assert.equal(equal.conflicts[0].relation, "equal");

const partial = engine.calculate({ list: "a 10.0.0.0/16\nb 10.0.128.0/17\nc 10.1.0.0/16" });
assert.equal(partial.conflicts.length, 1);
assert.equal(partial.conflicts[0].relation, "contains");

assert.equal(engine.calculate({ list: "\n\n" }).error, "empty");
assert.equal(engine.calculate({ list: "bad-cidr" }).error, "line");
assert.equal(engine.calculate({ list: "name, 192.168.0.0/24\nother, 10.0.0.0/8" }).clear, true);

console.log("multi-vpc-cidr-conflict-checker engine PASS");
