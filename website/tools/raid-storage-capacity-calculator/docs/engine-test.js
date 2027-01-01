#!/usr/bin/env node
"use strict";
const assert=require("assert/strict");
const engine=require("../js/engine.js");

const smb=engine.calculate(engine.PRESETS.smb);
assert.equal(smb.ok,true);
assert.equal(smb.raw,32e12);
assert.equal(smb.usable,24e12);
assert.equal(smb.usableAfter,22.8e12);
assert.equal(smb.totalDrives,4);

const nvr=engine.calculate(engine.PRESETS.nvr);
assert.equal(nvr.ok,true);
assert.equal(nvr.raw,208e12);
assert.equal(nvr.usable,160e12);
assert.equal(nvr.usableAfter,157.6e12);
assert.equal(nvr.totalDrives,13);

const dc=engine.calculate(engine.PRESETS.dc);
assert.equal(dc.ok,true);
assert.equal(dc.usableAfter,279.36e12);
assert.equal(dc.totalDrives,24);

const cctv=engine.calculate(engine.PRESETS.cctv);
assert.equal(cctv.ok,true);
assert.equal(cctv.required,165888e9);
assert.equal(cctv.recommendedActive,13);
assert.equal(cctv.totalDrives,14);

const tooFew=engine.calculate(Object.assign({},engine.PRESETS.smb,{driveCount:2}));
assert.equal(tooFew.ok,false);
assert.equal(tooFew.error,"drives");

console.log("raid-storage-capacity-calculator engine tests: PASS");
