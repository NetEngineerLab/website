/* VM memory plan: reserves, allocation, overcommit against physical memory, density.
   Decimal GB/MB/TB are SI (10^9 / 10^6 / 10^12).
   Binary GiB/MiB/TiB are IEC (2^30 / 2^20 / 2^40).
   Overcommit ratio uses physical memory as the denominator, not usable memory.
   Reserves are whatever the engineer enters. This module has no vendor default. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELVmMemory = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var UNITS = {
    mb: 1e6,
    gb: 1e9,
    tb: 1e12,
    mib: 1048576,
    gib: 1073741824,
    tib: 1099511627776
  };

  var PRESETS = {
    overcommit: {
      physical: "256",
      systemReserve: "8",
      workloadReserve: "16",
      capacityUnit: "gb",
      vmCount: "20",
      vmMemory: "16"
    },
    fits: {
      physical: "256",
      systemReserve: "8",
      workloadReserve: "16",
      capacityUnit: "gb",
      vmCount: "12",
      vmMemory: "16"
    }
  };

  function fail(code) {
    return { ok: false, error: code };
  }

  function num(value) {
    if (value == null || String(value).trim() === "") return NaN;
    var n = Number(value);
    return Number.isFinite(n) ? n : NaN;
  }

  function whole(value, min, max) {
    var n = num(value);
    if (!Number.isFinite(n) || Math.floor(n) !== n || n < min || n > max) return NaN;
    return n;
  }

  function bytesOf(value, unit) {
    var n = num(value);
    var scale = UNITS[unit];
    if (!Number.isFinite(n) || !scale) return NaN;
    return n * scale;
  }

  function calculate(input) {
    input = input || {};
    var unit = input.capacityUnit;
    if (!UNITS[unit]) return fail("unit");
    var physical = bytesOf(input.physical, unit);
    if (!Number.isFinite(physical) || physical <= 0) return fail("physical");
    var system = bytesOf(input.systemReserve, unit);
    if (!Number.isFinite(system) || system < 0) return fail("system");
    var workload = bytesOf(input.workloadReserve, unit);
    if (!Number.isFinite(workload) || workload < 0) return fail("workload");
    if (system + workload > physical) return fail("reserves");
    var vmCount = whole(input.vmCount, 0, 10000);
    if (!Number.isFinite(vmCount)) return fail("vm");
    var each = bytesOf(input.vmMemory, unit);
    if (!Number.isFinite(each) || each <= 0) return fail("each");

    var usable = physical - system - workload;
    var allocated = vmCount * each;
    return {
      ok: true,
      error: null,
      unit: unit,
      physical: physical,
      systemReserve: system,
      workloadReserve: workload,
      reserveTotal: system + workload,
      usable: usable,
      vmCount: vmCount,
      vmEach: each,
      allocated: allocated,
      overcommitRatio: allocated / physical,
      overcommitDenominator: "physical",
      density: Math.floor(usable / each),
      fitsWithoutOvercommit: allocated <= usable,
      ratioAboveOne: allocated > physical
    };
  }

  return {
    UNITS: UNITS,
    PRESETS: PRESETS,
    bytesOf: bytesOf,
    calculate: calculate
  };
});
