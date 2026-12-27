"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_LacpFailure = api;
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
    const members = readInt(input && input.memberCount, 1, 64, "member-range");
    if (!members.ok) return members;
    const speed = readNumber(input && input.linkSpeedGbps);
    if (!speed.ok) return speed;
    if (!(speed.value > 0) || speed.value > 800) return fail("speed-range");
    const failed = readInt(input && input.failedMembers, 0, 63, "fail-range");
    if (!failed.ok) return failed;
    if (failed.value >= members.value) return fail("fail-all");
    const demand = readNumber(input && input.demandGbps);
    if (!demand.ok) return demand;
    if (demand.value < 0 || demand.value > 1e8) return fail("demand-range");
    const threshold = readNumber(input && input.utilizationThreshold);
    if (!threshold.ok) return threshold;
    if (!(threshold.value > 0) || threshold.value > 100) return fail("util-range");
    const nominalGbps = members.value * speed.value;
    const survivingMembers = members.value - failed.value;
    const survivingGbps = survivingMembers * speed.value;
    if (!(nominalGbps > 0) || !(survivingGbps > 0)) return fail("overflow");
    const normalUtil = demand.value / nominalGbps * 100;
    const postUtil = demand.value / survivingGbps * 100;
    const headroomGbps = survivingGbps - demand.value;
    let status = "pass";
    if (postUtil > 100) status = "fail";
    else if (postUtil > threshold.value) status = "warning";
    if (![nominalGbps, survivingGbps, normalUtil, postUtil, headroomGbps].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { nominalGbps, survivingGbps, survivingMembers, normalUtil, postUtil, headroomGbps, status },
      display: {
        nominalGbps: formatDecimal(nominalGbps),
        survivingGbps: formatDecimal(survivingGbps),
        normalUtil: formatDecimal(normalUtil),
        postUtil: formatDecimal(postUtil),
        headroomGbps: formatDecimal(headroomGbps),
        status
      }
    };
  }
  return { calculate };
});
