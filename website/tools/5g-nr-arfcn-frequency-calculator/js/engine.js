"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_NrArfcn = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const RASTER = [
    { minMhz: 0, maxMhz: 3000, deltaKhz: 5, fOffs: 0, nOffs: 0, nMin: 0, nMax: 599999, range: "FR1" },
    { minMhz: 3000, maxMhz: 24250, deltaKhz: 15, fOffs: 3000, nOffs: 600000, nMin: 600000, nMax: 2016666, range: "FR1" },
    { minMhz: 24250, maxMhz: 100000, deltaKhz: 60, fOffs: 24250.08, nOffs: 2016667, nMin: 2016667, nMax: 3279165, range: "FR2" }
  ];

  const BANDS = [
    { id: "n1", duplex: "FDD", ul: [1920, 1980], dl: [2110, 2170], presetMhz: 2140, presetArfcn: 428000 },
    { id: "n3", duplex: "FDD", ul: [1710, 1785], dl: [1805, 1880], presetMhz: 1842.5, presetArfcn: 368500 },
    { id: "n5", duplex: "FDD", ul: [824, 849], dl: [869, 894], presetMhz: 881.5, presetArfcn: 176300 },
    { id: "n7", duplex: "FDD", ul: [2500, 2570], dl: [2620, 2690], presetMhz: 2655, presetArfcn: 531000 },
    { id: "n8", duplex: "FDD", ul: [880, 915], dl: [925, 960], presetMhz: 942.5, presetArfcn: 188500 },
    { id: "n28", duplex: "FDD", ul: [703, 748], dl: [758, 803], presetMhz: 780.5, presetArfcn: 156100 },
    { id: "n41", duplex: "TDD", tdd: [2496, 2690], presetMhz: 2593, presetArfcn: 518600 },
    { id: "n77", duplex: "TDD", tdd: [3300, 4200], presetMhz: 3750, presetArfcn: 650000 },
    { id: "n78", duplex: "TDD", tdd: [3300, 3800], presetMhz: 3500.01, presetArfcn: 633334 },
    { id: "n79", duplex: "TDD", tdd: [4400, 5000], presetMhz: 4700.01, presetArfcn: 713334 },
    { id: "n257", duplex: "TDD", tdd: [26500, 29500], presetMhz: 28000.08, presetArfcn: 2079167 },
    { id: "n258", duplex: "TDD", tdd: [24250, 27500], presetMhz: 25875.00, presetArfcn: 2043749 },
    { id: "n260", duplex: "TDD", tdd: [37000, 40000], presetMhz: 38499.96, presetArfcn: 2254165 },
    { id: "n261", duplex: "TDD", tdd: [27500, 28350], presetMhz: 27925.08, presetArfcn: 2077917 }
  ];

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
  function rasterForN(nRef) {
    return RASTER.find((row) => nRef >= row.nMin && nRef <= row.nMax) || null;
  }
  function rasterForF(freqMhz) {
    if (freqMhz < 0 || freqMhz > 100000) return null;
    if (freqMhz < 3000) return RASTER[0];
    if (freqMhz < 24250) return RASTER[1];
    return RASTER[2];
  }
  function freqFromN(nRef) {
    const raster = rasterForN(nRef);
    if (!raster) return null;
    return raster.fOffs + (raster.deltaKhz / 1000) * (nRef - raster.nOffs);
  }
  function nFromFreq(freqMhz) {
    const raster = rasterForF(freqMhz);
    if (!raster) return null;
    const raw = raster.nOffs + (freqMhz - raster.fOffs) / (raster.deltaKhz / 1000);
    const nRef = Math.round(raw);
    if (nRef < raster.nMin || nRef > raster.nMax) return null;
    return { nRef, raster, snappedMhz: freqFromN(nRef), offRasterMhz: Math.abs(freqMhz - freqFromN(nRef)) };
  }
  function inRange(freq, pair) {
    return pair && freq >= pair[0] - 1e-9 && freq <= pair[1] + 1e-9;
  }
  function matchingBands(freqMhz) {
    return BANDS.filter((band) => {
      if (band.tdd) return inRange(freqMhz, band.tdd);
      return inRange(freqMhz, band.ul) || inRange(freqMhz, band.dl);
    });
  }
  function gscnCandidates(freqMhz) {
    const rows = [];
    if (freqMhz < 3000) {
      for (let n = 1; n <= 2499; n += 1) {
        for (const m of [1, 3, 5]) {
          const ss = n * 1.2 + m * 0.05;
          const gscn = 3 * n + (m - 3) / 2;
          rows.push({ gscn, ssRefMhz: ss });
        }
      }
    } else if (freqMhz < 24250) {
      for (let n = 0; n <= 14756; n += 1) {
        rows.push({ gscn: 7499 + n, ssRefMhz: 3000 + n * 1.44 });
      }
    } else {
      for (let n = 0; n <= 4383; n += 1) {
        rows.push({ gscn: 22256 + n, ssRefMhz: 24250.08 + n * 17.28 });
      }
    }
    return rows;
  }
  function nearestGscn(freqMhz) {
    const rows = gscnCandidates(freqMhz);
    let best = rows[0];
    let bestDelta = Math.abs(freqMhz - best.ssRefMhz);
    for (let i = 1; i < rows.length; i += 1) {
      const delta = Math.abs(freqMhz - rows[i].ssRefMhz);
      if (delta < bestDelta) {
        best = rows[i];
        bestDelta = delta;
      }
    }
    return { gscn: best.gscn, ssRefMhz: best.ssRefMhz, deltaMhz: bestDelta };
  }

  function calculate(input) {
    const mode = String((input && input.mode) || "arfcn-to-freq");
    if (mode !== "arfcn-to-freq" && mode !== "freq-to-arfcn") return fail("bad-mode");
    let nRef;
    let freqMhz;
    let offRasterMhz = 0;
    let raster;
    if (mode === "arfcn-to-freq") {
      const n = readNumber(input && input.nrArfcn);
      if (!n.ok) return n;
      if (!Number.isInteger(n.value) || n.value < 0 || n.value > 3279165) return fail("arfcn-range");
      raster = rasterForN(n.value);
      if (!raster) return fail("arfcn-range");
      nRef = n.value;
      freqMhz = freqFromN(nRef);
    } else {
      const f = readNumber(input && input.frequencyMhz);
      if (!f.ok) return f;
      if (f.value < 0 || f.value > 100000) return fail("freq-range");
      const mapped = nFromFreq(f.value);
      if (!mapped) return fail("freq-range");
      nRef = mapped.nRef;
      raster = mapped.raster;
      freqMhz = mapped.snappedMhz;
      offRasterMhz = mapped.offRasterMhz;
    }
    if (!Number.isFinite(freqMhz)) return fail("overflow");
    const gscn = nearestGscn(freqMhz);
    const bands = matchingBands(freqMhz);
    const duplex = bands.length ? [...new Set(bands.map((band) => band.duplex))].join("/") : "na";
    let verdict = "pass";
    if (!bands.length) verdict = "warn";
    if (offRasterMhz > 0.001) verdict = "warn";
    if (freqMhz < 0 || freqMhz > 100000) verdict = "fail";
    return {
      ok: true,
      values: {
        freqMhz, nRef, gscn: gscn.gscn, ssRefMhz: gscn.ssRefMhz,
        deltaKhz: raster.deltaKhz, range: raster.range, offRasterMhz,
        bands: bands.map((band) => band.id), duplex
      },
      display: {
        freqMhz: trim(freqMhz, 3),
        nRef: String(nRef),
        gscn: String(gscn.gscn),
        ssRefMhz: trim(gscn.ssRefMhz, 3),
        deltaKhz: String(raster.deltaKhz),
        range: raster.range,
        bands: bands.length ? bands.map((band) => band.id).join(", ") : "na",
        duplex,
        verdict
      },
      rows: [
        ["F_REF MHz", trim(freqMhz, 3)],
        ["N_REF", String(nRef)],
        ["GSCN", String(gscn.gscn)],
        ["SS_REF MHz", trim(gscn.ssRefMhz, 3)],
        ["ΔF_Global kHz", String(raster.deltaKhz)],
        ["Range", raster.range],
        ["Bands", bands.length ? bands.map((band) => band.id + " " + band.duplex).join(", ") : "none"],
        ["Off-raster MHz", trim(offRasterMhz, 4)]
      ]
    };
  }

  return { calculate, freqFromN, nFromFreq, nearestGscn, matchingBands, BANDS, RASTER };
});
