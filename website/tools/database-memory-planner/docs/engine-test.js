#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const GB = 1e9;
const GIB = 1073741824;

const example = engine.calculate(engine.PRESETS.example);
assert.equal(example.ok, true);
assert.equal(example.compare, false);
assert.equal(example.a.buffer.bytes, 16 * GB);
assert.equal(example.a.cache.bytes, 2 * GB);
assert.equal(example.a.connections, 200);
assert.equal(example.a.connectionBytes, 200 * 4 * 1e6);
assert.equal(example.a.reserve.bytes, 4 * GB);
assert.equal(example.a.reserve.entered, true);
assert.equal(example.a.demand, 22.8 * GB);
assert.equal(example.a.available.bytes, 32 * GB);
assert.equal(example.a.remaining, 9.2 * GB);
assert.equal(example.a.fits, true);
assert.notEqual(example.a.demand, 22.8 * GIB);

const demandOnly = engine.calculate(engine.PRESETS.demandOnly);
assert.equal(demandOnly.a.demand, 22.8 * GB);
assert.equal(demandOnly.a.available.entered, false);
assert.equal(demandOnly.a.remaining, null);
assert.equal(demandOnly.a.fits, null);

const over = engine.calculate(engine.PRESETS.over);
assert.equal(over.a.connectionBytes, 500 * 8 * 1e6);
assert.equal(over.a.demand, 40 * GB);
assert.equal(over.a.fits, false);
assert.equal(over.a.remaining, -8 * GB);

const compared = engine.calculate(engine.PRESETS.compare);
assert.equal(compared.compare, true);
assert.equal(compared.a.demand, 22.8 * GB);
assert.equal(compared.b.demand, 40 * GB);
assert.equal(compared.difference, (22.8 - 40) * GB);

const blankCache = engine.calculate(Object.assign({}, engine.PRESETS.example, { otherCache: "" }));
assert.equal(blankCache.ok, true);
assert.equal(blankCache.a.cache.entered, false);
assert.equal(blankCache.a.cache.bytes, 0);
assert.equal(blankCache.a.demand, 20.8 * GB);

const zeroConnections = engine.calculate(Object.assign({}, engine.PRESETS.example, {
  connectionCount: "0",
  perConnection: ""
}));
assert.equal(zeroConnections.ok, true);
assert.equal(zeroConnections.a.connectionBytes, 0);
assert.equal(zeroConnections.a.demand, 22 * GB);

const gib = engine.calculate(Object.assign({}, engine.PRESETS.example, {
  bufferPool: "16",
  bufferUnit: "gib",
  otherCache: "",
  connectionCount: "0",
  perConnection: "",
  userReserve: "",
  available: ""
}));
assert.equal(gib.a.demand, 16 * GIB);
assert.notEqual(gib.a.demand, 16 * GB);

assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.example, { bufferPool: "0" })).error, "buffer");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.example, { bufferUnit: "watt" })).error, "bufferUnit");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.example, { connectionCount: "1.5" })).error, "connections");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.example, { connectionCount: "4", perConnection: "" })).error, "perConnection");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.example, { userReserve: "-1" })).error, "reserve");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.example, { otherCache: "1", cacheUnit: "nope" })).error, "cacheUnit");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.compare, { bBufferPool: "" })).error, "bBuffer");

console.log("database memory planner engine PASS");
