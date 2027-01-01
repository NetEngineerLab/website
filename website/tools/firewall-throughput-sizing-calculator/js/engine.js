"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_FirewallSizing = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  // IEEE 802.3 Layer-1 overhead used here: 7 B preamble + 1 B SFD + 12 B inter-frame gap = 20 B.
  const L1_OVERHEAD_BYTES = 20;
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
    const peak = readNumber(input && input.peakTrafficGbps);
    if (!peak.ok) return peak;
    if (!(peak.value > 0) || peak.value > 10000) return fail("peak-range");
    const packet = readInt(input && input.avgPacketSizeBytes, 64, 9216, "packet-range");
    if (!packet.ok) return packet;
    const sessions = readInt(input && input.concurrentSessions, 0, 1e12, "session-range");
    if (!sessions.ok) return sessions;
    const cps = readInt(input && input.newCps, 0, 1e9, "cps-range");
    if (!cps.ok) return cps;
    const headroom = readNumber(input && input.headroomPercent);
    if (!headroom.ok) return headroom;
    if (headroom.value < 0 || headroom.value > 200) return fail("headroom-range");
    const factor = 1 + headroom.value / 100;
    const wireBytes = packet.value + L1_OVERHEAD_BYTES;
    const packetRatePps = (peak.value * 1e9) / (wireBytes * 8);
    if (!(packetRatePps > 0) || !Number.isFinite(packetRatePps)) return fail("overflow");
    const requiredThroughputGbps = peak.value * factor;
    const requiredPacketRatePps = packetRatePps * factor;
    const requiredSessions = sessions.value * factor;
    const requiredCps = cps.value * factor;
    if (![requiredThroughputGbps, requiredPacketRatePps, requiredSessions, requiredCps].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: {
        l1OverheadBytes: L1_OVERHEAD_BYTES,
        wireBytes,
        packetRatePps,
        packetRateKpps: packetRatePps / 1000,
        packetRateMpps: packetRatePps / 1e6,
        requiredThroughputGbps,
        requiredPacketRatePps,
        requiredPacketRateMpps: requiredPacketRatePps / 1e6,
        requiredSessions,
        requiredCps
      },
      display: {
        requiredThroughputGbps: formatDecimal(requiredThroughputGbps),
        packetRateMpps: formatDecimal(packetRatePps / 1e6),
        packetRateKpps: formatDecimal(packetRatePps / 1000),
        requiredPacketRateMpps: formatDecimal(requiredPacketRatePps / 1e6),
        requiredSessions: formatDecimal(requiredSessions),
        requiredCps: formatDecimal(requiredCps)
      }
    };
  }
  return { L1_OVERHEAD_BYTES, calculate };
});
