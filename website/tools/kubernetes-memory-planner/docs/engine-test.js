#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const GiB = 1073741824;
const MiB = 1048576;

const fit = engine.calculate(engine.PRESETS.fit);
assert.equal(fit.ok, true);
assert.equal(fit.allocatable, 14 * GiB);
assert.equal(fit.totalRequest, 8 * GiB);
assert.equal(fit.totalLimit, 8 * GiB);
assert.equal(fit.remaining, 6 * GiB);
assert.equal(fit.requestUtilization, 8 / 14);
assert.equal(fit.requestsFit, true);
assert.equal(fit.limitOvercommit, false);
assert.equal(fit.limitUnbounded, false);
assert.equal(fit.workloadCount, 1);

const over = engine.calculate(engine.PRESETS.overcommit);
assert.equal(over.totalRequest, 5 * GiB);
assert.equal(over.totalLimit, 20 * GiB);
assert.equal(over.requestsFit, true);
assert.equal(over.limitOvercommit, true);
assert.equal(over.remaining, 9 * GiB);

const nofit = engine.calculate(engine.PRESETS.nofit);
assert.equal(nofit.mode, "allocatable");
assert.equal(nofit.allocatable, 8 * GiB);
assert.equal(nofit.totalRequest, 10 * GiB);
assert.equal(nofit.requestsFit, false);
assert.equal(nofit.limitOvercommit, true);
assert.equal(nofit.remaining, -2 * GiB);
assert.equal(nofit.requestUtilization, 10 / 8);

const decimal = engine.calculate({
  capacityMode: "node",
  capacityUnit: "gb",
  nodeMemory: "10",
  reservedMemory: "1",
  w1Request: "1",
  w1Limit: "1",
  w1Replicas: "2"
});
assert.equal(decimal.allocatable, 9e9);
assert.equal(decimal.totalRequest, 2e9);

const mib = engine.calculate({
  capacityMode: "allocatable",
  capacityUnit: "mib",
  allocatable: "4096",
  w1Request: "512",
  w1Limit: "1024",
  w1Replicas: "4"
});
assert.equal(mib.totalRequest, 2048 * MiB);
assert.equal(mib.totalLimit, 4096 * MiB);
assert.equal(mib.requestsFit, true);
assert.equal(mib.limitOvercommit, false);

const unlimited = engine.calculate({
  capacityMode: "allocatable",
  capacityUnit: "gib",
  allocatable: "8",
  w1Request: "1",
  w1Limit: "",
  w1Replicas: "1",
  w2Request: "1",
  w2Limit: "1",
  w2Replicas: "2"
});
assert.equal(unlimited.ok, true);
assert.equal(unlimited.totalRequest, 3 * GiB);
assert.equal(unlimited.totalLimit, null);
assert.equal(unlimited.limitUnbounded, true);
assert.equal(unlimited.limitOvercommit, true);
assert.equal(unlimited.requestsFit, true);

const skipped = engine.calculate(Object.assign({}, engine.PRESETS.fit, {
  w2Request: "4",
  w2Limit: "4",
  w2Replicas: "0"
}));
assert.equal(skipped.workloadCount, 1);
assert.equal(skipped.totalRequest, 8 * GiB);

const empty = engine.calculate({
  capacityMode: "allocatable",
  capacityUnit: "gib",
  allocatable: "4"
});
assert.equal(empty.totalRequest, 0);
assert.equal(empty.totalLimit, 0);
assert.equal(empty.requestsFit, true);
assert.equal(empty.limitOvercommit, false);
assert.equal(empty.requestUtilization, 0);

assert.equal(engine.calculate({ capacityMode: "node", capacityUnit: "gib", nodeMemory: "8", reservedMemory: "8", w1Request: "1", w1Limit: "1", w1Replicas: "1" }).error, "reserved");
assert.equal(engine.calculate({ capacityMode: "allocatable", capacityUnit: "gib", allocatable: "0" }).error, "allocatable");
assert.equal(engine.calculate({ capacityMode: "allocatable", capacityUnit: "gib", allocatable: "8", w1Request: "2", w1Limit: "1", w1Replicas: "1" }).error, "limit");
assert.equal(engine.calculate({ capacityMode: "allocatable", capacityUnit: "gib", allocatable: "8", w1Request: "1", w1Limit: "1", w1Replicas: "1.5" }).error, "replicas");
assert.equal(engine.calculate({ capacityMode: "other", capacityUnit: "gib", allocatable: "8" }).error, "mode");
assert.equal(engine.calculate({ capacityMode: "node", capacityUnit: "tb", nodeMemory: "1", reservedMemory: "0" }).error, "unit");

console.log("Kubernetes memory engine PASS");
