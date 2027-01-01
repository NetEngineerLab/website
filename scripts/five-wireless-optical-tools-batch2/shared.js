"use strict";

function L(en, zh, es, id, pt) {
  return { en, zh, es, id, "pt-br": pt };
}

const STATUS = {
  en: { pass: "Pass", warn: "Warn", fail: "Fail", na: "n/a", horizon: "horizon", undershoot: "Undershoot", overshoot: "Overshoot", FDD: "FDD", TDD: "TDD", "FDD/TDD": "FDD/TDD", FR1: "FR1", FR2: "FR2" },
  zh: { pass: "通过", warn: "告警", fail: "失败", na: "不适用", horizon: "视距地平", undershoot: "覆盖偏近", overshoot: "覆盖偏远", FDD: "FDD", TDD: "TDD", "FDD/TDD": "FDD/TDD", FR1: "FR1", FR2: "FR2" },
  es: { pass: "Aprobado", warn: "Aviso", fail: "Fallo", na: "n/d", horizon: "horizonte", undershoot: "Corto", overshoot: "Largo", FDD: "FDD", TDD: "TDD", "FDD/TDD": "FDD/TDD", FR1: "FR1", FR2: "FR2" },
  id: { pass: "Lulus", warn: "Peringatan", fail: "Gagal", na: "t/a", horizon: "horizon", undershoot: "Terlalu dekat", overshoot: "Terlalu jauh", FDD: "FDD", TDD: "TDD", "FDD/TDD": "FDD/TDD", FR1: "FR1", FR2: "FR2" },
  "pt-br": { pass: "Aprovado", warn: "Alerta", fail: "Falha", na: "n/d", horizon: "horizonte", undershoot: "Curto", overshoot: "Longo", FDD: "FDD", TDD: "TDD", "FDD/TDD": "FDD/TDD", FR1: "FR1", FR2: "FR2" }
};

function opt(value, en, zh, es, id, pt) {
  return { value, label: L(en, zh, es, id, pt) };
}

module.exports = { L, STATUS, opt };
