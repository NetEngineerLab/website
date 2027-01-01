"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_MimoThroughput = api;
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
  function readCodeRate(value) {
    if (value == null) return fail("empty");
    if (typeof value === "number") {
      if (!Number.isFinite(value)) return fail("non-finite");
      if (!(value > 0) || value > 1) return fail("code-range");
      return { ok: true, value };
    }
    const text = String(value).trim();
    if (!text) return fail("empty");
    const fraction = text.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
    if (fraction) {
      const num = Number(fraction[1]);
      const den = Number(fraction[2]);
      if (!(den > 0) || !Number.isFinite(num) || !Number.isFinite(den)) return fail("code-range");
      const rate = num / den;
      if (!(rate > 0) || rate > 1) return fail("code-range");
      return { ok: true, value: rate };
    }
    const n = readNumber(text);
    if (!n.ok) return n;
    if (!(n.value > 0) || n.value > 1) return fail("code-range");
    return n;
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
    const bandwidth = readNumber(input && input.bandwidthMHz);
    if (!bandwidth.ok) return bandwidth;
    if (!(bandwidth.value > 0) || bandwidth.value > 1600) return fail("bw-range");
    const bits = readNumber(input && input.modulationBits);
    if (!bits.ok) return bits;
    if (![2, 4, 6, 8, 10].includes(bits.value)) return fail("mod-range");
    const code = readCodeRate(input && input.codeRate);
    if (!code.ok) return code;
    const streams = readInt(input && input.spatialStreams, 1, 8, "stream-range");
    if (!streams.ok) return streams;
    const efficiency = readNumber(input && input.efficiencyFactor);
    if (!efficiency.ok) return efficiency;
    if (!(efficiency.value > 0) || efficiency.value > 2) return fail("eff-range");
    const macPct = readNumber(input && input.macEfficiencyPercent);
    if (!macPct.ok) return macPct;
    if (!(macPct.value > 0) || macPct.value > 100) return fail("mac-range");
    const rawPhyMbps = bandwidth.value * bits.value * code.value * streams.value * efficiency.value;
    const netMbps = rawPhyMbps * macPct.value / 100;
    const perStreamMbps = rawPhyMbps / streams.value;
    const spectralBpsHz = rawPhyMbps / bandwidth.value;
    if (![rawPhyMbps, netMbps, perStreamMbps, spectralBpsHz].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { rawPhyMbps, netMbps, perStreamMbps, spectralBpsHz, rawPhyGbps: rawPhyMbps / 1000, netGbps: netMbps / 1000 },
      display: {
        rawPhyMbps: formatDecimal(rawPhyMbps),
        netMbps: formatDecimal(netMbps),
        perStreamMbps: formatDecimal(perStreamMbps),
        spectralBpsHz: formatDecimal(spectralBpsHz),
        rawPhyGbps: formatDecimal(rawPhyMbps / 1000),
        netGbps: formatDecimal(netMbps / 1000)
      }
    };
  }
  return { calculate };
});
