/* Server hardware assessment.
   RAID usable capacity, parity and fault tolerance come from the RAID
   Storage Capacity Calculator engine (NELRaidCapacity). Theoretical memory
   bandwidth uses the shipped formula
   transfer_rate_MT/s × bus_width_bits × channels / 8
   (NELMemoryBandwidth.theoreticalBytesPerSecond when that engine is loaded).
   Decimal GB/TB are SI. GiB/TiB are IEC. Power is an estimate from the
   allowances below, not a measured wall wattage. */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELServerHardware = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  var GB = 1e9;
  var GIB = 1073741824;
  var TB = 1e12;
  var TIB = 1099511627776;
  var RAM_UNITS = { mb: 1e6, gb: GB, tb: TB, mib: 1048576, gib: GIB, tib: TIB };
  var DRIVE_UNITS = { gb: GB, tb: TB, tib: TIB };
  var CHANNELS = [1, 2, 4, 8, 12];
  var WIDTHS = [32, 64];
  var MODULE_WATTS = 3;
  var PSU_HEADROOM = 0.8;
  var LAYOUT_ERRORS = { level: 1, drives: 1, even: 1, "span-div": 1, "span-count": 1, "span-min": 1 };

  var TDP_EXAMPLES = [
    { id: "65", watts: 65 },
    { id: "95", watts: 95 },
    { id: "150", watts: 150 },
    { id: "205", watts: 205 },
    { id: "270", watts: 270 }
  ];

  var PRESETS = {
    nas: {
      socketCount: "1",
      coreCount: "4",
      cpuName: "",
      tdpExample: "65",
      cpuTdp: "65",
      moduleCount: "2",
      moduleCapacity: "16",
      ramUnit: "gb",
      slotCount: "4",
      channels: "2",
      transferRate: "3200",
      busWidth: "64",
      reservedRam: "0",
      vmCount: "0",
      vmMemory: "8",
      raidLevel: "raid5",
      driveCount: "4",
      hotSpares: "0",
      spanCount: "2",
      driveCapacity: "8",
      driveUnit: "tb",
      driveType: "sata-7200",
      fsPreset: "ext4",
      fsCustom: "5",
      zfsHeadroom: false,
      moduleWatts: "3",
      driveWatts: "",
      boardWatts: "30",
      psuWatts: "250"
    },
    nvr: {
      socketCount: "1",
      coreCount: "8",
      cpuName: "",
      tdpExample: "95",
      cpuTdp: "95",
      moduleCount: "2",
      moduleCapacity: "16",
      ramUnit: "gb",
      slotCount: "4",
      channels: "2",
      transferRate: "3200",
      busWidth: "64",
      reservedRam: "0",
      vmCount: "0",
      vmMemory: "8",
      raidLevel: "raid6",
      driveCount: "12",
      hotSpares: "1",
      spanCount: "2",
      driveCapacity: "16",
      driveUnit: "tb",
      driveType: "sata-7200",
      fsPreset: "xfs",
      fsCustom: "1.5",
      zfsHeadroom: false,
      moduleWatts: "3",
      driveWatts: "",
      boardWatts: "45",
      psuWatts: "800"
    },
    virt: {
      socketCount: "2",
      coreCount: "64",
      cpuName: "",
      tdpExample: "205",
      cpuTdp: "205",
      moduleCount: "16",
      moduleCapacity: "32",
      ramUnit: "gb",
      slotCount: "16",
      channels: "8",
      transferRate: "4800",
      busWidth: "64",
      reservedRam: "0",
      vmCount: "12",
      vmMemory: "32",
      raidLevel: "raid10",
      driveCount: "8",
      hotSpares: "0",
      spanCount: "2",
      driveCapacity: "1.92",
      driveUnit: "tb",
      driveType: "sas-ssd",
      fsPreset: "vmfs",
      fsCustom: "2",
      zfsHeadroom: false,
      moduleWatts: "3",
      driveWatts: "",
      boardWatts: "80",
      psuWatts: "1600"
    },
    rack: {
      socketCount: "1",
      coreCount: "16",
      cpuName: "",
      tdpExample: "150",
      cpuTdp: "150",
      moduleCount: "8",
      moduleCapacity: "32",
      ramUnit: "gb",
      slotCount: "8",
      channels: "8",
      transferRate: "4800",
      busWidth: "64",
      reservedRam: "0",
      vmCount: "4",
      vmMemory: "32",
      raidLevel: "raid6",
      driveCount: "6",
      hotSpares: "0",
      spanCount: "2",
      driveCapacity: "3.84",
      driveUnit: "tb",
      driveType: "sata-ssd",
      fsPreset: "ext4",
      fsCustom: "5",
      zfsHeadroom: false,
      moduleWatts: "3",
      driveWatts: "",
      boardWatts: "50",
      psuWatts: "750"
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

  function blank(value) {
    return value == null || String(value).trim() === "";
  }

  function raidApi() {
    if (root.NELRaidCapacity && root.NELRaidCapacity.forward) return root.NELRaidCapacity;
    if (typeof require === "function") {
      try {
        return require("../../raid-storage-capacity-calculator/js/engine.js");
      } catch (error) {
        return null;
      }
    }
    return null;
  }

  function bandwidthBytes(rate, width, channels) {
    if (root.NELMemoryBandwidth && root.NELMemoryBandwidth.theoreticalBytesPerSecond) {
      return root.NELMemoryBandwidth.theoreticalBytesPerSecond(rate, width, channels);
    }
    return rate * 1e6 * width * channels / 8;
  }

  function driveClassWatts(raid, driveType) {
    var spec = raid && raid.DRIVES ? raid.DRIVES[driveType] : null;
    return spec && spec.watts > 0 ? spec.watts : 8;
  }

  function calculate(input) {
    input = input || {};
    var raid = raidApi();
    if (!raid) return fail("raid-engine");

    var sockets = Math.floor(num(input.socketCount));
    if (!Number.isFinite(sockets) || sockets < 1 || sockets > 8) return fail("sockets");
    var cores = null;
    if (!blank(input.coreCount)) {
      cores = Math.floor(num(input.coreCount));
      if (!Number.isFinite(cores) || cores < 1 || cores > 1024) return fail("cores");
    }
    var tdp = num(input.cpuTdp);
    if (!Number.isFinite(tdp) || tdp <= 0 || tdp > 2000) return fail("tdp");
    var cpuName = String(input.cpuName || "").trim().slice(0, 80);

    var ramUnit = input.ramUnit || "gb";
    if (!RAM_UNITS[ramUnit]) return fail("unit");
    var modules = Math.floor(num(input.moduleCount));
    if (!Number.isFinite(modules) || modules < 1 || modules > 64) return fail("modules");
    var moduleBytes = num(input.moduleCapacity) * RAM_UNITS[ramUnit];
    if (!Number.isFinite(moduleBytes) || moduleBytes <= 0) return fail("capacity");
    var slots = Math.floor(num(input.slotCount));
    if (!Number.isFinite(slots) || slots < 1 || slots > 64) return fail("slots");
    var channels = Math.floor(num(input.channels));
    if (CHANNELS.indexOf(channels) < 0) return fail("channels");
    var rate = num(input.transferRate);
    if (!Number.isFinite(rate) || rate <= 0 || rate > 20000) return fail("rate");
    var width = Math.floor(num(input.busWidth));
    if (WIDTHS.indexOf(width) < 0) return fail("width");
    var reserved = blank(input.reservedRam) ? 0 : num(input.reservedRam) * RAM_UNITS[ramUnit];
    if (!Number.isFinite(reserved) || reserved < 0) return fail("reserved");
    var vmCount = Math.floor(num(input.vmCount));
    if (!Number.isFinite(vmCount) || vmCount < 0 || vmCount > 10000) return fail("vm");
    var vmEach = 0;
    if (vmCount > 0) {
      vmEach = num(input.vmMemory) * RAM_UNITS[ramUnit];
      if (!Number.isFinite(vmEach) || vmEach <= 0) return fail("vm");
    }

    var drives = Math.floor(num(input.driveCount));
    if (!Number.isFinite(drives) || drives < 1 || drives > 512) return fail("drives");
    var hot = Math.floor(num(input.hotSpares));
    if (!Number.isFinite(hot) || hot < 0 || hot > 64) return fail("spares");
    var driveUnit = input.driveUnit || "tb";
    if (!DRIVE_UNITS[driveUnit]) return fail("drive-unit");
    if (!(num(input.driveCapacity) > 0)) return fail("drive-capacity");

    var moduleW = num(input.moduleWatts);
    if (!Number.isFinite(moduleW) || moduleW < 0 || moduleW > 50) return fail("module-watts");
    var boardW = num(input.boardWatts);
    if (!Number.isFinite(boardW) || boardW < 0 || boardW > 2000) return fail("board-watts");
    var driveOverride = !blank(input.driveWatts);
    var driveWEach = driveClassWatts(raid, input.driveType);
    if (driveOverride) {
      driveWEach = num(input.driveWatts);
      if (!Number.isFinite(driveWEach) || driveWEach < 0 || driveWEach > 100) return fail("drive-watts");
    }
    var psuBlank = blank(input.psuWatts);
    var psu = psuBlank ? null : num(input.psuWatts);
    if (!psuBlank && (!Number.isFinite(psu) || psu <= 0 || psu > 100000)) return fail("psu");

    var installed = modules * moduleBytes;
    if (reserved > installed) return fail("reserved");
    var usableRam = installed - reserved;
    var vmDemand = vmCount * vmEach;
    var bytesPerSecond = bandwidthBytes(rate, width, channels);

    var sized = raid.forward({
      calcMode: "forward",
      raidLevel: input.raidLevel,
      driveCount: drives,
      spanCount: input.spanCount,
      hotSpares: hot,
      driveCapacity: input.driveCapacity,
      capacityUnit: driveUnit,
      driveType: input.driveType,
      fsPreset: input.fsPreset,
      fsCustom: input.fsCustom,
      zfsHeadroom: input.zfsHeadroom
    });
    var layoutError = sized.ok ? null : (LAYOUT_ERRORS[sized.error] ? sized.error : null);
    if (!sized.ok && !layoutError) {
      var code = sized.error || "storage";
      if (code === "capacity") code = "drive-capacity";
      if (code === "unit") code = "drive-unit";
      return fail(code);
    }

    var cpuW = sockets * tdp;
    var memoryW = modules * moduleW;
    var driveW = (drives + hot) * driveWEach;
    var totalW = cpuW + memoryW + driveW + boardW;
    var psuRatio = psu ? totalW / psu : null;
    var psuStatus = "none";
    if (psu) {
      if (totalW >= psu) psuStatus = "over";
      else if (totalW > psu * PSU_HEADROOM) psuStatus = "tight";
      else psuStatus = "ok";
    }

    var warnings = [];
    if (modules > slots) warnings.push("slots");
    if (modules % channels !== 0) warnings.push("channels");
    if (vmCount > 0 && vmDemand > usableRam) warnings.push("vm");
    if (layoutError) warnings.push("raid");
    else if (sized.plan && sized.plan.guaranteed === 0) warnings.push("raid0");
    if (sized.ok && sized.risk && (sized.risk.level === "high" || sized.risk.level === "critical")) warnings.push("rebuild");
    if (psuStatus === "tight") warnings.push("psu-tight");
    if (psuStatus === "over") warnings.push("psu-over");

    return {
      ok: true,
      error: null,
      cpuName: cpuName,
      sockets: sockets,
      cores: cores,
      tdp: tdp,
      cpuWatts: cpuW,
      modules: modules,
      moduleBytes: moduleBytes,
      ramUnit: ramUnit,
      slots: slots,
      remainingSlots: slots - modules,
      channels: channels,
      balanced: modules % channels === 0,
      transferRate: rate,
      busWidth: width,
      installed: installed,
      reserved: reserved,
      usableRam: usableRam,
      vmCount: vmCount,
      vmEach: vmEach,
      vmDemand: vmDemand,
      vmHeadroom: usableRam - vmDemand,
      vmExceedsUsable: vmCount > 0 && vmDemand > usableRam,
      bytesPerSecond: bytesPerSecond,
      megabytesPerSecond: bytesPerSecond / 1e6,
      gigabytesPerSecond: bytesPerSecond / 1e9,
      gibibytesPerSecond: bytesPerSecond / GIB,
      storageOk: !!sized.ok,
      storageError: layoutError,
      usable: sized.ok ? sized.usable : 0,
      usableAfter: sized.ok ? sized.usableAfter : 0,
      parity: sized.ok ? sized.parity : 0,
      hotSpare: sized.ok ? sized.hotSpare : 0,
      fsReserve: sized.ok ? sized.fsReserve : 0,
      raw: sized.ok ? sized.raw : 0,
      guaranteed: sized.ok ? sized.plan.guaranteed : 0,
      conditional: sized.ok ? sized.plan.conditional : 0,
      faultKind: sized.ok ? sized.plan.kind : "none",
      raidLevel: input.raidLevel,
      drives: drives,
      hotSpares: hot,
      risk: sized.ok ? sized.risk : null,
      memoryWatts: memoryW,
      driveWattsEach: driveWEach,
      driveWattsFromTable: !driveOverride,
      driveWatts: driveW,
      boardWatts: boardW,
      moduleWattsEach: moduleW,
      totalWatts: totalW,
      psuWatts: psu,
      psuRatio: psuRatio,
      psuStatus: psuStatus,
      warnings: warnings
    };
  }

  return {
    GB: GB,
    GIB: GIB,
    TB: TB,
    TIB: TIB,
    RAM_UNITS: RAM_UNITS,
    DRIVE_UNITS: DRIVE_UNITS,
    CHANNELS: CHANNELS,
    WIDTHS: WIDTHS,
    MODULE_WATTS: MODULE_WATTS,
    PSU_HEADROOM: PSU_HEADROOM,
    TDP_EXAMPLES: TDP_EXAMPLES,
    PRESETS: PRESETS,
    bandwidthBytes: bandwidthBytes,
    calculate: calculate
  };
});
