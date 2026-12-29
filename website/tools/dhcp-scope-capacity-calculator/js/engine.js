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
  function parseIpv4(text) {
    const raw = String(text == null ? "" : text).trim();
    if (!raw) return fail("empty");
    const parts = raw.split(".");
    if (parts.length !== 4) return fail("bad-ip");
    let value = 0;
    for (const part of parts) {
      if (!/^\d{1,3}$/.test(part)) return fail("bad-ip");
      const octet = Number(part);
      if (octet > 255) return fail("bad-ip");
      value = (value << 8) + octet;
    }
    return { ok: true, value: value >>> 0 };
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
    const start = parseIpv4(input && input.startIp);
    if (!start.ok) return start;
    const end = parseIpv4(input && input.endIp);
    if (!end.ok) return end;
    if (end.value < start.value) return fail("range-order");
    const poolSize = end.value - start.value + 1;
    if (poolSize > 16777216) return fail("pool-range");
    const excluded = readInt(input && input.excluded, 0, poolSize, "excluded-range");
    if (!excluded.ok) return excluded;
    const reserved = readInt(input && input.reserved, 0, poolSize, "reserved-range");
    if (!reserved.ok) return reserved;
    const usable = poolSize - excluded.value - reserved.value;
    if (usable < 0) return fail("usable-range");
    const allocated = readInt(input && input.allocated, 0, 16777216, "allocated-range");
    if (!allocated.ok) return allocated;
    const leaseHours = readNumber(input && input.leaseHours);
    if (!leaseHours.ok) return leaseHours;
    if (!(leaseHours.value > 0) || leaseHours.value > 8760) return fail("lease-range");
    const remaining = usable - allocated.value;
    const utilization = usable === 0 ? 0 : allocated.value / usable * 100;
    const fit = allocated.value <= usable ? "within" : "exceeds";
    return {
      ok: true,
      values: { poolSize, usable, remaining, utilizationPercent: utilization, leaseSeconds: leaseHours.value * 3600, exceeds: fit === "exceeds" },
      display: {
        poolSize: String(poolSize),
        usable: String(usable),
        remaining: String(remaining),
        utilizationPercent: formatDecimal(utilization),
        leaseSeconds: formatDecimal(leaseHours.value * 3600),
        scopeFit: fit
      }
    };
  }
  return { calculate };
});
