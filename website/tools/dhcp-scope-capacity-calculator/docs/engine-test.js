"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function ipv4(text) {
  return text.split(".").reduce((sum, part) => (sum << 8) + Number(part), 0) >>> 0;
}
const input = { startIp: "192.0.2.10", endIp: "192.0.2.209", excluded: 10, reserved: 5, allocated: 120, leaseHours: 24 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
const pool = ipv4("192.0.2.209") - ipv4("192.0.2.10") + 1;
assert.equal(pool, 200);
assert.equal(result.values.poolSize, pool);
assert.equal(result.values.usable, 185);
assert.equal(result.values.remaining, 65);
assert.equal(result.values.utilizationPercent, 120 / 185 * 100);
assert.equal(result.values.leaseSeconds, 86400);
assert.equal(result.values.exceeds, false);
const changed = engine.calculate({ ...input, allocated: 200 });
assert.equal(changed.ok, true);
assert.equal(changed.values.exceeds, true);
assert.equal(engine.calculate({ ...input, startIp: "192.0.2.300" }).ok, false);
assert.equal(engine.calculate({ ...input, endIp: "192.0.2.9" }).ok, false);
assert.equal(engine.calculate({ ...input, excluded: 300 }).ok, false);
assert.equal(engine.calculate({ ...input, leaseHours: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, startIp: "" }).ok, false);
console.log("dhcp-scope-capacity-calculator engine tests PASS");
