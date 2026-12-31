"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_PonCoexistence = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const GPON = { "b+": { max: 28, min: 13 }, "c+": { max: 32, min: 17 }, "c++": { max: 35, min: 20 } };
  const XGS = { n1: { max: 29, min: 14 }, n2: { max: 31, min: 16 }, e1: { max: 33, min: 18 }, e2: { max: 35, min: 20 } };
  const ALPHA = { 1270: 0.40, 1310: 0.35, 1490: 0.25, 1577: 0.22 };
  const SPLIT = { 8: 10.5, 16: 13.8, 32: 17.5, 64: 21.0, 128: 24.5 };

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
  function readInt(value, min, max, code) {
    const n = readNumber(value);
    if (!n.ok) return n;
    if (!Number.isInteger(n.value) || n.value < min || n.value > max) return fail(code);
    return n;
  }
  function trim(value, digits) {
    return value.toFixed(digits).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }

  function calculate(input) {
    const gpon = String((input && input.gponClass) || "").toLowerCase();
    const xgs = String((input && input.xgsClass) || "").toLowerCase();
    if (!GPON[gpon]) return fail("bad-gpon");
    if (!XGS[xgs]) return fail("bad-xgs");
    const element = String((input && input.element) || "").toLowerCase();
    if (element !== "wdm1r" && element !== "cex") return fail("bad-element");
    const split = readInt(input && input.splitRatio, 8, 128, "split-range");
    if (!split.ok) return split;
    if (SPLIT[split.value] == null) return fail("split-range");
    const fiber = readNumber(input && input.fiberKm);
    if (!fiber.ok) return fiber;
    if (fiber.value < 0 || fiber.value > 60) return fail("fiber-range");
    const splices = readInt(input && input.spliceCount, 0, 40, "splice-range");
    if (!splices.ok) return splices;
    const connectors = readInt(input && input.connectorCount, 0, 20, "conn-range");
    if (!connectors.ok) return connectors;
    const spliceLoss = readNumber(input && input.spliceLossDb);
    if (!spliceLoss.ok) return spliceLoss;
    const connLoss = readNumber(input && input.connectorLossDb);
    if (!connLoss.ok) return connLoss;
    const safety = readNumber(input && input.safetyMarginDb);
    if (!safety.ok) return safety;
    if (spliceLoss.value < 0 || spliceLoss.value > 1 || connLoss.value < 0 || connLoss.value > 1.5) return fail("comp-range");
    if (safety.value < 0 || safety.value > 10) return fail("safety-range");

    let gponIl = element === "wdm1r" ? 0.8 : 1.2;
    let xgsIl = element === "wdm1r" ? 1.0 : 1.2;
    if (input && input.gponIlDb != null && String(input.gponIlDb).trim() !== "") {
      const n = readNumber(input.gponIlDb);
      if (!n.ok) return n;
      if (n.value < 0 || n.value > 5) return fail("il-range");
      gponIl = n.value;
    }
    if (input && input.xgsIlDb != null && String(input.xgsIlDb).trim() !== "") {
      const n = readNumber(input.xgsIlDb);
      if (!n.ok) return n;
      if (n.value < 0 || n.value > 5) return fail("il-range");
      xgsIl = n.value;
    }

    const splitLoss = SPLIT[split.value];
    const spliceTotal = splices.value * spliceLoss.value;
    const connTotal = connectors.value * connLoss.value;
    function path(nm, il) {
      const fiberLoss = fiber.value * ALPHA[nm];
      return fiberLoss + splitLoss + spliceTotal + connTotal + il + safety.value;
    }
    const gpon1490 = path(1490, gponIl);
    const gpon1310 = path(1310, gponIl);
    const xgs1577 = path(1577, xgsIl);
    const xgs1270 = path(1270, xgsIl);
    const gponWorst = Math.max(gpon1490, gpon1310);
    const xgsWorst = Math.max(xgs1577, xgs1270);
    const gponMargin = GPON[gpon].max - gponWorst;
    const xgsMargin = XGS[xgs].max - xgsWorst;
    const bottleneck = gponMargin < xgsMargin - 0.05 ? "gpon" : (xgsMargin < gponMargin - 0.05 ? "xgs" : "balanced");
    let verdict = "pass";
    if (gponMargin < 0 || xgsMargin < 0) verdict = "fail";
    else if (gponMargin < 3 || xgsMargin < 3) verdict = "warn";
    if (gponWorst < GPON[gpon].min || xgsWorst < XGS[xgs].min) {
      if (verdict === "pass") verdict = "warn";
    }
    return {
      ok: true,
      values: {
        gpon1490, gpon1310, xgs1577, xgs1270, gponWorst, xgsWorst,
        gponBudget: GPON[gpon].max, xgsBudget: XGS[xgs].max,
        gponMargin, xgsMargin, splitLoss, gponIl, xgsIl
      },
      display: {
        gpon1490: trim(gpon1490, 2),
        gpon1310: trim(gpon1310, 2),
        xgs1577: trim(xgs1577, 2),
        xgs1270: trim(xgs1270, 2),
        gponMargin: trim(gponMargin, 2),
        xgsMargin: trim(xgsMargin, 2),
        gponBudget: String(GPON[gpon].max),
        xgsBudget: String(XGS[xgs].max),
        splitLoss: trim(splitLoss, 2),
        bottleneck,
        verdict
      },
      rows: [
        ["GPON 1490 nm dB", trim(gpon1490, 2)],
        ["GPON 1310 nm dB", trim(gpon1310, 2)],
        ["XGS-PON 1577 nm dB", trim(xgs1577, 2)],
        ["XGS-PON 1270 nm dB", trim(xgs1270, 2)],
        ["GPON margin dB", trim(gponMargin, 2)],
        ["XGS-PON margin dB", trim(xgsMargin, 2)]
      ]
    };
  }

  return { calculate, GPON, XGS, SPLIT };
});
