"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_WanFailover = api;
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
  function trim(value, digits) {
    return value.toFixed(digits).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }
  function formatDecimal(value) {
    if (Object.is(value, -0)) value = 0;
    const abs = Math.abs(value);
    const digits = abs === 0 || abs >= 1 ? 4 : Math.min(12, Math.ceil(-Math.log10(abs)) + 3);
    return trim(value, digits);
  }
  function toMbps(value, unit) {
    if (unit === "Mbps") return value;
    if (unit === "Gbps") return value * 1000;
    return null;
  }
  function calculate(input) {
    const unit = input && input.bandwidthUnit;
    if (unit !== "Mbps" && unit !== "Gbps") return fail("bad-unit");
    const primary = readNumber(input && input.primaryBandwidth);
    if (!primary.ok) return primary;
    const backup = readNumber(input && input.backupBandwidth);
    if (!backup.ok) return backup;
    const critical = readNumber(input && input.criticalDemand);
    if (!critical.ok) return critical;
    const bulk = readNumber(input && input.bulkDemand);
    if (!bulk.ok) return bulk;
    const threshold = readNumber(input && input.thresholdPercent);
    if (!threshold.ok) return threshold;
    if (!(primary.value > 0) || primary.value > 1e6) return fail("primary-range");
    if (!(backup.value > 0) || backup.value > 1e6) return fail("backup-range");
    if (critical.value < 0 || critical.value > 1e6) return fail("critical-range");
    if (bulk.value < 0 || bulk.value > 1e6) return fail("bulk-range");
    if (!(threshold.value > 0) || threshold.value > 100) return fail("threshold-range");
    const primaryMbps = toMbps(primary.value, unit);
    const backupMbps = toMbps(backup.value, unit);
    const criticalMbps = toMbps(critical.value, unit);
    const bulkMbps = toMbps(bulk.value, unit);
    const totalDemandMbps = criticalMbps + bulkMbps;
    if (!(primaryMbps > 0) || !(backupMbps > 0) || !Number.isFinite(totalDemandMbps)) return fail("overflow");
    const normalUtilPercent = totalDemandMbps / primaryMbps * 100;
    const failoverAllPercent = totalDemandMbps / backupMbps * 100;
    const failoverCriticalPercent = criticalMbps / backupMbps * 100;
    const usableBackupMbps = backupMbps * threshold.value / 100;
    const headroomMbps = usableBackupMbps - totalDemandMbps;
    let status = "pass";
    if (failoverCriticalPercent > threshold.value) status = "fail";
    else if (failoverAllPercent > threshold.value) status = "warning";
    return {
      ok: true,
      values: {
        totalDemandMbps,
        normalUtilPercent,
        failoverAllPercent,
        failoverCriticalPercent,
        headroomMbps,
        status
      },
      display: {
        totalDemandMbps: formatDecimal(totalDemandMbps),
        normalUtilPercent: formatDecimal(normalUtilPercent),
        failoverAllPercent: formatDecimal(failoverAllPercent),
        failoverCriticalPercent: formatDecimal(failoverCriticalPercent),
        headroomMbps: formatDecimal(headroomMbps),
        failoverStatus: status
      }
    };
  }
  return { calculate };
});
