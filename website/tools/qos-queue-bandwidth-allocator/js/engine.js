"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_QosQueue = api;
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
    const link = readNumber(input && input.linkMbps);
    if (!link.ok) return link;
    if (!(link.value > 0) || link.value > 1e6) return fail("link-range");
    const weights = [];
    for (const key of ["weight1", "weight2", "weight3", "weight4"]) {
      const n = readNumber(input && input[key]);
      if (!n.ok) return n;
      if (n.value < 0 || n.value > 1000) return fail("weight-range");
      weights.push(n.value);
    }
    const sum = weights.reduce((total, item) => total + item, 0);
    if (!(sum > 0)) return fail("weight-sum");
    const shares = weights.map((weight) => link.value * weight / sum);
    if (!shares.every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { weightSum: sum, queue1Mbps: shares[0], queue2Mbps: shares[1], queue3Mbps: shares[2], queue4Mbps: shares[3] },
      display: {
        weightSum: formatDecimal(sum),
        queue1Mbps: formatDecimal(shares[0]),
        queue2Mbps: formatDecimal(shares[1]),
        queue3Mbps: formatDecimal(shares[2]),
        queue4Mbps: formatDecimal(shares[3])
      }
    };
  }
  return { calculate };
});
