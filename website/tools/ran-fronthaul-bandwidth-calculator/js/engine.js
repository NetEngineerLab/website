"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_RanFronthaul = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const CONTROL = { "cpri-1/16": [16, 15], none: [1, 1] };
  const CODING = { "8b10b": [10, 8], "64b66b": [66, 64], none: [1, 1] };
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
  function calculate(input) {
    const sample = readNumber(input && input.sampleRateMsps);
    if (!sample.ok) return sample;
    if (!(sample.value > 0) || sample.value > 1000) return fail("sample-range");
    const bits = readInt(input && input.bitsPerSample, 1, 32, "bit-range");
    if (!bits.ok) return bits;
    const antennas = readInt(input && input.antennas, 1, 128, "antenna-range");
    if (!antennas.ok) return antennas;
    const coding = CODING[input && input.lineCoding];
    if (!coding) return fail("bad-coding");
    const iface = readNumber(input && input.interfaceGbps);
    if (!iface.ok) return iface;
    if (!(iface.value > 0) || iface.value > 800) return fail("interface-range");
    const sampleHz = Math.round(sample.value * 1e6);
    const iqBps = sampleHz * 2 * bits.value * antennas.value;
    let lineBps;
    if (input.controlWord === "custom") {
      const fraction = readNumber(input.controlFraction);
      if (!fraction.ok) return fraction;
      if (fraction.value < 0 || fraction.value >= 1) return fail("control-range");
      lineBps = iqBps / (1 - fraction.value) * coding[0] / coding[1];
    } else {
      const control = CONTROL[input && input.controlWord];
      if (!control) return fail("bad-control");
      lineBps = iqBps * control[0] / control[1] * coding[0] / coding[1];
    }
    const interfaceBps = iface.value * 1e9;
    if (!Number.isFinite(lineBps) || !Number.isFinite(interfaceBps)) return fail("overflow");
    const utilization = lineBps / interfaceBps;
    const fit = lineBps <= interfaceBps * (1 + 1e-9) ? "enough" : "short";
    return {
      ok: true,
      values: { iqBps, lineBps, utilization, enough: fit === "enough" },
      display: {
        iqGbps: trim(iqBps / 1e9, 4),
        lineGbps: trim(lineBps / 1e9, 4),
        utilizationPercent: trim(utilization * 100, 1),
        interfaceFit: fit
      }
    };
  }
  return { calculate };
});
