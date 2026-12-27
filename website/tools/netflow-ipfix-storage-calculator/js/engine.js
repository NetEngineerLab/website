"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_NetflowStorage = api;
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
    const flows = readNumber(input && input.flowsPerSecond);
    if (!flows.ok) return flows;
    if (!(flows.value > 0) || flows.value > 1e8) return fail("flow-range");
    const bytes = readNumber(input && input.bytesPerRecord);
    if (!bytes.ok) return bytes;
    if (!(bytes.value > 0) || bytes.value > 65535) return fail("bytes-range");
    const compression = readNumber(input && input.compressionRatio);
    if (!compression.ok) return compression;
    if (!(compression.value >= 1) || compression.value > 20) return fail("compress-range");
    const days = readInt(input && input.retentionDays, 1, 3650, "days-range");
    if (!days.ok) return days;
    const ingressMbps = flows.value * bytes.value * 8 / 1e6;
    const rawDailyGB = flows.value * bytes.value * SECONDS_PER_DAY / BYTES_PER_GB;
    const compressedDailyGB = rawDailyGB / compression.value;
    const retentionGB = compressedDailyGB * days.value;
    const retentionTB = retentionGB / 1000;
    if (![ingressMbps, rawDailyGB, compressedDailyGB, retentionGB, retentionTB].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { ingressMbps, rawDailyGB, compressedDailyGB, retentionGB, retentionTB },
      display: {
        ingressMbps: formatDecimal(ingressMbps),
        rawDailyGB: formatDecimal(rawDailyGB),
        compressedDailyGB: formatDecimal(compressedDailyGB),
        retentionGB: formatDecimal(retentionGB),
        retentionTB: formatDecimal(retentionTB)
      }
    };
  }
  return { calculate };
});
