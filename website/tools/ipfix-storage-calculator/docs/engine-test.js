"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
const input = { flowsPerSec: 2000, recordBytes: 64, retentionHours: 24, overheadPercent: 20 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
const records = 2000 * 24 * 3600;
const raw = records * 64;
const stored = raw * 1.2;
assert.equal(records, 172800000);
close(result.values.records, records, "records");
close(result.values.rawBytes, raw, "raw");
close(result.values.storedBytes, stored, "stored");
close(result.values.storedGiB, stored / (1024 ** 3), "GiB");
close(result.values.storedGB, stored / 1e9, "GB");
const changed = engine.calculate({ ...input, retentionHours: 48 });
assert.equal(changed.ok, true);
close(changed.values.records, records * 2, "double");
assert.equal(engine.calculate({ ...input, flowsPerSec: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, recordBytes: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, retentionHours: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, overheadPercent: -1 }).ok, false);
console.log("ipfix-storage-calculator engine tests PASS");
