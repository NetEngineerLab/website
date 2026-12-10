#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const uneven = engine.calculate(engine.PRESETS.uneven);
assert.equal(uneven.ok, true);
assert.equal(uneven.compare, false);
assert.equal(uneven.a.slots, 16);
assert.equal(uneven.a.modules, 12);
assert.equal(uneven.a.ranksPerModule, 2);
assert.equal(uneven.a.channels, 8);
assert.equal(uneven.a.freeSlots, 4);
assert.equal(uneven.a.totalRanks, 24);
assert.equal(uneven.a.slotsPerChannel, 2);
assert.equal(uneven.a.modulesPerChannel, null);
assert.equal(uneven.a.ranksPerChannel, 3);
assert.equal(uneven.a.balanced, false);
assert.equal(uneven.a.exceedsSlots, false);
assert.equal(uneven.a.capacity, undefined);

const balanced = engine.calculate(engine.PRESETS.balanced);
assert.equal(balanced.a.freeSlots, 0);
assert.equal(balanced.a.modulesPerChannel, 2);
assert.equal(balanced.a.ranksPerChannel, 2);
assert.equal(balanced.a.slotsPerChannel, 2);
assert.equal(balanced.a.totalRanks, 16);
assert.equal(balanced.a.balanced, true);

const ranksOnly = engine.calculate(engine.PRESETS.ranksOnly);
assert.equal(ranksOnly.a.modulesPerChannel, null);
assert.equal(ranksOnly.a.ranksPerChannel, 3);
assert.equal(ranksOnly.a.balanced, false);
assert.equal(ranksOnly.a.freeSlots, 5);
assert.equal(ranksOnly.a.totalRanks, 6);

const compared = engine.calculate(engine.PRESETS.compare);
assert.equal(compared.compare, true);
assert.equal(compared.a.freeSlots, 4);
assert.equal(compared.b.freeSlots, 0);
assert.equal(compared.b.modulesPerChannel, 2);
assert.equal(compared.b.balanced, true);
assert.equal(compared.freeSlotDifference, 4);

const empty = engine.calculate({ slotCount: "8", moduleCount: "0", ranksPerModule: "1", channelCount: "4" });
assert.equal(empty.a.freeSlots, 8);
assert.equal(empty.a.modulesPerChannel, 0);
assert.equal(empty.a.ranksPerChannel, 0);
assert.equal(empty.a.balanced, true);
assert.equal(empty.a.totalRanks, 0);

const over = engine.calculate({ slotCount: "4", moduleCount: "6", ranksPerModule: "1", channelCount: "2" });
assert.equal(over.a.freeSlots, -2);
assert.equal(over.a.exceedsSlots, true);
assert.equal(over.a.modulesPerChannel, 3);
assert.equal(over.a.balanced, true);

assert.equal(engine.calculate({ slotCount: "0", moduleCount: "1", ranksPerModule: "1", channelCount: "1" }).error, "slots");
assert.equal(engine.calculate({ slotCount: "4", moduleCount: "1.5", ranksPerModule: "1", channelCount: "1" }).error, "modules");
assert.equal(engine.calculate({ slotCount: "4", moduleCount: "2", ranksPerModule: "0", channelCount: "1" }).error, "ranks");
assert.equal(engine.calculate({ slotCount: "4", moduleCount: "2", ranksPerModule: "1", channelCount: "65" }).error, "channels");
assert.equal(engine.calculate(Object.assign({}, engine.PRESETS.compare, { bSlotCount: "" })).error, "bSlots");

console.log("memory rank configuration engine PASS");
