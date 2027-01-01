"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_AntennaDowntilt = api;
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
  function landing(deltaH, tiltDeg) {
    if (!(tiltDeg > 0)) return Infinity;
    return deltaH / Math.tan(tiltDeg * Math.PI / 180);
  }
  function distText(meters) {
    if (!Number.isFinite(meters)) return "horizon";
    return trim(meters, 1);
  }

  function calculate(input) {
    const hAnt = readNumber(input && input.antennaHeightM);
    if (!hAnt.ok) return hAnt;
    if (!(hAnt.value > 0) || hAnt.value > 300) return fail("height-range");
    const hUe = readNumber(input && input.ueHeightM);
    if (!hUe.ok) return hUe;
    if (hUe.value < 0 || hUe.value >= hAnt.value) return fail("ue-range");
    const hpbw = readNumber(input && input.vHpbwDeg);
    if (!hpbw.ok) return hpbw;
    if (!(hpbw.value > 0) || hpbw.value > 40) return fail("hpbw-range");
    const mech = readNumber(input && input.mechTiltDeg);
    if (!mech.ok) return mech;
    if (mech.value < -15 || mech.value > 30) return fail("tilt-range");
    const elec = readNumber(input && input.elecTiltDeg);
    if (!elec.ok) return elec;
    if (elec.value < 0 || elec.value > 20) return fail("etilt-range");
    let target = null;
    const rawTarget = input && input.targetRadiusM;
    if (rawTarget != null && String(rawTarget).trim() !== "") {
      const t = readNumber(rawTarget);
      if (!t.ok) return t;
      if (!(t.value > 0) || t.value > 50000) return fail("radius-range");
      target = t.value;
    }
    const total = mech.value + elec.value;
    if (!(total > 0)) return fail("tilt-positive");
    const deltaH = hAnt.value - hUe.value;
    const mainM = landing(deltaH, total);
    const innerM = landing(deltaH, total + hpbw.value / 2);
    const upperTilt = total - hpbw.value / 2;
    const outerM = landing(deltaH, upperTilt);
    if (!Number.isFinite(mainM) || !Number.isFinite(innerM)) return fail("overflow");
    const stripM = Number.isFinite(outerM) ? outerM - innerM : Infinity;
    let verdict = "pass";
    let fit = "na";
    if (upperTilt <= 0) verdict = "warn";
    if (target != null) {
      const ratio = mainM / target;
      if (ratio < 0.5) { verdict = "fail"; fit = "undershoot"; }
      else if (ratio > 1.5) { verdict = "fail"; fit = "overshoot"; }
      else if (ratio < 0.8 || ratio > 1.2) { verdict = verdict === "fail" ? "fail" : "warn"; fit = ratio < 1 ? "undershoot" : "overshoot"; }
      else fit = "pass";
    }
    return {
      ok: true,
      values: { totalTiltDeg: total, mainM, innerM, outerM, stripM, target, fit },
      display: {
        totalTiltDeg: trim(total, 2),
        mainM: distText(mainM),
        mainKm: Number.isFinite(mainM) ? trim(mainM / 1000, 3) : "horizon",
        innerM: distText(innerM),
        innerKm: Number.isFinite(innerM) ? trim(innerM / 1000, 3) : "horizon",
        outerM: distText(outerM),
        outerKm: Number.isFinite(outerM) ? trim(outerM / 1000, 3) : "horizon",
        stripM: Number.isFinite(stripM) ? trim(stripM, 1) : "horizon",
        fit,
        verdict
      },
      rows: [
        ["Total downtilt deg", trim(total, 2)],
        ["Height delta m", trim(deltaH, 2)],
        ["Main beam m", distText(mainM)],
        ["Inner -3 dB m", distText(innerM)],
        ["Outer -3 dB m", distText(outerM)],
        ["Strip width m", Number.isFinite(stripM) ? trim(stripM, 1) : "horizon"],
        ["Target radius m", target == null ? "n/a" : trim(target, 1)],
        ["Fit", fit]
      ]
    };
  }

  return { calculate, landing };
});
