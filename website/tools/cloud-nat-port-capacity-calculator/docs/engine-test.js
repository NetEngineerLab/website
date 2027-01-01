"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
const result = engine.calculate({
  natIpCount: 2,
  portsPerNatIp: 64512,
  portsPerInstance: 256,
  backendInstances: 200,
  peakConcurrentPerInstance: 128
});
assert.equal(result.ok, true);
assert.equal(result.values.totalPortPool, 129024);
assert.equal(result.values.maxSupportedInstances, 504);
assert.equal(result.values.totalAllocatedPorts, 51200);
assert.equal(result.display.allocationUtilizationPercent, "39.6825");
assert.equal(result.values.minNatIpsRequired, 1);
assert.equal(result.display.exhaustionStatus, "pass");
assert.equal(engine.calculate({ natIpCount: 0, portsPerNatIp: 64512, portsPerInstance: 256, backendInstances: 200, peakConcurrentPerInstance: 128 }).ok, false);
assert.equal(engine.calculate({ natIpCount: 2, portsPerNatIp: 64512, portsPerInstance: 70000, backendInstances: 1, peakConcurrentPerInstance: 1 }).ok, false);
const failPeak = engine.calculate({ natIpCount: 2, portsPerNatIp: 64512, portsPerInstance: 256, backendInstances: 200, peakConcurrentPerInstance: 300 });
assert.equal(failPeak.display.exhaustionStatus, "fail");
const warn = engine.calculate({ natIpCount: 1, portsPerNatIp: 64512, portsPerInstance: 256, backendInstances: 220, peakConcurrentPerInstance: 100 });
assert.equal(warn.display.exhaustionStatus, "warning");
const over = engine.calculate({ natIpCount: 1, portsPerNatIp: 64512, portsPerInstance: 256, backendInstances: 300, peakConcurrentPerInstance: 10 });
assert.equal(over.display.exhaustionStatus, "fail");
console.log("cloud-nat-port-capacity-calculator engine tests PASS");
