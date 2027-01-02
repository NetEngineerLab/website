/* DDR MT/s and I/O clock conversion.
   DDR transfers twice per clock, so I/O clock MHz = MT/s / 2
   and data rate MT/s = I/O clock MHz × 2.
   Cycle period ns = 1000 / I/O clock MHz.
   Transfer interval ns = 1000 / MT/s.
   Single-channel peak GB/s = MT/s × 8 bytes / 1000.
   PC module rating = MT/s × 8.
   First-word CAS ns = CL × 2000 / MT/s. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELMtsToMhz = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var CHANNELS = [1, 2, 4, 8, 12];
  var GENERATIONS = {
    ddr: { prefetch: 2, pc: "PC" },
    ddr2: { prefetch: 4, pc: "PC2" },
    ddr3: { prefetch: 8, pc: "PC3" },
    ddr4: { prefetch: 8, pc: "PC4" },
    lpddr4: { prefetch: 8, pc: "PC4" },
    ddr5: { prefetch: 16, pc: "PC5" },
    lpddr5: { prefetch: 16, pc: "PC5" }
  };
  var PRESETS = {
    "ddr4-2133": { mode: "mts", rate: "2133", generation: "ddr4" },
    "ddr4-2400": { mode: "mts", rate: "2400", generation: "ddr4" },
    "ddr4-3200": { mode: "mts", rate: "3200", generation: "ddr4" },
    "ddr4-3600": { mode: "mts", rate: "3600", generation: "ddr4" },
    "ddr5-4800": { mode: "mts", rate: "4800", generation: "ddr5" },
    "ddr5-5600": { mode: "mts", rate: "5600", generation: "ddr5" },
    "ddr5-6000": { mode: "mts", rate: "6000", generation: "ddr5" },
    "ddr5-6400": { mode: "mts", rate: "6400", generation: "ddr5" },
    "ddr5-7200": { mode: "mts", rate: "7200", generation: "ddr5" }
  };
  var REFERENCE = [
    { name: "DDR4-2133", mts: 2133, generation: "ddr4" },
    { name: "DDR4-2400", mts: 2400, generation: "ddr4" },
    { name: "DDR4-2666", mts: 2666, generation: "ddr4" },
    { name: "DDR4-2933", mts: 2933, generation: "ddr4" },
    { name: "DDR4-3200", mts: 3200, generation: "ddr4" },
    { name: "DDR4-3600", mts: 3600, generation: "ddr4" },
    { name: "DDR5-4800", mts: 4800, generation: "ddr5" },
    { name: "DDR5-5600", mts: 5600, generation: "ddr5" },
    { name: "DDR5-6000", mts: 6000, generation: "ddr5" },
    { name: "DDR5-6400", mts: 6400, generation: "ddr5" },
    { name: "DDR5-7200", mts: 7200, generation: "ddr5" },
    { name: "DDR5-8400", mts: 8400, generation: "ddr5" }
  ];

  function fail(code) {
    return { ok: false, error: code };
  }

  function num(value) {
    if (value == null || String(value).trim() === "") return NaN;
    var n = Number(value);
    return Number.isFinite(n) ? n : NaN;
  }

  function inferGeneration(mts) {
    if (mts >= 4800) return "ddr5";
    if (mts >= 1600) return "ddr4";
    if (mts >= 800) return "ddr3";
    if (mts >= 400) return "ddr2";
    return "ddr";
  }

  function round(value, digits) {
    var f = Math.pow(10, digits);
    return Math.round(value * f) / f;
  }

  function formatRate(mts) {
    return Number.isInteger(mts) ? String(mts) : String(round(mts, 3));
  }

  function pcRating(mts, generation) {
    var spec = GENERATIONS[generation] || GENERATIONS.ddr4;
    return spec.pc + "-" + Math.round(mts * 8);
  }

  function rowFor(mts, generation) {
    var io = mts / 2;
    return {
      mts: mts,
      ioClockMhz: io,
      pcRating: pcRating(mts, generation),
      singleGBs: mts * 8 / 1000,
      dualGBs: mts * 8 / 1000 * 2
    };
  }

  function calculate(input) {
    input = input || {};
    var mode = input.mode === "mhz" ? "mhz" : "mts";
    var channels = Math.floor(num(input.channels));
    if (CHANNELS.indexOf(channels) < 0) return fail("channels");

    var mts;
    var ioClockMhz;
    if (mode === "mhz") {
      ioClockMhz = num(input.clockMhz);
      if (!Number.isFinite(ioClockMhz) || ioClockMhz <= 0 || ioClockMhz > 10000) return fail("clock");
      mts = ioClockMhz * 2;
    } else {
      mts = num(input.transferRate);
      if (!Number.isFinite(mts) || mts <= 0 || mts > 20000) return fail("rate");
      ioClockMhz = mts / 2;
    }

    var generation = String(input.generation || "").toLowerCase();
    if (!GENERATIONS[generation]) generation = inferGeneration(mts);
    var spec = GENERATIONS[generation];
    var coreDivisor = spec.prefetch / 2;
    var cycleNs = 1000 / ioClockMhz;
    var transferNs = 1000 / mts;
    var singleGBs = mts * 8 / 1000;
    var totalGBs = singleGBs * channels;
    var rating = pcRating(mts, generation);

    var clBlank = input.cl == null || String(input.cl).trim() === "";
    var casNs = null;
    var cl = null;
    if (!clBlank) {
      cl = Math.floor(num(input.cl));
      if (!Number.isFinite(cl) || cl < 1 || cl > 200) return fail("cl");
      casNs = cl * 2000 / mts;
    }

    var display = {
      dataRate: formatRate(mts) + " MT/s",
      ioClock: formatRate(ioClockMhz) + " MHz",
      cycleNs: round(cycleNs, 4) + " ns",
      transferNs: round(transferNs, 4) + " ns",
      singleGBs: round(singleGBs, 1).toFixed(1) + " GB/s",
      totalGBs: round(totalGBs, 1).toFixed(1) + " GB/s",
      pcRating: rating,
      coreClock: formatRate(ioClockMhz / coreDivisor) + " MHz",
      casNs: casNs == null ? "—" : round(casNs, 2).toFixed(2) + " ns"
    };

    return {
      ok: true,
      error: null,
      mode: mode,
      generation: generation,
      prefetch: spec.prefetch,
      channels: channels,
      dataRate: mts,
      ioClockMhz: ioClockMhz,
      cycleNs: cycleNs,
      transferNs: transferNs,
      singleGBs: singleGBs,
      totalGBs: totalGBs,
      pcRating: rating,
      coreClockMhz: ioClockMhz / coreDivisor,
      cl: cl,
      casNs: casNs,
      display: display,
      reference: REFERENCE.map(function (item) {
        var row = rowFor(item.mts, item.generation);
        row.name = item.name;
        row.generation = item.generation;
        return row;
      })
    };
  }

  return {
    CHANNELS: CHANNELS,
    GENERATIONS: GENERATIONS,
    PRESETS: PRESETS,
    REFERENCE: REFERENCE,
    inferGeneration: inferGeneration,
    pcRating: pcRating,
    calculate: calculate
  };
});
