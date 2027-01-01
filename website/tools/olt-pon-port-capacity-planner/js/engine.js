"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_OltPonPorts = api;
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
    const users = readInt(input && input.plannedUsers, 0, 10000000, "user-range");
    if (!users.ok) return users;
    const split = readInt(input && input.splitRatio, 1, 1024, "split-range");
    if (!split.ok) return split;
    const take = readNumber(input && input.takeRatePercent);
    if (!take.ok) return take;
    if (!(take.value > 0) || take.value > 100) return fail("take-range");
    const reserve = readInt(input && input.reservePorts, 0, 1000, "reserve-range");
    if (!reserve.ok) return reserve;
    const usersPerPort = split.value * take.value / 100;
    if (!(usersPerPort > 0) || !Number.isFinite(usersPerPort)) return fail("overflow");
    const portsRequired = ceilUnits(users.value, usersPerPort);
    const portsWithReserve = portsRequired + reserve.value;
    if (!Number.isSafeInteger(portsWithReserve)) return fail("overflow");
    return {
      ok: true,
      values: { usersPerPort, portsRequired, portsWithReserve },
      display: {
        usersPerPort: formatDecimal(usersPerPort),
        portsRequired: String(portsRequired),
        portsWithReserve: String(portsWithReserve)
      }
    };
  }
  return { calculate };
});
