#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const example = engine.calculate(engine.PRESETS.example);
assert.equal(example.ok, true);
assert.equal(example.primary.cidr, "10.96.0.0/24");
assert.equal(example.primary.total, "256");
assert.equal(example.primary.usable, "254");
assert.equal(example.primary.bandOffset, "16");
assert.equal(example.primary.staticCount, "16");
assert.equal(example.primary.dynamicCount, "238");
assert.equal(example.primary.staticStart, "10.96.0.1");
assert.equal(example.primary.staticEnd, "10.96.0.16");
assert.equal(example.primary.dynamicStart, "10.96.0.17");
assert.equal(example.primary.dynamicEnd, "10.96.0.254");
assert.equal(example.primary.kubernetes, "10.96.0.1");
assert.equal(example.primary.otherSlots, "253");
assert.equal(example.primary.last, "10.96.0.254");
assert.equal(example.primaryFits, null);

const wide = engine.calculate({ serviceCidr: "10.96.0.0/20", reserveKubernetes: true, planned: "" });
assert.equal(wide.primary.total, "4096");
assert.equal(wide.primary.usable, "4094");
assert.equal(wide.primary.bandOffset, "256");
assert.equal(wide.primary.staticEnd, "10.96.1.0");
assert.equal(wide.primary.dynamicCount, "3838");
assert.equal(wide.primary.last, "10.96.15.254");

const sixteen = engine.calculate({ serviceCidr: "10.96.0.0/16", reserveKubernetes: false, planned: "1" });
assert.equal(sixteen.primary.usable, "65534");
assert.equal(sixteen.primary.bandOffset, "256");
assert.equal(sixteen.primary.staticEnd, "10.96.1.0");
assert.equal(sixteen.primary.dynamicCount, "65278");
assert.equal(sixteen.primary.kubernetes, "");
assert.equal(sixteen.primary.otherSlots, "65534");
assert.equal(sixteen.primaryFits, true);

const narrow = engine.calculate(engine.PRESETS.narrow);
assert.equal(narrow.primary.total, "16");
assert.equal(narrow.primary.usable, "14");
assert.equal(narrow.primary.bandCapped, true);
assert.equal(narrow.primary.staticCount, "14");
assert.equal(narrow.primary.dynamicCount, "0");
assert.equal(narrow.primary.kubernetes, "10.96.0.1");
assert.equal(narrow.primary.otherSlots, "13");
assert.equal(narrow.primary.last, "10.96.0.14");
assert.equal(narrow.primaryFits, true);

const overlap = engine.calculate(engine.PRESETS.overlap);
assert.equal(overlap.second.family, "ipv6");
assert.equal(overlap.second.usable, overlap.second.total);
assert.equal(overlap.second.kubernetes, "");
assert.equal(overlap.secondOverlap, false);
assert.equal(overlap.others[0].overlapsPrimary, true);
assert.equal(overlap.others[0].overlapsSecond, false);
assert.equal(overlap.anyOverlap, true);
assert.equal(overlap.primaryFits, true);

const apart = engine.calculate({ serviceCidr: "10.96.0.0/24", otherCidrs: "10.97.0.0/16", reserveKubernetes: true });
assert.equal(apart.others[0].overlapsPrimary, false);
assert.equal(apart.anyOverlap, false);

assert.equal(engine.calculate({ serviceCidr: "10.96.0.1/24" }).error, "cidrAlign");
assert.equal(engine.calculate({ serviceCidr: "10.96.0.0/31" }).error, "prefix");
assert.equal(engine.calculate({ serviceCidr: "10.96.0.0/24", otherCidrs: "not-a-cidr" }).error, "otherCidr");
assert.equal(engine.calculate({ serviceCidr: "10.96.0.0/24", planned: "13.5" }).error, "planned");

const v6 = engine.calculate({ serviceCidr: "2001:db8:96::/108", reserveKubernetes: true, planned: "10" });
assert.equal(v6.primary.family, "ipv6");
assert.equal(v6.primary.total, "1048576");
assert.equal(v6.primary.usable, "1048576");
assert.equal(v6.primary.kubernetes, "");
assert.equal(v6.primary.otherSlots, "1048576");
assert.equal(v6.primary.bandOffset, "256");
assert.equal(v6.primary.first, "2001:db8:96::");
assert.equal(v6.primaryFits, true);

console.log("kubernetes service cidr engine PASS");
