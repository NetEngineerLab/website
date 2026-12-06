#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

assert.equal(engine.cyclesToNs(40, 5600).toFixed(2), "14.29");
assert.equal(engine.clockMhz(5600), 2800);
assert.equal(engine.cyclesToNs(16, 3200).toFixed(2), "10.00");
assert.equal(engine.cyclesToNs(30, 6000).toFixed(2), "10.00");

const example = engine.calculate(engine.PRESETS["ddr5-5600-cl40"]);
assert.equal(example.ok, true);
assert.equal(example.cl.ns.toFixed(2), "14.29");
assert.equal(example.trcd.ns.toFixed(2), "14.29");
assert.equal(example.tras.cycles, 77);
assert.equal(example.clockMhz, 2800);
assert.equal(example.tras.ns.toFixed(2), (77 * 2000 / 5600).toFixed(2));

const tight = example.kits.find(function (kit) { return kit.id === "ddr4-3200-cl16"; });
const loose = example.kits.find(function (kit) { return kit.id === "ddr5-5600-cl40"; });
assert.ok(tight.casNs < loose.casNs);

assert.equal(engine.calculate({ dataRate: "5600", cl: "0", trcd: "40", trp: "40", tras: "77" }).error, "cycles");
assert.equal(engine.calculate({ dataRate: "0", cl: "40", trcd: "40", trp: "40", tras: "77" }).error, "rate");

console.log("RAM latency engine PASS");
