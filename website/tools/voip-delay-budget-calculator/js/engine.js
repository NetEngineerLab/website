"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_VoipDelay = api;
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
  function calculate(input) {
    const codec = readNumber(input && input.codecMs);
    if (!codec.ok) return codec;
    if (codec.value < 0 || codec.value > 200) return fail("codec-range");
    const frame = readNumber(input && input.frameMs);
    if (!frame.ok) return frame;
    if (!(frame.value > 0) || frame.value > 60) return fail("frame-range");
    const frames = readInt(input && input.framesPerPacket, 1, 10, "frames-range");
    if (!frames.ok) return frames;
    const network = readNumber(input && input.networkMs);
    if (!network.ok) return network;
    if (network.value < 0 || network.value > 2000) return fail("network-range");
    const jitter = readNumber(input && input.jitterMs);
    if (!jitter.ok) return jitter;
    if (jitter.value < 0 || jitter.value > 500) return fail("jitter-range");
    const other = readNumber(input && input.otherMs);
    if (!other.ok) return other;
    if (other.value < 0 || other.value > 500) return fail("other-range");
    const packetizationMs = frame.value * frames.value;
    const mouthToEarMs = codec.value + packetizationMs + network.value + jitter.value + other.value;
    if (!Number.isFinite(mouthToEarMs)) return fail("overflow");
    let grade = "preferred";
    if (mouthToEarMs > 400) grade = "above-limit";
    else if (mouthToEarMs > 150) grade = "acceptable";
    return {
      ok: true,
      values: { packetizationMs, mouthToEarMs, margin150: 150 - mouthToEarMs, margin400: 400 - mouthToEarMs },
      display: {
        packetizationMs: formatDecimal(packetizationMs),
        mouthToEarMs: formatDecimal(mouthToEarMs),
        margin150: formatDecimal(150 - mouthToEarMs),
        margin400: formatDecimal(400 - mouthToEarMs),
        delayGrade: grade
      }
    };
  }
  return { calculate };
});
