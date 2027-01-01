"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_Srtcm = api;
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
  function readInt(value, min, max, code) {
    const n = readNumber(value);
    if (!n.ok) return n;
    if (!Number.isInteger(n.value) || n.value < min || n.value > max) return fail(code);
    return n;
  }
  function trim(value, digits) {
    return value.toFixed(digits).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }
  function formatDecimal(value) {
    if (Object.is(value, -0)) value = 0;
    const abs = Math.abs(value);
    const digits = abs === 0 || abs >= 1 ? 4 : Math.min(12, Math.ceil(-Math.log10(abs)) + 3);
    return trim(value, digits);
  }
  function calculate(input) {
    const cir = readNumber(input && input.cirMbps);
    if (!cir.ok) return cir;
    if (!(cir.value > 0) || cir.value > 400000) return fail("cir-range");
    const cbs = readInt(input && input.cbsBytes, 1, 1073741824, "cbs-range");
    if (!cbs.ok) return cbs;
    const ebs = readInt(input && input.ebsBytes, 0, 1073741824, "ebs-range");
    if (!ebs.ok) return ebs;
    const packet = readInt(input && input.packetBytes, 1, 65535, "packet-range");
    if (!packet.ok) return packet;
    const idle = readNumber(input && input.idleSeconds);
    if (!idle.ok) return idle;
    if (idle.value < 0 || idle.value > 3600) return fail("idle-range");
    const cirBytesPerSec = cir.value * 1e6 / 8;
    const refill = cirBytesPerSec * idle.value;
    const tc = Math.min(cbs.value, cbs.value + refill);
    let te = ebs.value;
    let color = "red";
    let tcAfter = tc;
    let teAfter = te;
    if (tc - packet.value >= 0) {
      color = "green";
      tcAfter = tc - packet.value;
    } else {
      te = Math.min(ebs.value, ebs.value + refill);
      if (te - packet.value >= 0) {
        color = "yellow";
        teAfter = te - packet.value;
      } else {
        teAfter = te;
      }
    }
    const cbsFillSeconds = cbs.value / cirBytesPerSec;
    if (![cirBytesPerSec, refill, tcAfter, teAfter, cbsFillSeconds].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { cirBytesPerSec, refillBytes: refill, tcBefore: tc, teBefore: color === "green" ? ebs.value : te, tcAfter, teAfter, cbsFillSeconds, green: color === "green" },
      display: {
        cirBytesPerSec: formatDecimal(cirBytesPerSec),
        refillBytes: formatDecimal(refill),
        tcAfter: formatDecimal(tcAfter),
        teAfter: formatDecimal(teAfter),
        cbsFillSeconds: formatDecimal(cbsFillSeconds),
        packetColor: color
      }
    };
  }
  return { calculate };
});
