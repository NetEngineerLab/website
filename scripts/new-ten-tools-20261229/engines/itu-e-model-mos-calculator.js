"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_EModelMos = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const CODECS = {
    "g711-plc": { ie: 0, bpl: 25.1 },
    "g711-noplc": { ie: 0, bpl: 4.3 },
    "g729a": { ie: 11, bpl: 19 },
    "g723-63": { ie: 15, bpl: 16.1 }
  };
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
  function delayImpairment(taMs) {
    if (taMs <= 100) return 0;
    const x = Math.log(taMs / 100) / Math.log(2);
    const first = Math.pow(1 + Math.pow(x, 6), 1 / 6);
    const second = Math.pow(1 + Math.pow(x / 3, 6), 1 / 6);
    return 25 * (first - 3 * second + 2);
  }
  function mosFromR(r) {
    if (r < 0) return 1;
    if (r > 100) return 4.5;
    return 1 + 0.035 * r + r * (r - 60) * (100 - r) * 7e-6;
  }
  function calculate(input) {
    const delay = readNumber(input && input.oneWayDelayMs);
    if (!delay.ok) return delay;
    if (delay.value < 0 || delay.value > 500) return fail("delay-range");
    const loss = readNumber(input && input.packetLossPercent);
    if (!loss.ok) return loss;
    if (loss.value < 0 || loss.value > 20) return fail("loss-range");
    const burst = readNumber(input && input.burstRatio);
    if (!burst.ok) return burst;
    if (!(burst.value >= 1) || burst.value > 8) return fail("burst-range");
    const advantage = readNumber(input && input.advantageFactor);
    if (!advantage.ok) return advantage;
    if (advantage.value < 0 || advantage.value > 20) return fail("advantage-range");
    const codec = CODECS[input && input.codec];
    if (!codec) return fail("bad-codec");
    const idd = delayImpairment(delay.value);
    const ieEff = codec.ie + (95 - codec.ie) * loss.value / (loss.value / burst.value + codec.bpl);
    let r = 93.2 - idd - ieEff + advantage.value;
    if (r < 0) r = 0;
    if (r > 100) r = 100;
    const mos = mosFromR(r);
    if (![idd, ieEff, r, mos].every(Number.isFinite)) return fail("overflow");
    const grade = r >= 80 ? "good" : r >= 70 ? "acceptable" : "poor";
    return {
      ok: true,
      values: { delayImpairment: idd, equipmentImpairment: ieEff, rFactor: r, mos, codecIe: codec.ie, codecBpl: codec.bpl },
      display: {
        delayImpairment: formatDecimal(idd),
        equipmentImpairment: formatDecimal(ieEff),
        rFactor: formatDecimal(r),
        mos: formatDecimal(mos),
        codecIe: formatDecimal(codec.ie),
        qualityGrade: grade
      }
    };
  }
  return { calculate, delayImpairment, mosFromR };
});
