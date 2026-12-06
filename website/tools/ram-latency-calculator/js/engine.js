/* DDR first-word latency and timing conversion.
   One memory-clock cycle is 2000 / data_rate_MT/s nanoseconds,
   because DDR transfers twice per clock: tCK = 2 / (MT/s) seconds.
   Latency_ns = cycles × 2000 / data_rate_MT/s.
   Clock_MHz = data_rate_MT/s / 2. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELRamLatency = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var KITS = [
    { id: "ddr4-3200-cl16", dataRate: 3200, cl: 16, trcd: 18, trp: 18, tras: 38, family: "ddr4" },
    { id: "ddr4-3600-cl18", dataRate: 3600, cl: 18, trcd: 22, trp: 22, tras: 42, family: "ddr4" },
    { id: "ddr5-4800-cl40", dataRate: 4800, cl: 40, trcd: 40, trp: 40, tras: 77, family: "ddr5" },
    { id: "ddr5-5600-cl40", dataRate: 5600, cl: 40, trcd: 40, trp: 40, tras: 77, family: "ddr5" },
    { id: "ddr5-6000-cl30", dataRate: 6000, cl: 30, trcd: 36, trp: 36, tras: 76, family: "ddr5" }
  ];

  function fail(code) {
    return { ok: false, error: code };
  }

  function num(value) {
    if (value == null || String(value).trim() === "") return NaN;
    var n = Number(value);
    return Number.isFinite(n) ? n : NaN;
  }

  function cyclesToNs(cycles, dataRate) {
    return cycles * 2000 / dataRate;
  }

  function clockMhz(dataRate) {
    return dataRate / 2;
  }

  function timing(cycles, dataRate) {
    var n = Math.floor(num(cycles));
    if (!Number.isFinite(n) || n < 1 || n > 200) return null;
    return { cycles: n, ns: cyclesToNs(n, dataRate) };
  }

  function kitResult(kit) {
    return {
      id: kit.id,
      family: kit.family,
      dataRate: kit.dataRate,
      cl: kit.cl,
      clockMhz: clockMhz(kit.dataRate),
      casNs: cyclesToNs(kit.cl, kit.dataRate)
    };
  }

  function calculate(input) {
    input = input || {};
    var dataRate = num(input.dataRate);
    if (!Number.isFinite(dataRate) || dataRate <= 0 || dataRate > 20000) return fail("rate");
    var cl = timing(input.cl, dataRate);
    var trcd = timing(input.trcd, dataRate);
    var trp = timing(input.trp, dataRate);
    var tras = timing(input.tras, dataRate);
    if (!cl || !trcd || !trp || !tras) return fail("cycles");
    return {
      ok: true,
      error: null,
      dataRate: dataRate,
      clockMhz: clockMhz(dataRate),
      cl: cl,
      trcd: trcd,
      trp: trp,
      tras: tras,
      kits: KITS.map(kitResult)
    };
  }

  return {
    KITS: KITS,
    cyclesToNs: cyclesToNs,
    clockMhz: clockMhz,
    calculate: calculate,
    PRESETS: {
      "ddr4-3200-cl16": { dataRate: "3200", cl: "16", trcd: "18", trp: "18", tras: "38" },
      "ddr4-3600-cl18": { dataRate: "3600", cl: "18", trcd: "22", trp: "22", tras: "42" },
      "ddr5-4800-cl40": { dataRate: "4800", cl: "40", trcd: "40", trp: "40", tras: "77" },
      "ddr5-5600-cl40": { dataRate: "5600", cl: "40", trcd: "40", trp: "40", tras: "77" },
      "ddr5-6000-cl30": { dataRate: "6000", cl: "30", trcd: "36", trp: "36", tras: "76" }
    }
  };
});
