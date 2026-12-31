"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_RainFade = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const KH = { a: [-5.33980, -0.35351, -0.23789, -0.94158], b: [-0.10008, 1.26970, 0.86036, 0.64552], c: [1.13098, 0.45400, 0.15354, 0.16817], m: -0.18961, k: 0.71147 };
  const KV = { a: [-3.80595, -3.44965, -0.39902, 0.50167], b: [0.56934, -0.22911, 0.73042, 1.07319], c: [0.81061, 0.51059, 0.11899, 0.27195], m: -0.16398, k: 0.63297 };
  const AH = { a: [-0.14318, 0.29591, 0.32177, -5.37610, 16.1721], b: [1.82442, 0.77564, 0.63773, -0.96230, -3.29980], c: [-0.55187, 0.19822, 0.13164, 1.47828, 3.43990], m: 0.67849, k: -1.95537 };
  const AV = { a: [-0.07771, 0.56727, -0.20238, -48.2991, 48.5833], b: [2.33840, 0.95545, 1.14520, 0.791669, 0.791459], c: [-0.76284, 0.54039, 0.26809, 0.116226, 0.116479], m: -0.053739, k: 0.83433 };
  const RAIN_ZONE = { A: 8, B: 12, C: 15, D: 19, E: 22, F: 28, G: 30, H: 32, J: 35, K: 42, L: 60, M: 63, N: 95, P: 145 };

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
  function curve(freqGhz, table, logK) {
    const lf = Math.log10(freqGhz);
    let sum = 0;
    for (let i = 0; i < table.a.length; i += 1) {
      const x = (lf - table.b[i]) / table.c[i];
      sum += table.a[i] * Math.exp(-(x * x));
    }
    const value = sum + table.m * lf + table.k;
    return logK ? Math.pow(10, value) : value;
  }
  function coefficients(freqGhz, polarization) {
    const kH = curve(freqGhz, KH, true);
    const kV = curve(freqGhz, KV, true);
    const aH = curve(freqGhz, AH, false);
    const aV = curve(freqGhz, AV, false);
    const tau = polarization === "vertical" ? Math.PI / 2 : 0;
    const cos2t = Math.cos(2 * tau);
    const k = (kH + kV + (kH - kV) * cos2t) / 2;
    const alpha = (kH * aH + kV * aV + (kH * aH - kV * aV) * cos2t) / (2 * k);
    return { k, alpha, kH, kV, aH, aV };
  }
  function pathReduction(pathKm, rainRate) {
    const d0 = rainRate <= 100 ? 35 * Math.exp(-0.015 * rainRate) : 35 * Math.exp(-1.5);
    return { d0, r: 1 / (1 + pathKm / d0) };
  }
  function attenuationRatio(pPercent) {
    return 0.12 * Math.pow(pPercent, -(0.546 + 0.043 * Math.log10(pPercent)));
  }
  function outagePercent(marginDb, a001) {
    if (!(a001 > 0)) return 0;
    if (!(marginDb > 0)) return 100;
    let lo = 0.0001;
    let hi = 1;
    if (marginDb >= a001 * attenuationRatio(0.01)) {
      // search toward smaller p
    }
    const target = marginDb / a001;
    if (target >= attenuationRatio(0.001)) return 0.001 * (attenuationRatio(0.001) / target);
    if (target <= attenuationRatio(1)) return Math.min(100, 1 * (attenuationRatio(1) / target));
    for (let i = 0; i < 60; i += 1) {
      const mid = Math.sqrt(lo * hi);
      if (attenuationRatio(mid) > target) lo = mid;
      else hi = mid;
    }
    return Math.sqrt(lo * hi);
  }

  function calculate(input) {
    const freq = readNumber(input && input.frequencyGhz);
    if (!freq.ok) return freq;
    if (freq.value < 6 || freq.value > 80) return fail("freq-range");
    const path = readNumber(input && input.pathKm);
    if (!path.ok) return path;
    if (!(path.value > 0) || path.value > 80) return fail("path-range");
    const pol = String((input && input.polarization) || "").toLowerCase();
    if (pol !== "horizontal" && pol !== "vertical") return fail("bad-pol");
    const rain = readNumber(input && input.rainRate);
    if (!rain.ok) return rain;
    if (!(rain.value > 0) || rain.value > 200) return fail("rain-range");
    const margin = readNumber(input && input.fadeMarginDb);
    if (!margin.ok) return margin;
    if (margin.value < 0 || margin.value > 80) return fail("margin-range");
    const target = readNumber(input && input.targetAvailability);
    if (!target.ok) return target;
    if (!(target.value > 99) || target.value >= 100) return fail("avail-range");
    const coeff = coefficients(freq.value, pol);
    const gamma = coeff.k * Math.pow(rain.value, coeff.alpha);
    const pathInfo = pathReduction(path.value, rain.value);
    const deff = path.value * pathInfo.r;
    const a001 = gamma * deff;
    if (![gamma, deff, a001].every(Number.isFinite)) return fail("overflow");
    const outage = outagePercent(margin.value, a001);
    const availability = 100 - outage;
    const minutes = outage / 100 * 525600;
    const allowed = 100 - target.value;
    let verdict = "pass";
    if (availability + 1e-9 < target.value) verdict = "fail";
    else if (availability < target.value + 0.002 || margin.value < a001) verdict = "warn";
    return {
      ok: true,
      values: {
        k: coeff.k, alpha: coeff.alpha, gamma, pathReduction: pathInfo.r, deffKm: deff,
        a001, outagePercent: outage, availability, minutes, allowedOutage: allowed
      },
      display: {
        gamma: trim(gamma, 3),
        k: trim(coeff.k, 5),
        alpha: trim(coeff.alpha, 4),
        pathReduction: trim(pathInfo.r, 3),
        deffKm: trim(deff, 3),
        a001: trim(a001, 2),
        outagePercent: trim(outage, 4),
        availability: trim(availability, 4),
        minutes: trim(minutes, 1),
        verdict
      },
      rows: [
        ["k", trim(coeff.k, 5)],
        ["alpha", trim(coeff.alpha, 4)],
        ["gamma dB/km", trim(gamma, 3)],
        ["Path reduction r", trim(pathInfo.r, 3)],
        ["Effective path km", trim(deff, 3)],
        ["A_0.01 dB", trim(a001, 2)],
        ["Rain outage %", trim(outage, 4)],
        ["Availability %", trim(availability, 4)],
        ["Outage min/year", trim(minutes, 1)]
      ]
    };
  }

  return { calculate, coefficients, pathReduction, RAIN_ZONE };
});
