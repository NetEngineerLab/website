"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_NrLinkBudget = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const BAND = { "700": 0.7, "2600": 2.6, "3500": 3.5, "28000": 28 };
  const HEIGHT = { uma: 25, umi: 10, rma: 35 };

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
  function log10(x) { return Math.log(x) / Math.LN10; }
  function d3d(d2d, hBs, hUt) {
    return Math.sqrt(d2d * d2d + (hBs - hUt) * (hBs - hUt));
  }
  function umaLos(d2d, fc, hBs, hUt) {
    const d = d3d(d2d, hBs, hUt);
    const g = 0.8;
    const c = 32;
    const dBp = 4 * (hBs - g) * (hUt - g) * (fc * 1e9) / 3e8;
    void c;
    if (d2d <= dBp) return 28 + 22 * log10(d) + 20 * log10(fc);
    return 28 + 40 * log10(d) + 20 * log10(fc) - 9 * log10(dBp * dBp + (hBs - hUt) * (hBs - hUt));
  }
  function umaNlos(d2d, fc, hBs, hUt) {
    const d = d3d(d2d, hBs, hUt);
    const nlos = 13.54 + 39.08 * log10(d) + 20 * log10(fc) - 0.6 * (hUt - 1.5);
    return Math.max(umaLos(d2d, fc, hBs, hUt), nlos);
  }
  function umiLos(d2d, fc, hBs, hUt) {
    const d = d3d(d2d, hBs, hUt);
    const dBp = 4 * (hBs - 0.8) * (hUt - 0.8) * (fc * 1e9) / 3e8;
    if (d2d <= dBp) return 32.4 + 21 * log10(d) + 20 * log10(fc);
    return 32.4 + 40 * log10(d) + 20 * log10(fc) - 9.5 * log10(dBp * dBp + (hBs - hUt) * (hBs - hUt));
  }
  function umiNlos(d2d, fc, hBs, hUt) {
    const d = d3d(d2d, hBs, hUt);
    const nlos = 22.4 + 35.3 * log10(d) + 21.3 * log10(fc) - 0.3 * (hUt - 1.5);
    return Math.max(umiLos(d2d, fc, hBs, hUt), nlos);
  }
  function rmaLos(d2d, fc, hBs, hUt) {
    const d = d3d(d2d, hBs, hUt);
    const h = 5;
    const dBp = 2 * Math.PI * hBs * hUt * (fc * 1e9) / 3e8;
    const pl1 = 20 * log10(40 * Math.PI * d * fc / 3) + Math.min(0.03 * Math.pow(h, 1.72), 10) * log10(d)
      - Math.min(0.044 * Math.pow(h, 1.72), 14.77) + 0.002 * log10(h) * d;
    if (d2d <= dBp) return pl1;
    const dBp3 = Math.sqrt(dBp * dBp + (hBs - hUt) * (hBs - hUt));
    const pl1bp = 20 * log10(40 * Math.PI * dBp3 * fc / 3) + Math.min(0.03 * Math.pow(h, 1.72), 10) * log10(dBp3)
      - Math.min(0.044 * Math.pow(h, 1.72), 14.77) + 0.002 * log10(h) * dBp3;
    return pl1bp + 40 * log10(d / dBp3);
  }
  function rmaNlos(d2d, fc, hBs, hUt) {
    const d = d3d(d2d, hBs, hUt);
    const w = 20;
    const h = 5;
    const nlos = 161.04 - 7.1 * log10(w) + 7.5 * log10(h)
      - (24.37 - 3.7 * Math.pow(h / hBs, 2)) * log10(hBs)
      + (43.42 - 3.1 * log10(hBs)) * (log10(d) - 3)
      + 20 * log10(fc)
      - (3.2 * Math.pow(log10(11.75 * hUt), 2) - 4.97);
    return Math.max(rmaLos(d2d, fc, hBs, hUt), nlos);
  }
  function pathLoss(env, los, d2d, fc, hBs, hUt) {
    if (env === "uma") return los ? umaLos(d2d, fc, hBs, hUt) : umaNlos(d2d, fc, hBs, hUt);
    if (env === "umi") return los ? umiLos(d2d, fc, hBs, hUt) : umiNlos(d2d, fc, hBs, hUt);
    return los ? rmaLos(d2d, fc, hBs, hUt) : rmaNlos(d2d, fc, hBs, hUt);
  }
  function invertRadius(env, los, mapl, fc, hBs, hUt) {
    let lo = 10;
    let hi = env === "rma" ? 10000 : 5000;
    if (pathLoss(env, los, lo, fc, hBs, hUt) > mapl) return 0.01;
    if (pathLoss(env, los, hi, fc, hBs, hUt) < mapl) return hi / 1000;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (pathLoss(env, los, mid, fc, hBs, hUt) > mapl) hi = mid;
      else lo = mid;
    }
    return lo / 1000;
  }

  function calculate(input) {
    const band = String((input && input.bandMhz) || "");
    const fc = BAND[band];
    if (!fc) return fail("bad-band");
    const env = String((input && input.environment) || "").toLowerCase();
    if (env !== "uma" && env !== "umi" && env !== "rma") return fail("bad-env");
    if (env === "rma" && fc > 30) return fail("rma-freq");
    const losMode = String((input && input.los) || "nlos").toLowerCase();
    if (losMode !== "los" && losMode !== "nlos") return fail("bad-los");
    const nums = {};
    const fields = [
      ["gnbTxDbm", -10, 60, "tx-range"],
      ["gnbGainDbi", 0, 30, "gain-range"],
      ["ueTxDbm", 0, 33, "ue-tx-range"],
      ["ueGainDbi", -5, 15, "gain-range"],
      ["cableLossDb", 0, 10, "loss-range"],
      ["bodyLossDb", 0, 10, "loss-range"],
      ["penLossDb", 0, 40, "loss-range"],
      ["foliageLossDb", 0, 30, "loss-range"],
      ["shadowMarginDb", 0, 20, "loss-range"],
      ["gnbNfDb", 1, 15, "nf-range"],
      ["ueNfDb", 1, 15, "nf-range"],
      ["bandwidthMhz", 5, 400, "bw-range"],
      ["sinrDb", -10, 40, "sinr-range"],
      ["implMarginDb", 0, 10, "loss-range"],
      ["hBsM", 5, 150, "height-range"],
      ["hUtM", 1, 22.5, "height-range"]
    ];
    for (const [key, min, max, code] of fields) {
      const n = readNumber(input && input[key]);
      if (!n.ok) return n;
      if (n.value < min || n.value > max) return fail(code);
      nums[key] = n.value;
    }
    const noise = -174 + 10 * log10(nums.bandwidthMhz * 1e6);
    const extra = nums.bodyLossDb + nums.penLossDb + nums.foliageLossDb + nums.shadowMarginDb + nums.implMarginDb;
    const maplDl = nums.gnbTxDbm + nums.gnbGainDbi - nums.cableLossDb + nums.ueGainDbi
      - extra - (noise + nums.ueNfDb + nums.sinrDb);
    const maplUl = nums.ueTxDbm + nums.ueGainDbi - nums.bodyLossDb + nums.gnbGainDbi - nums.cableLossDb
      - (nums.penLossDb + nums.foliageLossDb + nums.shadowMarginDb + nums.implMarginDb)
      - (noise + nums.gnbNfDb + nums.sinrDb);
    if (!Number.isFinite(maplDl) || !Number.isFinite(maplUl)) return fail("overflow");
    const bottleneck = maplUl < maplDl - 0.05 ? "ul" : (maplDl < maplUl - 0.05 ? "dl" : "balanced");
    const mapl = Math.min(maplDl, maplUl);
    const radiusKm = invertRadius(env, losMode === "los", mapl, fc, nums.hBsM, nums.hUtM);
    const areaKm2 = Math.PI * radiusKm * radiusKm;
    let verdict = "pass";
    if (radiusKm < 0.05) verdict = "fail";
    else if (Math.abs(maplDl - maplUl) > 8) verdict = "warn";
    return {
      ok: true,
      values: { maplDl, maplUl, mapl, radiusKm, areaKm2, noiseDbm: noise, fcGhz: fc },
      display: {
        maplDl: trim(maplDl, 2),
        maplUl: trim(maplUl, 2),
        mapl: trim(mapl, 2),
        radiusKm: trim(radiusKm, 3),
        areaKm2: trim(areaKm2, 3),
        noiseDbm: trim(noise, 2),
        bottleneck,
        verdict
      },
      rows: [
        ["fc GHz", String(fc)],
        ["Noise dBm", trim(noise, 2)],
        ["MAPL DL dB", trim(maplDl, 2)],
        ["MAPL UL dB", trim(maplUl, 2)],
        ["Limiting MAPL dB", trim(mapl, 2)],
        ["Radius km", trim(radiusKm, 3)],
        ["Area km2", trim(areaKm2, 3)]
      ]
    };
  }

  return { calculate, pathLoss };
});
