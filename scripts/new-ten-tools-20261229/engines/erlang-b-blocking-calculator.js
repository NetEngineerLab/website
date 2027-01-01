"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_ErlangB = api;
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
    const digits = abs === 0 || abs >= 1 ? 6 : Math.min(12, Math.ceil(-Math.log10(abs)) + 3);
    return trim(value, digits);
  }
  function erlangB(circuits, offered) {
    let blocking = 1;
    for (let n = 1; n <= circuits; n += 1) {
      blocking = offered * blocking / (n + offered * blocking);
    }
    return blocking;
  }
  function calculate(input) {
    const circuits = readInt(input && input.circuits, 1, 2000, "circuit-range");
    if (!circuits.ok) return circuits;
    const offered = readNumber(input && input.offeredErlang);
    if (!offered.ok) return offered;
    if (!(offered.value > 0) || offered.value > 2000) return fail("load-range");
    const blocking = erlangB(circuits.value, offered.value);
    if (!Number.isFinite(blocking) || blocking < 0 || blocking > 1) return fail("overflow");
    const carried = offered.value * (1 - blocking);
    const lost = offered.value * blocking;
    return {
      ok: true,
      values: { blocking, gosPercent: blocking * 100, carriedErlang: carried, lostErlang: lost },
      display: {
        blocking: formatDecimal(blocking),
        gosPercent: formatDecimal(blocking * 100),
        carriedErlang: formatDecimal(carried),
        lostErlang: formatDecimal(lost)
      }
    };
  }
  return { calculate, erlangB };
});
