"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_NrThroughput = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const R_MAX = 948 / 1024;
  const NPRB = {
    FR1: {
      15: { 5: 25, 10: 52, 15: 79, 20: 106, 25: 133, 30: 160, 40: 216, 50: 270 },
      30: { 5: 11, 10: 24, 15: 38, 20: 51, 25: 65, 30: 78, 40: 106, 50: 133, 60: 162, 70: 189, 80: 217, 90: 245, 100: 273 },
      60: { 10: 11, 15: 18, 20: 24, 25: 31, 30: 38, 40: 51, 50: 65, 60: 79, 70: 93, 80: 107, 90: 121, 100: 135 }
    },
    FR2: {
      60: { 50: 66, 100: 132, 200: 264 },
      120: { 50: 32, 100: 66, 200: 132, 400: 264 }
    }
  };
  const QAM = { qpsk: 2, "16qam": 4, "64qam": 6, "256qam": 8 };
  const SCALE = { "1": 1, "0.8": 0.8, "0.75": 0.75, "0.4": 0.4 };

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
  function muOf(scs) {
    return { 15: 0, 30: 1, 60: 2, 120: 3 }[scs];
  }
  function defaultOh(fr, direction) {
    if (fr === "FR1") return direction === "dl" ? 0.14 : 0.08;
    return direction === "dl" ? 0.18 : 0.10;
  }
  function peakMbps(layers, qm, scale, nPrb, mu, oh) {
    const ts = 1e-3 / (14 * Math.pow(2, mu));
    return 1e-6 * layers * qm * scale * R_MAX * (nPrb * 12 / ts) * (1 - oh);
  }

  function calculate(input) {
    const fr = String((input && input.fr) || "").toUpperCase();
    if (fr !== "FR1" && fr !== "FR2") return fail("bad-fr");
    const scs = readInt(input && input.scsKhz, 15, 120, "bad-scs");
    if (!scs.ok) return scs;
    if (muOf(scs.value) == null) return fail("bad-scs");
    if (fr === "FR1" && scs.value === 120) return fail("fr-scs");
    if (fr === "FR2" && (scs.value === 15 || scs.value === 30)) return fail("fr-scs");
    const bw = readNumber(input && input.bandwidthMhz);
    if (!bw.ok) return bw;
    const table = NPRB[fr][scs.value];
    if (!table || table[bw.value] == null) return fail("bad-bw");
    const nPrb = table[bw.value];
    const layers = readInt(input && input.layers, 1, 8, "layer-range");
    if (!layers.ok) return layers;
    const qm = QAM[String((input && input.modulation) || "").toLowerCase()];
    if (!qm) return fail("bad-mod");
    const scale = SCALE[String(input && input.scaling)];
    if (scale == null) return fail("bad-scale");
    const ca = readInt(input && input.caCount, 1, 16, "ca-range");
    if (!ca.ok) return ca;
    const duplex = String((input && input.duplex) || "").toLowerCase();
    if (duplex !== "fdd" && duplex !== "tdd") return fail("bad-duplex");
    let dlShare = 1;
    let ulShare = 1;
    if (duplex === "tdd") {
      const dl = readNumber(input && input.tddDlPercent);
      if (!dl.ok) return dl;
      if (!(dl.value > 0) || dl.value >= 100) return fail("tdd-range");
      dlShare = dl.value / 100;
      ulShare = 1 - dlShare;
    }
    const ohDlIn = input && input.ohDl;
    const ohUlIn = input && input.ohUl;
    let ohDl = defaultOh(fr, "dl");
    let ohUl = defaultOh(fr, "ul");
    if (ohDlIn != null && String(ohDlIn).trim() !== "") {
      const n = readNumber(ohDlIn);
      if (!n.ok) return n;
      if (n.value < 0 || n.value >= 1) return fail("oh-range");
      ohDl = n.value;
    }
    if (ohUlIn != null && String(ohUlIn).trim() !== "") {
      const n = readNumber(ohUlIn);
      if (!n.ok) return n;
      if (n.value < 0 || n.value >= 1) return fail("oh-range");
      ohUl = n.value;
    }
    const mu = muOf(scs.value);
    const peakDl = peakMbps(layers.value, qm, scale, nPrb, mu, ohDl) * ca.value;
    const peakUl = peakMbps(layers.value, qm, scale, nPrb, mu, ohUl) * ca.value;
    if (!Number.isFinite(peakDl) || !Number.isFinite(peakUl)) return fail("overflow");
    const netDl = peakDl * dlShare;
    const netUl = peakUl * ulShare;
    let verdict = "pass";
    if (layers.value >= 8 && qm === 8 && bw.value >= 100) verdict = "warn";
    if (ca.value > 8) verdict = "warn";
    return {
      ok: true,
      values: { nPrb, peakDlMbps: peakDl, peakUlMbps: peakUl, netDlMbps: netDl, netUlMbps: netUl, ohDl, ohUl, mu },
      display: {
        nPrb: String(nPrb),
        peakDlMbps: trim(peakDl, 2),
        peakUlMbps: trim(peakUl, 2),
        peakDlGbps: trim(peakDl / 1000, 3),
        peakUlGbps: trim(peakUl / 1000, 3),
        netDlMbps: trim(netDl, 2),
        netUlMbps: trim(netUl, 2),
        ohDl: trim(ohDl, 2),
        ohUl: trim(ohUl, 2),
        verdict
      },
      rows: [
        ["NPRB", String(nPrb)],
        ["mu", String(mu)],
        ["Rmax", "948/1024"],
        ["OH DL", trim(ohDl, 2)],
        ["OH UL", trim(ohUl, 2)],
        ["Peak DL Mbps", trim(peakDl, 2)],
        ["Peak UL Mbps", trim(peakUl, 2)],
        ["Net DL Mbps", trim(netDl, 2)],
        ["Net UL Mbps", trim(netUl, 2)]
      ]
    };
  }

  return { calculate, NPRB, R_MAX };
});
