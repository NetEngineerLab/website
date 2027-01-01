#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const GB = 1e9;
const GIB = 1073741824;

const kit = engine.calculate(engine.PRESETS.kit);
assert.equal(kit.ok, true);
assert.equal(kit.compare, false);
assert.equal(kit.a.quantity, 384);
assert.equal(kit.a.bytes, 384 * GB);
assert.equal(kit.a.cost, 9600);
assert.equal(kit.a.pricePerGb, 25);
assert.equal(kit.a.basis, "unit");
assert.ok(Math.abs(kit.a.pricePerGib - 25 * GIB / GB) < 1e-9);
assert.notEqual(kit.a.bytes, 384 * GIB);

const perModule = engine.calculate(engine.PRESETS.perModule);
assert.equal(perModule.a.cost, 9600);
assert.equal(perModule.a.bytes, 384 * GB);
assert.equal(perModule.a.basis, "module");
assert.equal(perModule.a.pricePerGb, 25);

const gib = engine.calculate(engine.PRESETS.totalGib);
assert.equal(gib.a.bytes, 256 * GIB);
assert.equal(gib.a.cost, 1024);
assert.equal(gib.a.pricePerGib, 4);
assert.ok(Math.abs(gib.a.pricePerGb - 4 * GB / GIB) < 1e-9);
assert.notEqual(gib.a.bytes, 256 * GB);

const compared = engine.calculate(engine.PRESETS.compare);
assert.equal(compared.compare, true);
assert.equal(compared.a.cost, 9600);
assert.equal(compared.b.cost, 5120);
assert.equal(compared.b.bytes, 256 * GB);
assert.equal(compared.difference, 4480);

const ignored = engine.calculate(Object.assign({}, engine.PRESETS.kit, {
  compareOn: false,
  bCapacityMode: "total",
  bTotalCapacity: "",
  bCapacityUnit: "gb",
  bPriceBasis: "unit",
  bUnitPrice: ""
}));
assert.equal(ignored.ok, true);
assert.equal(ignored.compare, false);

assert.equal(engine.calculate({
  capacityMode: "total",
  totalCapacity: "10",
  capacityUnit: "gb",
  priceBasis: "module",
  unitPrice: "5"
}).error, "basisModule");
assert.equal(engine.calculate({
  capacityMode: "modules",
  moduleCount: "2.5",
  moduleCapacity: "16",
  capacityUnit: "gb",
  priceBasis: "unit",
  unitPrice: "1"
}).error, "modules");
assert.equal(engine.calculate({
  capacityMode: "modules",
  moduleCount: "2",
  moduleCapacity: "0",
  capacityUnit: "gb",
  priceBasis: "unit",
  unitPrice: "1"
}).error, "capacity");
assert.equal(engine.calculate({
  capacityMode: "total",
  totalCapacity: "0",
  capacityUnit: "gb",
  priceBasis: "unit",
  unitPrice: "1"
}).error, "total");
assert.equal(engine.calculate({
  capacityMode: "total",
  totalCapacity: "8",
  capacityUnit: "gb",
  priceBasis: "unit",
  unitPrice: "-1"
}).error, "price");
assert.equal(engine.calculate({
  capacityMode: "total",
  totalCapacity: "8",
  capacityUnit: "nope",
  priceBasis: "unit",
  unitPrice: "1"
}).error, "unit");
assert.equal(engine.calculate({
  capacityMode: "total",
  totalCapacity: "8",
  capacityUnit: "gb",
  priceBasis: "unit",
  unitPrice: "1",
  priceLabel: "THIS LABEL IS TOO LONG"
}).error, "label");

const free = engine.calculate({
  capacityMode: "total",
  totalCapacity: "16",
  capacityUnit: "gib",
  priceBasis: "unit",
  unitPrice: "0",
  priceLabel: "USD"
});
assert.equal(free.ok, true);
assert.equal(free.a.cost, 0);
assert.equal(free.a.bytes, 16 * GIB);
assert.equal(free.a.label, "USD");
assert.equal(free.a.pricePerGb, 0);

const brokenB = engine.calculate(Object.assign({}, engine.PRESETS.kit, {
  compareOn: true,
  bCapacityMode: "total",
  bTotalCapacity: "1",
  bCapacityUnit: "gb",
  bPriceBasis: "unit",
  bUnitPrice: ""
}));
assert.equal(brokenB.ok, false);
assert.equal(brokenB.error, "bPrice");

console.log("Memory cost engine PASS");
console.log(JSON.stringify({
  kitCost: kit.a.cost,
  kitGb: kit.a.quantity,
  kitBytes: kit.a.bytes,
  perGib: kit.a.pricePerGib,
  gibCost: gib.a.cost,
  difference: compared.difference
}));
