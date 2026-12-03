#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { dedupeFaqMarkup, duplicateFaqPairs, faqNearDuplicate, pageFaqEntries } = require("./lib/faq-duplicates");
const { syncVisibleFaq, visibleFaq } = require("./lib/seo-resolver");

const root = path.resolve(__dirname, "..");
const siteRoot = path.join(root, "website");

function pair(question, answer = "") {
  return { question, answer };
}

assert.equal(faqNearDuplicate(
  pair("为什么 100 Mbps 不能每秒传 100 MB？", "100 Mbps 在计及协议与利用率损耗前约等于 12.5 MB/s。"),
  pair("为什么100 Mbps不能每秒传100 MB？", "100 Mbps表示每秒100兆比特，理论上等于12.5 MB/s，尚未扣除协议开销和链路利用率。")
), true, "spacing-only Chinese FAQ headings are duplicates");
assert.equal(faqNearDuplicate(
  pair("文件大小该用 GB 还是 GiB？", "十进制存储容量用 GB；来源按 IEC 二进制报告时用 GiB。"),
  pair("文件大小应该用GB还是GiB？", "存储厂商通常使用十进制GB，操作系统或工具可能使用二进制GiB。")
), true, "该用 and 应该用 are the same FAQ heading");
assert.equal(faqNearDuplicate(
  pair("大文件传输时 RTT 重要吗？", "本工具计入建立时延；真实 TCP 还可能受窗口增长与恢复限制。"),
  pair("RTT对大文件传输重要吗？", "本工具直接计入建立时延，但真实TCP中RTT还会影响窗口增长和丢包恢复。")
), true, "reordered FAQ headings are duplicates");
assert.equal(faqNearDuplicate(
  pair("能否替代流量工程模型？", "不能。排队、QoS、重传、流量分布与忙时行为仍需验证。"),
  pair("能代替完整流量工程模型吗？", "不能。队列、QoS、报文长度、重传、流量分布和忙时特征仍需验证。")
), true, "paraphrased FAQ headings with the same answer are duplicates");
assert.equal(faqNearDuplicate(
  pair("¿Qué eficiencia debe usarse?", "Use el rendimiento de aplicación medido cuando esté disponible; de lo contrario empiece con un preset y conserve margen."),
  pair("¿Qué eficiencia debo utilizar?", "Use el rendimiento medido de la aplicación cuando esté disponible; en caso contrario, parta de un preajuste y conserve margen.")
), true, "Spanish efficiency paraphrases are duplicates");
assert.equal(faqNearDuplicate(
  pair("Is microwave faster than fiber?", "For propagation, yes. Radio through air travels at almost the speed of light in vacuum."),
  pair("Is copper faster than fiber?", "Not meaningfully. Twisted-pair copper propagates at about 0.65 c, similar to fiber.")
), false, "different subjects in the same question shape are not duplicates");
assert.equal(faqNearDuplicate(
  pair("What is the STP cost of a 10G link?", "2,000 with the long method."),
  pair("What is the STP cost of 100G?", "200 with the long method.")
), false, "a different speed is a different FAQ");
assert.equal(faqNearDuplicate(pair("What is PoE?"), pair("What is PUE?")), false, "a different unit or acronym is a different FAQ");

const fixture = `<html><head></head><body><div class="blk faq" id="faq"><h2>常见问题</h2>
<details><summary>为什么 100 Mbps 不能每秒传 100 MB？</summary>
<p>100 Mbps 在计及协议与利用率损耗前约等于 12.5 MB/s。</p></details><details><summary>为什么100 Mbps不能每秒传100 MB？</summary><p>100 Mbps表示每秒100兆比特，理论上等于12.5 MB/s。</p></details>
<details><summary>文件大小该用 GB 还是 GiB？</summary><p>十进制存储容量用 GB。</p></details>
</div></body></html>`;
const deduped = dedupeFaqMarkup(fixture);
assert.equal(dedupeFaqMarkup(deduped), deduped, "FAQ dedupe is idempotent");
assert.deepEqual(pageFaqEntries(deduped).visible.map(item => item.question), [
  "为什么 100 Mbps 不能每秒传 100 MB？",
  "文件大小该用 GB 还是 GiB？"
], "the spaced canonical question is kept and the appended paraphrase is removed");

const withSchema = fixture.replace("</head>", `<script type="application/ld+json" data-nel-schema="faq">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"为什么 100 Mbps 不能每秒传 100 MB？","acceptedAnswer":{"@type":"Answer","text":"100 Mbps 在计及协议与利用率损耗前约等于 12.5 MB/s。"}},{"@type":"Question","name":"为什么100 Mbps不能每秒传100 MB？","acceptedAnswer":{"@type":"Answer","text":"100 Mbps表示每秒100兆比特。"}},{"@type":"Question","name":"文件大小该用 GB 还是 GiB？","acceptedAnswer":{"@type":"Answer","text":"十进制存储容量用 GB。"}}]}</script></head>`);
const synced = syncVisibleFaq(withSchema, "zh");
assert.deepEqual(visibleFaq(synced).map(item => item.name), [
  "为什么 100 Mbps 不能每秒传 100 MB？",
  "文件大小该用 GB 还是 GiB？"
], "the multilingual build must not copy a near-duplicate FAQ back out of JSON-LD");
const syncedEntries = pageFaqEntries(synced);
assert.equal(duplicateFaqPairs(syncedEntries.schema).length, 0, "rebuilt FAQPage schema has no near-duplicate questions");

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".html") && entry.name !== "offline.html") out.push(full);
  }
  return out;
}

const failures = [];
let pages = 0;
for (const file of walk(siteRoot)) {
  const rel = path.relative(siteRoot, file).split(path.sep).join("/");
  const entries = pageFaqEntries(fs.readFileSync(file, "utf8"));
  if (!entries.visible.length && !entries.schema.length) continue;
  pages += 1;
  for (const source of ["visible", "schema"]) {
    for (const [left, right] of duplicateFaqPairs(entries[source])) {
      failures.push(`${rel} ${source}: "${left.question}" == "${right.question}"`);
    }
  }
}
assert.deepEqual(failures, [], failures.slice(0, 20).join("\n"));
console.log(`FAQ duplicate check: PASS (${pages} pages with FAQ content, 0 duplicate headings).`);
