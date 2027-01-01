"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_RfFresnel = api;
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

  function calculate(input) {
    const freq = readNumber(input && input.frequency);
    if (!freq.ok) return freq;
    const unit = String((input && input.freqUnit) || "ghz").toLowerCase();
    if (unit !== "mhz" && unit !== "ghz") return fail("bad-unit");
    const freqGhz = unit === "mhz" ? freq.value / 1000 : freq.value;
    if (!(freqGhz >= 0.1) || freqGhz > 100) return fail("freq-range");
    const dist = readNumber(input && input.distanceKm);
    if (!dist.ok) return dist;
    if (!(dist.value > 0) || dist.value > 200) return fail("dist-range");
    const txH = readNumber(input && input.txHeightM);
    if (!txH.ok) return txH;
    const rxH = readNumber(input && input.rxHeightM);
    if (!rxH.ok) return rxH;
    if (txH.value < 0 || txH.value > 500 || rxH.value < 0 || rxH.value > 500) return fail("height-range");
    const obsD = readNumber(input && input.obstacleKm);
    if (!obsD.ok) return obsD;
    if (!(obsD.value > 0) || obsD.value >= dist.value) return fail("obs-dist");
    const obsH = readNumber(input && input.obstacleHeightM);
    if (!obsH.ok) return obsH;
    if (obsH.value < 0 || obsH.value > 2000) return fail("obs-height");
    const k = readNumber(input && input.kFactor);
    if (!k.ok) return k;
    if (!(k.value > 0) || k.value > 5) return fail("k-range");

    const d1 = obsD.value;
    const d2 = dist.value - obsD.value;
    const fspl = 20 * Math.log10(dist.value) + 20 * Math.log10(freqGhz * 1000) + 32.44;
    const fresnelMid = 17.32 * Math.sqrt((dist.value / 2) * (dist.value / 2) / (freqGhz * dist.value));
    const fresnelObs = 17.32 * Math.sqrt((d1 * d2) / (freqGhz * dist.value));
    const clear60 = 0.6 * fresnelObs;
    const bulge = (d1 * d2) / (12.75 * k.value);
    const los = txH.value + (rxH.value - txH.value) * (d1 / dist.value) - bulge;
    const clearance = los - obsH.value;
    const marginM = clearance - clear60;
    const marginPct = fresnelObs > 0 ? (clearance / fresnelObs) * 100 : 0;
    if (![fspl, fresnelMid, fresnelObs, bulge, los, clearance].every(Number.isFinite)) return fail("overflow");
    let verdict = "pass";
    if (clearance < 0) verdict = "fail";
    else if (clearance < clear60) verdict = "warn";
    return {
      ok: true,
      values: { fspl, fresnelMid, fresnelObs, clear60, bulge, los, clearance, marginM, marginPct, freqGhz },
      display: {
        fspl: trim(fspl, 2),
        fresnelMid: trim(fresnelMid, 2),
        fresnelObs: trim(fresnelObs, 2),
        clear60: trim(clear60, 2),
        bulge: trim(bulge, 2),
        los: trim(los, 2),
        clearance: trim(clearance, 2),
        marginM: trim(marginM, 2),
        marginPct: trim(marginPct, 1),
        verdict
      },
      rows: [
        ["FSPL dB", trim(fspl, 2)],
        ["F1 midpoint m", trim(fresnelMid, 2)],
        ["F1 obstacle m", trim(fresnelObs, 2)],
        ["60% clearance m", trim(clear60, 2)],
        ["Earth bulge m", trim(bulge, 2)],
        ["LOS height m", trim(los, 2)],
        ["Net clearance m", trim(clearance, 2)],
        ["Margin m", trim(marginM, 2)]
      ]
    };
  }

  return { calculate };
});
