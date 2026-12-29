"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_TiaChannel = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  // TIA-568.2-D 100 m channel insertion-loss maxima at 100 MHz.
  const LIMIT_100M_100MHZ = { cat5e: 24.0, cat6: 21.3, cat6a: 20.9 };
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
  function calculate(input) {
    const category = String((input && input.category) || "").trim().toLowerCase();
    if (!LIMIT_100M_100MHZ[category]) return fail("bad-category");
    const length = readNumber(input && input.lengthM);
    if (!length.ok) return length;
    if (!(length.value > 0) || length.value > 100) return fail("length-range");
    const freq = readNumber(input && input.freqMHz);
    if (!freq.ok) return freq;
    if (!(freq.value > 0) || freq.value > 500) return fail("freq-range");
    const measured = input && input.measuredDb;
    let measuredValue = null;
    if (measured != null && String(measured).trim() !== "") {
      const m = readNumber(measured);
      if (!m.ok) return m;
      if (m.value < 0 || m.value > 80) return fail("measured-range");
      measuredValue = m.value;
    }
    const limit100 = LIMIT_100M_100MHZ[category];
    const freqScale = Math.sqrt(freq.value / 100);
    const lengthScale = length.value / 100;
    const limitDb = limit100 * freqScale * lengthScale;
    if (!Number.isFinite(limitDb) || !(limitDb > 0)) return fail("overflow");
    const marginDb = measuredValue == null ? null : limitDb - measuredValue;
    const status = measuredValue == null ? "limit-only" : (marginDb >= 0 ? "within-limit" : "exceeds-limit");
    return {
      ok: true,
      values: { limit100Db: limit100, limitDb, marginDb, freqScale, lengthScale },
      display: {
        limit100Db: trim(limit100, 2),
        limitDb: trim(limitDb, 3),
        marginDb: marginDb == null ? "—" : trim(marginDb, 3),
        status
      }
    };
  }
  return { calculate, LIMIT_100M_100MHZ };
});
