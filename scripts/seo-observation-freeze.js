"use strict";

const path = require("path");

// HTML files under the 3-week SEO observation freeze from PRs #136–#141.
// Shared CSS, JS, and _headers may change; these HTML bytes must not.
const FROZEN_HTML = Object.freeze([
  // PR #140 — 37 HTML pages
  "website/guides/dns-ttl-explained/index.html",
  "website/guides/fiber-loss-per-kilometer/index.html",
  "website/guides/mtu-mss-troubleshooting/index.html",
  "website/guides/stp-path-cost-explained/index.html",
  "website/guides/switch-oversubscription-ratio/index.html",
  "website/id/index.html",
  "website/tools/dns-ttl-propagation-calculator/es/index.html",
  "website/tools/dns-ttl-propagation-calculator/id/index.html",
  "website/tools/dns-ttl-propagation-calculator/index.html",
  "website/tools/dns-ttl-propagation-calculator/pt-br/index.html",
  "website/tools/dns-ttl-propagation-calculator/zh/index.html",
  "website/tools/ethernet-serialization-delay-calculator/es/index.html",
  "website/tools/ethernet-serialization-delay-calculator/id/index.html",
  "website/tools/ethernet-serialization-delay-calculator/index.html",
  "website/tools/ethernet-serialization-delay-calculator/pt-br/index.html",
  "website/tools/ethernet-serialization-delay-calculator/zh/index.html",
  "website/tools/fiber-latency-calculator/es/index.html",
  "website/tools/fiber-latency-calculator/id/index.html",
  "website/tools/fiber-latency-calculator/index.html",
  "website/tools/fiber-latency-calculator/pt-br/index.html",
  "website/tools/fiber-latency-calculator/zh/index.html",
  "website/tools/ftth-cascade-splitter-topology-calculator/index.html",
  "website/tools/memory-bandwidth-calculator/index.html",
  "website/tools/memory-rank-configuration/index.html",
  "website/tools/mtu-calculator/index.html",
  "website/tools/poe-power-budget-calculator/es/index.html",
  "website/tools/poe-power-budget-calculator/id/index.html",
  "website/tools/pon-distance/es/index.html",
  "website/tools/pon-distance/id/index.html",
  "website/tools/pon-distance/index.html",
  "website/tools/pon-distance/pt-br/index.html",
  "website/tools/pon-distance/zh/index.html",
  "website/tools/ram-capacity-calculator/es/index.html",
  "website/tools/stp-path-cost-calculator/index.html",
  "website/tools/switch-uplink-oversubscription-calculator/index.html",
  "website/tools/ups-capacity-battery-runtime-calculator/es/index.html",
  "website/topics/pon-optical/index.html",
  // PR #136 — 18 Chinese guides
  "website/zh/guides/24-port-2-5g-single-10g-uplink/index.html",
  "website/zh/guides/24-port-switch-single-10g-uplink/index.html",
  "website/zh/guides/48-port-switch-40-percent-uplink-count/index.html",
  "website/zh/guides/48v-string-four-hour-runtime/index.html",
  "website/zh/guides/5kw-server-closet-cooling-n-plus-one/index.html",
  "website/zh/guides/campus-fiber-six-connector-pairs/index.html",
  "website/zh/guides/data-center-fiber-6db-connector-budget/index.html",
  "website/zh/guides/dc-feeder-46v-floor/index.html",
  "website/zh/guides/monthly-energy-pue-not-redundancy/index.html",
  "website/zh/guides/om4-300m-multimode-link-budget/index.html",
  "website/zh/guides/onu-receive-level-warning-margin/index.html",
  "website/zh/guides/poe-switch-budget-16-versus-24-cameras/index.html",
  "website/zh/guides/poe-voltage-after-90m/index.html",
  "website/zh/guides/rack-breaker-before-cooling/index.html",
  "website/zh/guides/server-room-airflow-from-delta-t/index.html",
  "website/zh/guides/server-room-extra-sensible-heat-unit-count/index.html",
  "website/zh/guides/switch-uplink-20-percent-growth-n-1/index.html",
  "website/zh/guides/ups-battery-minutes-versus-n-plus-one/index.html",
  // PR #137 — 5 Chinese guides
  "website/zh/guides/access-uplink-growth/index.html",
  "website/zh/guides/generator-ups-transfer/index.html",
  "website/zh/guides/mtu-mss-troubleshooting/index.html",
  "website/zh/guides/odf-odn-resource-planning/index.html",
  "website/zh/guides/vlan-ip-segmentation/index.html",
  // PR #138 — 8 Chinese guides
  "website/zh/guides/48-port-switch-2x10g-enough/index.html",
  "website/zh/guides/48-port-switch-oversubscription/index.html",
  "website/zh/guides/data-center-cooling-load-calculation/index.html",
  "website/zh/guides/data-center-cooling-n-plus-one/index.html",
  "website/zh/guides/how-many-tons-of-cooling-for-server-room/index.html",
  "website/zh/guides/server-room-heat-load-calculation/index.html",
  "website/zh/guides/switch-oversubscription-n-1/index.html",
  "website/zh/guides/telecom-rectifier-dc-power-sizing/index.html",
  // PR #139 — 17 Chinese guides
  "website/zh/guides/10g-vs-25g-uplinks/index.html",
  "website/zh/guides/bandwidth-transfer-time-guide/index.html",
  "website/zh/guides/data-center-pue-calculation/index.html",
  "website/zh/guides/dns-ttl-explained/index.html",
  "website/zh/guides/dwdm-waves-and-otn-slots/index.html",
  "website/zh/guides/ethernet-ber-and-packet-loss/index.html",
  "website/zh/guides/fiber-link-budget-guide/index.html",
  "website/zh/guides/fiber-loss-per-kilometer/index.html",
  "website/zh/guides/generator-fuel-runtime-planning/index.html",
  "website/zh/guides/ip-camera-network-bandwidth-poe/index.html",
  "website/zh/guides/lacp-member-congestion/index.html",
  "website/zh/guides/onu-rx-power-troubleshooting/index.html",
  "website/zh/guides/pon-splitter-loss-guide/index.html",
  "website/zh/guides/server-vcpu-and-nic-ports/index.html",
  "website/zh/guides/stp-path-cost-explained/index.html",
  "website/zh/guides/subnet-calculator-guide/index.html",
  "website/zh/guides/switch-oversubscription-ratio/index.html",
  // PR #141 — two observed tool URLs
  "website/tools/route-summarization-calculator/index.html",
  "website/tools/ram-latency-calculator/pt-br/index.html"
]);

if (FROZEN_HTML.length !== 87) {
  throw new Error(`SEO observation freeze must list 87 HTML files, found ${FROZEN_HTML.length}`);
}

const FROZEN_SET = new Set(FROZEN_HTML);
const packageRoot = path.resolve(__dirname, "..");

function toRepoRelative(file) {
  const absolute = path.isAbsolute(file) ? file : path.resolve(file);
  return path.relative(packageRoot, absolute).split(path.sep).join("/");
}

function isFrozenHtml(file) {
  return FROZEN_SET.has(toRepoRelative(file));
}

function isFrozenSiteRel(rel) {
  const normalized = String(rel || "").replace(/\\/g, "/").replace(/^\.\//, "");
  if (normalized.startsWith("website/")) return FROZEN_SET.has(normalized);
  return FROZEN_SET.has(`website/${normalized}`);
}

module.exports = {
  FROZEN_HTML,
  isFrozenHtml,
  isFrozenSiteRel
};
