"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
const result = engine.calculate({
  prefixLength: 24,
  reservedCount: 10,
  peakClients: 180,
  leaseHours: 8,
  thresholdPercent: 80
});
assert.equal(result.ok, true);
assert.equal(result.values.usableHosts, 254);
assert.equal(result.values.pool, 244);
assert.equal(result.display.utilizationPercent, "73.7705");
assert.equal(result.values.remainingFree, 64);
assert.equal(result.display.renewalsPerHour, "45");
assert.equal(result.display.scopeStatus, "pass");
assert.equal(engine.calculate({ prefixLength: 31, reservedCount: 0, peakClients: 1, leaseHours: 8, thresholdPercent: 80 }).ok, false);
assert.equal(engine.calculate({ prefixLength: 24, reservedCount: 254, peakClients: 1, leaseHours: 8, thresholdPercent: 80 }).ok, false);
assert.equal(engine.calculate({ prefixLength: 24, reservedCount: 10, peakClients: 180, leaseHours: 0, thresholdPercent: 80 }).ok, false);
const warn = engine.calculate({ prefixLength: 24, reservedCount: 10, peakClients: 200, leaseHours: 8, thresholdPercent: 80 });
assert.equal(warn.display.scopeStatus, "warning");
const fail = engine.calculate({ prefixLength: 24, reservedCount: 10, peakClients: 250, leaseHours: 8, thresholdPercent: 80 });
assert.equal(fail.display.scopeStatus, "fail");
assert.equal(fail.values.remainingFree, -6);
const slash23 = engine.calculate({ prefixLength: 23, reservedCount: 10, peakClients: 180, leaseHours: 8, thresholdPercent: 80 });
assert.equal(slash23.values.usableHosts, 510);
console.log("dhcp-scope-capacity-calculator engine tests PASS");
