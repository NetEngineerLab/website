"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_IsisMetric = api;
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
  function parseHops(text, maxHop) {
    const raw = String(text == null ? "" : text).trim();
    if (!raw) return fail("empty");
    const parts = raw.split(/[,\s]+/).filter(Boolean);
    if (parts.length < 1 || parts.length > 32) return fail("hop-count");
    const hops = [];
    for (const part of parts) {
      if (!/^\d+$/.test(part)) return fail("hop-metric");
      const value = Number(part);
      if (!Number.isInteger(value) || value < 1 || value > maxHop) return fail("hop-metric");
      hops.push(value);
    }
    return { ok: true, value: hops };
  }
  function calculate(input) {
    const style = input && input.metricStyle;
    if (style !== "narrow" && style !== "wide") return fail("bad-style");
    const maxHop = style === "narrow" ? 63 : 16777214;
    const maxPath = style === "narrow" ? 1023 : 4261412864;
    const hops = parseHops(input && input.hopMetrics, maxHop);
    if (!hops.ok) return hops;
    const pathMetric = hops.value.reduce((sum, item) => sum + item, 0);
    if (!Number.isSafeInteger(pathMetric)) return fail("overflow");
    const remaining = maxPath - pathMetric;
    const fit = pathMetric <= maxPath ? "within" : "exceeds";
    return {
      ok: true,
      values: { hopCount: hops.value.length, pathMetric, maxInterface: maxHop, maxPath, remaining, exceeds: fit === "exceeds" },
      display: {
        hopCount: String(hops.value.length),
        pathMetric: String(pathMetric),
        maxInterface: String(maxHop),
        maxPath: String(maxPath),
        remaining: String(remaining),
        pathFit: fit
      }
    };
  }
  return { calculate };
});
