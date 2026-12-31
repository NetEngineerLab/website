"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_Nyquist = api;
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
  function isPowerOfTwo(value) {
    return Number.isInteger(value) && value >= 2 && (value & (value - 1)) === 0;
  }
  function calculate(input) {
    const bandwidth = readNumber(input && input.bandwidthHz);
    if (!bandwidth.ok) return bandwidth;
    if (!(bandwidth.value > 0) || bandwidth.value > 1e12) return fail("bandwidth-range");
    const levels = readInt(input && input.levels, 2, 4096, "level-range");
    if (!levels.ok) return levels;
    if (!isPowerOfTwo(levels.value)) return fail("level-power");
    const bitsPerSymbol = Math.log2(levels.value);
    const maxBaud = 2 * bandwidth.value;
    const maxBitRate = maxBaud * bitsPerSymbol;
    const binaryLimit = 2 * bandwidth.value;
    if (![bitsPerSymbol, maxBaud, maxBitRate].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { bitsPerSymbol, maxBaud, maxBitRate, binaryLimit },
      display: {
        bitsPerSymbol: formatDecimal(bitsPerSymbol),
        maxBaud: formatDecimal(maxBaud),
        maxBitRate: formatDecimal(maxBitRate),
        binaryLimit: formatDecimal(binaryLimit)
      }
    };
  }
  return { calculate };
});
