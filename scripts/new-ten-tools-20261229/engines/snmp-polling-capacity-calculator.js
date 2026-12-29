"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_SnmpPoll = api;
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
    const devices = readInt(input && input.devices, 1, 1000000, "device-range");
    if (!devices.ok) return devices;
    const oids = readInt(input && input.oidsPerDevice, 1, 100000, "oid-range");
    if (!oids.ok) return oids;
    const interval = readNumber(input && input.pollIntervalSec);
    if (!interval.ok) return interval;
    if (!(interval.value > 0) || interval.value > 86400) return fail("interval-range");
    const requestBytes = readInt(input && input.requestBytes, 1, 65535, "pdu-range");
    if (!requestBytes.ok) return requestBytes;
    const responseBytes = readInt(input && input.responseBytes, 1, 65535, "pdu-range");
    if (!responseBytes.ok) return responseBytes;
    const operations = devices.value * oids.value;
    const pollsPerSec = operations / interval.value;
    const bytesPerCycle = operations * (requestBytes.value + responseBytes.value);
    const bitsPerSec = bytesPerCycle * 8 / interval.value;
    const mbps = bitsPerSec / 1e6;
    if (![pollsPerSec, bitsPerSec, mbps].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { operations, pollsPerSec, bytesPerCycle, bitsPerSec, mbps },
      display: {
        operations: String(operations),
        pollsPerSec: formatDecimal(pollsPerSec),
        bytesPerCycle: String(bytesPerCycle),
        bitsPerSec: formatDecimal(bitsPerSec),
        mbps: formatDecimal(mbps)
      }
    };
  }
  return { calculate };
});
