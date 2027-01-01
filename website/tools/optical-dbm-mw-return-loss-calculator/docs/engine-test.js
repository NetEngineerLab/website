"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const conv = engine.calculate({
  mode: "convert", convertDir: "dbm-to-mw", powerDbm: 0, powerMw: 1,
  ch1Dbm: 0, ch2Dbm: 0, ch3Dbm: "", ch4Dbm: ""
});
assert.equal(conv.ok, true);
assert.ok(Math.abs(conv.values.mw - 1) < 1e-12);
assert.ok(Math.abs(conv.values.sumDbm - 3.0103) < 0.001);

const back = engine.calculate({ mode: "convert", convertDir: "mw-to-dbm", powerMw: 1, powerDbm: 0 });
assert.ok(Math.abs(back.values.dbm - 0) < 1e-9);

const rl = engine.calculate({ mode: "return-loss", rlSource: "rl", returnLossDb: 50, connector: "upc" });
assert.equal(rl.ok, true);
assert.ok(Math.abs(rl.values.reflectancePct - 0.001) < 1e-9);
assert.equal(rl.values.compliance, "pass");

const apcFail = engine.calculate({ mode: "return-loss", rlSource: "rl", returnLossDb: 55, connector: "apc" });
assert.equal(apcFail.values.compliance, "fail");
assert.equal(apcFail.display.verdict, "fail");

const fromPct = engine.calculate({ mode: "return-loss", rlSource: "reflectance", reflectancePct: 0.001, connector: "upc" });
assert.ok(Math.abs(fromPct.values.rl - 50) < 1e-6);

const att = engine.calculate({
  mode: "attenuator", txDbm: 3, linkLossDb: 4, rxOverloadDbm: -3, rxSensDbm: -18
});
assert.equal(att.ok, true);
assert.equal(att.values.rxDbm, -1);
assert.equal(att.values.neededAttDb, 2);
assert.equal(att.values.recommendedAttDb, 3);
assert.ok(att.values.rxAfterDbm <= -3);
assert.equal(att.display.verdict, "pass");

assert.equal(engine.calculate({ mode: "convert", convertDir: "mw-to-dbm", powerMw: 0 }).ok, false);
assert.equal(engine.calculate({ mode: "attenuator", txDbm: 3, linkLossDb: 4, rxOverloadDbm: -20, rxSensDbm: -18 }).ok, false);
console.log("optical-dbm-mw-return-loss-calculator engine tests PASS");
