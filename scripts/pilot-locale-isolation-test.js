#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const site = path.join(root, "website");
const drafts = path.join(root, "drafts", "locale-rollout", "website");
const pilots = new Set(["bandwidth-calculator", "subnet-calculator", "fiber-latency-calculator", "ethernet-serialization-delay-calculator", "stp-path-cost-calculator", "chromatic-dispersion-calculator", "copper-propagation-delay-calculator", "shannon-capacity-calculator", "tcp-mathis-throughput-estimator", "mm1-queue-delay-calculator", "ethernet-line-coding-calculator", "dc-feeder-voltage-drop-calculator", "itu-dwdm-grid-calculator", "edfa-ase-osnr-estimator", "path-availability-calculator", "fiber-loss", "pmd-budget-calculator", "pon-splitter-loss", "pon-distance", "poe-power-budget-calculator", "poe-voltage-drop-calculator", "pathway-fill-calculator", "ospf-cost-calculator", "route-summarization-calculator", "wireless-link-budget-calculator", "pue-data-center-energy-efficiency", "dns-ttl-propagation-calculator", "switch-uplink-oversubscription-calculator", "vlan-ip-capacity-planner", "telecom-ac-dc-breaker-sizing", "data-center-cooling-load-calculator", "sfp-qsfp-compatibility-calculator", "network-rack-power-cooling-calculator", "dc-plant-efficiency-load-sharing", "telecom-solar-battery-sizing-calculator", "ups-capacity-battery-runtime-calculator", "data-center-airflow-containment-planner", "mtu-calculator", "onu-rx-power", "48v-battery-runtime", "generator-fuel-runtime-calculator", "all-reduce-traffic-estimator", "transmission-ring-optimization-risk-analyzer", "generator-ups-transfer-ride-through-planner", "data-center-network-convergence-fabric-capacity-planner", "odf-odn-resource-planner", "network-capacity-forecast-planner", "otdr-event", "olt-dual-uplink-transport-mse-planner", "network-risk-hidden-hazard-assessment-generator", "telecom-rectifier-dc-power-sizing", "engineering-report-batch-export-center", "ipv6-nat-planner", "wifi-coverage-capacity-planner", "acl-generator-validator", "network-change-planner-mop-generator", "application-bandwidth-analyzer", "ip-camera-network-planner", "network-asset-lifecycle-tracker", "optical-power-budget", "datacenter-power-calculators", "pon-fiber-calculators", "switching-bandwidth-calculators", "data-center-architecture-decision-workshop", "oob-network-design-planner",
  "ftth-cascade-splitter-topology-calculator","raid-storage-capacity-calculator",
  "ram-capacity-calculator","memory-bandwidth-calculator","ram-latency-calculator","server-hardware-planner",
  "vm-memory-planner","server-memory-planner","memory-utilization-calculator","memory-cost-calculator","database-memory-planner","memory-rank-configuration",
  "gpu-cluster-network-bandwidth","ai-training-fabric-capacity-planner","vpc-cidr-planner","multi-vpc-cidr-conflict-checker","kubernetes-pod-cidr-planner",
  "kubernetes-service-cidr-planner","netconf-rpc-builder","restconf-request-builder","server-vcpu-oversubscription-planner",
  "dwdm-channel-capacity-planner","ethernet-ber-test-time-calculator","pon-port-user-bandwidth-calculator","ran-fronthaul-bandwidth-calculator",
  "server-nic-port-bandwidth-planner","interface-error-packet-loss-calculator","otn-link-capacity-planner","yang-path-explorer",
  "olt-pon-port-capacity-planner","ieee8023-poe-class-power-calculator","tia568-copper-channel-loss-calculator","clos-leaf-spine-radix-calculator",
  "ieee8023-oma-power-calculator","ieee8023-pcs-lane-rate-calculator","isis-metric-calculator","satellite-propagation-delay-calculator",
  "satellite-doppler-shift-calculator","itu-e-model-mos-calculator","rfc2697-srtcm-policer-calculator","roce-pfc-headroom-calculator",
  "qos-queue-bandwidth-allocator","erlang-b-blocking-calculator","voip-delay-budget-calculator","nyquist-symbol-rate-calculator",
  "5g-nr-throughput-calculator","5g-nr-arfcn-frequency-calculator","5g-nr-link-budget-coverage-calculator","antenna-downtilt-coverage-calculator",
  "fiber-macrobend-loss-radius-calculator","microwave-rain-fade-availability-calculator","optical-dbm-mw-return-loss-calculator","optical-osnr-q-factor-ber-calculator",
  "pon-coexistence-wdm-budget-calculator","rf-fresnel-zone-fspl-calculator",
  "firewall-throughput-sizing-calculator","cloud-nat-port-capacity-calculator","snmp-polling-capacity-calculator","dhcp-scope-capacity-calculator","wan-failover-capacity-planner",
  "server-storage-iops-planner","mimo-throughput-estimator","netflow-ipfix-storage-calculator","syslog-eps-storage-calculator","lacp-member-failure-planner",
  "kubernetes-memory-planner","mts-to-mhz-calculator"]);
const locales = new Set(["id", "pt-br"]);

assert.ok(fs.existsSync(path.join(drafts, "id", "index.html")), "Indonesian home draft must stay outside website/");
assert.ok(fs.existsSync(path.join(drafts, "pt-br", "index.html")), "Brazilian Portuguese home draft must stay outside website/");
assert.ok(fs.existsSync(path.join(drafts, "tools", "fiber-loss", "id", "index.html")), "non-pilot tool draft must stay outside website/");

function walk(dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, found);
    else found.push(full);
  }
  return found;
}

const published = [];
for (const file of walk(site)) {
  const rel = path.relative(site, file).split(path.sep);
  const localeIndex = rel.findIndex(part => locales.has(part));
  const manifest = /^manifest-(id|pt-br)\.webmanifest$/.test(path.basename(file));
  if (localeIndex === -1 && !manifest) continue;
  const shell = rel.join("/");
  const allowedShell = new Set([
    "id/index.html", "pt-br/index.html", "tools/id/index.html", "tools/pt-br/index.html",
    "id/about/index.html", "id/contact/index.html", "id/privacy/index.html", "id/terms/index.html",
    "pt-br/about/index.html", "pt-br/contact/index.html", "pt-br/privacy/index.html", "pt-br/terms/index.html"
  ]);
  const tool = rel[0] === "tools" ? rel[1] : "";
  const topicShell = /^(id|pt-br)\/topics\/(?:[a-z0-9-]+\/)?index\.html$/.test(shell);
  const caseShell = /^(id|pt-br)\/(?:cases|troubleshoot)\/[a-z0-9-]+\/index\.html$/.test(shell);
  const guideShell = /^(id|pt-br)\/guides\/(?:[a-z0-9-]+\/)?index\.html$/.test(shell);
  assert.ok(allowedShell.has(shell) || pilots.has(tool) || topicShell || caseShell || guideShell, `unpublished locale file is still in the publish directory: ${path.relative(root, file)}`);
  published.push(path.relative(root, file));
}
assert.equal(published.filter(file => file.endsWith(`${path.sep}index.html`) || file.endsWith("/index.html")).length, 481);

const sitemap = fs.readFileSync(path.join(site, "sitemap.xml"), "utf8");
for (const url of [
  "https://netengineerlab.com/tools/bandwidth-calculator/id/",
  "https://netengineerlab.com/tools/bandwidth-calculator/pt-br/",
  "https://netengineerlab.com/tools/subnet-calculator/id/",
  "https://netengineerlab.com/tools/subnet-calculator/pt-br/",
  "https://netengineerlab.com/tools/fiber-latency-calculator/id/",
  "https://netengineerlab.com/tools/fiber-latency-calculator/pt-br/",
  "https://netengineerlab.com/tools/ethernet-serialization-delay-calculator/id/",
  "https://netengineerlab.com/tools/ethernet-serialization-delay-calculator/pt-br/",
  "https://netengineerlab.com/tools/stp-path-cost-calculator/id/",
  "https://netengineerlab.com/tools/stp-path-cost-calculator/pt-br/",
  "https://netengineerlab.com/tools/chromatic-dispersion-calculator/id/",
  "https://netengineerlab.com/tools/chromatic-dispersion-calculator/pt-br/",
  "https://netengineerlab.com/tools/copper-propagation-delay-calculator/id/",
  "https://netengineerlab.com/tools/copper-propagation-delay-calculator/pt-br/",
  "https://netengineerlab.com/tools/shannon-capacity-calculator/id/",
  "https://netengineerlab.com/tools/shannon-capacity-calculator/pt-br/",
  "https://netengineerlab.com/tools/tcp-mathis-throughput-estimator/id/",
  "https://netengineerlab.com/tools/tcp-mathis-throughput-estimator/pt-br/",
  "https://netengineerlab.com/tools/mm1-queue-delay-calculator/id/",
  "https://netengineerlab.com/tools/mm1-queue-delay-calculator/pt-br/",
  "https://netengineerlab.com/tools/ethernet-line-coding-calculator/id/",
  "https://netengineerlab.com/tools/ethernet-line-coding-calculator/pt-br/",
  "https://netengineerlab.com/tools/dc-feeder-voltage-drop-calculator/id/",
  "https://netengineerlab.com/tools/dc-feeder-voltage-drop-calculator/pt-br/",
  "https://netengineerlab.com/tools/itu-dwdm-grid-calculator/id/",
  "https://netengineerlab.com/tools/itu-dwdm-grid-calculator/pt-br/",
  "https://netengineerlab.com/tools/edfa-ase-osnr-estimator/id/",
  "https://netengineerlab.com/tools/edfa-ase-osnr-estimator/pt-br/",
  "https://netengineerlab.com/tools/path-availability-calculator/id/",
  "https://netengineerlab.com/tools/path-availability-calculator/pt-br/",
  "https://netengineerlab.com/tools/fiber-loss/id/",
  "https://netengineerlab.com/tools/fiber-loss/pt-br/",
  "https://netengineerlab.com/tools/pmd-budget-calculator/id/",
  "https://netengineerlab.com/tools/pmd-budget-calculator/pt-br/",
  "https://netengineerlab.com/tools/pon-splitter-loss/id/",
  "https://netengineerlab.com/tools/pon-splitter-loss/pt-br/",
  "https://netengineerlab.com/tools/pon-distance/id/",
  "https://netengineerlab.com/tools/pon-distance/pt-br/",
  "https://netengineerlab.com/tools/poe-power-budget-calculator/id/",
  "https://netengineerlab.com/tools/poe-power-budget-calculator/pt-br/",
  "https://netengineerlab.com/tools/poe-voltage-drop-calculator/id/",
  "https://netengineerlab.com/tools/poe-voltage-drop-calculator/pt-br/",
  "https://netengineerlab.com/tools/pathway-fill-calculator/id/",
  "https://netengineerlab.com/tools/pathway-fill-calculator/pt-br/",
  "https://netengineerlab.com/tools/ospf-cost-calculator/id/",
  "https://netengineerlab.com/tools/ospf-cost-calculator/pt-br/",
  "https://netengineerlab.com/tools/route-summarization-calculator/id/",
  "https://netengineerlab.com/tools/route-summarization-calculator/pt-br/",
  "https://netengineerlab.com/tools/wireless-link-budget-calculator/id/",
  "https://netengineerlab.com/tools/wireless-link-budget-calculator/pt-br/",
  "https://netengineerlab.com/tools/pue-data-center-energy-efficiency/id/",
  "https://netengineerlab.com/tools/pue-data-center-energy-efficiency/pt-br/",
  "https://netengineerlab.com/tools/dns-ttl-propagation-calculator/id/",
  "https://netengineerlab.com/tools/dns-ttl-propagation-calculator/pt-br/",
  "https://netengineerlab.com/tools/network-rack-power-cooling-calculator/id/",
  "https://netengineerlab.com/tools/network-rack-power-cooling-calculator/pt-br/",
  "https://netengineerlab.com/tools/dc-plant-efficiency-load-sharing/id/",
  "https://netengineerlab.com/tools/dc-plant-efficiency-load-sharing/pt-br/",
  "https://netengineerlab.com/tools/telecom-solar-battery-sizing-calculator/id/",
  "https://netengineerlab.com/tools/telecom-solar-battery-sizing-calculator/pt-br/",
  "https://netengineerlab.com/tools/ups-capacity-battery-runtime-calculator/id/",
  "https://netengineerlab.com/tools/ups-capacity-battery-runtime-calculator/pt-br/",
  "https://netengineerlab.com/tools/data-center-airflow-containment-planner/id/",
  "https://netengineerlab.com/tools/data-center-airflow-containment-planner/pt-br/",
  "https://netengineerlab.com/tools/mtu-calculator/id/",
  "https://netengineerlab.com/tools/mtu-calculator/pt-br/",
  "https://netengineerlab.com/tools/onu-rx-power/id/",
  "https://netengineerlab.com/tools/onu-rx-power/pt-br/",
  "https://netengineerlab.com/tools/48v-battery-runtime/id/",
  "https://netengineerlab.com/tools/48v-battery-runtime/pt-br/",
  "https://netengineerlab.com/tools/generator-fuel-runtime-calculator/id/",
  "https://netengineerlab.com/tools/generator-fuel-runtime-calculator/pt-br/",
  "https://netengineerlab.com/tools/all-reduce-traffic-estimator/id/",
  "https://netengineerlab.com/tools/all-reduce-traffic-estimator/pt-br/",
  "https://netengineerlab.com/tools/transmission-ring-optimization-risk-analyzer/id/",
  "https://netengineerlab.com/tools/transmission-ring-optimization-risk-analyzer/pt-br/",
  "https://netengineerlab.com/tools/generator-ups-transfer-ride-through-planner/id/",
  "https://netengineerlab.com/tools/generator-ups-transfer-ride-through-planner/pt-br/",
  "https://netengineerlab.com/tools/data-center-network-convergence-fabric-capacity-planner/id/",
  "https://netengineerlab.com/tools/data-center-network-convergence-fabric-capacity-planner/pt-br/",
  "https://netengineerlab.com/tools/odf-odn-resource-planner/id/",
  "https://netengineerlab.com/tools/odf-odn-resource-planner/pt-br/",
  "https://netengineerlab.com/tools/network-capacity-forecast-planner/id/",
  "https://netengineerlab.com/tools/network-capacity-forecast-planner/pt-br/",
  "https://netengineerlab.com/tools/otdr-event/id/",
  "https://netengineerlab.com/tools/otdr-event/pt-br/",
  "https://netengineerlab.com/tools/olt-dual-uplink-transport-mse-planner/id/",
  "https://netengineerlab.com/tools/olt-dual-uplink-transport-mse-planner/pt-br/",
  "https://netengineerlab.com/tools/network-risk-hidden-hazard-assessment-generator/id/",
  "https://netengineerlab.com/tools/network-risk-hidden-hazard-assessment-generator/pt-br/",
  "https://netengineerlab.com/tools/telecom-rectifier-dc-power-sizing/id/",
  "https://netengineerlab.com/tools/telecom-rectifier-dc-power-sizing/pt-br/",
  "https://netengineerlab.com/tools/engineering-report-batch-export-center/id/",
  "https://netengineerlab.com/tools/engineering-report-batch-export-center/pt-br/",
  "https://netengineerlab.com/tools/ipv6-nat-planner/id/",
  "https://netengineerlab.com/tools/ipv6-nat-planner/pt-br/",
  "https://netengineerlab.com/tools/wifi-coverage-capacity-planner/id/",
  "https://netengineerlab.com/tools/wifi-coverage-capacity-planner/pt-br/",
  "https://netengineerlab.com/tools/acl-generator-validator/id/",
  "https://netengineerlab.com/tools/acl-generator-validator/pt-br/",
  "https://netengineerlab.com/tools/network-change-planner-mop-generator/id/",
  "https://netengineerlab.com/tools/network-change-planner-mop-generator/pt-br/",
  "https://netengineerlab.com/tools/application-bandwidth-analyzer/id/",
  "https://netengineerlab.com/tools/application-bandwidth-analyzer/pt-br/",
  "https://netengineerlab.com/tools/ip-camera-network-planner/id/",
  "https://netengineerlab.com/tools/ip-camera-network-planner/pt-br/",
  "https://netengineerlab.com/tools/network-asset-lifecycle-tracker/id/",
  "https://netengineerlab.com/tools/network-asset-lifecycle-tracker/pt-br/",
  "https://netengineerlab.com/tools/optical-power-budget/id/",
  "https://netengineerlab.com/tools/optical-power-budget/pt-br/",
  "https://netengineerlab.com/tools/datacenter-power-calculators/id/",
  "https://netengineerlab.com/tools/datacenter-power-calculators/pt-br/",
  "https://netengineerlab.com/tools/pon-fiber-calculators/id/",
  "https://netengineerlab.com/tools/pon-fiber-calculators/pt-br/",
  "https://netengineerlab.com/tools/switching-bandwidth-calculators/id/",
  "https://netengineerlab.com/tools/switching-bandwidth-calculators/pt-br/",
  "https://netengineerlab.com/tools/data-center-architecture-decision-workshop/id/",
  "https://netengineerlab.com/tools/data-center-architecture-decision-workshop/pt-br/",
  "https://netengineerlab.com/tools/oob-network-design-planner/id/",
  "https://netengineerlab.com/tools/oob-network-design-planner/pt-br/",
  "https://netengineerlab.com/tools/server-vcpu-oversubscription-planner/id/",
  "https://netengineerlab.com/tools/server-vcpu-oversubscription-planner/pt-br/",
  "https://netengineerlab.com/tools/dwdm-channel-capacity-planner/id/",
  "https://netengineerlab.com/tools/dwdm-channel-capacity-planner/pt-br/",
  "https://netengineerlab.com/tools/ethernet-ber-test-time-calculator/id/",
  "https://netengineerlab.com/tools/ethernet-ber-test-time-calculator/pt-br/",
  "https://netengineerlab.com/tools/pon-port-user-bandwidth-calculator/id/",
  "https://netengineerlab.com/tools/pon-port-user-bandwidth-calculator/pt-br/",
  "https://netengineerlab.com/tools/ran-fronthaul-bandwidth-calculator/id/",
  "https://netengineerlab.com/tools/ran-fronthaul-bandwidth-calculator/pt-br/",
  "https://netengineerlab.com/tools/server-nic-port-bandwidth-planner/id/",
  "https://netengineerlab.com/tools/server-nic-port-bandwidth-planner/pt-br/",
  "https://netengineerlab.com/tools/interface-error-packet-loss-calculator/id/",
  "https://netengineerlab.com/tools/interface-error-packet-loss-calculator/pt-br/",
  "https://netengineerlab.com/tools/otn-link-capacity-planner/id/",
  "https://netengineerlab.com/tools/otn-link-capacity-planner/pt-br/",
  "https://netengineerlab.com/tools/yang-path-explorer/id/",
  "https://netengineerlab.com/tools/yang-path-explorer/pt-br/",
  "https://netengineerlab.com/tools/olt-pon-port-capacity-planner/id/",
  "https://netengineerlab.com/tools/olt-pon-port-capacity-planner/pt-br/",
  "https://netengineerlab.com/id/cases/evpn-ce-ping-failure/",
  "https://netengineerlab.com/pt-br/cases/evpn-ce-ping-failure/",
  "https://netengineerlab.com/id/troubleshoot/evpn-control-plane-up-data-plane-down/",
  "https://netengineerlab.com/pt-br/troubleshoot/evpn-control-plane-up-data-plane-down/",
  "https://netengineerlab.com/id/topics/",
  "https://netengineerlab.com/pt-br/topics/",
  "https://netengineerlab.com/id/topics/data-center-capacity/",
  "https://netengineerlab.com/pt-br/topics/data-center-capacity/",
  "https://netengineerlab.com/id/topics/data-center-cooling-capacity/",
  "https://netengineerlab.com/pt-br/topics/data-center-cooling-capacity/",
  "https://netengineerlab.com/id/topics/ip-camera-network-bandwidth-poe/",
  "https://netengineerlab.com/pt-br/topics/ip-camera-network-bandwidth-poe/",
  "https://netengineerlab.com/id/topics/network-monitoring-observability/",
  "https://netengineerlab.com/pt-br/topics/network-monitoring-observability/",
  "https://netengineerlab.com/id/topics/pon-optical/",
  "https://netengineerlab.com/pt-br/topics/pon-optical/",
  "https://netengineerlab.com/id/topics/switch-oversubscription/",
  "https://netengineerlab.com/pt-br/topics/switch-oversubscription/",
  "https://netengineerlab.com/id/topics/telecom-power-energy/",
  "https://netengineerlab.com/pt-br/topics/telecom-power-energy/",
  "https://netengineerlab.com/id/topics/memory-planning/",
  "https://netengineerlab.com/pt-br/topics/memory-planning/",
  "https://netengineerlab.com/id/topics/optical-transport-dwdm/",
  "https://netengineerlab.com/pt-br/topics/optical-transport-dwdm/",
  "https://netengineerlab.com/id/topics/link-delay-latency/",
  "https://netengineerlab.com/pt-br/topics/link-delay-latency/",
  "https://netengineerlab.com/id/topics/throughput-channel-capacity/",
  "https://netengineerlab.com/pt-br/topics/throughput-channel-capacity/",
  "https://netengineerlab.com/id/topics/path-cost-route-selection/",
  "https://netengineerlab.com/pt-br/topics/path-cost-route-selection/"
]) assert.ok(sitemap.includes(`<loc>${url}</loc>`), url);
for (const url of [
  "https://netengineerlab.com/id/",
  "https://netengineerlab.com/pt-br/",
  "https://netengineerlab.com/tools/id/",
  "https://netengineerlab.com/tools/pt-br/",
  "https://netengineerlab.com/id/about/",
  "https://netengineerlab.com/id/contact/",
  "https://netengineerlab.com/id/privacy/",
  "https://netengineerlab.com/id/terms/",
  "https://netengineerlab.com/pt-br/about/",
  "https://netengineerlab.com/pt-br/contact/",
  "https://netengineerlab.com/pt-br/privacy/",
  "https://netengineerlab.com/pt-br/terms/"
]) assert.ok(sitemap.includes(`<loc>${url}</loc>`), url);
for (const slug of ["10g-vs-25g-uplinks","24-port-2-5g-single-10g-uplink","24-port-switch-single-10g-uplink","48-port-switch-2x10g-enough","48-port-switch-40-percent-uplink-count","48-port-switch-oversubscription","48v-string-four-hour-runtime","5kw-server-closet-cooling-n-plus-one","access-uplink-growth","bandwidth-transfer-time-guide","campus-fiber-six-connector-pairs","data-center-cooling-load-calculation","data-center-cooling-n-plus-one","data-center-fiber-6db-connector-budget","data-center-pue-calculation","dc-feeder-46v-floor","dns-ttl-explained","fiber-link-budget-guide","fiber-loss-per-kilometer","generator-fuel-runtime-planning","generator-ups-transfer","how-many-tons-of-cooling-for-server-room","ip-camera-network-bandwidth-poe","lacp-member-congestion","monthly-energy-pue-not-redundancy","mtu-mss-troubleshooting","odf-odn-resource-planning","om4-300m-multimode-link-budget","onu-receive-level-warning-margin","onu-rx-power-troubleshooting","poe-switch-budget-16-versus-24-cameras","poe-voltage-after-90m","pon-splitter-loss-guide","rack-breaker-before-cooling","server-room-airflow-from-delta-t","server-room-extra-sensible-heat-unit-count","server-room-heat-load-calculation","stp-path-cost-explained","subnet-calculator-guide","switch-oversubscription-n-1","switch-oversubscription-ratio","switch-uplink-20-percent-growth-n-1","telecom-rectifier-dc-power-sizing","ups-battery-minutes-versus-n-plus-one","vlan-ip-segmentation","backup-window-bandwidth","dwdm-waves-and-otn-slots","ethernet-ber-and-packet-loss","fiber-propagation-rtt","pon-port-bandwidth-and-olt-capacity","route-summarization-alignment","server-vcpu-and-nic-ports","wireless-link-budget-fade-margin"]) {
  for (const prefix of ["id", "pt-br"]) assert.ok(sitemap.includes(`<loc>https://netengineerlab.com/${prefix}/guides/${slug}/</loc>`), slug + " " + prefix);
}
for (const prefix of ["id", "pt-br"]) assert.ok(sitemap.includes(`<loc>https://netengineerlab.com/${prefix}/guides/</loc>`), prefix + " guides index");
for (const blocked of ["https://netengineerlab.com/guides/id/", "https://netengineerlab.com/topics/id/", "https://netengineerlab.com/es/topics/network-monitoring-observability/"]) {
  assert.ok(!sitemap.includes(`<loc>${blocked}</loc>`), blocked);
}

const bandwidth = fs.readFileSync(path.join(site, "tools", "bandwidth-calculator", "js", "app.js"), "utf8");
const subnet = fs.readFileSync(path.join(site, "tools", "subnet-calculator", "js", "app.js"), "utf8");
assert.match(bandwidth, /minute:"menit"/);
assert.match(bandwidth, /minute:"minutos"/);
assert.match(subnet, /invalidIPv4:"Masukkan alamat IPv4/);
assert.match(subnet, /invalidIPv4:"Informe um endereço IPv4/);
assert.doesNotMatch(fs.readFileSync(path.join(site, "tools", "bandwidth-calculator", "js", "engine.js"), "utf8"), /menit|minutos/);
assert.doesNotMatch(fs.readFileSync(path.join(site, "tools", "subnet-calculator", "js", "engine.js"), "utf8"), /Masukkan|Informe um endereço/);

console.log("Pilot locale isolation PASS");
