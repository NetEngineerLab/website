"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_InterfaceLoss = api;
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
  function readCount(value, code) {
    const n = readNumber(value);
    if (!n.ok) return n;
    if (!Number.isInteger(n.value) || n.value < 0 || n.value > Number.MAX_SAFE_INTEGER) return fail(code);
    return n;
  }
  function trim(value, digits) {
    return value.toFixed(digits).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }
  function formatSmall(value) {
    if (value === 0) return "0";
    const abs = Math.abs(value);
    const digits = abs >= 1 ? 4 : Math.min(12, Math.ceil(-Math.log10(abs)) + 3);
    return trim(value, digits);
  }
  function rates(numerator, denominator) {
    const ratio = numerator / denominator;
    return { percent: formatSmall(ratio * 100), ppm: formatSmall(ratio * 1e6), ratio };
  }
  function calculate(input) {
    const rx = readCount(input && input.rxPackets, "count-negative");
    if (!rx.ok) return rx;
    const errors = readCount(input && input.rxErrors, "count-negative");
    if (!errors.ok) return errors;
    const tx = readCount(input && input.txPackets, "count-negative");
    if (!tx.ok) return tx;
    const lost = readCount(input && input.txLost, "count-negative");
    if (!lost.ok) return lost;
    if (rx.value === 0) return fail("rx-zero");
    if (tx.value === 0) return fail("tx-zero");
    const error = rates(errors.value, rx.value);
    const loss = rates(lost.value, tx.value);
    return {
      ok: true,
      values: { errorRatio: error.ratio, lossRatio: loss.ratio, errorPpm: errors.value / rx.value * 1e6, lossPpm: lost.value / tx.value * 1e6 },
      display: {
        errorPercent: error.percent,
        errorPpm: error.ppm,
        lossPercent: loss.percent,
        lossPpm: loss.ppm
      }
    };
  }
  return { calculate };
});
