"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_StorageIops = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function fail(code) { return { ok: false, error: code }; }
  function readNumber(value) {
    if (value == null) return fail("empty");
    if (typeof value === "string") {
      const text = value.trim();
      if (!text) return fail("empty");
      if (!/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(text)) return fail("invalid-number");
      value = Number(text);
    }
    if (typeof value !== "number" || !Number.isFinite(value)) return fail("non-finite");
    return { ok: true, value };
  }
  function readInt(value, min, max, code) {
    const n = readNumber(value);
    if (!n.ok) return n;
    if (!Number.isInteger(n.value) || n.value < min || n.value > max) return fail(code);
    return n;
  }
  function trim(value, digits) {
    return value.toFixed(digits).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }
  function formatDecimal(value) {
    if (Object.is(value, -0)) value = 0;
    const abs = Math.abs(value);
    const digits = abs === 0 || abs >= 1 ? 4 : Math.min(12, Math.ceil(-Math.log10(abs)) + 3);
    return trim(value, digits);
  }
  function calculate(input) {
    const drives = readInt(input && input.driveCount, 1, 256, "drive-range");
    if (!drives.ok) return drives;
    const perDrive = readNumber(input && input.perDriveIops);
    if (!perDrive.ok) return perDrive;
    if (!(perDrive.value > 0) || perDrive.value > 1e7) return fail("iops-range");
    const readPct = readNumber(input && input.readPercent);
    if (!readPct.ok) return readPct;
    if (readPct.value < 0 || readPct.value > 100) return fail("read-range");
    const penalty = readNumber(input && input.writePenalty);
    if (!penalty.ok) return penalty;
    if (!(penalty.value > 0) || penalty.value > 32) return fail("penalty-range");
    const block = readNumber(input && input.blockSizeKB);
    if (!block.ok) return block;
    if (!(block.value > 0) || block.value > 16384) return fail("block-range");
    const rawIops = drives.value * perDrive.value;
    const readRatio = readPct.value / 100;
    const writeRatio = 1 - readRatio;
    const denom = readRatio + writeRatio * penalty.value;
    if (!(denom > 0) || !Number.isFinite(denom)) return fail("penalty-range");
    const effectiveIops = rawIops / denom;
    const readIops = effectiveIops * readRatio;
    const writeIops = effectiveIops * writeRatio;
    const throughputMBps = effectiveIops * block.value / 1024;
    if (![rawIops, effectiveIops, readIops, writeIops, throughputMBps].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { rawIops, effectiveIops, readIops, writeIops, throughputMBps, writePercent: writeRatio * 100, writePenalty: penalty.value },
      display: {
        rawIops: formatDecimal(rawIops),
        effectiveIops: formatDecimal(effectiveIops),
        readIops: formatDecimal(readIops),
        writeIops: formatDecimal(writeIops),
        throughputMBps: formatDecimal(throughputMBps),
        writePercent: formatDecimal(writeRatio * 100)
      }
    };
  }
  return { calculate };
});
