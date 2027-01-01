#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const cluster = engine.calculate(engine.PRESETS.cluster);
assert.equal(cluster.ok, true);
assert.equal(cluster.nodeCount, 3);
assert.equal(cluster.nodes[0].utilization, 180 / 256);
assert.equal(cluster.nodes[1].utilization, 400 / 512);
assert.equal(cluster.nodes[2].utilization, 96 / 128);
assert.equal(cluster.clusterUsed, 676e9);
assert.equal(cluster.clusterTotal, 896e9);
assert.equal(cluster.utilization, 676 / 896);
assert.equal(cluster.remaining, 220e9);
assert.equal(cluster.anyOverTotal, false);

const full = engine.calculate(engine.PRESETS.full);
assert.equal(full.nodeCount, 1);
assert.equal(full.utilization, 1);
assert.equal(full.remaining, 0);

const over = engine.calculate({
  capacityUnit: "gb",
  nodes: [{ name: "Node 1", total: "100", used: "110" }]
});
assert.equal(over.anyOverTotal, true);
assert.equal(over.utilization, 1.1);
assert.equal(over.remaining, -10e9);

const gib = engine.calculate({
  capacityUnit: "gib",
  nodes: [{ name: "", total: "8", used: "2" }]
});
assert.equal(gib.clusterTotal, 8 * 1073741824);
assert.equal(gib.nodes[0].name, "Node 1");

assert.equal(engine.calculate({ capacityUnit: "gb", nodes: [{ name: "A", total: "10", used: "" }] }).error, "partial");
assert.equal(engine.calculate({ capacityUnit: "gb", nodes: [] }).error, "nodes");
assert.equal(engine.calculate({ capacityUnit: "tb", nodes: [{ total: "0", used: "0" }] }).error, "total");

console.log("Memory utilization engine PASS");
console.log(JSON.stringify({
  nodePercents: cluster.nodes.map(function (node) { return +(node.utilization * 100).toFixed(2); }),
  clusterUsedGB: cluster.clusterUsed / 1e9,
  clusterTotalGB: cluster.clusterTotal / 1e9,
  clusterPercent: +(cluster.utilization * 100).toFixed(2),
  remainingGB: cluster.remaining / 1e9
}));
