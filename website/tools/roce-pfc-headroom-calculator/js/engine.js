"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_PfcHeadroom = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const C = 299792458;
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
  function calculate(input) {
    const length = readNumber(input && input.cableLengthM);
    if (!length.ok) return length;
    if (!(length.value > 0) || length.value > 10000) return fail("length-range");
    const velocity = readNumber(input && input.velocityFactor);
    if (!velocity.ok) return velocity;
    if (velocity.value < 0.5 || velocity.value > 1) return fail("velocity-range");
    const rate = readNumber(input && input.linkGbps);
    if (!rate.ok) return rate;
    if (!(rate.value > 0) || rate.value > 800) return fail("rate-range");
    const processing = readNumber(input && input.processingUs);
    if (!processing.ok) return processing;
    if (processing.value < 0 || processing.value > 1000) return fail("processing-range");
    const mtu = readInt(input && input.mtuBytes, 64, 9216, "mtu-range");
    if (!mtu.ok) return mtu;
    const oneWaySec = length.value / (C * velocity.value);
    const reactionSec = 2 * oneWaySec + processing.value * 1e-6;
    const inflightBytes = rate.value * 1e9 * reactionSec / 8;
    const headroomBytes = inflightBytes + mtu.value;
    const headroomKiB = headroomBytes / 1024;
    if (![oneWaySec, reactionSec, inflightBytes, headroomBytes, headroomKiB].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { oneWayUs: oneWaySec * 1e6, reactionUs: reactionSec * 1e6, inflightBytes, headroomBytes, headroomKiB },
      display: {
        oneWayUs: formatDecimal(oneWaySec * 1e6),
        reactionUs: formatDecimal(reactionSec * 1e6),
        inflightBytes: formatDecimal(inflightBytes),
        headroomBytes: formatDecimal(headroomBytes),
        headroomKiB: formatDecimal(headroomKiB)
      }
    };
  }
  return { calculate };
});
