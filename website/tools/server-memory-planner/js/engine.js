/* One server's DIMM population: installed capacity, slot ceiling at the same
   module size, free slots, and two reserves the engineer enters.
   Decimal GB/MB/TB are SI. Binary GiB/MiB/TiB are IEC.
   Labeled module capacity is not reduced by an ECC overhead. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELServerMemory = api;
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
  var CHANNELS = [1, 2, 4, 8, 12];

  var PRESETS = {
    partial: {
      slotCount: "16",
      moduleCount: "12",
      moduleCapacity: "32",
      capacityUnit: "gb",
      channels: "8",
      systemReserve: "16",
      workloadReserve: "32"
    },
    balanced: {
      slotCount: "16",
      moduleCount: "16",
      moduleCapacity: "32",
      capacityUnit: "gb",
      channels: "8",
      systemReserve: "16",
      workloadReserve: "32"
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
    var slots = whole(input.slotCount, 1, 64);
    if (!Number.isFinite(slots)) return fail("slots");
    var modules = whole(input.moduleCount, 0, 64);
    if (!Number.isFinite(modules)) return fail("modules");
    var moduleBytes = bytesOf(input.moduleCapacity, unit);
    if (!Number.isFinite(moduleBytes) || moduleBytes <= 0) return fail("capacity");
    var channels = whole(input.channels, 1, 12);
    if (!Number.isFinite(channels) || CHANNELS.indexOf(channels) < 0) return fail("channels");
    var system = bytesOf(input.systemReserve, unit);
    if (!Number.isFinite(system) || system < 0) return fail("system");
    var workload = bytesOf(input.workloadReserve, unit);
    if (!Number.isFinite(workload) || workload < 0) return fail("workload");
    var installed = modules * moduleBytes;
    if (system + workload > installed) return fail("reserves");

    return {
      ok: true,
      error: null,
      unit: unit,
      slots: slots,
      modules: modules,
      moduleBytes: moduleBytes,
      channels: channels,
      installed: installed,
      maximum: slots * moduleBytes,
      freeSlots: slots - modules,
      systemReserve: system,
      workloadReserve: workload,
      usable: installed - system - workload,
      modulesPerChannel: modules / channels,
      balanced: modules % channels === 0,
      exceedsSlots: modules > slots
    };
  }

  return {
    UNITS: UNITS,
    CHANNELS: CHANNELS,
    PRESETS: PRESETS,
    bytesOf: bytesOf,
    calculate: calculate
  };
});
