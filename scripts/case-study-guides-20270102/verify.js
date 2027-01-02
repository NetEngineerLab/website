"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.resolve(__dirname, "../..");
const site = path.join(root, "website");
const SLUGS = [
  "gpon-1x32-splitter-20km-optical-budget-case",
  "dns-ttl-300-3600-14400-migration-case",
  "5g-nr-n78-100mhz-throughput-coverage-case",
  "10tb-backup-1gbps-10gbps-transfer-time-case",
  "server-ddr5-memory-bandwidth-latency-case",
  "firewall-10gbps-ipsec-nat-port-sizing-case",
  "office-vlan-slash24-dhcp-scope-capacity-case",
  "poe-plus-24-ap-camera-switch-budget-case",
  "microwave-15km-18ghz-rain-fade-fresnel-case",
  "siem-500-devices-syslog-netflow-storage-case"
];
const LOCALES = [
  { id: "en", dir: "", lang: "en", hreflang: "en" },
  { id: "zh", dir: "zh", lang: "zh-CN", hreflang: "zh-CN" },
  { id: "es", dir: "es", lang: "es", hreflang: "es" },
  { id: "id", dir: "id", lang: "id", hreflang: "id" },
  { id: "pt-br", dir: "pt-br", lang: "pt-BR", hreflang: "pt-BR" }
];
const BANNED = ["打出", "这一行", "走的这条链", "打开时打印", "抄回", "装入", "盖住", "已复核的工程关联", "继续阅读"];

function fileFor(slug, locale) {
  return locale.dir
    ? path.join(site, locale.dir, "guides", slug, "index.html")
    : path.join(site, "guides", slug, "index.html");
}

function fail(message) {
  console.error("FAIL", message);
  process.exitCode = 1;
}

let pages = 0;
for (const slug of SLUGS) {
  for (const locale of LOCALES) {
    const file = fileFor(slug, locale);
    if (!fs.existsSync(file)) {
      fail(`missing ${path.relative(root, file)}`);
      continue;
    }
    pages += 1;
    const html = fs.readFileSync(file, "utf8");
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
    const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
    const titleLimit = locale.id === "zh" ? 42 : 65;
    if ([...title].length > titleLimit) fail(`${slug} ${locale.id} title ${[...title].length}`);
    if ([...desc].length > 155) fail(`${slug} ${locale.id} description ${[...desc].length}`);
    if (!title.endsWith(" | NetEngineerLab")) fail(`${slug} ${locale.id} title suffix`);
    if (html.includes("&#x27;") || html.includes("&amp;#")) fail(`${slug} ${locale.id} double escape`);
    const ogTitle = (html.match(/<meta property="og:title" content="([^"]*)"/) || [])[1];
    const ogDesc = (html.match(/<meta property="og:description" content="([^"]*)"/) || [])[1];
    const twTitle = (html.match(/<meta name="twitter:title" content="([^"]*)"/) || [])[1];
    const twDesc = (html.match(/<meta name="twitter:description" content="([^"]*)"/) || [])[1];
    if (ogTitle !== title || twTitle !== title) fail(`${slug} ${locale.id} title sync`);
    if (ogDesc !== desc || twDesc !== desc) fail(`${slug} ${locale.id} description sync`);
    const canonical = `https://netengineerlab.com${locale.dir ? `/${locale.dir}` : ""}/guides/${slug}/`;
    if (!html.includes(`<link rel="canonical" href="${canonical}">`)) fail(`${slug} ${locale.id} canonical`);
    for (const item of LOCALES) {
      const href = `https://netengineerlab.com${item.dir ? `/${item.dir}` : ""}/guides/${slug}/`;
      if (!html.includes(`hreflang="${item.hreflang}" href="${href}"`)) fail(`${slug} ${locale.id} hreflang ${item.hreflang}`);
    }
    if (!html.includes(`hreflang="x-default" href="https://netengineerlab.com/guides/${slug}/"`)) fail(`${slug} ${locale.id} x-default`);
    if (!html.includes('class="guide-toc') || !html.includes('class="hub-return"') || !html.includes('class="nel-content-associations"')) {
      fail(`${slug} ${locale.id} layout`);
    }
    if ((html.match(/nel-content-associations/g) || []).length < 1) fail(`${slug} ${locale.id} associations`);
    if (!html.includes("<table>")) fail(`${slug} ${locale.id} table`);
    const scripts = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
    let graph = null;
    for (const script of scripts) {
      try {
        const data = JSON.parse(script[1]);
        if (data["@graph"]) graph = data;
      } catch (error) {
        fail(`${slug} ${locale.id} json ${error.message}`);
      }
    }
    if (!graph) fail(`${slug} ${locale.id} missing graph`);
    else {
      const types = graph["@graph"].map((item) => item["@type"]);
      for (const type of ["TechArticle", "FAQPage", "BreadcrumbList"]) {
        if (!types.includes(type)) fail(`${slug} ${locale.id} missing ${type}`);
      }
      const faq = graph["@graph"].find((item) => item["@type"] === "FAQPage");
      const visible = [...html.matchAll(/<details><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)];
      if (!faq || faq.mainEntity.length !== visible.length) fail(`${slug} ${locale.id} faq count`);
      else {
        faq.mainEntity.forEach((item, index) => {
          if (item.name !== visible[index][1] || item.acceptedAnswer.text !== visible[index][2]) {
            fail(`${slug} ${locale.id} faq mismatch ${index}`);
          }
        });
      }
    }
    if (locale.id === "zh") {
      if (!html.includes('og:locale" content="zh_CN"') || !html.includes('og:type" content="article"')) fail(`${slug} zh og`);
      for (const word of BANNED) {
        if (html.includes(word)) fail(`${slug} banned ${word}`);
      }
    }
    const toolPrefix = locale.id === "en" ? "../../tools/" : `../../../tools/`;
    const toolLinks = [...html.matchAll(/href="([^"]*tools\/[^"]+)"/g)].map((match) => match[1]);
    for (const href of toolLinks) {
      if (locale.id !== "en" && !href.includes(`/${locale.id}/`)) fail(`${slug} ${locale.id} tool locale ${href}`);
      if (locale.id === "en" && /\/tools\/[^/]+\/(zh|es|id|pt-br)\//.test(href)) fail(`${slug} en tool locale ${href}`);
    }
    if (!toolLinks.length) fail(`${slug} ${locale.id} no tool links`);
    void toolPrefix;
  }
}

if (pages !== 50) fail(`expected 50 pages, found ${pages}`);

const frozen = fs.readFileSync("/tmp/frozen-pages.txt", "utf8").split("\n").filter(Boolean);
const diff = execFileSync("git", ["diff", "--name-only", "origin/main"], { cwd: root, encoding: "utf8" }).split("\n").filter(Boolean);
const overlap = diff.filter((file) => frozen.includes(file));
if (overlap.length) fail(`frozen overlap ${overlap.join(", ")}`);
else console.log("frozen overlap 0");

if (!process.exitCode) console.log(`verified ${pages} pages`);
