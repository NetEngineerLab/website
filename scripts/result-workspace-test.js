#!/usr/bin/env node
"use strict";

const assert = require("assert/strict");
const fs = require("fs");
const path = require("path");
const workspace = require("../website/assets/js/result-workspace.js");

const keys = Object.keys(workspace.STRINGS.en);
for (const locale of ["zh", "es", "id", "pt-BR"]) {
  assert.deepEqual(Object.keys(workspace.STRINGS[locale]), keys, locale + " string keys");
  for (const key of keys) {
    const value = workspace.STRINGS[locale][key];
    assert.equal(typeof value, "string", locale + " " + key);
    assert.ok(value.trim(), locale + " " + key + " empty");
    if (key !== "attribution" && workspace.STRINGS.en[key].length > 8) {
      assert.notEqual(value, workspace.STRINGS.en[key], locale + " still English for " + key);
    }
  }
}
assert.match(workspace.STRINGS.zh.title, /\p{Script=Han}/u);
assert.match(workspace.STRINGS.es.share, /enlace/i);
assert.match(workspace.STRINGS.id.share, /tautan/i);
assert.match(workspace.STRINGS["pt-BR"].share, /link/i);
assert.match(workspace.STRINGS.zh.copySummary, /摘要/);
assert.match(workspace.STRINGS.zh.resultsJump, /查看结果/);
assert.match(workspace.STRINGS.es.copySummary, /resumen/i);
assert.match(workspace.STRINGS.id.copySummary, /ringkasan/i);
assert.match(workspace.STRINGS["pt-BR"].copySummary, /resumo/i);
assert.equal(workspace.inputModeFor({ getAttribute(name) { return name === "type" ? "number" : "1"; }, value: "6" }), "numeric");
assert.equal(workspace.inputModeFor({ getAttribute(name) { return name === "type" ? "number" : "0.1"; }, value: "-27.5" }), "decimal");
assert.equal(workspace.inputModeFor({ getAttribute(name) { return name === "type" ? "text" : null; }, value: "Distribution redundancy check" }), "");
const summary = workspace.buildFieldSummary({
  title: "光纤链路损耗计算器",
  inputs: [{ label: "距离", display: "12.5 km" }],
  results: [{ label: "物理损耗", value: "3.00 dB" }, { label: "空值", value: "—" }],
  url: "https://netengineerlab.com/tools/fiber-loss/#nel=abc"
});
assert.match(summary, /^光纤链路损耗计算器\n\n距离: 12\.5 km\n\n物理损耗: 3\.00 dB\n\nhttps:\/\/netengineerlab\.com\/tools\/fiber-loss\/#nel=abc$/);
assert.doesNotMatch(summary, /空值/);
assert.equal(Object.keys(workspace.CORE_TOOLS).length, 119);

assert.equal(workspace.localeId({ documentElement: { lang: "zh-CN", getAttribute() { return null; } } }), "zh");
assert.equal(workspace.localeId({ documentElement: { lang: "pt-BR", getAttribute() { return null; } } }), "pt-BR");
assert.equal(workspace.localeId({ documentElement: { lang: "id", getAttribute() { return null; } } }), "id");
assert.equal(workspace.localeId({ documentElement: { lang: "es-MX", getAttribute() { return null; } } }), "es");
assert.equal(workspace.localeId({ documentElement: { lang: "en", getAttribute() { return "pt-BR"; } } }), "pt-BR");

const fields = [["projectName", "光缆 A <test>", "value"], ["distance", "12.5", "value"], ["enabled", "1", "check"]];
const encoded = workspace.encodeShare(fields);
assert.equal(encoded.indexOf("#"), -1);
assert.deepEqual(workspace.decodeShare("#" + encoded), fields);
assert.equal(workspace.decodeShare("#methodology"), null);
assert.equal(workspace.decodeShare("#nel=%%%"), null);
assert.equal(workspace.decodeShare("#nel-next=abc"), null);
const shareToken = workspace.encodeShare([["distance", "9", "value"]]);
assert.equal(workspace.mergeShareHash("#nel-next=abc", shareToken), shareToken + "&nel-next=abc");
assert.equal(workspace.mergeShareHash("#nel=old&nel-next=abc", shareToken), shareToken + "&nel-next=abc");
assert.deepEqual(workspace.decodeShare("#nel-next=abc&" + shareToken), [["distance", "9", "value"]]);
assert.deepEqual(workspace.decodeShare("#" + shareToken + "&nel-next=keep"), [["distance", "9", "value"]]);

const copy = workspace.STRINGS.zh;
const model = workspace.reportModel({
  copy,
  title: "光纤链路损耗计算器",
  generatedAt: "2026-12-02 08:00",
  inputs: [{ label: "距离", display: "12.5" }],
  results: [{ label: "物理损耗", value: "3.00 dB" }]
});
const csv = workspace.buildCsv(model);
assert.ok(csv.charCodeAt(0) === 0xfeff, "UTF-8 BOM");
assert.match(csv, /光纤链路损耗计算器/);
assert.match(csv, /物理损耗/);
assert.match(csv, /"12\.5"/);
const hostile = workspace.buildCsv({ rows: [["name", "=cmd|'/c calc'!A1"], ["signed", "-27"]] });
assert.match(hostile, /"'=cmd\|'\/c calc'!A1"/);
assert.match(hostile, /"-27"/);

const html = workspace.buildReportHtml(Object.assign({ lang: "zh-CN" }, model, {
  title: "光纤 <script>alert(1)</script>"
}));
assert.match(html, /工程报告/);
assert.match(html, /NetEngineerLab\.com/);
assert.doesNotMatch(html, /<script>alert/);
assert.match(html, /&lt;script&gt;alert/);

const root = path.resolve(__dirname, "..");
const buildSource = fs.readFileSync(path.join(root, "scripts/build-multilingual.js"), "utf8");
const fieldOpsBlock = buildSource.match(/const fieldOpsTools=new Set\(\[([\s\S]*?)\]\);/);
assert.ok(fieldOpsBlock, "fieldOpsTools set");
const listedTools = fieldOpsBlock[1].match(/"([^"]+)"/g).map((item) => item.slice(1, -1));
assert.deepEqual(listedTools.slice().sort(), Object.keys(workspace.CORE_TOOLS).slice().sort(), "build field-ops list matches CORE_TOOLS");
const fieldOps = new Set(Object.keys(workspace.CORE_TOOLS));
const skipped = [
  "acl-generator-validator",
  "application-bandwidth-analyzer",
  "data-center-architecture-decision-workshop",
  "datacenter-power-calculators",
  "engineering-report-batch-export-center",
  "network-asset-lifecycle-tracker",
  "network-change-planner-mop-generator",
  "network-risk-hidden-hazard-assessment-generator",
  "oob-network-design-planner",
  "pon-fiber-calculators",
  "switching-bandwidth-calculators"
];
const pages = [];
for (const slug of Object.keys(workspace.CORE_TOOLS)) {
  for (const locale of ["", "zh", "es", "id", "pt-br"]) {
    const file = path.join(root, "website/tools", slug, locale, "index.html");
    assert.ok(fs.existsSync(file), file);
    const text = fs.readFileSync(file, "utf8");
    assert.match(text, /\/assets\/js\/result-workspace\.js\?v=[a-f0-9]{12}/, slug + "/" + (locale || "en"));
    assert.match(text, /\/assets\/css\/result-workspace\.css\?v=[a-f0-9]{12}/, slug + "/" + (locale || "en"));
    if (fieldOps.has(slug)) assert.match(text, /\/assets\/css\/mobile-field-ops\.css\?v=[a-f0-9]{12}/, slug + "/" + (locale || "en"));
    else assert.doesNotMatch(text, /mobile-field-ops\.css/, slug + " keeps the shared workspace without the field bar");
    const canonical = text.match(/<link rel="canonical" href="([^"]+)"/);
    assert.ok(canonical, slug + " canonical");
    assert.doesNotMatch(canonical[1], /[?#]/, slug + " canonical stays free of share state");
    pages.push(file);
  }
}
assert.equal(pages.length, 595);
for (const slug of skipped) {
  assert.equal(workspace.CORE_TOOLS[slug], undefined, slug + " stays outside the workspace");
  const text = fs.readFileSync(path.join(root, "website/tools", slug, "index.html"), "utf8");
  assert.doesNotMatch(text, /result-workspace\.js/, slug + " is not a calculator page");
  assert.doesNotMatch(text, /mobile-field-ops\.css/, slug + " is not a calculator page");
}

const { stableFileHash } = require("./stable-text-hash");
for (const asset of ["website/assets/js/result-workspace.js", "website/assets/css/result-workspace.css", "website/assets/css/mobile-field-ops.css"]) {
  const hash = stableFileHash(path.join(root, asset), 12);
  const sample = fs.readFileSync(pages[0], "utf8");
  assert.ok(sample.includes(path.posix.basename(asset) + "?v=" + hash), asset + " hash " + hash);
}

console.log("Result workspace unit checks PASS: 5 locales, share codec, CSV BOM, report escaping, " + pages.length + " tool pages.");
