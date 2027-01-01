"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_Macrobend = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const GRADES = {
    "g652d": { staticMm: 30, dynamicMm: 60, refMm: 30, refTurns: 100, refLoss: { 1310: 0.05, 1550: 0.05, 1625: 0.10 }, beta: 0.28 },
    "g657a1": { staticMm: 10, dynamicMm: 15, refMm: 10, refTurns: 1, refLoss: { 1310: 0.25, 1550: 0.75, 1625: 1.50 }, beta: 0.32 },
    "g657a2": { staticMm: 7.5, dynamicMm: 10, refMm: 7.5, refTurns: 1, refLoss: { 1310: 0.10, 1550: 0.50, 1625: 1.00 }, beta: 0.34 },
    "g657b3": { staticMm: 5, dynamicMm: 7.5, refMm: 5, refTurns: 1, refLoss: { 1310: 0.03, 1550: 0.15, 1625: 0.45 }, beta: 0.36 }
  };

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
  function perTurnLoss(grade, wavelength, radiusMm) {
    const spec = GRADES[grade];
    const ref = spec.refLoss[wavelength] / spec.refTurns;
    return ref * Math.exp(spec.beta * (spec.refMm - radiusMm));
  }

  function calculate(input) {
    const grade = String((input && input.fiberGrade) || "").toLowerCase();
    const spec = GRADES[grade];
    if (!spec) return fail("bad-grade");
    const wavelength = readNumber(input && input.wavelengthNm);
    if (!wavelength.ok) return wavelength;
    if (![1310, 1550, 1625].includes(wavelength.value)) return fail("bad-wl");
    const radius = readNumber(input && input.bendRadiusMm);
    if (!radius.ok) return radius;
    if (!(radius.value > 0) || radius.value > 150) return fail("radius-range");
    const turns = readNumber(input && input.turns);
    if (!turns.ok) return turns;
    if (!(turns.value > 0) || turns.value > 200) return fail("turns-range");
    const budget = readNumber(input && input.lossBudgetDb);
    if (!budget.ok) return budget;
    if (!(budget.value > 0) || budget.value > 20) return fail("budget-range");
    const perTurn = perTurnLoss(grade, wavelength.value, radius.value);
    const total = perTurn * turns.value;
    if (!Number.isFinite(perTurn) || !Number.isFinite(total)) return fail("overflow");
    const margin = budget.value - total;
    let verdict = "pass";
    if (radius.value + 1e-9 < spec.staticMm || margin < 0) verdict = "fail";
    else if (radius.value + 1e-9 < spec.dynamicMm || margin < 0.2) verdict = "warn";
    return {
      ok: true,
      values: {
        perTurnDb: perTurn, totalDb: total, staticMm: spec.staticMm, dynamicMm: spec.dynamicMm,
        marginDb: margin, grade, wavelengthNm: wavelength.value
      },
      display: {
        perTurnDb: trim(perTurn, 4),
        totalDb: trim(total, 3),
        staticMm: trim(spec.staticMm, 1),
        dynamicMm: trim(spec.dynamicMm, 1),
        marginDb: trim(margin, 3),
        verdict
      },
      rows: [
        ["Grade", grade],
        ["Wavelength nm", String(wavelength.value)],
        ["Bend radius mm", trim(radius.value, 2)],
        ["Turns", trim(turns.value, 2)],
        ["Loss per turn dB", trim(perTurn, 4)],
        ["Total loss dB", trim(total, 3)],
        ["Static min radius mm", trim(spec.staticMm, 1)],
        ["Dynamic min radius mm", trim(spec.dynamicMm, 1)],
        ["Remaining margin dB", trim(margin, 3)]
      ]
    };
  }

  return { calculate, perTurnLoss, GRADES };
});
