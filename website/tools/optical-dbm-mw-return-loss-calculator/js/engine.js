"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_OpticalDbmRl = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const ATT = [3, 5, 7, 10, 15];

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

  function convert(input) {
    const direction = String((input && input.convertDir) || "dbm-to-mw");
    if (direction !== "dbm-to-mw" && direction !== "mw-to-dbm") return fail("bad-dir");
    let dbm;
    let mw;
    if (direction === "dbm-to-mw") {
      const n = readNumber(input && input.powerDbm);
      if (!n.ok) return n;
      if (n.value < -60 || n.value > 30) return fail("power-range");
      dbm = n.value;
      mw = dbmToMw(dbm);
    } else {
      const n = readNumber(input && input.powerMw);
      if (!n.ok) return n;
      if (!(n.value > 0) || n.value > 1000) return fail("mw-range");
      mw = n.value;
      dbm = mwToDbm(mw);
    }
    const channels = [];
    for (const key of ["ch1Dbm", "ch2Dbm", "ch3Dbm", "ch4Dbm"]) {
      const raw = input && input[key];
      if (raw == null || String(raw).trim() === "") continue;
      const n = readNumber(raw);
      if (!n.ok) return n;
      if (n.value < -60 || n.value > 30) return fail("power-range");
      channels.push(n.value);
    }
    const sumMw = channels.reduce((acc, item) => acc + dbmToMw(item), 0);
    const sumDbm = channels.length ? mwToDbm(sumMw) : dbm;
    return {
      dbm, mw, uw: mw * 1000, sumDbm, sumMw, channelCount: channels.length
    };
  }

  function returnLoss(input) {
    const source = String((input && input.rlSource) || "rl");
    let rl;
    if (source === "rl") {
      const n = readNumber(input && input.returnLossDb);
      if (!n.ok) return n;
      if (n.value < 0 || n.value > 80) return fail("rl-range");
      rl = n.value;
    } else if (source === "reflectance") {
      const n = readNumber(input && input.reflectancePct);
      if (!n.ok) return n;
      if (!(n.value > 0) || n.value >= 100) return fail("refl-range");
      rl = -10 * Math.log10(n.value / 100);
    } else return fail("bad-rl-source");
    const reflectance = Math.pow(10, -rl / 10);
    const rho = Math.sqrt(reflectance);
    const vswr = rho >= 1 ? Infinity : (1 + rho) / (1 - rho);
    const connector = String((input && input.connector) || "upc").toLowerCase();
    if (connector !== "upc" && connector !== "apc" && connector !== "none") return fail("bad-connector");
    let compliance = "na";
    if (connector === "upc") compliance = rl >= 50 ? "pass" : "fail";
    if (connector === "apc") compliance = rl >= 60 ? "pass" : "fail";
    return { rl, reflectancePct: reflectance * 100, vswr, compliance, connector };
  }

  function attenuator(input) {
    const tx = readNumber(input && input.txDbm);
    if (!tx.ok) return tx;
    const loss = readNumber(input && input.linkLossDb);
    if (!loss.ok) return loss;
    const overload = readNumber(input && input.rxOverloadDbm);
    if (!overload.ok) return overload;
    const sens = readNumber(input && input.rxSensDbm);
    if (!sens.ok) return sens;
    if (tx.value < -10 || tx.value > 20) return fail("tx-range");
    if (loss.value < 0 || loss.value > 40) return fail("link-range");
    if (overload.value < -20 || overload.value > 10) return fail("overload-range");
    if (sens.value < -40 || sens.value > -5) return fail("sens-range");
    if (!(overload.value > sens.value)) return fail("rx-order");
    const rx = tx.value - loss.value;
    const needed = Math.max(0, rx - overload.value);
    let recommended = 0;
    if (needed > 0) {
      recommended = ATT.find((item) => item + 1e-9 >= needed) || 15;
      if (needed > 15) recommended = 15;
    }
    const rxAfter = rx - recommended;
    const overloadMargin = overload.value - rxAfter;
    const sensMargin = rxAfter - sens.value;
    let verdict = "pass";
    if (rxAfter > overload.value + 1e-9 || rxAfter < sens.value) verdict = "fail";
    else if (sensMargin < 2 || (needed > 15)) verdict = "warn";
    return {
      rxDbm: rx, neededAttDb: needed, recommendedAttDb: recommended,
      rxAfterDbm: rxAfter, overloadMarginDb: overloadMargin, sensMarginDb: sensMargin, verdict
    };
  }

  function calculate(input) {
    const mode = String((input && input.mode) || "convert");
    if (mode === "convert") {
      const out = convert(input);
      if (out.ok === false) return out;
      return {
        ok: true,
        values: out,
        display: {
          dbm: trim(out.dbm, 3),
          mw: trim(out.mw, 6),
          uw: trim(out.uw, 3),
          sumDbm: trim(out.sumDbm, 3),
          sumMw: trim(out.sumMw, 6),
          channelCount: String(out.channelCount),
          verdict: "pass",
          rl: "—", reflectancePct: "—", vswr: "—", compliance: "na",
          rxDbm: "—", neededAttDb: "—", recommendedAttDb: "—", rxAfterDbm: "—",
          overloadMarginDb: "—", sensMarginDb: "—"
        },
        rows: [
          ["dBm", trim(out.dbm, 3)],
          ["mW", trim(out.mw, 6)],
          ["uW", trim(out.uw, 3)],
          ["Channel sum dBm", trim(out.sumDbm, 3)]
        ]
      };
    }
    if (mode === "return-loss") {
      const out = returnLoss(input);
      if (out.ok === false) return out;
      const verdict = out.compliance === "fail" ? "fail" : "pass";
      return {
        ok: true,
        values: out,
        display: {
          dbm: "—", mw: "—", uw: "—", sumDbm: "—", sumMw: "—", channelCount: "—",
          rl: trim(out.rl, 2),
          reflectancePct: trim(out.reflectancePct, 4),
          vswr: Number.isFinite(out.vswr) ? trim(out.vswr, 3) : "inf",
          compliance: out.compliance,
          verdict,
          rxDbm: "—", neededAttDb: "—", recommendedAttDb: "—", rxAfterDbm: "—",
          overloadMarginDb: "—", sensMarginDb: "—"
        },
        rows: [
          ["RL dB", trim(out.rl, 2)],
          ["Reflectance %", trim(out.reflectancePct, 4)],
          ["VSWR", Number.isFinite(out.vswr) ? trim(out.vswr, 3) : "inf"],
          ["Compliance", out.compliance]
        ]
      };
    }
    if (mode === "attenuator") {
      const out = attenuator(input);
      if (out.ok === false) return out;
      return {
        ok: true,
        values: out,
        display: {
          dbm: "—", mw: "—", uw: "—", sumDbm: "—", sumMw: "—", channelCount: "—",
          rl: "—", reflectancePct: "—", vswr: "—", compliance: "na",
          rxDbm: trim(out.rxDbm, 2),
          neededAttDb: trim(out.neededAttDb, 2),
          recommendedAttDb: String(out.recommendedAttDb),
          rxAfterDbm: trim(out.rxAfterDbm, 2),
          overloadMarginDb: trim(out.overloadMarginDb, 2),
          sensMarginDb: trim(out.sensMarginDb, 2),
          verdict: out.verdict
        },
        rows: [
          ["RX before ATT dBm", trim(out.rxDbm, 2)],
          ["ATT needed dB", trim(out.neededAttDb, 2)],
          ["Recommended ATT dB", String(out.recommendedAttDb)],
          ["RX after ATT dBm", trim(out.rxAfterDbm, 2)],
          ["Overload margin dB", trim(out.overloadMarginDb, 2)],
          ["Sensitivity margin dB", trim(out.sensMarginDb, 2)]
        ]
      };
    }
    return fail("bad-mode");
  }

  return { calculate, dbmToMw, mwToDbm };
});
