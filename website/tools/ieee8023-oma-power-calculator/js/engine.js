"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_OmaPower = api;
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
  function dbmToMw(dbm) { return Math.pow(10, dbm / 10); }
  function mwToDbm(mw) { return 10 * Math.log10(mw); }
  function calculate(input) {
    const mode = String((input && input.mode) || "").trim();
    if (mode !== "avg-to-oma" && mode !== "oma-to-avg") return fail("bad-mode");
    const erDb = readNumber(input && input.erDb);
    if (!erDb.ok) return erDb;
    if (!(erDb.value > 0) || erDb.value > 20) return fail("er-range");
    const erLin = Math.pow(10, erDb.value / 10);
    if (!(erLin > 1) || !Number.isFinite(erLin)) return fail("er-range");
    let avgDbm;
    let omaDbm;
    if (mode === "avg-to-oma") {
      const avg = readNumber(input && input.avgDbm);
      if (!avg.ok) return avg;
      if (avg.value < -40 || avg.value > 10) return fail("power-range");
      avgDbm = avg.value;
      const avgMw = dbmToMw(avgDbm);
      const omaMw = 2 * avgMw * (erLin - 1) / (erLin + 1);
      if (!(omaMw > 0) || !Number.isFinite(omaMw)) return fail("overflow");
      omaDbm = mwToDbm(omaMw);
    } else {
      const oma = readNumber(input && input.omaDbm);
      if (!oma.ok) return oma;
      if (oma.value < -40 || oma.value > 10) return fail("power-range");
      omaDbm = oma.value;
      const omaMw = dbmToMw(omaDbm);
      const avgMw = omaMw * (erLin + 1) / (2 * (erLin - 1));
      if (!(avgMw > 0) || !Number.isFinite(avgMw)) return fail("overflow");
      avgDbm = mwToDbm(avgMw);
    }
    const omaMw = dbmToMw(omaDbm);
    const avgMw = dbmToMw(avgDbm);
    return {
      ok: true,
      values: { erLin, avgDbm, omaDbm, avgMw, omaMw },
      display: {
        erLin: trim(erLin, 4),
        avgDbm: trim(avgDbm, 3),
        omaDbm: trim(omaDbm, 3),
        avgMw: trim(avgMw, 4),
        omaMw: trim(omaMw, 4)
      }
    };
  }
  return { calculate };
});
