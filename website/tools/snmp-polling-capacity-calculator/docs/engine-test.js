"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
const result = engine.calculate({
  deviceCount: 500,
  itemsPerDevice: 24,
  oidsPerItem: 8,
  pollingIntervalSec: 60,
  bytesPerOid: 80,
  targetWindowPercent: 70
});
assert.equal(result.ok, true);
assert.equal(result.values.totalOids, 96000);
assert.equal(result.display.avgOidsPerSec, "1600");
assert.equal(result.display.requiredOidsPerSec, "2285.7143");
assert.equal(result.display.bandwidthKbps, "1024");
assert.equal(result.display.bandwidthMbps, "1.024");
assert.equal(result.display.dailyGB, "11.0592");
assert.equal(engine.calculate({ deviceCount: 500, itemsPerDevice: 24, oidsPerItem: 8, pollingIntervalSec: 0, bytesPerOid: 80, targetWindowPercent: 70 }).ok, false);
assert.equal(engine.calculate({ deviceCount: -1, itemsPerDevice: 24, oidsPerItem: 8, pollingIntervalSec: 60, bytesPerOid: 80, targetWindowPercent: 70 }).ok, false);
assert.equal(engine.calculate({ deviceCount: 500, itemsPerDevice: 24, oidsPerItem: 8, pollingIntervalSec: 60, bytesPerOid: 0, targetWindowPercent: 70 }).ok, false);
const empty = engine.calculate({ deviceCount: 0, itemsPerDevice: 24, oidsPerItem: 8, pollingIntervalSec: 60, bytesPerOid: 80, targetWindowPercent: 70 });
assert.equal(empty.ok, true);
assert.equal(empty.values.totalOids, 0);
console.log("snmp-polling-capacity-calculator engine tests PASS");
