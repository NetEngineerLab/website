"use strict";
const fs = require("fs");
const path = require("path");
const site = path.join(__dirname, "../..", "website/tools");

const tests = {
  "isis-metric-calculator": `"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function reference(hops) { return hops.reduce((sum, item) => sum + item, 0); }
const normal = engine.calculate({ metricStyle: "narrow", hopMetrics: "10, 10, 20" });
assert.equal(normal.ok, true);
assert.equal(normal.values.pathMetric, reference([10, 10, 20]));
assert.equal(normal.values.hopCount, 3);
assert.equal(normal.values.maxPath, 1023);
assert.equal(normal.values.remaining, 1023 - 40);
const wide = engine.calculate({ metricStyle: "wide", hopMetrics: "100, 200" });
assert.equal(wide.ok, true);
assert.equal(wide.values.pathMetric, 300);
assert.equal(wide.values.maxInterface, 16777214);
assert.notStrictEqual(wide.values.pathMetric, normal.values.pathMetric);
assert.equal(engine.calculate({ metricStyle: "narrow", hopMetrics: "64" }).ok, false);
assert.equal(engine.calculate({ metricStyle: "narrow", hopMetrics: "" }).ok, false);
assert.equal(engine.calculate({ metricStyle: "wide", hopMetrics: "16777215" }).ok, false);
assert.equal(engine.calculate({ metricStyle: "other", hopMetrics: "10" }).ok, false);
const boundary = engine.calculate({ metricStyle: "narrow", hopMetrics: "63" });
assert.equal(boundary.ok, true);
assert.equal(boundary.values.pathMetric, 63);
console.log("isis-metric-calculator engine tests PASS");
`,
  "satellite-propagation-delay-calculator": `"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
function reference(altitudeKm, elevationDeg, processingMs) {
  const Re = 6378.137;
  const c = 299792.458;
  const elev = elevationDeg * Math.PI / 180;
  const sinEl = Math.sin(elev);
  const slant = Math.sqrt(Re * Re * sinEl * sinEl + 2 * Re * altitudeKm + altitudeKm * altitudeKm) - Re * sinEl;
  const oneWayMs = slant / c * 1000;
  return { slantRangeKm: slant, oneWayMs, roundTripMs: oneWayMs * 2, totalRttMs: oneWayMs * 2 + processingMs };
}
const input = { altitudeKm: 35786, elevationDeg: 30, processingMs: 0 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
const expected = reference(35786, 30, 0);
for (const [key, value] of Object.entries(expected)) close(result.values[key], value, key);
const changed = engine.calculate({ altitudeKm: 550, elevationDeg: 45, processingMs: 20 });
assert.equal(changed.ok, true);
assert.ok(changed.values.oneWayMs < result.values.oneWayMs);
close(changed.values.totalRttMs, reference(550, 45, 20).totalRttMs, "leo");
const overhead = engine.calculate({ altitudeKm: 35786, elevationDeg: 90, processingMs: 0 });
assert.equal(overhead.ok, true);
close(overhead.values.slantRangeKm, 35786, "overhead");
assert.equal(engine.calculate({ altitudeKm: 0, elevationDeg: 30, processingMs: 0 }).ok, false);
assert.equal(engine.calculate({ altitudeKm: 35786, elevationDeg: 91, processingMs: 0 }).ok, false);
assert.equal(engine.calculate({ altitudeKm: 35786, elevationDeg: 30, processingMs: -1 }).ok, false);
assert.equal(engine.calculate({ altitudeKm: "", elevationDeg: 30, processingMs: 0 }).ok, false);
console.log("satellite-propagation-delay-calculator engine tests PASS");
`,
  "satellite-doppler-shift-calculator": `"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
function reference(carrierMHz, radialSpeedKmS, sense) {
  const c = 299792458;
  const carrierHz = carrierMHz * 1e6;
  const shiftHz = carrierHz * (radialSpeedKmS * 1000) / c;
  const signedHz = sense === "approaching" ? shiftHz : -shiftHz;
  return { shiftHz, signedHz, rxHz: carrierHz + signedHz, shiftPpm: shiftHz / carrierHz * 1e6 };
}
const result = engine.calculate({ carrierMHz: 2000, radialSpeedKmS: 7.5, sense: "approaching" });
assert.equal(result.ok, true);
const expected = reference(2000, 7.5, "approaching");
for (const [key, value] of Object.entries(expected)) close(result.values[key], value, key);
const receding = engine.calculate({ carrierMHz: 2000, radialSpeedKmS: 7.5, sense: "receding" });
assert.equal(receding.ok, true);
close(receding.values.signedHz, -expected.shiftHz, "receding");
assert.ok(receding.values.rxHz < 2000e6);
assert.equal(engine.calculate({ carrierMHz: 0, radialSpeedKmS: 7.5, sense: "approaching" }).ok, false);
assert.equal(engine.calculate({ carrierMHz: 2000, radialSpeedKmS: -1, sense: "approaching" }).ok, false);
assert.equal(engine.calculate({ carrierMHz: 2000, radialSpeedKmS: 7.5, sense: "sideways" }).ok, false);
const zero = engine.calculate({ carrierMHz: 2000, radialSpeedKmS: 0, sense: "approaching" });
assert.equal(zero.ok, true);
assert.equal(zero.values.shiftHz, 0);
console.log("satellite-doppler-shift-calculator engine tests PASS");
`,
  "itu-e-model-mos-calculator": `"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
function idd(ta) {
  if (ta <= 100) return 0;
  const x = Math.log(ta / 100) / Math.log(2);
  return 25 * (Math.pow(1 + Math.pow(x, 6), 1 / 6) - 3 * Math.pow(1 + Math.pow(x / 3, 6), 1 / 6) + 2);
}
function mos(r) {
  if (r < 0) return 1;
  if (r > 100) return 4.5;
  return 1 + 0.035 * r + r * (r - 60) * (100 - r) * 7e-6;
}
const input = { oneWayDelayMs: 150, packetLossPercent: 0, burstRatio: 1, advantageFactor: 0, codec: "g711-plc" };
const result = engine.calculate(input);
assert.equal(result.ok, true);
const delay = idd(150);
const r = 93.2 - delay;
close(result.values.delayImpairment, delay, "idd");
close(result.values.equipmentImpairment, 0, "ie");
close(result.values.rFactor, r, "r");
close(result.values.mos, mos(r), "mos");
assert.equal(result.display.qualityGrade, "good");
const short = engine.calculate({ ...input, oneWayDelayMs: 80 });
assert.equal(short.ok, true);
assert.equal(short.values.delayImpairment, 0);
assert.equal(short.values.rFactor, 93.2);
const lossy = engine.calculate({ ...input, packetLossPercent: 1, codec: "g729a" });
assert.equal(lossy.ok, true);
assert.ok(lossy.values.mos < result.values.mos);
assert.equal(engine.calculate({ ...input, oneWayDelayMs: -1 }).ok, false);
assert.equal(engine.calculate({ ...input, packetLossPercent: 21 }).ok, false);
assert.equal(engine.calculate({ ...input, burstRatio: 0.5 }).ok, false);
assert.equal(engine.calculate({ ...input, codec: "other" }).ok, false);
assert.equal(engine.calculate({ ...input, oneWayDelayMs: "" }).ok, false);
console.log("itu-e-model-mos-calculator engine tests PASS");
`,
  "rfc2697-srtcm-policer-calculator": `"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
const input = { cirMbps: 8, cbsBytes: 2000, ebsBytes: 2000, packetBytes: 1500, idleSeconds: 0 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
assert.equal(result.display.packetColor, "green");
close(result.values.cirBytesPerSec, 8e6 / 8, "cir");
assert.equal(result.values.tcAfter, 500);
assert.equal(result.values.teAfter, 2000);
close(result.values.cbsFillSeconds, 2000 / (8e6 / 8), "fill");
const yellow = engine.calculate({ ...input, cbsBytes: 1000, packetBytes: 1500 });
assert.equal(yellow.ok, true);
assert.equal(yellow.display.packetColor, "yellow");
assert.equal(yellow.values.tcAfter, 1000);
assert.equal(yellow.values.teAfter, 500);
const red = engine.calculate({ ...input, packetBytes: 4500 });
assert.equal(red.ok, true);
assert.equal(red.display.packetColor, "red");
assert.equal(engine.calculate({ ...input, cirMbps: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, cbsBytes: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, packetBytes: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, idleSeconds: -1 }).ok, false);
assert.equal(engine.calculate({ ...input, packetBytes: 1500.5 }).ok, false);
console.log("rfc2697-srtcm-policer-calculator engine tests PASS");
`,
  "roce-pfc-headroom-calculator": `"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= Math.max(1, Math.abs(expected)) * 1e-9, label + " " + actual + " != " + expected);
}
function reference(lengthM, velocity, linkGbps, processingUs, mtu) {
  const oneWay = lengthM / (299792458 * velocity);
  const reaction = 2 * oneWay + processingUs * 1e-6;
  const inflight = linkGbps * 1e9 * reaction / 8;
  return { oneWayUs: oneWay * 1e6, reactionUs: reaction * 1e6, inflightBytes: inflight, headroomBytes: inflight + mtu, headroomKiB: (inflight + mtu) / 1024 };
}
const input = { cableLengthM: 100, velocityFactor: 0.67, linkGbps: 25, processingUs: 1, mtuBytes: 9000 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
const expected = reference(100, 0.67, 25, 1, 9000);
for (const [key, value] of Object.entries(expected)) close(result.values[key], value, key);
const faster = engine.calculate({ ...input, linkGbps: 100 });
assert.equal(faster.ok, true);
assert.ok(faster.values.headroomBytes > result.values.headroomBytes);
assert.equal(engine.calculate({ ...input, cableLengthM: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, velocityFactor: 0.4 }).ok, false);
assert.equal(engine.calculate({ ...input, linkGbps: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, processingUs: -1 }).ok, false);
assert.equal(engine.calculate({ ...input, mtuBytes: 32 }).ok, false);
console.log("roce-pfc-headroom-calculator engine tests PASS");
`,
  "qos-queue-bandwidth-allocator": `"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
const input = { linkMbps: 1000, weight1: 40, weight2: 30, weight3: 20, weight4: 10 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
assert.equal(result.values.weightSum, 100);
assert.equal(result.values.queue1Mbps, 400);
assert.equal(result.values.queue2Mbps, 300);
assert.equal(result.values.queue3Mbps, 200);
assert.equal(result.values.queue4Mbps, 100);
assert.equal(result.values.queue1Mbps + result.values.queue2Mbps + result.values.queue3Mbps + result.values.queue4Mbps, 1000);
const changed = engine.calculate({ ...input, weight1: 80, weight2: 60, weight3: 40, weight4: 20 });
assert.equal(changed.values.queue1Mbps, 400);
const zero = engine.calculate({ ...input, weight4: 0 });
assert.equal(zero.ok, true);
assert.equal(zero.values.queue4Mbps, 0);
assert.equal(engine.calculate({ ...input, linkMbps: 0 }).ok, false);
assert.equal(engine.calculate({ linkMbps: 1000, weight1: 0, weight2: 0, weight3: 0, weight4: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, weight1: -1 }).ok, false);
console.log("qos-queue-bandwidth-allocator engine tests PASS");
`,
  "erlang-b-blocking-calculator": `"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= 1e-12, label + " " + actual + " != " + expected);
}
function erlangB(circuits, offered) {
  let blocking = 1;
  for (let n = 1; n <= circuits; n += 1) blocking = offered * blocking / (n + offered * blocking);
  return blocking;
}
const result = engine.calculate({ circuits: 10, offeredErlang: 5 });
assert.equal(result.ok, true);
const blocking = erlangB(10, 5);
close(result.values.blocking, blocking, "blocking");
close(result.values.gosPercent, blocking * 100, "gos");
close(result.values.carriedErlang, 5 * (1 - blocking), "carried");
close(result.values.lostErlang, 5 * blocking, "lost");
assert.ok(blocking > 0.018 && blocking < 0.019);
const changed = engine.calculate({ circuits: 20, offeredErlang: 5 });
assert.equal(changed.ok, true);
assert.ok(changed.values.blocking < result.values.blocking);
assert.equal(engine.calculate({ circuits: 0, offeredErlang: 5 }).ok, false);
assert.equal(engine.calculate({ circuits: 10, offeredErlang: 0 }).ok, false);
assert.equal(engine.calculate({ circuits: 10.5, offeredErlang: 5 }).ok, false);
assert.equal(engine.calculate({ circuits: 10, offeredErlang: "" }).ok, false);
console.log("erlang-b-blocking-calculator engine tests PASS");
`,
  "voip-delay-budget-calculator": `"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
const input = { codecMs: 5, frameMs: 10, framesPerPacket: 2, networkMs: 40, jitterMs: 20, otherMs: 5 };
const result = engine.calculate(input);
assert.equal(result.ok, true);
assert.equal(result.values.packetizationMs, 20);
assert.equal(result.values.mouthToEarMs, 90);
assert.equal(result.values.margin150, 60);
assert.equal(result.values.margin400, 310);
assert.equal(result.display.delayGrade, "preferred");
const acceptable = engine.calculate({ ...input, networkMs: 120 });
assert.equal(acceptable.display.delayGrade, "acceptable");
const over = engine.calculate({ ...input, networkMs: 400 });
assert.equal(over.display.delayGrade, "above-limit");
assert.equal(engine.calculate({ ...input, frameMs: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, framesPerPacket: 0 }).ok, false);
assert.equal(engine.calculate({ ...input, codecMs: -1 }).ok, false);
assert.equal(engine.calculate({ ...input, networkMs: "" }).ok, false);
console.log("voip-delay-budget-calculator engine tests PASS");
`,
  "nyquist-symbol-rate-calculator": `"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
const result = engine.calculate({ bandwidthHz: 1000000, levels: 16 });
assert.equal(result.ok, true);
assert.equal(result.values.bitsPerSymbol, 4);
assert.equal(result.values.maxBaud, 2000000);
assert.equal(result.values.maxBitRate, 8000000);
assert.equal(result.values.binaryLimit, 2000000);
const binary = engine.calculate({ bandwidthHz: 1000000, levels: 2 });
assert.equal(binary.values.maxBitRate, 2000000);
assert.equal(engine.calculate({ bandwidthHz: 0, levels: 16 }).ok, false);
assert.equal(engine.calculate({ bandwidthHz: 1000000, levels: 15 }).ok, false);
assert.equal(engine.calculate({ bandwidthHz: 1000000, levels: 1 }).ok, false);
assert.equal(engine.calculate({ bandwidthHz: "", levels: 16 }).ok, false);
const boundary = engine.calculate({ bandwidthHz: 1, levels: 2 });
assert.equal(boundary.ok, true);
assert.equal(boundary.values.maxBitRate, 2);
console.log("nyquist-symbol-rate-calculator engine tests PASS");
`
};

for (const [id, source] of Object.entries(tests)) {
  const dir = path.join(site, id, "docs");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "engine-test.js"), source);
}
console.log("Wrote " + Object.keys(tests).length + " engine tests");
