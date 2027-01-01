"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
const result = engine.calculate({
  bandwidthUnit: "Mbps",
  primaryBandwidth: 1000,
  backupBandwidth: 500,
  criticalDemand: 200,
  bulkDemand: 150,
  thresholdPercent: 80
});
assert.equal(result.ok, true);
assert.equal(result.display.totalDemandMbps, "350");
assert.equal(result.display.normalUtilPercent, "35");
assert.equal(result.display.failoverAllPercent, "70");
assert.equal(result.display.failoverCriticalPercent, "40");
assert.equal(result.display.headroomMbps, "50");
assert.equal(result.display.failoverStatus, "pass");
assert.equal(engine.calculate({ bandwidthUnit: "Mbps", primaryBandwidth: 0, backupBandwidth: 500, criticalDemand: 200, bulkDemand: 150, thresholdPercent: 80 }).ok, false);
assert.equal(engine.calculate({ bandwidthUnit: "kbps", primaryBandwidth: 1000, backupBandwidth: 500, criticalDemand: 200, bulkDemand: 150, thresholdPercent: 80 }).ok, false);
assert.equal(engine.calculate({ bandwidthUnit: "Mbps", primaryBandwidth: 1000, backupBandwidth: 500, criticalDemand: -1, bulkDemand: 150, thresholdPercent: 80 }).ok, false);
const warn = engine.calculate({ bandwidthUnit: "Mbps", primaryBandwidth: 1000, backupBandwidth: 500, criticalDemand: 200, bulkDemand: 250, thresholdPercent: 80 });
assert.equal(warn.display.failoverAllPercent, "90");
assert.equal(warn.display.failoverStatus, "warning");
const fail = engine.calculate({ bandwidthUnit: "Mbps", primaryBandwidth: 1000, backupBandwidth: 200, criticalDemand: 200, bulkDemand: 50, thresholdPercent: 80 });
assert.equal(fail.display.failoverStatus, "fail");
const gbps = engine.calculate({ bandwidthUnit: "Gbps", primaryBandwidth: 1, backupBandwidth: 0.5, criticalDemand: 0.2, bulkDemand: 0.15, thresholdPercent: 80 });
assert.equal(gbps.display.totalDemandMbps, "350");
assert.equal(gbps.display.failoverStatus, "pass");
console.log("wan-failover-capacity-planner engine tests PASS");
