/* Two-tier leaf-spine capacity from host NIC counts the engineer enters.
   host demand Gbps = hosts × NICs per host × NIC rate
   downlink capacity = leaves × downlinks per leaf × NIC rate
   hosts that fit = floor(leaves × downlinks per leaf / NICs per host)
   uplink capacity = leaves × uplinks per leaf × uplink rate
   oversubscription = host demand / uplink capacity
   N-1 uplink capacity removes one uplink from every leaf:
   leaves × max(uplinks per leaf − 1, 0) × uplink rate
   spine-facing ports = leaves × uplinks per leaf
   ports per spine = that total / spine count
   Each downlink is assumed to run at the same rate as the host NIC.
   This is not an all-reduce and not a three-tier convergence fabric. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELTrainingFabric = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var PRESETS = {
    example: {
      hostCount: "32",
      nicsPerHost: "8",
      nicGbps: "400",
      leafCount: "8",
      downlinksPerLeaf: "32",
      uplinksPerLeaf: "8",
      uplinkGbps: "400",
      spineCount: "8"
    },
    tight: {
      hostCount: "16",
      nicsPerHost: "2",
      nicGbps: "100",
      leafCount: "2",
      downlinksPerLeaf: "16",
      uplinksPerLeaf: "2",
      uplinkGbps: "100",
      spineCount: "2"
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

  function integer(value, min, max) {
    var n = num(value);
    if (!Number.isSafeInteger(n) || n < min || n > max) return NaN;
    return n;
  }

  function rate(value) {
    var n = num(value);
    if (!Number.isFinite(n) || n <= 0 || n > 100000) return NaN;
    return n;
  }

  function calculate(input) {
    input = input || {};
    var hosts = integer(input.hostCount, 1, 1000000);
    if (!Number.isFinite(hosts)) return fail("hosts");
    var nics = integer(input.nicsPerHost, 1, 64);
    if (!Number.isFinite(nics)) return fail("nics");
    var nicGbps = rate(input.nicGbps);
    if (!Number.isFinite(nicGbps)) return fail("nicRate");
    var leaves = integer(input.leafCount, 1, 100000);
    if (!Number.isFinite(leaves)) return fail("leaves");
    var downlinks = integer(input.downlinksPerLeaf, 1, 100000);
    if (!Number.isFinite(downlinks)) return fail("downlinks");
    var uplinks = integer(input.uplinksPerLeaf, 1, 100000);
    if (!Number.isFinite(uplinks)) return fail("uplinks");
    var uplinkGbps = rate(input.uplinkGbps);
    if (!Number.isFinite(uplinkGbps)) return fail("uplinkRate");
    var spines = integer(input.spineCount, 1, 100000);
    if (!Number.isFinite(spines)) return fail("spines");

    var demand = hosts * nics * nicGbps;
    var downlinkPorts = leaves * downlinks;
    var downlinkGbps = downlinkPorts * nicGbps;
    if (!Number.isSafeInteger(downlinkPorts)) return fail("overflow");
    var hostsFit = Math.floor(downlinkPorts / nics);
    var leftoverPorts = downlinkPorts % nics;
    var uplinkPorts = leaves * uplinks;
    if (!Number.isSafeInteger(uplinkPorts)) return fail("overflow");
    var uplinkGbpsTotal = uplinkPorts * uplinkGbps;
    if (!Number.isFinite(demand) || !Number.isFinite(downlinkGbps) || !Number.isFinite(uplinkGbpsTotal)) return fail("overflow");
    var oversubscription = demand / uplinkGbpsTotal;
    var n1Uplinks = Math.max(uplinks - 1, 0);
    var n1Gbps = leaves * n1Uplinks * uplinkGbps;
    var n1Oversubscription = n1Gbps > 0 ? demand / n1Gbps : null;
    var portsPerSpine = uplinkPorts / spines;
    var spineRemainder = uplinkPorts % spines;
    return {
      ok: true,
      hosts: hosts,
      nics: nics,
      nicGbps: nicGbps,
      leaves: leaves,
      downlinks: downlinks,
      uplinks: uplinks,
      uplinkGbps: uplinkGbps,
      spines: spines,
      demand: demand,
      downlinkPorts: downlinkPorts,
      downlinkGbps: downlinkGbps,
      hostsFit: hostsFit,
      leftoverPorts: leftoverPorts,
      hostsFitInPorts: hosts <= hostsFit,
      demandFitsDownlinks: demand <= downlinkGbps,
      uplinkPorts: uplinkPorts,
      uplinkGbpsTotal: uplinkGbpsTotal,
      oversubscription: oversubscription,
      n1Uplinks: n1Uplinks,
      n1Gbps: n1Gbps,
      n1Oversubscription: n1Oversubscription,
      portsPerSpine: portsPerSpine,
      spineRemainder: spineRemainder,
      spineEven: spineRemainder === 0
    };
  }

  return { PRESETS: PRESETS, calculate: calculate };
});
