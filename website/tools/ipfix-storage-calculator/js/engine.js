"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_IpfixStore = api;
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
    const flows = readNumber(input && input.flowsPerSec);
    if (!flows.ok) return flows;
    if (!(flows.value > 0) || flows.value > 1e8) return fail("flow-range");
    const recordBytes = readNumber(input && input.recordBytes);
    if (!recordBytes.ok) return recordBytes;
    if (!(recordBytes.value > 0) || recordBytes.value > 65535) return fail("record-range");
    const retentionHours = readNumber(input && input.retentionHours);
    if (!retentionHours.ok) return retentionHours;
    if (!(retentionHours.value > 0) || retentionHours.value > 87600) return fail("retention-range");
    const overhead = readNumber(input && input.overheadPercent);
    if (!overhead.ok) return overhead;
    if (overhead.value < 0 || overhead.value > 200) return fail("overhead-range");
    const retentionSeconds = retentionHours.value * 3600;
    const records = flows.value * retentionSeconds;
    const rawBytes = records * recordBytes.value;
    const storedBytes = rawBytes * (1 + overhead.value / 100);
    const storedGiB = storedBytes / (1024 ** 3);
    const storedGB = storedBytes / 1e9;
    if (![records, rawBytes, storedBytes, storedGiB, storedGB].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { records, rawBytes, storedBytes, storedGiB, storedGB },
      display: {
        records: formatDecimal(records),
        rawBytes: formatDecimal(rawBytes),
        storedBytes: formatDecimal(storedBytes),
        storedGiB: formatDecimal(storedGiB),
        storedGB: formatDecimal(storedGB)
      }
    };
  }
  return { calculate };
});
