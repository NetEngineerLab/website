"use strict";

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "../..");
const site = path.join(root, "website");
const { UI, esc } = require("../five-category-tools/generate");
const registry = JSON.parse(fs.readFileSync(path.join(root, "src/registry/tool-registry.json"), "utf8"));
const byId = new Map(registry.map((tool) => [tool.id, tool]));
const CATALOG = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "ptBR" };

function copyName(id, locale) {
  return byId.get(id).translations[CATALOG[locale]].name;
}
function copyDesc(id, locale) {
  return byId.get(id).translations[CATALOG[locale]].description;
}

const TOOLS = require("./tools");
const template = path.join(site, "tools/server-vcpu-oversubscription-planner");

for (const tool of TOOLS) {
  const dir = path.join(site, "tools", tool.id);
  fs.mkdirSync(path.join(dir, "css"), { recursive: true });
  fs.mkdirSync(path.join(dir, "js"), { recursive: true });
  fs.copyFileSync(path.join(template, "css/style.css"), path.join(dir, "css/style.css"));
  fs.copyFileSync(path.join(template, "js/app.js"), path.join(dir, "js/app.js"));
  fs.copyFileSync(path.join(template, "js/pwa.js"), path.join(dir, "js/pwa.js"));
  if (tool.id === "yang-path-explorer") {
    fs.appendFileSync(path.join(dir, "css/style.css"), "\nbody.nel-tool-v3 #calculator .metric .val{font-size:16px}\nbody.nel-tool-v3 #calculator .metric .num{white-space:normal;overflow-wrap:anywhere}\n");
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
