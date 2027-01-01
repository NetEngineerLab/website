"use strict";

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "../..");
const site = path.join(root, "website");
const { UI, esc } = require("../five-category-tools/generate");
const registry = JSON.parse(fs.readFileSync(path.join(root, "src/registry/tool-registry.json"), "utf8"));
const byId = new Map(registry.map((tool) => [tool.id, tool]));
const CATALOG = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "ptBR" };
const REVIEWED = "2026-12-27";

function copyName(id, locale) {
  return byId.get(id).translations[CATALOG[locale]].name;
}
function copyDesc(id, locale) {
  return byId.get(id).translations[CATALOG[locale]].description;
}

const TOOLS = require("./tools");
const template = path.join(site, "tools/server-vcpu-oversubscription-planner");

function patchApp(file) {
  let source = fs.readFileSync(file, "utf8");
  source = source.replace(
    'const defaults = new Map([...document.querySelectorAll("[data-field]")].map((el) => [el, el.value]));',
    'const defaults = new Map([...document.querySelectorAll("[data-field], [data-fills]")].map((el) => [el, el.value]));'
  );
  fs.writeFileSync(file, source);
}

function patchDates() {
  const registryFile = path.join(root, "src/registry/tool-registry.json");
  const raw = fs.readFileSync(registryFile, "utf8");
  const marker = '"id": "server-storage-iops-planner"';
  const at = raw.indexOf(marker);
  if (at < 0) throw new Error("new registry entries were not found");
  fs.writeFileSync(registryFile, raw.slice(0, at) + raw.slice(at).replaceAll("2026-12-16", REVIEWED));
  for (const tool of TOOLS) {
    for (const locale of ["en", "zh", "es", "id", "pt-br"]) {
      const file = locale === "en"
        ? path.join(site, "tools", tool.id, "index.html")
        : path.join(site, "tools", tool.id, locale, "index.html");
      let html = fs.readFileSync(file, "utf8");
      html = html.replaceAll("2026-12-16", REVIEWED);
      fs.writeFileSync(file, html);
    }
  }
}

for (const tool of TOOLS) {
  const dir = path.join(site, "tools", tool.id);
  fs.mkdirSync(path.join(dir, "css"), { recursive: true });
  fs.mkdirSync(path.join(dir, "js"), { recursive: true });
  fs.copyFileSync(path.join(template, "css/style.css"), path.join(dir, "css/style.css"));
  fs.copyFileSync(path.join(template, "js/app.js"), path.join(dir, "js/app.js"));
  fs.copyFileSync(path.join(template, "js/pwa.js"), path.join(dir, "js/pwa.js"));
  patchApp(path.join(dir, "js/app.js"));
  if (tool.id === "lacp-member-failure-planner") {
    const cssFile = path.join(dir, "css/style.css");
    const css = fs.readFileSync(cssFile, "utf8");
    const wrap = 'html body.nel-tool-v3 #calculator [data-out="status"]{overflow-x:visible !important;align-items:flex-start}\nhtml body.nel-tool-v3 #calculator [data-out="status"] .num{white-space:normal !important;overflow-wrap:anywhere;font-size:16px !important;line-height:1.35}\n';
    if (!css.includes('[data-out="status"]')) fs.writeFileSync(cssFile, css + wrap);
  }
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

patchDates();
console.log("Patched review dates to " + REVIEWED);
