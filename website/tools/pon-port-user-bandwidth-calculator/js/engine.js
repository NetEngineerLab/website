"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_PonUserBandwidth = api;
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
  function calculate(input) {
    const split = readInt(input && input.splitRatio, 1, 256, "split-range");
    if (!split.ok) return split;
    const downstream = readNumber(input && input.downstreamGbps);
    if (!downstream.ok) return downstream;
    if (!(downstream.value > 0) || downstream.value > 100) return fail("rate-range");
    const take = readNumber(input && input.takeRatePercent);
    if (!take.ok) return take;
    if (!(take.value > 0) || take.value > 100) return fail("take-range");
    const busy = readNumber(input && input.concurrencyPercent);
    if (!busy.ok) return busy;
    if (!(busy.value > 0) || busy.value > 100) return fail("concurrency-range");
    const payload = readNumber(input && input.payloadPercent);
    if (!payload.ok) return payload;
    if (!(payload.value > 0) || payload.value > 100) return fail("payload-range");
    const downstreamBps = Math.round(downstream.value * 1e9);
    const subscribed = split.value * take.value / 100;
    const concurrent = subscribed * busy.value / 100;
    if (!(subscribed > 0) || !(concurrent > 0)) return fail("user-range");
    const averageMbps = downstreamBps / subscribed / 1e6;
    const concurrentMbps = downstreamBps * (payload.value / 100) / concurrent / 1e6;
    if (![averageMbps, concurrentMbps].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { subscribed, concurrent, averageMbps, concurrentMbps, downstreamBps },
      display: {
        subscribed: trim(subscribed, 2),
        concurrent: trim(concurrent, 2),
        averageMbps: trim(averageMbps, 1),
        concurrentMbps: trim(concurrentMbps, 1)
      }
    };
  }
  return { calculate };
});
