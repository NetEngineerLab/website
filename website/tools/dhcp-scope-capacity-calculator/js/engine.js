"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_DhcpScope = api;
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
    const prefix = readInt(input && input.prefixLength, 8, 30, "prefix-range");
    if (!prefix.ok) return prefix;
    const usableHosts = 2 ** (32 - prefix.value) - 2;
    if (!Number.isSafeInteger(usableHosts) || usableHosts < 1) return fail("prefix-range");
    const reserved = readInt(input && input.reservedCount, 0, usableHosts, "reserved-range");
    if (!reserved.ok) return reserved;
    const pool = usableHosts - reserved.value;
    if (pool <= 0) return fail("pool-empty");
    const peak = readInt(input && input.peakClients, 0, 10000000, "client-range");
    if (!peak.ok) return peak;
    const leaseHours = readNumber(input && input.leaseHours);
    if (!leaseHours.ok) return leaseHours;
    if (!(leaseHours.value > 0) || leaseHours.value > 8760) return fail("lease-range");
    const threshold = readNumber(input && input.thresholdPercent);
    if (!threshold.ok) return threshold;
    if (!(threshold.value > 0) || threshold.value > 100) return fail("threshold-range");
    const utilizationPercent = peak.value / pool * 100;
    const remainingFree = pool - peak.value;
    // RFC 2131 T1 is 0.5 of the lease, so a client renews twice per lease interval.
    const renewalsPerHour = peak.value * 2 / leaseHours.value;
    if (![utilizationPercent, remainingFree, renewalsPerHour].every(Number.isFinite)) return fail("overflow");
    let status = "pass";
    if (peak.value > pool) status = "fail";
    else if (utilizationPercent > threshold.value) status = "warning";
    return {
      ok: true,
      values: { usableHosts, pool, utilizationPercent, remainingFree, renewalsPerHour, status },
      display: {
        usableHosts: String(usableHosts),
        poolSize: String(pool),
        utilizationPercent: formatDecimal(utilizationPercent),
        remainingFree: String(remainingFree),
        renewalsPerHour: formatDecimal(renewalsPerHour),
        scopeStatus: status
      }
    };
  }
  return { calculate };
});
