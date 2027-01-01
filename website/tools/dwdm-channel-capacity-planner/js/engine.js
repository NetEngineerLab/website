"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_DwdmCapacity = api;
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
    const channels = readInt(input && input.channels, 1, 1000, "channel-range");
    if (!channels.ok) return channels;
    const rate = readNumber(input && input.rateGbps);
    if (!rate.ok) return rate;
    if (!(rate.value > 0) || rate.value > 1600) return fail("rate-range");
    const utilPct = readNumber(input && input.utilizationPercent);
    if (!utilPct.ok) return utilPct;
    if (!(utilPct.value > 0) || utilPct.value > 100) return fail("util-range");
    const demand = readNumber(input && input.demandGbps);
    if (!demand.ok) return demand;
    if (demand.value < 0 || demand.value > 1e8) return fail("demand-range");
    const util = utilPct.value / 100;
    const totalGbps = channels.value * rate.value;
    const usableGbps = totalGbps * util;
    const perChannel = rate.value * util;
    if (!(perChannel > 0) || !Number.isFinite(usableGbps)) return fail("overflow");
    const neededChannels = demand.value === 0 ? 0 : Math.ceil(demand.value / perChannel - 1e-9);
    const remainingGbps = usableGbps - demand.value;
    const fit = neededChannels <= channels.value ? "within" : "exceeds";
    return {
      ok: true,
      values: { totalGbps, usableGbps, neededChannels, remainingGbps, exceeds: fit === "exceeds" },
      display: {
        totalGbps: trim(totalGbps, 4),
        usableGbps: trim(usableGbps, 4),
        neededChannels: String(neededChannels),
        remainingGbps: trim(remainingGbps, 4),
        channelFit: fit
      }
    };
  }
  return { calculate };
});
