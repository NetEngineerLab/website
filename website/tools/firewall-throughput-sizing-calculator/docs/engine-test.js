"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
const result = engine.calculate({
  peakTrafficGbps: 10,
  avgPacketSizeBytes: 350,
  concurrentSessions: 500000,
  newCps: 50000,
  headroomPercent: 30
});
assert.equal(result.ok, true);
assert.equal(result.display.requiredThroughputGbps, "13");
assert.equal(result.values.wireBytes, 370);
assert.equal(result.display.packetRateMpps, "3.3784");
assert.equal(result.display.requiredPacketRateMpps, "4.3919");
assert.equal(result.display.requiredSessions, "650000");
assert.equal(result.display.requiredCps, "65000");
assert.equal(engine.calculate({ peakTrafficGbps: 0, avgPacketSizeBytes: 350, concurrentSessions: 1, newCps: 1, headroomPercent: 30 }).ok, false);
assert.equal(engine.calculate({ peakTrafficGbps: 10, avgPacketSizeBytes: 32, concurrentSessions: 1, newCps: 1, headroomPercent: 30 }).ok, false);
assert.equal(engine.calculate({ peakTrafficGbps: 10, avgPacketSizeBytes: 350, concurrentSessions: -1, newCps: 1, headroomPercent: 30 }).ok, false);
assert.equal(engine.calculate({ peakTrafficGbps: 10, avgPacketSizeBytes: 350, concurrentSessions: 1, newCps: 1, headroomPercent: 250 }).ok, false);
const jumbo = engine.calculate({ peakTrafficGbps: 1, avgPacketSizeBytes: 1500, concurrentSessions: 0, newCps: 0, headroomPercent: 0 });
assert.equal(jumbo.ok, true);
assert.equal(jumbo.values.wireBytes, 1520);
console.log("firewall-throughput-sizing-calculator engine tests PASS");
