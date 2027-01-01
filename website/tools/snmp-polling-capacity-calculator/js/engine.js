"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_SnmpPolling = api;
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
    const devices = readInt(input && input.deviceCount, 0, 10000000, "device-range");
    if (!devices.ok) return devices;
    const items = readInt(input && input.itemsPerDevice, 0, 100000, "item-range");
    if (!items.ok) return items;
    const oids = readInt(input && input.oidsPerItem, 0, 10000, "oid-range");
    if (!oids.ok) return oids;
    const interval = readNumber(input && input.pollingIntervalSec);
    if (!interval.ok) return interval;
    if (!(interval.value > 0) || interval.value > 86400) return fail("interval-range");
    const bytes = readNumber(input && input.bytesPerOid);
    if (!bytes.ok) return bytes;
    if (!(bytes.value > 0) || bytes.value > 65535) return fail("bytes-range");
    const windowPct = readNumber(input && input.targetWindowPercent);
    if (!windowPct.ok) return windowPct;
    if (!(windowPct.value > 0) || windowPct.value > 100) return fail("window-range");
    const totalOids = devices.value * items.value * oids.value;
    if (!Number.isSafeInteger(totalOids)) return fail("overflow");
    const avgOidsPerSec = totalOids / interval.value;
    const requiredOidsPerSec = avgOidsPerSec / (windowPct.value / 100);
    const bytesPerCycle = totalOids * bytes.value;
    const bitsPerSec = bytesPerCycle * 8 / interval.value;
    const bandwidthKbps = bitsPerSec / 1000;
    const bandwidthMbps = bitsPerSec / 1e6;
    const cyclesPerDay = 86400 / interval.value;
    const dailyBytes = bytesPerCycle * cyclesPerDay;
    const dailyGB = dailyBytes / 1e9;
    if (![avgOidsPerSec, requiredOidsPerSec, bandwidthKbps, dailyGB].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { totalOids, avgOidsPerSec, requiredOidsPerSec, bandwidthKbps, bandwidthMbps, dailyGB },
      display: {
        totalOids: String(totalOids),
        avgOidsPerSec: formatDecimal(avgOidsPerSec),
        requiredOidsPerSec: formatDecimal(requiredOidsPerSec),
        bandwidthKbps: formatDecimal(bandwidthKbps),
        bandwidthMbps: formatDecimal(bandwidthMbps),
        dailyGB: formatDecimal(dailyGB)
      }
    };
  }
  return { calculate };
});
