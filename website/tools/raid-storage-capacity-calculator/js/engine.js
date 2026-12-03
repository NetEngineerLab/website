/* RAID capacity, filesystem reserve, rebuild time and URE risk.
   Decimal TB/GB are SI (10^12 / 10^9). TiB is IEC (2^40). */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELRaidCapacity = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var TB = 1e12;
  var GB = 1e9;
  var TIB = 1099511627776;
  var LEVELS = ["raid0", "raid1", "raid5", "raid6", "raid10", "raid50", "raid60"];

  var DRIVES = {
    "sata-7200": { mbps: 150, ure: 1e14, family: "sata-hdd", watts: 8 },
    "sas-10k": { mbps: 200, ure: 1e15, family: "sas-hdd", watts: 10 },
    "sas-15k": { mbps: 250, ure: 1e15, family: "sas-hdd", watts: 12 },
    "sata-ssd": { mbps: 500, ure: 1e17, family: "ssd", watts: 5 },
    "sas-ssd": { mbps: 800, ure: 1e17, family: "ssd", watts: 6 },
    nvme: { mbps: 2000, ure: 1e17, family: "ssd", watts: 8 }
  };

  var FILESYSTEMS = {
    ext4: { fraction: 0.05 },
    xfs: { fraction: 0.015 },
    zfs: { fraction: 0.03, headroom: 0.2 },
    ntfs: { fraction: 0.01 },
    vmfs: { fraction: 0.02 },
    custom: { fraction: null }
  };

  function fail(code) {
    return { ok: false, error: code };
  }

  function num(value) {
    var n = Number(value);
    return Number.isFinite(n) ? n : NaN;
  }

  function driveBytes(capacity, unit) {
    var n = num(capacity);
    if (!(n > 0)) return NaN;
    if (unit === "gb") return n * GB;
    if (unit === "tib") return n * TIB;
    if (unit === "tb") return n * TB;
    return NaN;
  }

  function tbOf(bytes) {
    return bytes / TB;
  }

  function tibOf(bytes) {
    return bytes / TIB;
  }

  function spanned(level) {
    return level === "raid50" || level === "raid60";
  }

  function normalizeSpans(level, spans) {
    if (!spanned(level)) return 1;
    var n = Math.floor(num(spans));
    if (!Number.isFinite(n) || n < 2) return NaN;
    return n;
  }

  function layout(level, drives, spans) {
    if (LEVELS.indexOf(level) < 0) return fail("level");
    var n = Math.floor(num(drives));
    if (!Number.isFinite(n) || n < 1) return fail("drives");
    var groups = normalizeSpans(level, spans);
    if (!Number.isFinite(groups)) return fail("span-count");
    if (level === "raid10" && n % 2 !== 0) return fail("even");
    if (spanned(level) && n % groups !== 0) return fail("span-div");
    var perSpan = n / groups;
    if (level === "raid0" && n < 2) return fail("drives");
    if (level === "raid1" && n < 2) return fail("drives");
    if (level === "raid5" && n < 3) return fail("drives");
    if (level === "raid6" && n < 4) return fail("drives");
    if (level === "raid10" && n < 4) return fail("drives");
    if (level === "raid50" && perSpan < 3) return fail("span-min");
    if (level === "raid60" && perSpan < 4) return fail("span-min");
    var usableDrives = n;
    if (level === "raid1") usableDrives = 1;
    else if (level === "raid5") usableDrives = n - 1;
    else if (level === "raid6") usableDrives = n - 2;
    else if (level === "raid10") usableDrives = n / 2;
    else if (level === "raid50") usableDrives = n - groups;
    else if (level === "raid60") usableDrives = n - groups * 2;
    var guaranteed = 0;
    var conditional = 0;
    var kind = "none";
    if (level === "raid1") {
      guaranteed = n - 1;
      conditional = n - 1;
      kind = "mirror";
    } else if (level === "raid5") {
      guaranteed = 1;
      conditional = 1;
      kind = "parity";
    } else if (level === "raid6") {
      guaranteed = 2;
      conditional = 2;
      kind = "parity";
    } else if (level === "raid10") {
      guaranteed = 1;
      conditional = n / 2;
      kind = "pair";
    } else if (level === "raid50") {
      guaranteed = 1;
      conditional = groups;
      kind = "span5";
    } else if (level === "raid60") {
      guaranteed = 2;
      conditional = groups * 2;
      kind = "span6";
    }
    return {
      ok: true,
      error: null,
      level: level,
      drives: n,
      spans: groups,
      perSpan: perSpan,
      usableDrives: usableDrives,
      parityDrives: n - usableDrives,
      guaranteed: guaranteed,
      conditional: conditional,
      kind: kind
    };
  }

  function reserveFraction(preset, customPct, zfsHeadroom) {
    var spec = FILESYSTEMS[preset];
    if (!spec) return fail("filesystem");
    var base = spec.fraction;
    if (preset === "custom") {
      base = num(customPct) / 100;
      if (!Number.isFinite(base) || base < 0 || base >= 0.8) return fail("filesystem");
    }
    var headroom = preset === "zfs" && (zfsHeadroom === true || zfsHeadroom === "1" || zfsHeadroom === 1);
    var net = (1 - base) * (headroom ? 1 - spec.headroom : 1);
    return { ok: true, fraction: 1 - net, metadata: base, headroom: headroom ? spec.headroom : 0 };
  }

  function readBits(level, plan, oneDriveBytes) {
    if (level === "raid0") return 0;
    if (level === "raid1" || level === "raid10") return oneDriveBytes * 8;
    if (level === "raid5" || level === "raid6") return (plan.drives - 1) * oneDriveBytes * 8;
    return (plan.perSpan - 1) * oneDriveBytes * 8;
  }

  function poissonAtLeast(count, lambda) {
    if (!(lambda > 0)) return 0;
    var miss = Math.exp(-lambda);
    if (count <= 1) return 1 - miss;
    return 1 - miss * (1 + lambda);
  }

  function riskOf(level, plan, oneDriveBytes, driveType) {
    var spec = DRIVES[driveType];
    if (!spec || !plan.ok) return { level: "moderate", rebuildHours: null, ure: 0, recommend: false };
    var tb = tbOf(oneDriveBytes);
    if (level === "raid0") {
      return { level: "high", rebuildHours: null, ure: 1, recommend: true, family: spec.family };
    }
    var bits = readBits(level, plan, oneDriveBytes);
    var lambda = bits / spec.ure;
    var dual = level === "raid6" || level === "raid60";
    var ure = poissonAtLeast(dual ? 2 : 1, lambda);
    var hours = (oneDriveBytes / (spec.mbps * 1e6)) / 3600;
    if (level === "raid6" || level === "raid60") hours *= 1.15;
    if (level === "raid1" || level === "raid10") hours *= 0.85;
    var sata = spec.family === "sata-hdd";
    var badge = "low";
    var recommend = false;
    if ((level === "raid5" || level === "raid50") && sata && tb >= 8) {
      badge = "critical";
      recommend = true;
    } else if ((level === "raid5" || level === "raid50") && (ure >= 0.2 || (sata && tb >= 4))) {
      badge = "high";
      recommend = true;
    } else if ((level === "raid6" || level === "raid60" || level === "raid10" || level === "raid1") && sata && tb >= 8) {
      badge = "moderate";
    } else if (ure >= 0.5 && (level === "raid5" || level === "raid50")) {
      badge = "critical";
      recommend = true;
    } else if (ure >= 0.1) badge = "high";
    else if (ure >= 0.01 || (spec.family.indexOf("hdd") >= 0 && (level === "raid5" || level === "raid50"))) badge = "moderate";
    return { level: badge, rebuildHours: hours, ure: ure, recommend: recommend, family: spec.family };
  }

  function capacity(level, drives, spans, oneDriveBytes, reserve) {
    var plan = layout(level, drives, spans);
    if (!plan.ok) return plan;
    if (!(oneDriveBytes > 0) || !reserve || !reserve.ok) return fail("capacity");
    var rawActive = plan.drives * oneDriveBytes;
    var usable = plan.usableDrives * oneDriveBytes;
    var usableAfter = usable * (1 - reserve.fraction);
    return {
      ok: true,
      error: null,
      plan: plan,
      usable: usable,
      parity: rawActive - usable,
      usableAfter: usableAfter,
      fsReserve: usable - usableAfter
    };
  }

  function forward(input) {
    var one = driveBytes(input.driveCapacity, input.capacityUnit || "tb");
    var reserve = reserveFraction(input.fsPreset, input.fsCustom, input.zfsHeadroom);
    var hot = Math.floor(num(input.hotSpares));
    if (!Number.isFinite(hot) || hot < 0 || hot > 64) return fail("spares");
    if (!reserve.ok) return reserve;
    if (!(one > 0)) return fail("capacity");
    var sized = capacity(input.raidLevel, input.driveCount, input.spanCount, one, reserve);
    if (!sized.ok) return sized;
    var raw = (sized.plan.drives + hot) * one;
    var risk = riskOf(input.raidLevel, sized.plan, one, input.driveType);
    var compare = LEVELS.map(function (level) {
      var row = capacity(level, sized.plan.drives, input.spanCount, one, reserve);
      if (!row.ok) return { level: level, ok: false, error: row.error };
      var rowRisk = riskOf(level, row.plan, one, input.driveType);
      return {
        level: level,
        ok: true,
        usableAfter: row.usableAfter,
        efficiency: raw > 0 ? row.usableAfter / ((row.plan.drives + hot) * one) : 0,
        guaranteed: row.plan.guaranteed,
        conditional: row.plan.conditional,
        kind: row.plan.kind,
        risk: rowRisk.level
      };
    });
    return {
      ok: true,
      mode: "forward",
      error: null,
      bytesPerDrive: one,
      raw: raw,
      usable: sized.usable,
      usableAfter: sized.usableAfter,
      parity: sized.parity,
      hotSpare: hot * one,
      fsReserve: sized.fsReserve,
      efficiency: raw > 0 ? sized.usableAfter / raw : 0,
      reserve: reserve,
      plan: sized.plan,
      hotSpares: hot,
      totalDrives: sized.plan.drives + hot,
      risk: risk,
      compare: compare,
      watts: (DRIVES[input.driveType] ? DRIVES[input.driveType].watts : 8) * (sized.plan.drives + hot)
    };
  }

  function minimumDrives(level, spans, neededBeforeFs, one) {
    var groups = normalizeSpans(level, spans);
    if (!Number.isFinite(groups)) return fail("span-count");
    var start = 2;
    var step = 1;
    if (level === "raid1") {
      var mirror = capacity(level, 2, spans, one, { ok: true, fraction: 0 });
      if (!mirror.ok) return mirror;
      if (mirror.usable + 1 < neededBeforeFs) return fail("mirror-size");
      return { ok: true, drives: 2 };
    }
    if (level === "raid5") start = 3;
    if (level === "raid6") start = 4;
    if (level === "raid10") {
      start = 4;
      step = 2;
    }
    if (level === "raid50") {
      start = groups * 3;
      step = groups;
    }
    if (level === "raid60") {
      start = groups * 4;
      step = groups;
    }
    var drives = start;
    while (drives <= 512) {
      var row = capacity(level, drives, spans, one, { ok: true, fraction: 0 });
      if (row.ok && row.usable + 1e-6 >= neededBeforeFs) return { ok: true, drives: drives };
      drives += step;
    }
    return fail("drives");
  }

  function reverse(input) {
    var cameras = num(input.cameraCount);
    var bitrate = num(input.bitrateMbps);
    var days = num(input.retentionDays);
    var duty = num(input.dutyHours);
    if (![cameras, bitrate, days, duty].every(function (n) { return Number.isFinite(n); })) return fail("number");
    if (cameras < 1 || bitrate <= 0 || days < 1 || duty <= 0 || duty > 24) return fail("range");
    var one = driveBytes(input.driveCapacity, input.capacityUnit || "tb");
    var reserve = reserveFraction(input.fsPreset, input.fsCustom, input.zfsHeadroom);
    var hot = Math.floor(num(input.hotSpares));
    if (!reserve.ok) return reserve;
    if (!(one > 0)) return fail("capacity");
    if (!Number.isFinite(hot) || hot < 0 || hot > 64) return fail("spares");
    var required = cameras * (bitrate * 1e6 / 8) * duty * 3600 * days;
    var keep = 1 - reserve.fraction;
    if (!(keep > 0)) return fail("filesystem");
    var needed = required / keep;
    var found = minimumDrives(input.raidLevel, input.spanCount, needed, one);
    if (!found.ok) return found;
    var sized = capacity(input.raidLevel, found.drives, input.spanCount, one, reserve);
    if (!sized.ok) return sized;
    var raw = (found.drives + hot) * one;
    var risk = riskOf(input.raidLevel, sized.plan, one, input.driveType);
    var headroom = sized.usableAfter > 0 ? (sized.usableAfter - required) / sized.usableAfter : 0;
    var compareLevels = ["raid5", "raid6", "raid10"];
    var compare = compareLevels.map(function (level) {
      var pick = minimumDrives(level, input.spanCount, needed, one);
      if (!pick.ok) return { level: level, ok: false, error: pick.error };
      var row = capacity(level, pick.drives, input.spanCount, one, reserve);
      var rowRisk = riskOf(level, row.plan, one, input.driveType);
      return {
        level: level,
        ok: true,
        drives: pick.drives,
        total: pick.drives + hot,
        usableAfter: row.usableAfter,
        headroom: row.usableAfter > 0 ? (row.usableAfter - required) / row.usableAfter : 0,
        guaranteed: row.plan.guaranteed,
        risk: rowRisk.level
      };
    });
    return {
      ok: true,
      mode: "reverse",
      error: null,
      bytesPerDrive: one,
      required: required,
      raw: raw,
      usable: sized.usable,
      usableAfter: sized.usableAfter,
      parity: sized.parity,
      hotSpare: hot * one,
      fsReserve: sized.fsReserve,
      efficiency: raw > 0 ? sized.usableAfter / raw : 0,
      headroom: headroom,
      reserve: reserve,
      plan: sized.plan,
      hotSpares: hot,
      totalDrives: found.drives + hot,
      recommendedActive: found.drives,
      risk: risk,
      compare: compare,
      watts: (DRIVES[input.driveType] ? DRIVES[input.driveType].watts : 8) * (found.drives + hot)
    };
  }

  var PRESETS = {
    smb: {
      calcMode: "forward", raidLevel: "raid5", driveCount: 4, hotSpares: 0, driveCapacity: 8,
      capacityUnit: "tb", driveType: "sata-7200", fsPreset: "ext4", fsCustom: 5, spanCount: 2, zfsHeadroom: false,
      cameraCount: 64, bitrateMbps: 8, retentionDays: 30, dutyHours: 24
    },
    nvr: {
      calcMode: "forward", raidLevel: "raid6", driveCount: 12, hotSpares: 1, driveCapacity: 16,
      capacityUnit: "tb", driveType: "sata-7200", fsPreset: "xfs", fsCustom: 1.5, spanCount: 2, zfsHeadroom: false,
      cameraCount: 64, bitrateMbps: 8, retentionDays: 30, dutyHours: 24
    },
    dc: {
      calcMode: "forward", raidLevel: "raid60", driveCount: 24, hotSpares: 0, driveCapacity: 18,
      capacityUnit: "tb", driveType: "sas-10k", fsPreset: "zfs", fsCustom: 3, spanCount: 2, zfsHeadroom: true,
      cameraCount: 64, bitrateMbps: 8, retentionDays: 30, dutyHours: 24
    },
    cctv: {
      calcMode: "reverse", raidLevel: "raid6", driveCount: 12, hotSpares: 1, driveCapacity: 16,
      capacityUnit: "tb", driveType: "sata-7200", fsPreset: "ext4", fsCustom: 5, spanCount: 2, zfsHeadroom: false,
      cameraCount: 64, bitrateMbps: 8, retentionDays: 30, dutyHours: 24
    }
  };

  return {
    TB: TB,
    TIB: TIB,
    LEVELS: LEVELS,
    DRIVES: DRIVES,
    FILESYSTEMS: FILESYSTEMS,
    PRESETS: PRESETS,
    driveBytes: driveBytes,
    tbOf: tbOf,
    tibOf: tibOf,
    layout: layout,
    reserveFraction: reserveFraction,
    forward: forward,
    reverse: reverse,
    calculate: function (input) {
      return input && input.calcMode === "reverse" ? reverse(input) : forward(input);
    }
  };
});
