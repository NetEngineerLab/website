"use strict";

const path = require("path");
const root = path.resolve(__dirname, "../..");
const tools = path.join(root, "website/tools");

function load(slug, file = "js/engine.js") {
  return require(path.join(tools, slug, file));
}

const opb = load("optical-power-budget");
const splitter = load("pon-splitter-loss");
const onu = load("onu-rx-power");
const dns = load("dns-ttl-propagation-calculator");
const nr = load("5g-nr-throughput-calculator");
const link = load("5g-nr-link-budget-coverage-calculator");
const tilt = load("antenna-downtilt-coverage-calculator");
const bw = load("bandwidth-calculator");
const units = require(path.join(root, "website/data/bandwidth-units.js"));
const memBw = load("memory-bandwidth-calculator");
const ramLat = load("ram-latency-calculator");
const memCost = load("memory-cost-calculator");
const fw = load("firewall-throughput-sizing-calculator");
const nat = load("cloud-nat-port-capacity-calculator");
const wan = load("wan-failover-capacity-planner");
const vlan = load("vlan-ip-capacity-planner");
const dhcp = load("dhcp-scope-capacity-calculator");
const poe = load("poe-power-budget-calculator");
const cam = load("ip-camera-network-planner", "js/storage.js");
const fresnel = load("rf-fresnel-zone-fspl-calculator");
const rain = load("microwave-rain-fade-availability-calculator");
const syslog = load("syslog-eps-storage-calculator");
const netflow = load("netflow-ipfix-storage-calculator");
const snmp = load("snmp-polling-capacity-calculator");

const out = {};

out.opbDefault = opb.calculate({
  tx: 3, txMax: 7, sens: -30, over: -8, penalty: 1, d: 10, a: 0.3,
  sc: 6, sl: 0.1, cc: 4, cl: 0.3, s1: 10.5, s2: 10.5, s3: 0, other: 0, margin: 3
});
out.opbCase132 = opb.calculate({
  tx: 3, txMax: 7, sens: -30, over: -8, penalty: 1, d: 20, a: 0.3,
  sc: 8, sl: 0.1, cc: 6, cl: 0.3, s1: 17, s2: 0, s3: 0, other: 0, margin: 3
});
out.opbCaseCascade = opb.calculate({
  tx: 3, txMax: 7, sens: -30, over: -8, penalty: 1, d: 20, a: 0.3,
  sc: 8, sl: 0.1, cc: 6, cl: 0.3, s1: 7, s2: 10.5, s3: 0, other: 0, margin: 3
});
out.opbBplus = opb.calculate({
  tx: 1.5, txMax: 5, sens: -28, over: -8, penalty: 0.5, d: 20, a: 0.3,
  sc: 8, sl: 0.1, cc: 6, cl: 0.3, s1: 17, s2: 0, s3: 0, other: 0, margin: 3
});

out.splitterDefault = splitter.calculate({
  tx: 3, txMax: 7, sens: -30, over: -8, penalty: 1, distance: 10, attenuation: 0.25,
  spliceCount: 6, spliceLoss: 0.1, connectorCount: 4, connectorLoss: 0.3,
  s1: 10.5, s2: 10.5, s3: 0, other: 0, margin: 3, systemReach: 20
});
out.splitterCase = splitter.calculate({
  tx: 3, txMax: 7, sens: -30, over: -8, penalty: 1, distance: 20, attenuation: 0.3,
  spliceCount: 8, spliceLoss: 0.1, connectorCount: 6, connectorLoss: 0.3,
  s1: 17, s2: 0, s3: 0, other: 0, margin: 3, systemReach: 20
});
out.splitterCascade = splitter.calculate({
  tx: 3, txMax: 7, sens: -30, over: -8, penalty: 1, distance: 20, attenuation: 0.3,
  spliceCount: 8, spliceLoss: 0.1, connectorCount: 6, connectorLoss: 0.3,
  s1: 7.2, s2: 10.5, s3: 0, other: 0, margin: 3, systemReach: 20
});

out.onuDefault = onu.calculate({
  mode: "measured", measured: -18, sens: -27, over: -8, warning: 3, noSignal: -40
});
out.onuCase = onu.calculate({
  mode: "model", measured: -24.6, sens: -28, over: -8, warning: 3, noSignal: -40,
  tx: 3, distance: 20, attenuation: 0.3, spliceCount: 8, spliceLoss: 0.1,
  connectorCount: 6, connectorLoss: 0.3, s1: 17, s2: 0, other: 0
});

out.dnsDefault = dns.calculate({
  oldTtl: 3600, newTtl: 300, elapsed: 0, authDelay: 60, lowerBefore: 24, negativeTtl: 300
});
out.dns300 = dns.calculate({
  oldTtl: 300, newTtl: 300, elapsed: 0, authDelay: 60, lowerBefore: 24, negativeTtl: 300
});
out.dns3600 = dns.calculate({
  oldTtl: 3600, newTtl: 300, elapsed: 0, authDelay: 60, lowerBefore: 24, negativeTtl: 300
});
out.dns14400 = dns.calculate({
  oldTtl: 14400, newTtl: 300, elapsed: 0, authDelay: 60, lowerBefore: 24, negativeTtl: 300
});
out.dns14400Late = dns.calculate({
  oldTtl: 14400, newTtl: 300, elapsed: 0, authDelay: 60, lowerBefore: 2, negativeTtl: 300
});

out.nrDefault = nr.calculate({
  fr: "FR1", bandwidthMhz: 100, scsKhz: 30, layers: 4, modulation: "256qam",
  scaling: 1, duplex: "tdd", tddDlPercent: 70, caCount: 1
});
out.linkDefault = link.calculate({
  bandMhz: "3500", environment: "uma", los: "nlos",
  gnbTxDbm: 46, gnbGainDbi: 18, ueTxDbm: 23, ueGainDbi: 0,
  cableLossDb: 2, bodyLossDb: 3, penLossDb: 0, foliageLossDb: 0,
  shadowMarginDb: 8, gnbNfDb: 3.5, ueNfDb: 7, bandwidthMhz: 100,
  sinrDb: 0, implMarginDb: 2, hBsM: 25, hUtM: 1.5
});
out.linkCase = link.calculate({
  bandMhz: "3500", environment: "uma", los: "nlos",
  gnbTxDbm: 49, gnbGainDbi: 18, ueTxDbm: 23, ueGainDbi: 0,
  cableLossDb: 2, bodyLossDb: 3, penLossDb: 0, foliageLossDb: 0,
  shadowMarginDb: 8, gnbNfDb: 3.5, ueNfDb: 7, bandwidthMhz: 100,
  sinrDb: 0, implMarginDb: 2, hBsM: 30, hUtM: 1.5
});
out.tiltDefault = tilt.calculate({
  antennaHeightM: 30, ueHeightM: 1.5, vHpbwDeg: 7, mechTiltDeg: 1, elecTiltDeg: 3, targetRadiusM: 400
});
out.tiltCase = tilt.calculate({
  antennaHeightM: 30, ueHeightM: 1.5, vHpbwDeg: 7, mechTiltDeg: 2, elecTiltDeg: 4, targetRadiusM: 500
});

function transfer(size, unit, rate, rateUnit) {
  return bw.transferTime({
    fileSize: size, fileUnit: unit, linkRate: rate, rateUnit,
    concurrentTransfers: 1, efficiencyPercent: 95, utilizationPercent: 90,
    rttMs: 1, setupRtts: 1
  }, units);
}
function required(size, unit, hours) {
  return bw.requiredBandwidth({
    fileSize: size, fileUnit: unit, targetTime: hours, timeUnit: "hour",
    concurrentTransfers: 1, efficiencyPercent: 95, utilizationPercent: 90,
    rttMs: 1, setupRtts: 1
  }, units);
}
out.bwDefault = transfer(10, "GB", 100, "Mbps");
out.bw1g = transfer(10, "TB", 1, "Gbps");
out.bw10g = transfer(10, "TB", 10, "Gbps");
out.bw8h = required(10, "TB", 8);
out.bwDefaultRequired = required(50, "GB", 1);

out.memDefault = memBw.calculate({ transferRate: 5600, busWidth: 64, channels: 2, dataSize: 1, dataUnit: "gib" });
out.mem4800x8 = memBw.calculate({ transferRate: 4800, busWidth: 64, channels: 8, dataSize: 1, dataUnit: "gib" });
out.mem5600x8 = memBw.calculate({ transferRate: 5600, busWidth: 64, channels: 8, dataSize: 1, dataUnit: "gib" });
out.mem4800x8usable = memBw.calculate({ transferRate: 4800, busWidth: 64, channels: 8, dataSize: 1, dataUnit: "gib", actualMBps: 180000 });
out.latDefault = ramLat.calculate({ dataRate: 5600, cl: 40, trcd: 40, trp: 40, tras: 77 });
out.lat4800 = ramLat.calculate({ dataRate: 4800, cl: 40, trcd: 40, trp: 40, tras: 77 });
out.costDefault = memCost.calculate({
  capacityMode: "modules", moduleCount: 12, moduleCapacity: 32, capacityUnit: "gb",
  priceBasis: "unit", unitPrice: 25
});
out.cost4800 = memCost.calculate({
  capacityMode: "modules", moduleCount: 16, moduleCapacity: 32, capacityUnit: "gb",
  priceBasis: "unit", unitPrice: 18, compareOn: true,
  bCapacityMode: "modules", bModuleCount: 16, bModuleCapacity: 32, bCapacityUnit: "gb",
  bPriceBasis: "unit", bUnitPrice: 22
});

out.fwDefault = fw.calculate({
  peakTrafficGbps: 10, avgPacketSizeBytes: 350, concurrentSessions: 500000, newCps: 50000, headroomPercent: 30
});
out.fwCase = fw.calculate({
  peakTrafficGbps: 4, avgPacketSizeBytes: 350, concurrentSessions: 200000, newCps: 20000, headroomPercent: 30
});
out.natDefault = nat.calculate({
  natIpCount: 2, portsPerNatIp: 64512, portsPerInstance: 256, backendInstances: 200, peakConcurrentPerInstance: 128
});
out.natCase = nat.calculate({
  natIpCount: 4, portsPerNatIp: 64512, portsPerInstance: 512, backendInstances: 400, peakConcurrentPerInstance: 256
});
out.wanDefault = wan.calculate({
  bandwidthUnit: "Mbps", primaryBandwidth: 1000, backupBandwidth: 500,
  criticalDemand: 200, bulkDemand: 150, thresholdPercent: 80
});
out.wanCase = wan.calculate({
  bandwidthUnit: "Mbps", primaryBandwidth: 2000, backupBandwidth: 1000,
  criticalDemand: 600, bulkDemand: 400, thresholdPercent: 80
});

out.vlanDefault = vlan.calculate({ users: 180, perUser: 0.35, infra: 25, growth: 25, maxHosts: 200, vlanStart: 100 });
out.vlanCase = vlan.calculate({ users: 500, perUser: 0.4, infra: 80, growth: 20, maxHosts: 250, vlanStart: 10 });
out.dhcpDefault = dhcp.calculate({ prefixLength: 24, reservedCount: 10, peakClients: 180, leaseHours: 8, thresholdPercent: 80 });
out.dhcpCase = dhcp.calculate({ prefixLength: 23, reservedCount: 20, peakClients: 420, leaseHours: 8, thresholdPercent: 80 });
out.dhcpVoip = dhcp.calculate({ prefixLength: 24, reservedCount: 8, peakClients: 180, leaseHours: 24, thresholdPercent: 80 });

out.poeDefault = poe.calculate({
  switchBudget: 160, switchPorts: 8, deviceCount: 8, deviceWatts: 12.95,
  cableLossPercent: 10, headroomPercent: 20, standard: "af"
});
out.poeCase = poe.calculate({
  switchBudget: 740, switchPorts: 48, deviceCount: 36, deviceWatts: 25.5,
  cableLossPercent: 10, headroomPercent: 20, standard: "at"
});
out.poeWifi = poe.calculate({
  switchBudget: 740, switchPorts: 24, deviceCount: 16, deviceWatts: 25.5,
  cableLossPercent: 10, headroomPercent: 25, standard: "at"
});
out.camDefault = cam.plan({ mp: 2, fps: 15, count: 100, days: 30, codec: "h265", duty: 100, driveTb: 8, raid: "raid6" });
out.camCase = cam.plan({ mp: 4, fps: 15, count: 12, days: 30, codec: "h265", duty: 100, driveTb: 8, raid: "raid6" });

out.fresnelDefault = fresnel.calculate({
  frequency: 5, freqUnit: "ghz", distanceKm: 10, txHeightM: 30, rxHeightM: 30,
  obstacleKm: 5, obstacleHeightM: 10, kFactor: 1.333
});
out.fresnelCase = fresnel.calculate({
  frequency: 18, freqUnit: "ghz", distanceKm: 15, txHeightM: 40, rxHeightM: 40,
  obstacleKm: 7.5, obstacleHeightM: 12, kFactor: 1.333
});
out.rainDefault = rain.calculate({
  frequencyGhz: 18, pathKm: 5, polarization: "vertical", rainRate: 42, fadeMarginDb: 28, targetAvailability: 99.99
});
out.rainCase = rain.calculate({
  frequencyGhz: 18, pathKm: 15, polarization: "vertical", rainRate: 42, fadeMarginDb: 32, targetAvailability: 99.99
});

out.syslogDefault = syslog.calculate({
  deviceCount: 50, epsPerDevice: 20, messageBytes: 200, compressionRatio: 2, retentionDays: 90
});
out.syslogCase = syslog.calculate({
  deviceCount: 500, epsPerDevice: 8, messageBytes: 220, compressionRatio: 2, retentionDays: 90
});
out.netflowDefault = netflow.calculate({
  flowsPerSecond: 10000, bytesPerRecord: 48, compressionRatio: 2, retentionDays: 30
});
out.netflowCase = netflow.calculate({
  flowsPerSecond: 25000, bytesPerRecord: 64, compressionRatio: 2, retentionDays: 90
});
out.snmpDefault = snmp.calculate({
  deviceCount: 500, itemsPerDevice: 24, oidsPerItem: 8, pollingIntervalSec: 60, bytesPerOid: 80, targetWindowPercent: 70
});
out.snmpCase = snmp.calculate({
  deviceCount: 500, itemsPerDevice: 24, oidsPerItem: 8, pollingIntervalSec: 60, bytesPerOid: 80, targetWindowPercent: 70
});

function slim(value) {
  return JSON.parse(JSON.stringify(value, (k, v) => (typeof v === "number" ? Number(v.toFixed(6)) : v)));
}
console.log(JSON.stringify(slim(out), null, 2));
