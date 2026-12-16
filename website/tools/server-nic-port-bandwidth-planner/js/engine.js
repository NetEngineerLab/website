"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_ServerNic = api;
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
  function ceilUnits(demand, perUnit) {
    if (!(demand > 0)) return 0;
    const scaled = demand / perUnit;
    const nearest = Math.round(scaled);
    if (Math.abs(scaled - nearest) <= 1e-9) return nearest;
    return Math.ceil(scaled);
  }
  function calculate(input) {
    const nics = readInt(input && input.nicCount, 1, 64, "nic-range");
    if (!nics.ok) return nics;
    const portsEach = readInt(input && input.portsPerNic, 1, 64, "port-range");
    if (!portsEach.ok) return portsEach;
    const rate = readNumber(input && input.portRateGbps);
    if (!rate.ok) return rate;
    if (!(rate.value > 0) || rate.value > 1600) return fail("rate-range");
    const utilPct = readNumber(input && input.utilizationPercent);
    if (!utilPct.ok) return utilPct;
    if (!(utilPct.value > 0) || utilPct.value > 100) return fail("util-range");
    const demand = readNumber(input && input.demandGbps);
    if (!demand.ok) return demand;
    if (demand.value < 0 || demand.value > 1e8) return fail("demand-range");
    const portCount = nics.value * portsEach.value;
    const rawGbps = portCount * rate.value;
    const usableGbps = rawGbps * utilPct.value / 100;
    const perPort = rate.value * utilPct.value / 100;
    if (!(perPort > 0) || !Number.isFinite(usableGbps)) return fail("overflow");
    const neededPorts = ceilUnits(demand.value, perPort);
    const remainingGbps = usableGbps - demand.value;
    const fit = neededPorts <= portCount ? "within" : "exceeds";
    return {
      ok: true,
      values: { portCount, rawGbps, usableGbps, neededPorts, remainingGbps, exceeds: fit === "exceeds" },
      display: {
        portCount: String(portCount),
        rawGbps: formatDecimal(rawGbps),
        usableGbps: formatDecimal(usableGbps),
        neededPorts: String(neededPorts),
        remainingGbps: formatDecimal(remainingGbps),
        portFit: fit
      }
    };
  }
  return { calculate };
});
