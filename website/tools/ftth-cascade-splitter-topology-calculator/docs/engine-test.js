"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const balanced = engine.calculate({
  preset: "gpon-b-plus",
  topology: "balanced",
  txPower: 1.5,
  rxSensitivity: -27,
  feederKm: 5,
  distributionKm: 1,
  wavelength: "1490",
  attenuation: 0.25,
  spliceCount: 4,
  spliceLoss: 0.1,
  connectorCount: 4,
  connectorLoss: 0.3,
  stage1: 4,
  stage2: 8,
  engineeringMargin: 3
});
assert.equal(balanced.ok, true);
assert.equal(balanced.onuCount, 32);
assert.equal(balanced.worstPower, -19.3);
assert.equal(balanced.margin, 4.7);
assert.equal(balanced.status, "pass");
assert.equal(balanced.handoff.distance, 6);
assert.equal(balanced.handoff.otherLoss, 17.7);
assert.equal(balanced.nodes.map(node => node.key).join(","), "olt,stage1In,stage1Out,stage2In,onu");
const received = 1.5 - (6 * 0.25 + 4 * 0.1 + 4 * 0.3 + balanced.handoff.otherLoss);
assert.ok(Math.abs(received - balanced.worstPower) < 0.001);

const warn = engine.calculate(Object.assign({}, {
  topology: "balanced", txPower: 1.5, rxSensitivity: -27, feederKm: 15, distributionKm: 5,
  attenuation: 0.35, spliceCount: 8, spliceLoss: 0.15, connectorCount: 6, connectorLoss: 0.4,
  stage1: 8, stage2: 16, engineeringMargin: 3, wavelength: "1490"
}));
assert.equal(warn.status, "fail");
assert.ok(warn.margin < 0);

const tap = engine.calculate({
  topology: "tap",
  txPower: 3,
  rxSensitivity: -30,
  feederKm: 4,
  distributionKm: 0.5,
  wavelength: "1490",
  attenuation: 0.25,
  spliceCount: 2,
  spliceLoss: 0.05,
  connectorCount: 2,
  connectorLoss: 0.2,
  hubs: 3,
  tapRatio: "10/90",
  localSplit: 8,
  engineeringMargin: 2
});
assert.equal(tap.ok, true);
assert.equal(tap.onuCount, 24);
assert.equal(tap.hubs.length, 3);
assert.equal(tap.worstHub, 2);
assert.ok(tap.hubs[0].power > tap.hubs[2].power);
assert.equal(engine.tapLoss("10/90").drop, 10.8);
assert.equal(engine.PRESETS["xgs-n1"].wavelength, "1577");
assert.equal(engine.calculate({ topology: "tap", txPower: 1, rxSensitivity: -27, feederKm: 1, distributionKm: 1, attenuation: 0.2, spliceCount: 0, spliceLoss: 0, connectorCount: 0, connectorLoss: 0, hubs: 1, tapRatio: "10/90", localSplit: 4, engineeringMargin: 1 }).ok, false);
console.log("FTTH cascade engine: PASS");
