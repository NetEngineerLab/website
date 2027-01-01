"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_SyslogStorage = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const SECONDS_PER_DAY = 86400;
  const BYTES_PER_GB = 1e9;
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
    const digits = abs === 0 || abs >= 1 ? 4 : Math.min(12, Math.max(5, Math.ceil(-Math.log10(abs)) + 4));
    return trim(value, digits);
  }
  function calculate(input) {
    const devices = readInt(input && input.deviceCount, 1, 1000000, "device-range");
    if (!devices.ok) return devices;
    const eps = readNumber(input && input.epsPerDevice);
    if (!eps.ok) return eps;
    if (eps.value < 0 || eps.value > 1e6) return fail("eps-range");
    const bytes = readNumber(input && input.messageBytes);
    if (!bytes.ok) return bytes;
    if (!(bytes.value > 0) || bytes.value > 65535) return fail("bytes-range");
    const compression = readNumber(input && input.compressionRatio);
    if (!compression.ok) return compression;
    if (!(compression.value >= 1) || compression.value > 20) return fail("compress-range");
    const days = readInt(input && input.retentionDays, 1, 3650, "days-range");
    if (!days.ok) return days;
    const totalEps = devices.value * eps.value;
    const ingestMbps = totalEps * bytes.value * 8 / 1e6;
    const rawDailyGB = totalEps * bytes.value * SECONDS_PER_DAY / BYTES_PER_GB;
    const compressedDailyGB = rawDailyGB / compression.value;
    const retentionGB = compressedDailyGB * days.value;
    const retentionTB = retentionGB / 1000;
    if (![totalEps, ingestMbps, rawDailyGB, compressedDailyGB, retentionGB, retentionTB].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { totalEps, ingestMbps, rawDailyGB, compressedDailyGB, retentionGB, retentionTB },
      display: {
        totalEps: formatDecimal(totalEps),
        ingestMbps: formatDecimal(ingestMbps),
        rawDailyGB: formatDecimal(rawDailyGB),
        compressedDailyGB: formatDecimal(compressedDailyGB),
        retentionGB: formatDecimal(retentionGB),
        retentionTB: formatDecimal(retentionTB)
      }
    };
  }
  return { calculate };
});
