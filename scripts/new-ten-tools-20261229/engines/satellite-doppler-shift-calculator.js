"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_SatDoppler = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const C_M_S = 299792458;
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
    const carrier = readNumber(input && input.carrierMHz);
    if (!carrier.ok) return carrier;
    if (!(carrier.value > 0) || carrier.value > 100000) return fail("carrier-range");
    const speed = readNumber(input && input.radialSpeedKmS);
    if (!speed.ok) return speed;
    if (speed.value < 0 || speed.value > 20) return fail("speed-range");
    const sense = input && input.sense;
    if (sense !== "approaching" && sense !== "receding") return fail("bad-sense");
    const carrierHz = carrier.value * 1e6;
    const speedMs = speed.value * 1000;
    const shiftHz = carrierHz * speedMs / C_M_S;
    const signedHz = sense === "approaching" ? shiftHz : -shiftHz;
    const rxHz = carrierHz + signedHz;
    const shiftPpm = carrierHz === 0 ? 0 : shiftHz / carrierHz * 1e6;
    if (![shiftHz, rxHz, shiftPpm].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { shiftHz, signedHz, rxHz, shiftPpm },
      display: {
        shiftHz: formatDecimal(shiftHz),
        signedHz: formatDecimal(signedHz),
        rxHz: formatDecimal(rxHz),
        shiftPpm: formatDecimal(shiftPpm)
      }
    };
  }
  return { calculate, C_M_S };
});
