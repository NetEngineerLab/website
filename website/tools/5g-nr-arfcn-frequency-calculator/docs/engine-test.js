"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");

const n78 = engine.calculate({ mode: "arfcn-to-freq", nrArfcn: 633334 });
assert.equal(n78.ok, true);
assert.ok(Math.abs(n78.values.freqMhz - 3500.01) < 1e-9, n78.values.freqMhz);
assert.equal(n78.values.deltaKhz, 15);
assert.equal(n78.values.range, "FR1");
assert.ok(n78.values.bands.includes("n78"));
assert.ok(n78.values.bands.includes("n77"));
assert.equal(n78.display.duplex, "TDD");
assert.equal(n78.display.verdict, "pass");

const back = engine.calculate({ mode: "freq-to-arfcn", frequencyMhz: 3500.01 });
assert.equal(back.ok, true);
assert.equal(back.values.nRef, 633334);

const n1 = engine.calculate({ mode: "freq-to-arfcn", frequencyMhz: 2140 });
assert.equal(n1.ok, true);
assert.equal(n1.values.nRef, 428000);
assert.ok(n1.values.bands.includes("n1"));
assert.equal(n1.display.duplex, "FDD");

const fr2 = engine.calculate({ mode: "arfcn-to-freq", nrArfcn: 2079167 });
assert.equal(fr2.ok, true);
assert.ok(Math.abs(fr2.values.freqMhz - 28000.08) < 1e-9);
assert.equal(fr2.values.range, "FR2");
assert.equal(fr2.values.deltaKhz, 60);
assert.ok(fr2.values.bands.includes("n257") || fr2.values.bands.includes("n261"));

const gscn = engine.nearestGscn(3500.01);
assert.ok(gscn.gscn >= 7499);
assert.ok(Math.abs(gscn.ssRefMhz - 3500.01) < 1.5);

const off = engine.calculate({ mode: "freq-to-arfcn", frequencyMhz: 3500.018 });
assert.equal(off.ok, true);
assert.equal(off.display.verdict, "warn");

assert.equal(engine.calculate({ mode: "arfcn-to-freq", nrArfcn: 4000000 }).ok, false);
assert.equal(engine.calculate({ mode: "freq-to-arfcn", frequencyMhz: -1 }).ok, false);
assert.equal(engine.calculate({ mode: "nope", nrArfcn: 633334 }).ok, false);
console.log("5g-nr-arfcn-frequency-calculator engine tests PASS");
