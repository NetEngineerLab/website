"use strict";

const fs = require("fs");
const path = require("path");

const COMMON = {
  en: { empty: "Enter a value.", "invalid-number": "Enter a finite decimal number.", "non-finite": "The value must be finite.", overflow: "The calculation overflowed. Use a smaller input.", "bad-unit": "Choose a supported unit." },
  zh: { empty: "请填写数值。", "invalid-number": "请填写有限的十进制数。", "non-finite": "数值必须是有限数。", overflow: "计算溢出。请减小输入。", "bad-unit": "请选择支持的单位。" },
  es: { empty: "Introduzca un valor.", "invalid-number": "Introduzca un decimal finito.", "non-finite": "El valor debe ser finito.", overflow: "El cálculo se desbordó. Use una entrada menor.", "bad-unit": "Elija una unidad admitida." },
  id: { empty: "Isi sebuah nilai.", "invalid-number": "Isi bilangan desimal yang finit.", "non-finite": "Nilai harus finit.", overflow: "Perhitungan meluap. Gunakan masukan yang lebih kecil.", "bad-unit": "Pilih satuan yang didukung." },
  "pt-br": { empty: "Informe um valor.", "invalid-number": "Informe um decimal finito.", "non-finite": "O valor deve ser finito.", overflow: "O cálculo estourou. Use uma entrada menor.", "bad-unit": "Escolha uma unidade suportada." }
};

const ASSET = {
  cookieCss: "2f2c8ab643e6",
  mobileBrand: "345784b6b020",
  workflow: "8c74b394ef2c",
  fb: "b1f693e941a5",
  fbProd: "1f1b69d09674",
  nav: "b8d825e0f678",
  localeMenu: "7804394246fb",
  tokens: "e0f36c1e464e",
  design: "fbfd8fc05bdc",
  shell: "f427e2f1607b",
  locales: "2e0c1bb2ff73",
  siteConfig: "83744458e18b",
  analytics: "1156b7864023",
  adsense: "55f27581dc4a",
  siteJs: "3a8a80d18714",
  layout: "268d0f012ab8",
  fieldOps: "192defbf3dcc",
  resultCss: "5258447fed29",
  cookieJs: "a60243da0fb7",
  toolShell: "ee9b24f19870",
  resultJs: "c1779842c3c5"
};

function optionLabel(option, locale) {
  return typeof option === "string" ? option : option.label[locale];
}
function optionValue(option) {
  return typeof option === "string" ? option : option.value;
}

function renderField(field, locale, esc) {
  const label = field.label[locale];
  if (field.select) {
    const options = field.options.map((option) => {
      const value = optionValue(option);
      const selected = value === field.value ? " selected" : "";
      return `<option value="${esc(value)}"${selected}>${esc(optionLabel(option, locale))}</option>`;
    }).join("");
    let extra = "";
    if (field.fills) {
      const fills = {};
      for (const option of field.options) if (option.fill) fills[option.value] = option.fill;
      extra = ` data-fills="${esc(JSON.stringify(fills))}" data-fill-target="${esc(field.fillTarget)}"`;
    } else {
      extra = ` data-field="${esc(field.id)}"`;
    }
    return `<div class="field f"><label for="${esc(field.id)}">${esc(label)}</label><div class="inp input-wrap sel"><select id="${esc(field.id)}" data-example="${esc(field.example)}"${extra}>${options}</select></div></div>`;
  }
  const unit = field.unit && field.unit[locale] ? `<span>${esc(field.unit[locale])}</span>` : "";
  const step = field.step ? ` step="${esc(field.step)}"` : "";
  const mode = field.inputmode || "decimal";
  return `<div class="field f"><label for="${esc(field.id)}">${esc(label)}</label><div class="inp input-wrap"><input id="${esc(field.id)}" data-field="${esc(field.id)}" data-example="${esc(field.example)}" type="text" inputmode="${esc(mode)}" value="${esc(field.value)}"${step}>${unit}</div></div>`;
}

function languageMenu(tool, locale, ui, esc) {
  const links = ["en", "zh", "es", "id", "pt-br"].map((item) => {
    const folder = item === "en" ? "" : item + "/";
    const current = item === locale ? ` aria-current="page"` : "";
    const hrefLang = { en: "en", zh: "zh-CN", es: "es", id: "id", "pt-br": "pt-BR" }[item];
    const lang = { en: "en", zh: "zh-CN", es: "es", id: "id", "pt-br": "pt-BR" }[item];
    return `<a class="language-option" role="menuitem" href="/tools/${tool.id}/${folder}" lang="${lang}" hreflang="${hrefLang}"${current}><span>${esc({ en: "English", zh: "简体中文", es: "Español", id: "Bahasa Indonesia", "pt-br": "Português do Brasil" }[item])}</span><small>${esc(ui.langSmall[item])}</small></a>`;
  }).join("");
  return `<!-- NEL_LANGUAGE_MENU_START --><div class="language-menu" data-language-menu data-open="false"><button class="language-trigger" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${esc(ui.menuLabel)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3.1a15.7 15.7 0 0 0-1.4-3.4A8.1 8.1 0 0 1 18.9 8ZM12 4c.9 1.1 1.6 2.4 2 4h-4c.4-1.6 1.1-2.9 2-4ZM4.3 14a8.4 8.4 0 0 1 0-4h3.4a16 16 0 0 0 0 4H4.3Zm.8 2h3.1a15.7 15.7 0 0 0 1.4 3.4A8.1 8.1 0 0 1 5.1 16Zm3.1-8H5.1a8.1 8.1 0 0 1 4.5-3.4A15.7 15.7 0 0 0 8.2 8ZM12 20c-.9-1.1-1.6-2.4-2-4h4c-.4 1.6-1.1 2.9-2 4Zm2.4-.6a15.7 15.7 0 0 0 1.4-3.4h3.1a8.1 8.1 0 0 1-4.5 3.4ZM16.3 14a14 14 0 0 0 0-4h3.4a8.4 8.4 0 0 1 0 4h-3.4ZM9.7 10h4.6a12 12 0 0 1 0 4H9.7a12 12 0 0 1 0-4Z"/></svg><span class="language-current">${esc(ui.current)}</span><span class="language-caret" aria-hidden="true">▾</span></button><div class="language-options" role="menu" hidden>${links}</div></div><!-- NEL_LANGUAGE_MENU_END -->`;
}

function graphHtml(tool, locale, ui, esc, copyName, copyDesc) {
  const folder = locale === "en" ? "" : locale + "/";
  const href = (id) => `/tools/${id}/${folder}`;
  const card = (id, label) => `<a class="nel-tool-graph-card" href="${href(id)}"><span class="nel-tool-graph-label">${esc(label)}</span><strong>${esc(copyName(id, locale))}</strong><span class="nel-tool-graph-description">${esc(copyDesc(id, locale))}</span></a>`;
  const related = tool.related.map((id) => `<a class="nel-tool-graph-card" href="${href(id)}"><strong>${esc(copyName(id, locale))}</strong><span class="nel-tool-graph-description">${esc(copyDesc(id, locale))}</span></a>`).join("");
  const stepLabel = `${ui.step} 1 ${ui.of} 2`;
  return `<!-- NEL_TOOL_GRAPH_START -->
<section class="content-section nel-tool-graph" id="nel-tool-graph" aria-labelledby="nel-tool-graph-title" data-tool-id="${tool.id}" data-primary-workflow="${tool.workflow}">
<div class="section-heading"><div><p class="eyebrow">${esc(ui.eyebrow)}</p><h2 id="nel-tool-graph-title">${esc(ui.flowTitle)}</h2></div></div>
<div class="nel-workflow-context"><div><span class="nel-workflow-kicker">${esc(ui.position)}</span><strong>${esc(tool.flowName[locale])}</strong><p>${esc(tool.flowDesc[locale])}</p></div><div class="nel-workflow-step"><strong>${esc(stepLabel)}</strong><div class="nel-workflow-progress" role="progressbar" aria-valuemin="1" aria-valuemax="2" aria-valuenow="1" aria-valuetext="${esc(stepLabel)}" aria-label="${esc(stepLabel)}"><span style="width:50%"></span></div></div></div>
<div class="nel-tool-graph-nav"><div class="nel-tool-graph-card is-muted"><span class="nel-tool-graph-label">${esc(ui.previous)}</span><strong>${esc(ui.startFlow)}</strong></div>${card(tool.partner, ui.next)}</div>
<h3 class="nel-tool-graph-subtitle">${esc(ui.related)}</h3><div class="nel-tool-graph-related">${related}</div>
</section>
<!-- NEL_TOOL_GRAPH_END -->`;
}

function pageHtml(tool, locale, ctx) {
  const { esc, uiFor, copyName, copyDesc, globe } = ctx;
  const ui = uiFor(locale);
  const nested = locale !== "en";
  const up = nested ? "../../../" : "../../";
  const home = nested ? `${up}${ui.folder}/` : up;
  const tools = nested ? `../../${ui.folder}/` : "../";
  const guides = `${home}guides/`;
  const topics = `${home}topics/`;
  const prefix = nested ? "../" : "";
  const canonical = `https://netengineerlab.com/tools/${tool.id}/${nested ? ui.folder + "/" : ""}`;
  const name = tool.name[locale];
  const description = tool.description[locale];
  const seo = tool.seo[locale];
  const faqPairs = tool.faq[locale];
  const faqHtml = faqPairs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("");
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqPairs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
  };
  const fields = tool.fields.map((field) => renderField(field, locale, esc)).join("");
  const outputs = tool.outputs.map((output) => {
    const unit = output.unit[locale] ? `<span class="unit">${esc(output.unit[locale])}</span>` : "";
    return `<article class="metric"><span class="lbl" id="lbl-${output.id}">${esc(output.label[locale])}</span><span class="val" id="out-${output.id}" data-out="${output.id}"><span class="num">—</span>${unit}</span></article>`;
  }).join("");
  const refs = tool.sources.map((url) => `<li><a href="${esc(url)}">${esc(url.replace(/^https:\/\//, ""))}</a></li>`).join("");
  const copy = {
    calculate: ui.calculate, example: ui.example, reset: ui.reset, copy: ui.copy, csv: ui.csv,
    invalid: ui.invalid, ready: ui.ready, status: (tool.status && tool.status[locale]) || {},
    errors: Object.assign({}, COMMON[locale], tool.errors[locale])
  };
  const crumbs = `<nav class="crumbs" aria-label="Breadcrumb"><a href="${home}">${esc(ui.home)}</a> <span aria-hidden="true">/</span> <a href="${tools}">${esc(ui.tools)}</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(name)}</span></nav>`;
  return `<!DOCTYPE html>
<html lang="${ui.htmlLang}" dir="ltr" data-nel-locale="${locale === "pt-br" ? "pt-BR" : locale}" data-nel-route="tools/${tool.id}/">
<head>
<meta charset="utf-8"><meta name="google-adsense-account" content="ca-pub-9550555712788565"><script data-nel-ads-consent>window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});</script><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9550555712788565" crossorigin="anonymous"></script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="app-base" content="${nested ? "../" : "./"}">
<title>${esc(seo)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="icon" href="/assets/icons/favicon.svg?v=1.9.5-06" type="image/svg+xml">
<link rel="stylesheet" href="/assets/css/cookie-consent.css?v=${ASSET.cookieCss}">
<link rel="stylesheet" href="/assets/css/mobile-branding.css?v=${ASSET.mobileBrand}">
<link rel="stylesheet" href="/assets/css/tool-workflow.css?v=${ASSET.workflow}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&amp;family=Geist+Mono:wght@400;500&amp;family=Instrument+Serif:ital@1&amp;display=swap">
<link rel="stylesheet" href="/assets/css/fb-v3.css?v=${ASSET.fb}">
<link rel="stylesheet" href="/assets/css/fb-v3-prod.css?v=${ASSET.fbProd}">
<link rel="stylesheet" href="${prefix}css/style.css">
<script defer src="/assets/js/tool-v3-navigation.js?v=${ASSET.nav}"></script>
<meta name="theme-color" content="#176ff2">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(seo)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="https://netengineerlab.com/assets/images/og-netengineerlab.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(seo)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="https://netengineerlab.com/assets/images/og-netengineerlab.png">
<script type="application/ld+json" data-nel-schema="webpage">{"@context":"https://schema.org","@type":"WebPage","name":${JSON.stringify(name)},"url":${JSON.stringify(canonical)},"description":${JSON.stringify(description)},"inLanguage":${JSON.stringify(ui.htmlLang)},"isPartOf":{"@type":"WebSite","name":"NetEngineerLab","url":"https://netengineerlab.com/"}}</script>
<meta name="nel-framework" content="NetEngineerLab Config-Driven Multilingual V1.9.9-04-p0-p1-correctness-consent-offline">
<meta name="nel-locale" content="${locale === "pt-br" ? "pt-BR" : locale}">
<meta name="nel-route" content="tools/${tool.id}/">
<meta name="nel-available-locales" content="en,zh,es,id,pt-BR">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="https://netengineerlab.com/tools/${tool.id}/">
<link rel="alternate" hreflang="zh-CN" href="https://netengineerlab.com/tools/${tool.id}/zh/">
<link rel="alternate" hreflang="es" href="https://netengineerlab.com/tools/${tool.id}/es/">
<link rel="alternate" hreflang="id" href="https://netengineerlab.com/tools/${tool.id}/id/">
<link rel="alternate" hreflang="pt-BR" href="https://netengineerlab.com/tools/${tool.id}/pt-br/">
<link rel="alternate" hreflang="x-default" href="https://netengineerlab.com/tools/${tool.id}/">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":${JSON.stringify(ui.home)},"item":"https://netengineerlab.com/${nested ? ui.folder + "/" : ""}"},{"@type":"ListItem","position":2,"name":${JSON.stringify(ui.tools)},"item":"https://netengineerlab.com/tools/${nested ? ui.folder + "/" : ""}"},{"@type":"ListItem","position":3,"name":${JSON.stringify(name)},"item":${JSON.stringify(canonical)}}]}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebApplication","name":${JSON.stringify(name)},"url":${JSON.stringify(canonical)},"description":${JSON.stringify(description)},"applicationCategory":"UtilitiesApplication","operatingSystem":"Any","inLanguage":${JSON.stringify(ui.htmlLang)},"isAccessibleForFree":true,"offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}</script>
<script type="application/ld+json" data-nel-schema="faq">${JSON.stringify(faqLd)}</script>
<link rel="stylesheet" href="${up}assets/css/locale-menu.css?v=${ASSET.localeMenu}">
<link rel="stylesheet" href="${up}assets/css/design-tokens.css?v=${ASSET.tokens}">
<link rel="stylesheet" href="${up}assets/css/tool-design-system.css?v=${ASSET.design}">
<link rel="stylesheet" href="${up}assets/css/site-shell.css?v=${ASSET.shell}">
<script defer src="${up}data/locales.js?v=${ASSET.locales}"></script>
<script defer src="${up}data/site-config.js?v=${ASSET.siteConfig}"></script>
<script defer src="${up}assets/js/analytics.js?v=${ASSET.analytics}"></script>
<script defer src="${up}assets/js/adsense.js?v=${ASSET.adsense}"></script>
<script defer src="${up}assets/js/site.js?v=${ASSET.siteJs}"></script>
<link rel="stylesheet" href="${up}assets/css/tool-layout.css?v=${ASSET.layout}">
<link rel="stylesheet" href="${up}assets/css/mobile-field-ops.css?v=${ASSET.fieldOps}">
<link rel="stylesheet" href="${up}assets/css/result-workspace.css?v=${ASSET.resultCss}">
<link rel="manifest" href="${nested ? "../manifest-" + ui.folder + ".webmanifest" : "manifest.webmanifest"}">
<link rel="stylesheet" href="/assets/css/tool-workflow.css?v=${ASSET.workflow}" data-nel-workflow-style>
</head>
<body class="nel-tool-detail-page nel-tool-v3 has-mbar v3" data-nel-template="tool-detail-v1.3.1" data-nel-visual="network-change-planner-reference" data-nel-v3-migrated="1" data-nel-offline-worker="1">
<a class="skip" href="#calculator">${esc(ui.skip)}</a>
<!-- NEL_HEADER_START -->
<header class="site-header site-shell-header" data-nav-open="false">
  <div class="site-shell-header-inner">
    <a class="site-shell-brand brand" href="${home}">
      <img src="${up}assets/images/logo.svg" alt="" width="42" height="42">
      <span><strong>NetEngineerLab</strong><small>${esc(ui.brand)}</small></span>
    </a>
    <button class="site-shell-menu-toggle" type="button" aria-controls="site-shell-nav" aria-expanded="false" aria-label="${esc(ui.openNav)}"><span aria-hidden="true"></span></button>
    <nav id="site-shell-nav" class="site-shell-nav nel-global-nav" aria-label="${esc(ui.navLabel)}">
      <a href="${home}">${esc(ui.home)}</a>
      <a href="${tools}" aria-current="page">${esc(ui.tools)}</a>
      <a href="${guides}">${esc(ui.guides)}</a>
      <a href="${topics}">${esc(ui.topics)}</a>
    </nav>
    <div class="site-shell-actions">
      ${languageMenu(tool, locale, ui, esc)}
      <div class="site-shell-context-action"><a href="#calculator">${esc(ui.start)}</a></div>
    </div>
  </div>
</header>
<!-- NEL_HEADER_END -->
<!-- NEL_TOOL_RETURN_START -->
<nav class="breadcrumbs tool-return-nav" aria-label="Breadcrumb">
  <a href="${home}">${esc(ui.home)}</a>
  <span aria-hidden="true">/</span>
  <a class="tool-return-link" href="${tools}">${esc(ui.tools)}</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">${esc(name)}</span>
</nav>
<!-- NEL_TOOL_RETURN_END -->
<section class="hero nel-tool-hero" aria-hidden="true"><div class="hero-inner"><p class="eyebrow">${esc(tool.hero[locale])}</p><p class="hero-title">${esc(name)}</p><p>${esc(description)}</p><div class="hero-tags">${tool.tags[locale].map((tag) => `<span>${esc(tag)}</span>`).join("")}</div></div></section>
<main id="calculator" class="tool-shell nel-tool-main nel-tool-grid nel-tool-primary-grid" data-engine="${tool.engine}" data-primary="${tool.primary}" data-nel-readout-rows=".metric">
<div class="tool-head">
${crumbs}
<h1 class="tool-page-label">${esc(name)}</h1>
<p class="tool-lede">${esc(description)}</p>
</div>
<div class="workspace">
<section class="input-panel card nel-tool-input fb-panel">
<h2 class="panel-h">${esc(ui.inputs)}</h2>
<p class="hint">${esc(ui.hint)}</p>
<div class="fields">${fields}</div>
<p id="validation" class="validation" role="alert"></p>
<div class="input-actions"><button id="calculateBtn" class="btn btn-primary" type="button">${esc(ui.calculate)}</button><button id="exampleBtn" class="btn btn-ghost" type="button">${esc(ui.example)}</button><button id="resetBtn" class="btn btn-ghost" type="button">${esc(ui.reset)}</button></div>
<div class="formula-card"><h3>${esc(ui.formula)}</h3><code>${esc(tool.formula[locale])}</code><p>${esc(ui.approx)}</p></div>
</section>
<section class="result-panel card nel-tool-result readout" id="result" aria-live="polite">
<h2 class="ro-h">${esc(ui.results)}</h2>
<p id="statusLine" class="hint"></p>
<div class="metric-grid">${outputs}</div>
<div class="result-actions ro-acts"><button id="copyBtn" type="button">${esc(ui.copy)}</button><button id="csvBtn" type="button">${esc(ui.csv)}</button></div>
</section>
</div>
<div class="below">
<nav class="toc" aria-label="${esc(ui.toc)}"><h4>${esc(ui.toc)}</h4><a href="#about-scope">${esc(ui.about)}</a><a href="#methodology">${esc(ui.method)}</a><a href="#faq">${esc(ui.faq)}</a><a href="#references">${esc(ui.refs)}</a><a href="#nel-tool-graph">${esc(ui.flow)}</a></nav>
<div class="prose">
<details class="fb-fold blk" id="about-scope" data-nel-v3-title-normalized="1"><summary class="fb-fold-sum"><span class="fb-fold-title">${esc(ui.about)}</span></summary><div class="fb-fold-body"><p>${esc(tool.about[locale])}</p><p>${esc(ui.approx)}</p><p class="about-meta">${esc(ui.reviewed)}</p></div></details>
<details class="fb-fold blk" id="methodology" data-nel-v3-title-normalized="1"><summary class="fb-fold-sum"><span class="fb-fold-title">${esc(ui.method)}</span></summary><div class="fb-fold-body"><p class="eq">${esc(tool.formula[locale])}</p><p>${esc(tool.method[locale])}</p></div></details>
<div class="blk faq" id="faq"><h2>${esc(ui.faq)}</h2>${faqHtml}</div>
<section class="blk" id="references"><h2>${esc(ui.refs)}</h2><ul class="rel">${refs}</ul></section>
${graphHtml(tool, locale, ui, esc, copyName, copyDesc)}
</div>
</div>
</main>
<!-- NEL_FOOTER_START -->
<footer class="site-shell-footer">
  <div class="site-shell-footer-inner">
    <div class="site-shell-footer-brand"><strong>NetEngineerLab</strong><p>${esc(ui.footer)}</p></div>
    <nav class="site-shell-footer-links" aria-label="Footer navigation">
      <a href="${home}about/">${esc(ui.aboutNav)}</a><a href="${home}contact/">${esc(ui.contact)}</a><a href="${home}privacy/">${esc(ui.privacy)}</a><a href="${home}terms/">${esc(ui.terms)}</a>
    </nav>
    <p class="site-shell-copyright">© 2026 NetEngineerLab.com</p>
  </div>
</footer>
<!-- NEL_FOOTER_END -->
<script type="application/json" id="nel-copy">${JSON.stringify(copy)}</script>
<script src="${prefix}js/engine.js"></script>
<script src="${prefix}js/app.js"></script>
<script src="${prefix}js/pwa.js"></script>
<script src="/assets/js/cookie-consent.js?v=${ASSET.cookieJs}"></script>
<script defer src="/assets/js/tool-shell-v1.9.9-04.js?v=${ASSET.toolShell}"></script>
<script defer src="${up}assets/js/result-workspace.js?v=${ASSET.resultJs}"></script>
</body>
</html>
`;
}

function writeText(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}

function serviceWorker(id) {
  return `"use strict";
const CACHE = "nel-${id}-locale-v1";
const CORE = [
  "./",
  "./index.html",
  "./offline.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./js/app.js",
  "./js/engine.js",
  "./js/pwa.js"
];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("nel-${id}-") && key !== CACHE).map((key) => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => nelScopedCacheMatch(event.request)));
});
/* NEL_SCOPED_CACHE_START */
function nelScopedCacheMatch(request, options) {
  const navigation = typeof request !== "string" && request.mode === "navigate";
  return caches.open(CACHE).then(cache => cache.match(request, navigation ? { ...options, ignoreSearch: true } : undefined));
}
/* NEL_SCOPED_CACHE_END */
`;
}

function registryEntry(tool) {
  const catalog = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "ptBR" };
  const translations = {};
  const searchIntent = {};
  const reviewedAt = {};
  const longTailQuestions = {};
  for (const locale of ["en", "zh", "es", "id", "pt-br"]) {
    const key = catalog[locale];
    translations[key] = { name: tool.name[locale], description: tool.description[locale], tags: tool.tags[locale] };
    searchIntent[key] = tool.description[locale];
    reviewedAt[key] = "2026-12-16";
    longTailQuestions[key] = tool.faq[locale].map((pair) => pair[0]);
  }
  return {
    id: tool.id,
    publishedAt: "2026-12-16",
    order: tool.order,
    status: "active",
    category: tool.category,
    icon: tool.icon,
    translations,
    schemaVersion: "2.1.0",
    domain: tool.domain,
    capabilities: ["calculate", "plan"],
    maturity: "production",
    routes: {
      en: `/tools/${tool.id}/`,
      "zh-CN": `/tools/${tool.id}/zh/`,
      es: `/tools/${tool.id}/es/`,
      id: `/tools/${tool.id}/id/`,
      "pt-BR": `/tools/${tool.id}/pt-br/`
    },
    relationships: { related: tool.related },
    pageContent: { searchIntent, reviewedAt, longTailQuestions, sources: tool.sources }
  };
}

function workflowEntry(tool) {
  const locales = ["en", "zh", "es", "id", "pt-br"];
  const key = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "ptBR" };
  const translations = {};
  const step = {};
  const partner = {};
  for (const locale of locales) {
    translations[key[locale]] = { name: tool.flowName[locale], description: tool.flowDesc[locale] };
    step[key[locale]] = { action: tool.stepAction[locale] };
    partner[key[locale]] = { action: tool.partnerAction[locale] };
  }
  return {
    id: tool.workflow,
    schemaVersion: "2.1.0",
    status: "active",
    domain: tool.domain,
    primary: true,
    translations,
    steps: [
      { order: 1, toolId: tool.id, translations: step },
      { order: 2, toolId: tool.partner, translations: partner }
    ]
  };
}

function patchJsonArray(file, items, idOf) {
  const raw = fs.readFileSync(file, "utf8");
  const list = JSON.parse(raw);
  const seen = new Set(list.map(idOf));
  const fresh = items.filter((item) => !seen.has(idOf(item)));
  if (!fresh.length) return;
  const block = fresh.map((item) => JSON.stringify(item, null, 2).replace(/^/gm, "  ")).join(",\n");
  const trimmed = raw.replace(/\s*\]\s*$/, "").replace(/\s*$/, "");
  const next = trimmed + ",\n" + block + "\n]\n";
  JSON.parse(next);
  fs.writeFileSync(file, next);
}

function patchLocales(root, ids) {
  const file = path.join(root, "website/data/locales.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const locale of doc.locales) {
    if (locale.status !== "pilot" || !Array.isArray(locale.pilotRoutes)) continue;
    for (const id of ids) {
      const route = `tools/${id}/`;
      if (!locale.pilotRoutes.includes(route)) {
        const at = locale.pilotRoutes.indexOf("tools/restconf-request-builder/");
        locale.pilotRoutes.splice(at + 1, 0, route);
      }
    }
  }
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
}

function insertCoreTools(text, ids) {
  const marker = "var CORE_TOOLS = {";
  const start = text.indexOf(marker);
  if (start < 0) throw new Error("CORE_TOOLS object was not found");
  const brace = text.indexOf("{", start);
  let depth = 0;
  let end = -1;
  for (let i = brace; i < text.length; i++) {
    if (text[i] === "{") depth += 1;
    else if (text[i] === "}") {
      depth -= 1;
      if (depth === 0) { end = i; break; }
    }
  }
  if (end < 0) throw new Error("CORE_TOOLS object did not close");
  const body = text.slice(brace, end);
  const missing = ids.filter((id) => !body.includes(`"${id}"`));
  let nextBody = body;
  if (missing.length) {
    const extra = missing.map((id) => `    "${id}": 1`).join(",\n");
    nextBody = body.replace(/\s*$/, "").replace(/,\s*$/, "") + ",\n" + extra + "\n  ";
  }
  const next = text.slice(0, brace) + nextBody + text.slice(end);
  const count = (nextBody.match(/"[a-z0-9-]+": 1/g) || []).length;
  return { text: next, count };
}

function patchCoreTools(root, ids) {
  const file = path.join(root, "website/assets/js/result-workspace.js");
  const inserted = insertCoreTools(fs.readFileSync(file, "utf8"), ids);
  fs.writeFileSync(file, inserted.text);
  const build = path.join(root, "scripts/build-multilingual.js");
  let source = fs.readFileSync(build, "utf8");
  const marker = "const fieldOpsTools=new Set([";
  const start = source.indexOf(marker);
  const end = source.indexOf("]);", start);
  if (start < 0 || end < 0) throw new Error("fieldOpsTools set was not found");
  const block = source.slice(start, end);
  const missing = ids.filter((id) => !block.includes(`"${id}"`));
  if (missing.length) {
    const addition = missing.map((id) => `"${id}"`).join(",");
    source = source.slice(0, end).replace(/\s*$/, "") + ",\n " + addition + "\n" + source.slice(end);
    fs.writeFileSync(build, source);
  }
  const test = path.join(root, "scripts/result-workspace-test.js");
  let spec = fs.readFileSync(test, "utf8");
  spec = spec.replace(/assert\.equal\(Object\.keys\(workspace\.CORE_TOOLS\)\.length, \d+\);/, `assert.equal(Object.keys(workspace.CORE_TOOLS).length, ${inserted.count});`);
  spec = spec.replace(/assert\.equal\(pages\.length, \d+\);/, `assert.equal(pages.length, ${inserted.count * 5});`);
  fs.writeFileSync(test, spec);
}

function render(ctx) {
  const { root, site, tools, esc, uiFor, copyName, copyDesc } = ctx;
  for (const tool of tools) {
    const dir = path.join(site, "tools", tool.id);
    for (const locale of ["en", "zh", "es", "id", "pt-br"]) {
      const file = locale === "en" ? path.join(dir, "index.html") : path.join(dir, locale, "index.html");
      writeText(file, pageHtml(tool, locale, { esc, uiFor, copyName, copyDesc }));
    }
    writeText(path.join(dir, "sw.js"), serviceWorker(tool.id));
    writeText(path.join(dir, "offline.html"), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>${esc(tool.name.en)}</title></head><body><p>${esc(tool.name.en)} is offline.</p></body></html>\n`);
    writeText(path.join(dir, "manifest.webmanifest"), JSON.stringify({
      id: `/tools/${tool.id}/`,
      scope: `/tools/${tool.id}/`,
      display: "standalone",
      start_url: `/tools/${tool.id}/`,
      name: `NetEngineerLab ${tool.name.en}`,
      short_name: tool.name.en,
      description: tool.description.en,
      lang: "en",
      background_color: "#f4f8fd",
      theme_color: "#176ff2",
      icons: [
        { src: "/assets/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/assets/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }
      ]
    }, null, 2) + "\n");
  }
  patchJsonArray(path.join(root, "src/registry/tool-registry.json"), tools.map(registryEntry), (item) => item.id);
  patchJsonArray(path.join(root, "src/registry/workflow-registry.json"), tools.map(workflowEntry), (item) => item.id);
  patchLocales(root, tools.map((tool) => tool.id));
  patchCoreTools(root, tools.map((tool) => tool.id));
  console.log(`Rendered ${tools.length} tools`);
}

module.exports = { render };
