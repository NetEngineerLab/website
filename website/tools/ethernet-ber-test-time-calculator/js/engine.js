"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_EthernetBer = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const RATE = { bps: 1, Mbps: 1e6, Gbps: 1e9 };
  const TIME = { s: 1, min: 60, h: 3600 };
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
  function sci(value) {
    if (value === 0) return "0";
    const exp = Math.floor(Math.log10(Math.abs(value)));
    const mant = value / 10 ** exp;
    return mant.toFixed(3).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "") + "e" + exp;
  }
  function durationText(seconds) {
    if (seconds >= 0.05 && seconds < 10000) return seconds.toFixed(1).replace(/\.0$/, "");
    return sci(seconds);
  }
  function calculate(input) {
    const rate = readNumber(input && input.lineRate);
    if (!rate.ok) return rate;
    const rateFactor = RATE[input && input.lineRateUnit];
    if (rateFactor == null) return fail("bad-unit");
    const duration = readNumber(input && input.duration);
    if (!duration.ok) return duration;
    const timeFactor = TIME[input && input.durationUnit];
    if (timeFactor == null) return fail("bad-unit");
    const errors = readInt(input && input.errors, 0, 1e12, "error-range");
    if (!errors.ok) return errors;
    const target = readNumber(input && input.targetBer);
    if (!target.ok) return target;
    const confidence = readNumber(input && input.confidencePercent);
    if (!confidence.ok) return confidence;
    const bps = rate.value * rateFactor;
    const seconds = duration.value * timeFactor;
    if (!(bps > 0) || bps > 1e15) return fail("rate-range");
    if (!(seconds > 0) || seconds > 1e8) return fail("duration-range");
    if (!(target.value > 0) || target.value >= 1) return fail("ber-range");
    if (!(confidence.value > 0) || confidence.value >= 100) return fail("confidence-range");
    const bits = bps * seconds;
    const measuredBer = errors.value / bits;
    const zeroErrorBits = -Math.log(1 - confidence.value / 100) / target.value;
    const zeroErrorSeconds = zeroErrorBits / bps;
    if (![bits, measuredBer, zeroErrorBits, zeroErrorSeconds].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { bits, measuredBer, zeroErrorBits, zeroErrorSeconds },
      display: {
        bits: sci(bits),
        measuredBer: sci(measuredBer),
        zeroErrorBits: sci(zeroErrorBits),
        zeroErrorSeconds: durationText(zeroErrorSeconds)
      }
    };
  }
  return { calculate };
});
