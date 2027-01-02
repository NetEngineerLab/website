"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const ddr4 = engine.calculate({
  mode: "mts", transferRate: "3200", generation: "ddr4", channels: "1", cl: ""
});
assert.equal(ddr4.ok, true);
assert.equal(ddr4.ioClockMhz, 1600);
assert.equal(ddr4.pcRating, "PC4-25600");
assert.equal(ddr4.singleGBs, 25.6);
assert.equal(ddr4.totalGBs, 25.6);
assert.ok(Math.abs(ddr4.cycleNs - 0.625) < 1e-12);
assert.ok(Math.abs(ddr4.transferNs - 0.3125) < 1e-12);
assert.equal(ddr4.coreClockMhz, 400);
assert.equal(ddr4.display.ioClock, "1600 MHz");
assert.equal(ddr4.display.singleGBs, "25.6 GB/s");

const ddr5 = engine.calculate({
  mode: "mts", transferRate: "4800", generation: "ddr5", channels: "1", cl: ""
});
assert.equal(ddr5.ok, true);
assert.equal(ddr5.ioClockMhz, 2400);
assert.equal(ddr5.pcRating, "PC5-38400");
assert.equal(ddr5.singleGBs, 38.4);
assert.equal(ddr5.coreClockMhz, 300);

const reverse = engine.calculate({
  mode: "mhz", clockMhz: "1600", generation: "ddr4", channels: "2", cl: "16"
});
assert.equal(reverse.ok, true);
assert.equal(reverse.dataRate, 3200);
assert.equal(reverse.totalGBs, 51.2);
assert.equal(reverse.casNs, 10);

const dual = engine.calculate({
  mode: "mts", transferRate: "3200", generation: "ddr4", channels: "2", cl: ""
});
assert.equal(dual.totalGBs, 51.2);

assert.equal(engine.calculate({ mode: "mts", transferRate: "0", generation: "ddr4", channels: "1" }).ok, false);
assert.equal(engine.calculate({ mode: "mhz", clockMhz: "", generation: "ddr4", channels: "1" }).ok, false);
assert.equal(engine.calculate({ mode: "mts", transferRate: "3200", generation: "ddr4", channels: "3" }).ok, false);
assert.equal(engine.calculate({ mode: "mts", transferRate: "3200", generation: "ddr4", channels: "1", cl: "0" }).ok, false);
assert.equal(engine.PRESETS["ddr4-3200"].rate, "3200");
assert.equal(engine.REFERENCE[engine.REFERENCE.length - 1].mts, 8400);
console.log("mts-to-mhz-calculator engine tests PASS");
