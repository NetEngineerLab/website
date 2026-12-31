"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_PoeClass = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const CLASSES = {
    0: { pdMaxW: 12.95, pseMinW: 15.4, type: "1", pairs: 2 },
    1: { pdMaxW: 3.84, pseMinW: 4.0, type: "1", pairs: 2 },
    2: { pdMaxW: 6.49, pseMinW: 7.0, type: "1", pairs: 2 },
    3: { pdMaxW: 12.95, pseMinW: 15.4, type: "1", pairs: 2 },
    4: { pdMaxW: 25.5, pseMinW: 30.0, type: "2", pairs: 2 },
    5: { pdMaxW: 40.0, pseMinW: 45.0, type: "3", pairs: 4 },
    6: { pdMaxW: 51.0, pseMinW: 60.0, type: "3", pairs: 4 },
    7: { pdMaxW: 62.0, pseMinW: 75.0, type: "4", pairs: 4 },
    8: { pdMaxW: 71.3, pseMinW: 90.0, type: "4", pairs: 4 }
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
  function calculate(input) {
    const cls = readNumber(input && input.poeClass);
    if (!cls.ok) return cls;
    if (!Number.isInteger(cls.value) || CLASSES[cls.value] == null) return fail("class-range");
    const voltage = readNumber(input && input.pdVoltage);
    if (!voltage.ok) return voltage;
    if (!(voltage.value >= 37) || voltage.value > 57) return fail("voltage-range");
    const row = CLASSES[cls.value];
    const currentA = row.pdMaxW / voltage.value;
    const pairCurrentA = currentA / row.pairs;
    if (![currentA, pairCurrentA].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: {
        pdMaxW: row.pdMaxW,
        pseMinW: row.pseMinW,
        pdCurrentA: currentA,
        pairCurrentA: pairCurrentA,
        pairCount: row.pairs,
        typeCode: Number(row.type)
      },
      display: {
        pdMaxW: trim(row.pdMaxW, 2),
        pseMinW: trim(row.pseMinW, 2),
        pdCurrentA: trim(currentA, 4),
        pairCurrentA: trim(pairCurrentA, 4),
        pairCount: String(row.pairs),
        typeCode: row.type
      }
    };
  }
  return { calculate, CLASSES };
});
