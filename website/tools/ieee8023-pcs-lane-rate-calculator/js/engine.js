"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_PcsLane = api;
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
  function calculate(input) {
    const aggregate = readNumber(input && input.aggregateGbps);
    if (!aggregate.ok) return aggregate;
    if (!(aggregate.value > 0) || aggregate.value > 1600) return fail("rate-range");
    const lanes = readInt(input && input.laneCount, 1, 16, "lane-range");
    if (!lanes.ok) return lanes;
    const modulation = String((input && input.modulation) || "").trim().toLowerCase();
    if (modulation !== "nrz" && modulation !== "pam4") return fail("bad-modulation");
    const laneRate = aggregate.value / lanes.value;
    const bitsPerSymbol = modulation === "pam4" ? 2 : 1;
    const baud = laneRate / bitsPerSymbol;
    if (![laneRate, baud].every(Number.isFinite) || !(laneRate > 0)) return fail("overflow");
    return {
      ok: true,
      values: { laneRateGbps: laneRate, baudGBd: baud, bitsPerSymbol, laneCount: lanes.value },
      display: {
        laneRateGbps: trim(laneRate, 4),
        baudGBd: trim(baud, 4),
        bitsPerSymbol: String(bitsPerSymbol),
        laneCount: String(lanes.value)
      }
    };
  }
  return { calculate };
});
