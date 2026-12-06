#!/usr/bin/env node
"use strict";

const assert = require("assert/strict");
const fs = require("fs");
const path = require("path");
const handoff = require("../website/assets/js/tool-handoff.js");
const workspace = require("../website/assets/js/result-workspace.js");
const poe = require("../website/tools/poe-power-budget-calculator/js/engine.js");
const { stableFileHash } = require("./stable-text-hash");

const locales = ["zh", "es", "id", "pt-BR"];
const paramKeys = Object.keys(handoff.STRINGS.en.params);
const toolKeys = Object.keys(handoff.STRINGS.en.tools);

for (const locale of locales) {
  const copy = handoff.STRINGS[locale];
  for (const key of ["title", "lead", "imported", "prefilled", "dismiss", "join"]) {
    assert.equal(typeof copy[key], "string", locale + " " + key);
    assert.ok(copy[key].trim(), locale + " " + key);
    if (handoff.STRINGS.en[key].length > 8) assert.notEqual(copy[key], handoff.STRINGS.en[key], locale + " still English for " + key);
  }
  assert.deepEqual(Object.keys(copy.tools), toolKeys, locale + " tools");
  assert.deepEqual(Object.keys(copy.params), paramKeys, locale + " params");
  for (const key of toolKeys.concat(paramKeys)) {
    const value = copy.tools[key] || copy.params[key];
    assert.ok(value && value.trim(), locale + " " + key);
    const english = handoff.STRINGS.en.tools[key] || handoff.STRINGS.en.params[key];
    if (english.length > 8) assert.notEqual(value, english, locale + " still English for " + key);
  }
}
assert.match(handoff.STRINGS.zh.title, /\p{Script=Han}/u);
assert.match(handoff.STRINGS.zh.imported, /导入/);
assert.match(handoff.STRINGS.es.lead, /siguiente calculadora/i);
assert.match(handoff.STRINGS.id.lead, /kalkulator berikutnya/i);
assert.match(handoff.STRINGS["pt-BR"].lead, /próxima calculadora/i);
assert.equal(handoff.STRINGS.es.tools["onu-rx-power"].includes("ONU"), true);
assert.doesNotMatch(handoff.STRINGS.zh.params.distance, /fiber distance/i);
assert.doesNotMatch(handoff.STRINGS.id.params.measuredRx, /estimated receive/i);

assert.equal(handoff.localeId({ documentElement: { lang: "pt-BR", getAttribute() { return null; } } }), "pt-BR");
assert.equal(handoff.localeId({ documentElement: { lang: "es-MX", getAttribute() { return null; } } }), "es");
assert.equal(handoff.localeId({ documentElement: { lang: "id", getAttribute() { return null; } } }), "id");
assert.equal(handoff.toolUrl("onu-rx-power", "en"), "/tools/onu-rx-power/");
assert.equal(handoff.toolUrl("onu-rx-power", "zh"), "/tools/onu-rx-power/zh/");
assert.equal(handoff.toolUrl("onu-rx-power", "pt-BR"), "/tools/onu-rx-power/pt-br/");

const splitter = {
  distance: "12.4", wavelength: "custom", attenuation: "0.28",
  splitter1: "10.5", splitter2: "7.2", splitter3: "3.7", otherLoss: "0.4",
  spliceCount: "2", spliceLoss: "0.05", connectorCount: "2", connectorLoss: "0.2",
  txPower: "4.5", txMaxPower: "6.5", rxSensitivity: "-29", rxOverload: "-7",
  margin: "2.5", aging: "0.4", temperature: "0.1", maintenance: "0", protection: "0",
  opticalPenalty: "1.2"
};
const toOnu = handoff.project("pon-splitter-loss", "onu-rx-power", splitter);
assert.equal(toOnu.fields.measuredRx, "-21.27");
assert.equal(toOnu.fields.otherLoss, "4.1");
assert.equal(toOnu.fields.splitter1, "10.5");
assert.equal(toOnu.fields.splitter2, "7.2");
assert.equal(toOnu.fields.splitter3, undefined);
assert.equal(toOnu.fields.wavelength, "custom");
assert.equal(toOnu.fields.distance, "12.4");
assert.equal(toOnu.fields.attenuation, "0.28");
assert.equal(toOnu.fields.txPower, "4.5");

const toBudget = handoff.project("pon-splitter-loss", "optical-power-budget", splitter);
assert.equal(toBudget.fields.wavelength, undefined);
assert.equal(toBudget.fields.attenuation, "0.28");
assert.equal(toBudget.fields.splitter2, "7.0");
assert.equal(toBudget.fields.splitter3, "3.5");
assert.equal(toBudget.fields.otherLoss, "0.4");
assert.equal(toBudget.fields.engineeringMargin, "3");
assert.equal(toBudget.fields.opticalPenalty, "1.2");
assert.equal(toBudget.fields.txMaxPower, "6.5");
assert.equal(handoff.snap("3.7", handoff.OPTIONS["optical-power-budget"].splitter1), "3.5");
assert.equal(handoff.snap("7.2", handoff.OPTIONS["optical-power-budget"].splitter2), "7.0");
assert.equal(handoff.snap("3.5", handoff.OPTIONS["onu-rx-power"].splitter1), "3.7");

const fiber = {
  distance: "18.75", wavelength: "1310", attenuation: "0.35",
  splitter1: "7.2", splitter2: "0", otherLoss: "0.15",
  spliceCount: "5", spliceLoss: "0.08", connectorCount: "3", connectorLoss: "0.25",
  engineeringMargin: "2.5", txPower: "2", rxThreshold: "-28"
};
const fiberBudget = handoff.project("fiber-loss", "optical-power-budget", fiber);
assert.equal(fiberBudget.fields.distance, "18.75");
assert.equal(fiberBudget.fields.wavelength, "1310");
assert.equal(fiberBudget.fields.attenuation, "0.35");
assert.equal(fiberBudget.fields.splitter1, "7.0");
assert.equal(fiberBudget.fields.rxSensitivity, "-28");
assert.equal(fiberBudget.fields.engineeringMargin, "2.5");
const latency = handoff.project("fiber-loss", "fiber-latency-calculator", fiber);
assert.deepEqual(latency.fields, { distance: "18.75", distanceUnit: "km", groupIndexPreset: "1.4677", groupIndex: "1.4677" });
const generic = handoff.project("fiber-loss", "fiber-latency-calculator", Object.assign({}, fiber, { wavelength: "1490" }));
assert.equal(generic.fields.groupIndex, undefined);
assert.equal(generic.fields.distanceUnit, "km");

const optical = {
  distance: "9.5", wavelength: "1550", attenuation: "0.20",
  splitter1: "3.5", splitter2: "0", splitter3: "7.0", otherLoss: "0.25",
  spliceCount: "1", spliceLoss: "0.1", connectorCount: "1", connectorLoss: "0.5",
  txPower: "2.5", txMaxPower: "6", rxSensitivity: "-27", rxOverload: "-8",
  opticalPenalty: "0.5", engineeringMargin: "2"
};
const opticalOnu = handoff.project("optical-power-budget", "onu-rx-power", optical);
assert.equal(opticalOnu.fields.splitter1, "3.7");
assert.equal(opticalOnu.fields.otherLoss, "7.25");
assert.equal(opticalOnu.fields.measuredRx, "-10.75");
assert.equal(opticalOnu.fields.wavelength, "1550");
const opticalDistance = handoff.project("optical-power-budget", "pon-distance", optical);
assert.equal(opticalDistance.fields.distance, undefined);
assert.equal(opticalDistance.fields.plannedDistance, "9.5");
assert.equal(opticalDistance.fields.margin, "2");
assert.equal(opticalDistance.fields.otherLoss, "7.25");
assert.equal(opticalDistance.fields.splitter1, "3.7");
assert.ok(opticalDistance.highlights.some((item) => item.key === "plannedDistance" && item.text === "9.5 km"));

const poeInput = { deviceWatts: "15.5", deviceCount: "8", cableLoss: "10", headroom: "20", standard: "at", switchBudget: "370", switchPorts: "24" };
const drop = handoff.project("poe-power-budget-calculator", "poe-voltage-drop-calculator", poeInput);
assert.deepEqual(drop.fields, { loadW: "15.5", standard: "802.3at" });
const required = poe.calculate({ switchBudget: 370, switchPorts: 24, deviceCount: 8, deviceWatts: 15.5, cableLossPercent: 10, headroomPercent: 20, standard: "at" }).requiredBudget;
const ups = handoff.project("poe-power-budget-calculator", "ups-capacity-battery-runtime-calculator", poeInput);
assert.equal(ups.fields.loadKW, handoff.fmt(required / 1000, 4));
assert.equal(ups.fields.loadKW, "0.1653");

const cooling = { itKW: "12.5" };
assert.deepEqual(handoff.project("data-center-cooling-load-calculator", "network-rack-power-cooling-calculator", cooling).fields, { loadW: "12500", qty: "1", util: "100" });
assert.deepEqual(handoff.project("data-center-cooling-load-calculator", "ups-capacity-battery-runtime-calculator", cooling).fields, { loadKW: "12.5" });

const cameraPlan = { resolution: "8", encoding: "h265", fps: "15", count: "64", days: "30", duty: "100", raid: "raid6", driveTb: "16" };
const toRaid = handoff.project("ip-camera-network-planner", "raid-storage-capacity-calculator", cameraPlan);
assert.equal(toRaid.fields.calcMode, "reverse");
assert.equal(toRaid.fields.cameraCount, "64");
assert.equal(toRaid.fields.bitrateMbps, "2.88");
assert.equal(toRaid.fields.retentionDays, "30");
assert.equal(toRaid.fields.dutyHours, "24");
assert.equal(toRaid.fields.raidLevel, "raid6");
assert.equal(toRaid.fields.driveCapacity, "16");
assert.equal(toRaid.fields.capacityUnit, "tb");
const raidShelf = { driveCount: "12", hotSpares: "1", driveType: "sata-7200", cameraCount: "64", retentionDays: "30", dutyHours: "24", driveCapacity: "16", raidLevel: "raid6" };
assert.equal(handoff.project("raid-storage-capacity-calculator", "ups-capacity-battery-runtime-calculator", raidShelf).fields.loadKW, "0.104");
assert.deepEqual(handoff.project("raid-storage-capacity-calculator", "network-rack-power-cooling-calculator", raidShelf).fields, { loadW: "8", qty: "13", util: "100" });
assert.equal(handoff.project("raid-storage-capacity-calculator", "ip-camera-network-planner", raidShelf).fields.raid, "raid6");

assert.equal(handoff.CHAINS.length, 40);
const battery = {
  loadMode: "current", loadCurrentA: "50", equipmentCurrentA: "80",
  floatCellV: "2.23", nominalCellV: "2", seriesCells: "24", loadMarginPct: "15"
};
assert.equal(handoff.project("48v-battery-runtime", "telecom-rectifier-dc-power-sizing", battery).fields.dcVoltage, "53.52");
assert.equal(handoff.project("48v-battery-runtime", "telecom-rectifier-dc-power-sizing", battery).fields.loadA, "50");
assert.equal(handoff.project("48v-battery-runtime", "telecom-rectifier-dc-power-sizing", battery).fields.headroom, "15");
assert.equal(handoff.project("48v-battery-runtime", "telecom-rectifier-dc-power-sizing", Object.assign({}, battery, { loadMode: "equipment" })).fields.loadA, "80");
const rectifier = {
  dcVoltage: "53.5", loadA: "180", chargeA: "60", eff: "94", acV: "230", pf: "0.95", phase: "3p",
  headroom: "15", growthPct: "15", conservativePct: "10", ambientTempC: "25", altitudeM: "0"
};
const rectifierBreaker = handoff.project("telecom-rectifier-dc-power-sizing", "telecom-ac-dc-breaker-sizing", rectifier);
assert.equal(rectifierBreaker.fields.loadKW, "12.84");
assert.equal(rectifierBreaker.fields.dcA, "240");
assert.equal(rectifierBreaker.fields.dcV, "53.5");
assert.equal(rectifierBreaker.fields.eff, "94");
assert.equal(rectifierBreaker.fields.phase, "3p");
assert.equal(rectifierBreaker.fields.head, "15");
assert.equal(rectifierBreaker.fields.dcHead, "15");
assert.equal(rectifierBreaker.fields.growthPct, "15");
assert.equal(rectifierBreaker.fields.acV, "230");
const breaker = { dcV: "53.5", dcA: "80", lengthM: "0", areaMm2: "0" };
assert.deepEqual(handoff.project("telecom-ac-dc-breaker-sizing", "dc-feeder-voltage-drop-calculator", breaker).fields, { voltage: "53.5", current: "80" });
assert.deepEqual(handoff.project("telecom-ac-dc-breaker-sizing", "dc-feeder-voltage-drop-calculator", Object.assign({}, breaker, { lengthM: "60", areaMm2: "25" })).fields, { voltage: "53.5", current: "80", length: "60", lengthUnit: "m", area: "25", areaUnit: "mm2" });
const subnet = { ipv4PrefixMode: "cidr", ipv4Prefix: "24", ipv4Mask: "255.255.255.0" };
assert.equal(handoff.project("subnet-calculator", "vlan-ip-capacity-planner", subnet).fields.maxHosts, "254");
assert.equal(handoff.project("subnet-calculator", "vlan-ip-capacity-planner", { ipv4PrefixMode: "mask", ipv4Mask: "255.255.255.0" }).fields.maxHosts, "254");
assert.equal(handoff.project("subnet-calculator", "vlan-ip-capacity-planner", { ipv4PrefixMode: "cidr", ipv4Prefix: "32" }).fields.maxHosts, undefined);
const vlan = { users: "180", perUser: "0.35", infra: "25", growth: "25", maxHosts: "200", vlanStart: "100" };
assert.equal(handoff.project("vlan-ip-capacity-planner", "switch-uplink-oversubscription-calculator", vlan).fields.ports, "335");
const wifi = {
  standard: "wifi6", band: "5", channelWidth: "80", spatialStreams: "2", radiosPerAp: "1",
  freqMHz: "5500", totalAreaM2: "5000", floors: "5", pathLossExponent: "2.7",
  apTxPowerDbm: "18", clientTxPowerDbm: "15", apAntennaGainDbi: "4", clientAntennaGainDbi: "0",
  apCableLossDb: "0", clientCableLossDb: "0", targetRssiClient: "-67", targetRssiAp: "-67",
  fadeMarginDb: "5", maxDesignRadiusM: "22", layoutEfficiencyPct: "65", overlapPct: "15",
  lightWalls: "1", lightWallLossDb: "3", mediumWalls: "0", mediumWallLossDb: "5",
  heavyWalls: "0", heavyWallLossDb: "10", floorPenetrations: "0", floorLossDb: "15",
  totalUsers: "300", activePct: "35", perActiveUserMbps: "5", maxAssociatedUsersPerAp: "45",
  protocolEfficiencyPct: "55", usableAirtimePct: "65", clientMixPct: "75", minimumApCount: "2",
  useCustomPhyRate: "0", customPhyRateMbps: "1000", available20MHzChannels: "12"
};
assert.equal(handoff.project("wifi-coverage-capacity-planner", "poe-power-budget-calculator", wifi).fields.deviceCount, "20");
assert.equal(handoff.project("wifi-coverage-capacity-planner", "poe-power-budget-calculator", wifi).fields.deviceWatts, undefined);
assert.equal(handoff.project("poe-voltage-drop-calculator", "ups-capacity-battery-runtime-calculator", { loadW: "15.5" }).fields.loadKW, "0.0155");
const dispersion = handoff.project("fiber-loss", "chromatic-dispersion-calculator", fiber);
assert.equal(dispersion.fields.lengthKm, "18.75");
assert.equal(dispersion.fields.wavelength, "1310");
assert.equal(dispersion.fields.attenuation, undefined);
assert.equal(handoff.project("fiber-loss", "chromatic-dispersion-calculator", Object.assign({}, fiber, { wavelength: "custom" })).fields.wavelength, undefined);
assert.equal(handoff.project("optical-power-budget", "chromatic-dispersion-calculator", optical).fields.lengthKm, "9.5");
assert.equal(handoff.project("optical-power-budget", "chromatic-dispersion-calculator", optical).fields.wavelength, "1550");
assert.deepEqual(handoff.project("chromatic-dispersion-calculator", "pmd-budget-calculator", { lengthKm: "80", wavelength: "1550" }).fields, { lengthKm: "80" });
assert.equal(handoff.project("switch-uplink-oversubscription-calculator", "acl-generator-validator", { ports: "48", portMbps: "1000" }), null);
const nasPlan = {
  socketCount: "1", cpuTdp: "65", moduleCount: "2", moduleCapacity: "16", ramUnit: "gb", slotCount: "4",
  channels: "2", transferRate: "3200", busWidth: "64", reservedRam: "0", vmCount: "0", vmMemory: "8",
  raidLevel: "raid5", driveCount: "4", hotSpares: "0", spanCount: "2", driveCapacity: "8", driveUnit: "tb",
  driveType: "sata-7200", fsPreset: "ext4", fsCustom: "5", zfsHeadroom: "0", moduleWatts: "3", driveWatts: "", boardWatts: "30"
};
assert.equal(handoff.project("server-hardware-planner", "ram-capacity-calculator", nasPlan).fields.capacityUnit, "gb");
assert.equal(handoff.project("server-hardware-planner", "ram-capacity-calculator", nasPlan).fields.moduleCount, "2");
assert.deepEqual(handoff.project("server-hardware-planner", "memory-bandwidth-calculator", nasPlan).fields, { channels: "2", transferRate: "3200", busWidth: "64" });
assert.equal(handoff.project("server-hardware-planner", "ram-latency-calculator", nasPlan).fields.dataRate, "3200");
assert.equal(handoff.project("server-hardware-planner", "raid-storage-capacity-calculator", nasPlan).fields.raidLevel, "raid5");
assert.equal(handoff.project("server-hardware-planner", "raid-storage-capacity-calculator", nasPlan).fields.capacityUnit, "tb");
assert.equal(handoff.project("server-hardware-planner", "ups-capacity-battery-runtime-calculator", nasPlan).fields.loadKW, "0.133");
assert.deepEqual(handoff.project("server-hardware-planner", "network-rack-power-cooling-calculator", nasPlan).fields, { loadW: "133", qty: "1", util: "100" });
assert.deepEqual(handoff.project("ram-capacity-calculator", "memory-bandwidth-calculator", { channels: "8" }).fields, { channels: "8" });
assert.equal(handoff.project("memory-bandwidth-calculator", "ram-latency-calculator", { transferRate: "5600" }).fields.dataRate, "5600");
assert.equal(handoff.project("ram-latency-calculator", "memory-bandwidth-calculator", { dataRate: "3200" }).fields.transferRate, "3200");
function sampleFor(chain) {
  if (chain.kind === "battery-rectifier") return battery;
  if (chain.kind === "rectifier-breaker") return rectifier;
  if (chain.kind === "breaker-feeder") return breaker;
  if (chain.kind === "subnet-vlan") return subnet;
  if (chain.kind === "vlan-switch") return vlan;
  if (chain.kind === "wifi-poe") return wifi;
  if (chain.kind === "drop-ups") return { loadW: "15.5" };
  if (chain.kind === "span-cd") return chain.from === "optical-power-budget" ? optical : fiber;
  if (chain.kind === "cd-pmd") return { lengthKm: "80", wavelength: "1550" };
  if (chain.kind.startsWith("cooling")) return cooling;
  if (chain.kind.startsWith("poe")) return poeInput;
  if (chain.from === "fiber-loss") return fiber;
  if (chain.from === "optical-power-budget") return optical;
  return splitter;
}
for (const chain of handoff.CHAINS) {
  const payload = handoff.project(chain.from, chain.to, sampleFor(chain));
  assert.ok(payload && payload.f.length, chain.from + " → " + chain.to);
  const url = handoff.handoffUrl("es", payload);
  assert.match(url, /^\/tools\/[^/]+\/es\/#nel-next=/);
  assert.equal(url.includes("?"), false);
  const decoded = handoff.decodeHandoff(url.slice(url.indexOf("#")));
  assert.equal(decoded.from, chain.from);
  assert.equal(decoded.to, chain.to);
  assert.deepEqual(decoded.fields, payload.fields);
  const share = workspace.encodeShare([["distance", "1", "value"]]);
  assert.equal(handoff.decodeHandoff("#" + share), null);
  assert.equal(workspace.decodeShare("#" + handoff.encodeHandoff(payload)), null);
  const combined = "#" + share + "&" + handoff.encodeHandoff(payload);
  assert.deepEqual(workspace.decodeShare(combined), [["distance", "1", "value"]]);
  assert.equal(handoff.decodeHandoff(combined).to, chain.to);
}

const root = path.resolve(__dirname, "..");
function optionValues(html, id) {
  const at = html.indexOf('id="' + id + '"');
  assert.ok(at >= 0, id);
  const selectAt = html.lastIndexOf("<select", at);
  const end = html.indexOf("</select>", at);
  const block = html.slice(selectAt, end);
  return [...block.matchAll(/value="([^"]*)"/g)].map((match) => match[1]);
}
for (const [slug, selects] of Object.entries(handoff.OPTIONS)) {
  if (slug === "poe-voltage-drop-calculator") continue;
  const html = fs.readFileSync(path.join(root, "website/tools", slug, "index.html"), "utf8");
  for (const [id, expected] of Object.entries(selects)) {
    assert.deepEqual(optionValues(html, id), expected, slug + " " + id);
  }
}

const linked = [];
for (const chain of handoff.CHAINS) {
  for (const slug of [chain.from, chain.to]) {
    for (const locale of ["", "zh", "es", "id", "pt-br"]) {
      const file = path.join(root, "website/tools", slug, locale, "index.html");
      if (!linked.includes(file)) linked.push(file);
    }
  }
}
const jsHash = stableFileHash(path.join(root, "website/assets/js/tool-handoff.js"), 12);
const cssHash = stableFileHash(path.join(root, "website/assets/css/tool-handoff.css"), 12);
for (const file of linked) {
  const text = fs.readFileSync(file, "utf8");
  assert.match(text, new RegExp("tool-handoff\\.js\\?v=" + jsHash), file);
  assert.match(text, new RegExp("tool-handoff\\.css\\?v=" + cssHash), file);
  const canonical = text.match(/<link rel="canonical" href="([^"]+)"/);
  assert.ok(canonical, file);
  assert.doesNotMatch(canonical[1], /[?#]/);
}
assert.equal(new Set(linked).size, 145);
const sampleSw = fs.readFileSync(path.join(root, "website/tools/pon-splitter-loss/sw.js"), "utf8");
assert.match(sampleSw, new RegExp("tool-handoff\\.js\\?v=" + jsHash));
assert.match(sampleSw, new RegExp("tool-handoff\\.css\\?v=" + cssHash));

assert.equal(handoff.quantizeNumber("-21.27", { min: "", max: "", step: "0.1" }), "-21.3");
assert.equal(handoff.quantizeNumber("-10.75", { min: "", max: "", step: "0.1" }), "-10.7");
assert.equal(handoff.quantizeNumber("4.1", { min: "0", max: "", step: "0.01" }), "4.1");
assert.equal(handoff.quantizeNumber("0.1653", { min: "", max: "", step: "any" }), "0.1653");

console.log("Tool handoff unit checks PASS: 5 locales, 40 chains, select catalogs, 145 pages.");
