/* One Kubernetes node: allocatable memory, pod requests, pod limits, replicas.
   A request is what the scheduler reserves. A limit is the ceiling a container may use.
   Decimal MB/GB are SI (10^6 / 10^9). Binary MiB/GiB are IEC (2^20 / 2^30).
   No reserved-memory default is applied. Blank limits are unlimited, not zero. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELKubernetesMemory = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var UNITS = {
    mb: 1e6,
    gb: 1e9,
    mib: 1048576,
    gib: 1073741824
  };
  var WORKLOADS = 4;

  var PRESETS = {
    fit: {
      capacityMode: "node",
      capacityUnit: "gib",
      nodeMemory: "16",
      reservedMemory: "2",
      allocatable: "",
      w1Request: "1",
      w1Limit: "1",
      w1Replicas: "8",
      w2Request: "",
      w2Limit: "",
      w2Replicas: "",
      w3Request: "",
      w3Limit: "",
      w3Replicas: "",
      w4Request: "",
      w4Limit: "",
      w4Replicas: ""
    },
    overcommit: {
      capacityMode: "node",
      capacityUnit: "gib",
      nodeMemory: "16",
      reservedMemory: "2",
      allocatable: "",
      w1Request: "0.5",
      w1Limit: "2",
      w1Replicas: "10",
      w2Request: "",
      w2Limit: "",
      w2Replicas: "",
      w3Request: "",
      w3Limit: "",
      w3Replicas: "",
      w4Request: "",
      w4Limit: "",
      w4Replicas: ""
    },
    nofit: {
      capacityMode: "allocatable",
      capacityUnit: "gib",
      nodeMemory: "",
      reservedMemory: "",
      allocatable: "8",
      w1Request: "2",
      w1Limit: "2",
      w1Replicas: "5",
      w2Request: "",
      w2Limit: "",
      w2Replicas: "",
      w3Request: "",
      w3Limit: "",
      w3Replicas: "",
      w4Request: "",
      w4Limit: "",
      w4Replicas: ""
    }
  };

  function fail(code) {
    return { ok: false, error: code };
  }

  function blank(value) {
    return value == null || String(value).trim() === "";
  }

  function num(value) {
    if (blank(value)) return NaN;
    var n = Number(value);
    return Number.isFinite(n) ? n : NaN;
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
    var mode = input.capacityMode === "allocatable" ? "allocatable" : input.capacityMode === "node" ? "node" : "";
    if (!mode) return fail("mode");

    var nodeBytes = 0;
    var reservedBytes = 0;
    var allocatable = 0;
    if (mode === "allocatable") {
      allocatable = bytesOf(input.allocatable, unit);
      if (!Number.isFinite(allocatable) || allocatable <= 0) return fail("allocatable");
    } else {
      nodeBytes = bytesOf(input.nodeMemory, unit);
      if (!Number.isFinite(nodeBytes) || nodeBytes <= 0) return fail("node");
      reservedBytes = bytesOf(input.reservedMemory, unit);
      if (!Number.isFinite(reservedBytes) || reservedBytes < 0 || reservedBytes >= nodeBytes) return fail("reserved");
      allocatable = nodeBytes - reservedBytes;
    }

    var workloads = [];
    for (var i = 1; i <= WORKLOADS; i++) {
      var requestRaw = input["w" + i + "Request"];
      var limitRaw = input["w" + i + "Limit"];
      var replicaRaw = input["w" + i + "Replicas"];
      if (blank(requestRaw) && blank(limitRaw) && blank(replicaRaw)) continue;
      var replicas = Math.floor(num(replicaRaw));
      if (!Number.isFinite(replicas) || replicas < 0 || replicas > 10000 || String(replicaRaw).trim() !== String(replicas)) return fail("replicas");
      if (replicas === 0) continue;
      var requestEach = bytesOf(requestRaw, unit);
      if (!Number.isFinite(requestEach) || requestEach < 0) return fail("request");
      var unlimited = blank(limitRaw);
      var limitEach = 0;
      if (!unlimited) {
        limitEach = bytesOf(limitRaw, unit);
        if (!Number.isFinite(limitEach) || limitEach < 0) return fail("limit");
        if (limitEach < requestEach) return fail("limit");
      }
      workloads.push({
        index: i,
        replicas: replicas,
        requestEach: requestEach,
        limitEach: unlimited ? null : limitEach,
        unlimited: unlimited,
        request: requestEach * replicas,
        limit: unlimited ? null : limitEach * replicas
      });
    }

    var totalRequest = 0;
    var totalLimit = 0;
    var limitUnbounded = false;
    for (var j = 0; j < workloads.length; j++) {
      totalRequest += workloads[j].request;
      if (workloads[j].unlimited) limitUnbounded = true;
      else totalLimit += workloads[j].limit;
    }

    return {
      ok: true,
      error: null,
      unit: unit,
      mode: mode,
      nodeBytes: nodeBytes,
      reservedBytes: reservedBytes,
      allocatable: allocatable,
      workloads: workloads,
      workloadCount: workloads.length,
      totalRequest: totalRequest,
      totalLimit: limitUnbounded ? null : totalLimit,
      limitUnbounded: limitUnbounded,
      remaining: allocatable - totalRequest,
      requestUtilization: totalRequest / allocatable,
      requestsFit: totalRequest <= allocatable,
      limitOvercommit: limitUnbounded || totalLimit > allocatable
    };
  }

  return {
    UNITS: UNITS,
    WORKLOADS: WORKLOADS,
    PRESETS: PRESETS,
    bytesOf: bytesOf,
    calculate: calculate
  };
});
