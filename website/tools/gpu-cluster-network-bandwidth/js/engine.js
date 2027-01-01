/* GPU cluster NIC bandwidth from counts the engineer enters.
   server count = ceil(GPU count / GPUs per server)
   NIC count = server count × NICs per server
   aggregate Gbps = NIC count × NIC rate
   decimal GB/s = aggregate Gbps / 8
   per-GPU share = aggregate Gbps / GPU count
   effective Gbps = aggregate Gbps × efficiency% / 100
   balanced NICs per rail = floor(NIC count / rail count)
   A partial last server still uses the full NIC count entered for every server.
   This is not an all-reduce, and it does not use a vendor speed table. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELGpuClusterBandwidth = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var PRESETS = {
    example: { gpuCount: "64", gpusPerServer: "8", nicsPerServer: "1", nicGbps: "400", railCount: "1", efficiencyPct: "100" },
    rails: { gpuCount: "64", gpusPerServer: "8", nicsPerServer: "8", nicGbps: "400", railCount: "8", efficiencyPct: "100" },
    partial: { gpuCount: "10", gpusPerServer: "8", nicsPerServer: "1", nicGbps: "400", railCount: "1", efficiencyPct: "80" }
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

  function calculate(input) {
    var gpus = integer(input && input.gpuCount, 1, 1000000);
    if (!Number.isFinite(gpus)) return fail("gpus");
    var perServer = integer(input.gpusPerServer, 1, 1024);
    if (!Number.isFinite(perServer)) return fail("perServer");
    var nicsPerServer = integer(input.nicsPerServer, 1, 64);
    if (!Number.isFinite(nicsPerServer)) return fail("nics");
    var nicGbps = num(input.nicGbps);
    if (!Number.isFinite(nicGbps) || nicGbps <= 0 || nicGbps > 100000) return fail("rate");
    var rails = integer(input.railCount, 1, 256);
    if (!Number.isFinite(rails)) return fail("rails");
    var efficiency = num(input.efficiencyPct);
    if (!Number.isFinite(efficiency) || efficiency <= 0 || efficiency > 100) return fail("efficiency");

    var servers = Math.ceil(gpus / perServer);
    var partial = gpus % perServer !== 0;
    var nics = servers * nicsPerServer;
    if (!Number.isSafeInteger(nics)) return fail("overflow");
    var aggregateGbps = nics * nicGbps;
    var decimalGBps = aggregateGbps / 8;
    var perGpuGbps = aggregateGbps / gpus;
    var effectiveGbps = aggregateGbps * efficiency / 100;
    if (!Number.isFinite(aggregateGbps) || !Number.isFinite(effectiveGbps)) return fail("overflow");
    var balancedPerRail = Math.floor(nics / rails);
    var remainderNics = nics % rails;
    var perRailGbps = balancedPerRail * nicGbps;
    return {
      ok: true,
      gpus: gpus,
      perServer: perServer,
      nicsPerServer: nicsPerServer,
      nicGbps: nicGbps,
      rails: rails,
      efficiency: efficiency,
      servers: servers,
      partial: partial,
      nics: nics,
      aggregateGbps: aggregateGbps,
      decimalGBps: decimalGBps,
      perGpuGbps: perGpuGbps,
      effectiveGbps: effectiveGbps,
      effectiveGBps: effectiveGbps / 8,
      balancedPerRail: balancedPerRail,
      remainderNics: remainderNics,
      perRailGbps: perRailGbps
    };
  }

  return { PRESETS: PRESETS, calculate: calculate };
});
