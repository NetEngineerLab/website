/* Installed RAM, board limit, utilization, fleet sum and basic VM demand.
   Decimal GB/MB/TB are SI (10^9 / 10^6 / 10^12).
   Binary GiB/MiB/TiB are IEC (2^30 / 2^20 / 2^40). */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELRamCapacity = api;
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
    desktop: {
      moduleCount: "2",
      moduleCapacity: "16",
      capacityUnit: "gb",
      slotCount: "4",
      maxModule: "32",
      usedCapacity: "11",
      reservedCapacity: "0",
      channels: "2",
      vmCount: "0",
      vmMemory: "8",
      server2: "",
      server3: "",
      server4: ""
    },
    workstation: {
      moduleCount: "4",
      moduleCapacity: "32",
      capacityUnit: "gb",
      slotCount: "4",
      maxModule: "64",
      usedCapacity: "96",
      reservedCapacity: "0",
      channels: "2",
      vmCount: "2",
      vmMemory: "16",
      server2: "",
      server3: "",
      server4: ""
    },
    server: {
      moduleCount: "16",
      moduleCapacity: "32",
      capacityUnit: "gb",
      slotCount: "16",
      maxModule: "64",
      usedCapacity: "384",
      reservedCapacity: "32",
      channels: "8",
      vmCount: "12",
      vmMemory: "32",
      server2: "512",
      server3: "256",
      server4: ""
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

  function bytesOf(value, unit) {
    var n = num(value);
    var scale = UNITS[unit];
    if (!Number.isFinite(n) || !scale) return NaN;
    return n * scale;
  }

  function optionalBytes(value, unit) {
    if (value == null || String(value).trim() === "") return 0;
    var bytes = bytesOf(value, unit);
    if (!Number.isFinite(bytes) || bytes <= 0) return NaN;
    return bytes;
  }

  function calculate(input) {
    input = input || {};
    var unit = input.capacityUnit;
    if (!UNITS[unit]) return fail("unit");
    var modules = Math.floor(num(input.moduleCount));
    if (!Number.isFinite(modules) || modules < 1 || modules > 64) return fail("modules");
    var moduleBytes = bytesOf(input.moduleCapacity, unit);
    if (!Number.isFinite(moduleBytes) || moduleBytes <= 0) return fail("capacity");
    var slots = Math.floor(num(input.slotCount));
    if (!Number.isFinite(slots) || slots < 1 || slots > 64) return fail("slots");
    var maxBytes = bytesOf(input.maxModule, unit);
    if (!Number.isFinite(maxBytes) || maxBytes <= 0) return fail("max");
    var usedBytes = bytesOf(input.usedCapacity, unit);
    if (!Number.isFinite(usedBytes) || usedBytes < 0) return fail("used");
    var reservedBytes = bytesOf(input.reservedCapacity, unit);
    if (!Number.isFinite(reservedBytes) || reservedBytes < 0) return fail("reserved");
    var channels = Math.floor(num(input.channels));
    if (CHANNELS.indexOf(channels) < 0) return fail("channels");
    var vmCount = Math.floor(num(input.vmCount));
    if (!Number.isFinite(vmCount) || vmCount < 0 || vmCount > 10000) return fail("vm");
    var vmEach = 0;
    if (vmCount > 0) {
      vmEach = bytesOf(input.vmMemory, unit);
      if (!Number.isFinite(vmEach) || vmEach <= 0) return fail("vm");
    }
    var extra = [];
    var keys = ["server2", "server3", "server4"];
    for (var i = 0; i < keys.length; i++) {
      var raw = input[keys[i]];
      if (raw == null || String(raw).trim() === "") continue;
      var node = bytesOf(raw, unit);
      if (!Number.isFinite(node) || node <= 0) return fail("server");
      extra.push(node);
    }
    if (reservedBytes > modules * moduleBytes) return fail("reserved");

    var installed = modules * moduleBytes;
    var boardMax = slots * maxBytes;
    var usable = installed - reservedBytes;
    var remaining = installed - usedBytes;
    var vmDemand = vmCount * vmEach;
    var fleet = installed;
    for (var j = 0; j < extra.length; j++) fleet += extra[j];

    return {
      ok: true,
      error: null,
      unit: unit,
      modules: modules,
      moduleBytes: moduleBytes,
      slots: slots,
      maxBytes: maxBytes,
      installed: installed,
      boardMax: boardMax,
      used: usedBytes,
      reserved: reservedBytes,
      usable: usable,
      remaining: remaining,
      utilization: installed > 0 ? usedBytes / installed : 0,
      channels: channels,
      modulesPerChannel: modules / channels,
      balanced: modules % channels === 0,
      vmCount: vmCount,
      vmEach: vmEach,
      vmDemand: vmDemand,
      vmHeadroom: usable - vmDemand,
      vmExceedsUsable: vmDemand > usable,
      vmExceedsPhysical: vmDemand > installed,
      extraCount: extra.length,
      extraBytes: extra,
      fleet: fleet,
      exceedsSlots: modules > slots,
      moduleOversize: moduleBytes > maxBytes,
      installedOverBoard: installed > boardMax,
      usedOver: usedBytes > installed
    };
  }

  return {
    UNITS: UNITS,
    CHANNELS: CHANNELS,
    PRESETS: PRESETS,
    bytesOf: bytesOf,
    optionalBytes: optionalBytes,
    calculate: calculate
  };
});
