"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_SatDelay = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const RE_KM = 6378.137;
  const C_KM_S = 299792.458;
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
    const altitude = readNumber(input && input.altitudeKm);
    if (!altitude.ok) return altitude;
    if (!(altitude.value > 0) || altitude.value > 100000) return fail("altitude-range");
    const elevation = readNumber(input && input.elevationDeg);
    if (!elevation.ok) return elevation;
    if (elevation.value < 0 || elevation.value > 90) return fail("elevation-range");
    const processing = readNumber(input && input.processingMs);
    if (!processing.ok) return processing;
    if (processing.value < 0 || processing.value > 10000) return fail("processing-range");
    const elev = elevation.value * Math.PI / 180;
    const sinEl = Math.sin(elev);
    const inner = RE_KM * RE_KM * sinEl * sinEl + 2 * RE_KM * altitude.value + altitude.value * altitude.value;
    if (!(inner > 0) || !Number.isFinite(inner)) return fail("overflow");
    const slantRangeKm = Math.sqrt(inner) - RE_KM * sinEl;
    if (!(slantRangeKm > 0) || !Number.isFinite(slantRangeKm)) return fail("overflow");
    const oneWayMs = slantRangeKm / C_KM_S * 1000;
    const roundTripMs = oneWayMs * 2;
    const totalRttMs = roundTripMs + processing.value;
    return {
      ok: true,
      values: { slantRangeKm, oneWayMs, roundTripMs, totalRttMs },
      display: {
        slantRangeKm: formatDecimal(slantRangeKm),
        oneWayMs: formatDecimal(oneWayMs),
        roundTripMs: formatDecimal(roundTripMs),
        totalRttMs: formatDecimal(totalRttMs)
      }
    };
  }
  return { calculate, RE_KM, C_KM_S };
});
