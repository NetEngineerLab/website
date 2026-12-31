"use strict";

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "../..");
const site = path.join(root, "website");
const { UI, esc } = require("../five-category-tools/generate");
const TOOLS = require("./tools");
const LOCALES = ["en", "zh", "es", "id", "pt-br"];
const CATALOG = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "ptBR" };
const APP = fs.readFileSync(path.join(site, "tools/5g-nr-throughput-calculator/js/app.js"), "utf8");
const CSS_EXTRA = `
body.nel-tool-v3 #calculator .field[hidden]{display:none!important}
body.nel-tool-v3 #calculator .breakdown{margin-top:14px}
body.nel-tool-v3 #calculator .breakdown h3{margin:0 0 8px;font-size:14px;font-weight:600}
body.nel-tool-v3 #calculator .cross-links{margin:12px 0 0;padding:0;list-style:none}
body.nel-tool-v3 #calculator .cross-links a{color:#0f4c9a}
`;

function writeText(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}

function registryMap() {
  const registry = JSON.parse(fs.readFileSync(path.join(root, "src/registry/tool-registry.json"), "utf8"));
  const byId = new Map(registry.map((tool) => [tool.id, tool]));
  for (const tool of TOOLS) {
    if (!byId.has(tool.id)) {
      byId.set(tool.id, {
        id: tool.id,
        translations: Object.fromEntries(LOCALES.map((locale) => [CATALOG[locale], {
          name: tool.name[locale],
          description: tool.description[locale]
        }]))
      });
    }
  }
  return byId;
}

function copyAssets() {
  const template = path.join(site, "tools/ieee8023-pcs-lane-rate-calculator");
  for (const tool of TOOLS) {
    const dir = path.join(site, "tools", tool.id);
    fs.mkdirSync(path.join(dir, "css"), { recursive: true });
    fs.mkdirSync(path.join(dir, "js"), { recursive: true });
    fs.copyFileSync(path.join(template, "css/style.css"), path.join(dir, "css/style.css"));
    fs.writeFileSync(path.join(dir, "js/app.js"), APP);
    fs.copyFileSync(path.join(template, "js/pwa.js"), path.join(dir, "js/pwa.js"));
    const css = fs.readFileSync(path.join(dir, "css/style.css"), "utf8");
    if (!css.includes(".field[hidden]")) fs.appendFileSync(path.join(dir, "css/style.css"), CSS_EXTRA);
  }
}

function renderTools() {
  const byId = registryMap();
  function copyName(id, locale) {
    const row = byId.get(id);
    if (!row) throw new Error("missing tool copy " + id);
    return row.translations[CATALOG[locale]].name;
  }
  function copyDesc(id, locale) {
    const row = byId.get(id);
    if (!row) throw new Error("missing tool copy " + id);
    return row.translations[CATALOG[locale]].description;
  }
  require("../five-category-tools/render-pages").render({
    root,
    site,
    tools: TOOLS,
    esc,
    uiFor: (locale) => UI[locale],
    copyName,
    copyDesc
  });
}

function pageFile(id, locale) {
  return locale === "en"
    ? path.join(site, "tools", id, "index.html")
    : path.join(site, "tools", id, locale, "index.html");
}

function toolHref(id, locale) {
  return locale === "en" ? `/tools/${id}/` : `/tools/${id}/${locale}/`;
}

function enhancePages() {
  for (const tool of TOOLS) {
    for (const locale of LOCALES) {
      const file = pageFile(tool.id, locale);
      let html = fs.readFileSync(file, "utf8");
      for (const field of tool.fields) {
        if (!field.modes) continue;
        html = html.replace(
          `<div class="field f"><label for="${field.id}">`,
          `<div class="field f" data-modes="${field.modes}"><label for="${field.id}">`
        );
      }
      if (!html.includes('id="breakdown"')) {
        const table = `<div class="breakdown table-scroll"><h3>${esc(tool.breakdown[locale])}</h3><table id="breakdown"><thead><tr><th>${esc({ en: "Item", zh: "项目", es: "Concepto", id: "Butir", "pt-br": "Item" }[locale])}</th><th>${esc({ en: "Value", zh: "数值", es: "Valor", id: "Nilai", "pt-br": "Valor" }[locale])}</th></tr></thead><tbody></tbody></table></div>`;
        html = html.replace('<div class="result-actions ro-acts">', table + '<div class="result-actions ro-acts">');
      }
      if (tool.cross && tool.cross.length && !html.includes("cross-links")) {
        const links = tool.cross.map((item) => `<li><a href="${toolHref(item.id, locale)}">${esc(item.label[locale])}</a></li>`).join("");
        html = html.replace('<p class="about-meta">', `<ul class="cross-links">${links}</ul><p class="about-meta">`);
      }
      fs.writeFileSync(file, html);
    }
  }
}

function patchIntentMap() {
  const file = path.join(root, "scripts/seo-geo-coverage-audit.js");
  let text = fs.readFileSync(file, "utf8");
  const additions = [
    '"5g-nr-throughput-calculator":"calculation"',
    '"5g-nr-link-budget-coverage-calculator":"planning"',
    '"rf-fresnel-zone-fspl-calculator":"calculation"',
    '"optical-dbm-mw-return-loss-calculator":"calculation"',
    '"pon-coexistence-wdm-budget-calculator":"planning"'
  ];
  for (const entry of additions) {
    if (text.includes(entry.split(":")[0])) continue;
    text = text.replace(
      '"ieee8023-poe-class-power-calculator":"sizing"',
      `"ieee8023-poe-class-power-calculator":"sizing",\n  ${entry}`
    );
  }
  fs.writeFileSync(file, text);
}

function patchBrowserSpec() {
  const file = path.join(root, "tests/browser/tools.spec.js");
  let text = fs.readFileSync(file, "utf8");
  const rows = [
    '  ,"5g-nr-throughput-calculator":["#out-peakDlMbps .num","—"]',
    '  ,"5g-nr-link-budget-coverage-calculator":["#out-radiusKm .num","—"]',
    '  ,"rf-fresnel-zone-fspl-calculator":["#out-fspl .num","—"]',
    '  ,"optical-dbm-mw-return-loss-calculator":["#out-dbm .num","—"]',
    '  ,"pon-coexistence-wdm-budget-calculator":["#out-gponMargin .num","—"]'
  ];
  for (const row of rows) {
    if (text.includes(row.trim().slice(1))) continue;
    text = text.replace(
      '  ,"ieee8023-pcs-lane-rate-calculator":["#out-laneRateGbps .num","—"]',
      `  ,"ieee8023-pcs-lane-rate-calculator":["#out-laneRateGbps .num","—"]\n${row}`
    );
  }
  fs.writeFileSync(file, text);
}

function patchPackage() {
  const file = path.join(root, "package.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  doc.scripts["test:five-wireless-optical-tools"] = TOOLS.map((tool) => `node website/tools/${tool.id}/docs/engine-test.js`).join(" && ");
  if (!doc.scripts.test.includes("test:five-wireless-optical-tools")) {
    doc.scripts.test = doc.scripts.test.replace("npm run test:five-tools-three-topics", "npm run test:five-tools-three-topics && npm run test:five-wireless-optical-tools");
  }
  if (!doc.scripts["gate:release"].includes("test:five-wireless-optical-tools")) {
    doc.scripts["gate:release"] = doc.scripts["gate:release"].replace("npm run test:five-tools-three-topics", "npm run test:five-tools-three-topics && npm run test:five-wireless-optical-tools");
  }
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
}

function patchIsolation() {
  const file = path.join(root, "scripts/pilot-locale-isolation-test.js");
  let text = fs.readFileSync(file, "utf8");
  for (const tool of TOOLS) {
    if (!text.includes(`"${tool.id}"`)) {
      text = text.replace('"nyquist-symbol-rate-calculator"]', `"nyquist-symbol-rate-calculator","${tool.id}"]`);
    }
  }
  fs.writeFileSync(file, text);
}

copyAssets();
renderTools();
enhancePages();
patchIntentMap();
patchBrowserSpec();
patchPackage();
patchIsolation();
console.log("Generated 5 wireless and optical tools");
