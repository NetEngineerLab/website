"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_CloudNatPorts = api;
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
  function ceilDiv(numerator, denominator) {
    if (!(denominator > 0)) return fail("overflow");
    if (!(numerator > 0)) return 0;
    const scaled = numerator / denominator;
    const nearest = Math.round(scaled);
    if (Math.abs(scaled - nearest) <= 1e-9) return nearest;
    return Math.ceil(scaled);
  }
  function calculate(input) {
    const natIps = readInt(input && input.natIpCount, 1, 1024, "nat-ip-range");
    if (!natIps.ok) return natIps;
    const portsPerIp = readInt(input && input.portsPerNatIp, 1, 65535, "ports-ip-range");
    if (!portsPerIp.ok) return portsPerIp;
    const portsPerInstance = readInt(input && input.portsPerInstance, 1, 65535, "ports-instance-range");
    if (!portsPerInstance.ok) return portsPerInstance;
    if (portsPerInstance.value > portsPerIp.value) return fail("ports-instance-over-ip");
    const instances = readInt(input && input.backendInstances, 0, 10000000, "instance-range");
    if (!instances.ok) return instances;
    const peak = readInt(input && input.peakConcurrentPerInstance, 0, 65535, "peak-range");
    if (!peak.ok) return peak;
    const totalPortPool = natIps.value * portsPerIp.value;
    if (!Number.isSafeInteger(totalPortPool) || totalPortPool <= 0) return fail("overflow");
    const maxSupportedInstances = Math.floor(totalPortPool / portsPerInstance.value);
    const totalAllocatedPorts = instances.value * portsPerInstance.value;
    if (!Number.isSafeInteger(totalAllocatedPorts)) return fail("overflow");
    const allocationUtilizationPercent = totalAllocatedPorts / totalPortPool * 100;
    const minNatIpsRequired = ceilDiv(totalAllocatedPorts, portsPerIp.value);
    if (typeof minNatIpsRequired !== "number") return minNatIpsRequired;
    const peakCluster = peak.value * instances.value;
    let status = "pass";
    if (totalAllocatedPorts > totalPortPool || peak.value > portsPerInstance.value || peakCluster > totalPortPool) status = "fail";
    else if (allocationUtilizationPercent > 80 || (portsPerInstance.value > 0 && peak.value > portsPerInstance.value * 0.8)) status = "warning";
    return {
      ok: true,
      values: {
        totalPortPool,
        maxSupportedInstances,
        totalAllocatedPorts,
        allocationUtilizationPercent,
        minNatIpsRequired,
        status
      },
      display: {
        totalPortPool: String(totalPortPool),
        maxSupportedInstances: String(maxSupportedInstances),
        totalAllocatedPorts: String(totalAllocatedPorts),
        allocationUtilizationPercent: formatDecimal(allocationUtilizationPercent),
        minNatIpsRequired: String(minNatIpsRequired),
        exhaustionStatus: status
      }
    };
  }
  return { calculate };
});
