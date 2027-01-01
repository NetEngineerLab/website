"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_OsnrQBer = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const B_REF_GHZ = 12.5;
  const IMPLEMENTATION_DB = 4;
  const FORMATS = {
    "nrz-10g": { bits: 1, qScale: 1.00, defaultBaud: 10.7 },
    "dp-qpsk-100g": { bits: 2, qScale: 1.00, defaultBaud: 32 },
    "dp-8qam-200g": { bits: 3, qScale: 0.72, defaultBaud: 42 },
    "dp-16qam-200g": { bits: 4, qScale: 0.55, defaultBaud: 32 },
    "dp-16qam-400g": { bits: 4, qScale: 0.55, defaultBaud: 64 }
  };
  const FEC = { none: 1e-12, hd: 3.8e-3, sd: 2.0e-2 };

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
  function erfc(x) {
    const z = Math.abs(x);
    const t = 1 / (1 + 0.5 * z);
    const tau = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? tau : 2 - tau;
  }
  function erfcinv(y) {
    if (!(y > 0) || y >= 2) return NaN;
    let lo = -6;
    let hi = 6;
    for (let i = 0; i < 80; i += 1) {
      const mid = (lo + hi) / 2;
      if (erfc(mid) > y) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  }
  function berFromQ(qLin) {
    return 0.5 * erfc(qLin / Math.SQRT2);
  }
  function qFromBer(ber) {
    if (!(ber > 0) || ber >= 0.5) return NaN;
    return Math.SQRT2 * erfcinv(2 * ber);
  }
  function qFromOsnr(osnrDb, baudG, format) {
    const osnrLin = Math.pow(10, (osnrDb - IMPLEMENTATION_DB) / 10);
    const snr = osnrLin * (B_REF_GHZ / baudG);
    return format.qScale * Math.sqrt(2 * snr);
  }
  function osnrFromQ(qLin, baudG, format) {
    const snr = Math.pow(qLin / format.qScale, 2) / 2;
    const osnrLin = snr * (baudG / B_REF_GHZ);
    return 10 * Math.log10(osnrLin) + IMPLEMENTATION_DB;
  }
  function sci(value) {
    if (!(value > 0)) return "0";
    return value.toExponential(2);
  }

  function calculate(input) {
    const mode = String((input && input.mode) || "osnr-to-q");
    if (mode !== "osnr-to-q" && mode !== "q-to-osnr" && mode !== "ber-to-osnr") return fail("bad-mode");
    const format = FORMATS[String((input && input.modulation) || "")];
    if (!format) return fail("bad-mod");
    const fecKey = String((input && input.fec) || "");
    const fecBer = FEC[fecKey];
    if (fecBer == null) return fail("bad-fec");
    const baud = readNumber(input && input.symbolRateGbaud);
    if (!baud.ok) return baud;
    if (!(baud.value > 0) || baud.value > 150) return fail("baud-range");
    let qLin;
    let osnrDb;
    let ber;
    if (mode === "osnr-to-q") {
      const osnr = readNumber(input && input.osnrDb);
      if (!osnr.ok) return osnr;
      if (osnr.value < 0 || osnr.value > 40) return fail("osnr-range");
      osnrDb = osnr.value;
      qLin = qFromOsnr(osnrDb, baud.value, format);
      ber = berFromQ(qLin);
    } else if (mode === "q-to-osnr") {
      const qDb = readNumber(input && input.qFactorDb);
      if (!qDb.ok) return qDb;
      if (qDb.value < 0 || qDb.value > 25) return fail("q-range");
      qLin = Math.pow(10, qDb.value / 20);
      ber = berFromQ(qLin);
      osnrDb = osnrFromQ(qLin, baud.value, format);
    } else {
      const berIn = readNumber(input && input.preFecBer);
      if (!berIn.ok) return berIn;
      if (!(berIn.value > 0) || berIn.value >= 0.5) return fail("ber-range");
      ber = berIn.value;
      qLin = qFromBer(ber);
      osnrDb = osnrFromQ(qLin, baud.value, format);
    }
    if (![qLin, osnrDb, ber].every(Number.isFinite) || !(qLin > 0)) return fail("overflow");
    const qDb = 20 * Math.log10(qLin);
    const requiredQ = qFromBer(fecBer);
    const requiredOsnr = osnrFromQ(requiredQ, baud.value, format);
    const measured = mode === "osnr-to-q" ? osnrDb : osnrDb;
    const margin = mode === "osnr-to-q" ? osnrDb - requiredOsnr : requiredOsnr - osnrDb;
    const usedMargin = mode === "osnr-to-q" ? osnrDb - requiredOsnr : 0;
    let verdict = "pass";
    if (mode === "osnr-to-q") {
      if (ber > fecBer) verdict = "fail";
      else if (usedMargin < 1) verdict = "warn";
    } else if (osnrDb > 30) verdict = "warn";
    return {
      ok: true,
      values: { qLin, qDb, ber, osnrDb, requiredOsnr, requiredQ, marginDb: usedMargin, fecBer },
      display: {
        qLin: trim(qLin, 3),
        qDb: trim(qDb, 2),
        ber: sci(ber),
        osnrDb: trim(osnrDb, 2),
        requiredOsnr: trim(requiredOsnr, 2),
        marginDb: mode === "osnr-to-q" ? trim(usedMargin, 2) : "na",
        fecBer: sci(fecBer),
        verdict
      },
      rows: [
        ["Q linear", trim(qLin, 3)],
        ["Q dB", trim(qDb, 2)],
        ["Pre-FEC BER", sci(ber)],
        ["OSNR 0.1 nm dB", trim(osnrDb, 2)],
        ["Required OSNR dB", trim(requiredOsnr, 2)],
        ["OSNR margin dB", mode === "osnr-to-q" ? trim(usedMargin, 2) : "n/a"],
        ["FEC threshold", sci(fecBer)],
        ["Symbol rate GBaud", trim(baud.value, 2)]
      ]
    };
  }

  return { calculate, berFromQ, qFromBer, qFromOsnr, osnrFromQ, erfc, FORMATS, FEC };
});
