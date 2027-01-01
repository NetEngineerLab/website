/* Cluster memory utilization: per-node used/total, then sum(used)/sum(total).
   Decimal GB/MB/TB are SI. Binary GiB/MiB/TiB are IEC.
   This is memory already in use. It is not a VM overcommit ratio. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELMemoryUtilization = api;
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
  var NODE_SLOTS = 6;

  var PRESETS = {
    cluster: {
      capacityUnit: "gb",
      nodes: [
        { name: "Node 1", total: "256", used: "180" },
        { name: "Node 2", total: "512", used: "400" },
        { name: "Node 3", total: "128", used: "96" },
        { name: "", total: "", used: "" },
        { name: "", total: "", used: "" },
        { name: "", total: "", used: "" }
      ]
    },
    full: {
      capacityUnit: "gb",
      nodes: [
        { name: "Node 1", total: "256", used: "256" },
        { name: "", total: "", used: "" },
        { name: "", total: "", used: "" },
        { name: "", total: "", used: "" },
        { name: "", total: "", used: "" },
        { name: "", total: "", used: "" }
      ]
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

  function blank(value) {
    return value == null || String(value).trim() === "";
  }

  function calculate(input) {
    input = input || {};
    var unit = input.capacityUnit;
    if (!UNITS[unit]) return fail("unit");
    var raw = Array.isArray(input.nodes) ? input.nodes : [];
    if (raw.length > NODE_SLOTS) return fail("nodes");
    var nodes = [];
    for (var i = 0; i < raw.length; i++) {
      var row = raw[i] || {};
      var name = row.name == null ? "" : String(row.name).trim();
      var totalBlank = blank(row.total);
      var usedBlank = blank(row.used);
      if (totalBlank && usedBlank && !name) continue;
      if (totalBlank || usedBlank) return fail("partial");
      var total = bytesOf(row.total, unit);
      var used = bytesOf(row.used, unit);
      if (!Number.isFinite(total) || total <= 0) return fail("total");
      if (!Number.isFinite(used) || used < 0) return fail("used");
      nodes.push({
        index: i + 1,
        name: name || ("Node " + (i + 1)),
        total: total,
        used: used,
        remaining: total - used,
        utilization: used / total,
        overTotal: used > total
      });
    }
    if (!nodes.length) return fail("nodes");
    var clusterTotal = 0;
    var clusterUsed = 0;
    var over = false;
    for (var j = 0; j < nodes.length; j++) {
      clusterTotal += nodes[j].total;
      clusterUsed += nodes[j].used;
      if (nodes[j].overTotal) over = true;
    }
    return {
      ok: true,
      error: null,
      unit: unit,
      nodes: nodes,
      nodeCount: nodes.length,
      clusterTotal: clusterTotal,
      clusterUsed: clusterUsed,
      remaining: clusterTotal - clusterUsed,
      utilization: clusterTotal > 0 ? clusterUsed / clusterTotal : 0,
      anyOverTotal: over
    };
  }

  return {
    UNITS: UNITS,
    NODE_SLOTS: NODE_SLOTS,
    PRESETS: PRESETS,
    bytesOf: bytesOf,
    calculate: calculate
  };
});
