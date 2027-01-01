"use strict";

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "../..");
const site = path.join(root, "website");
const { UI, esc } = require("../five-category-tools/generate");
const TOOLS = require("./tools");
const TOPICS = require("./topics");
const LOCALES = ["en", "zh", "es", "id", "pt-br"];
const CATALOG = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "ptBR" };
const HTML_LANG = { en: "en", zh: "zh-CN", es: "es", id: "id", "pt-br": "pt-BR" };
const FOLDER = { en: "", zh: "zh", es: "es", id: "id", "pt-br": "pt-br" };

function writeText(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}

function localeFolder(locale) {
  return locale === "en" ? "" : locale + "/";
}

function toolHref(id, locale) {
  return locale === "en" ? `/tools/${id}/` : `/tools/${id}/${locale}/`;
}

function topicHref(slug, locale) {
  return locale === "en" ? `/topics/${slug}/` : `/${locale}/topics/${slug}/`;
}

function hubReturnHtml(topic, locale, nested) {
  const href = nested
    ? `../../../${FOLDER[locale] ? FOLDER[locale] + "/" : ""}topics/${topic.slug}/`
    : `../../topics/${topic.slug}/`;
  const name = topic.h1[locale];
  const text = {
    en: `Part of the <a href="${href}">${esc(name)}</a> topic.`,
    zh: `属于 <a href="${href}">${esc(name)}</a> 专题。`,
    es: `Forma parte del tema de <a href="${href}">${esc(name)}</a>.`,
    id: `Bagian dari topik <a href="${href}">${esc(name)}</a>.`,
    "pt-br": `Parte do tópico de <a href="${href}">${esc(name)}</a>.`
  }[locale];
  return `<p class="hub-return">${text}</p>\n`;
}

function copyAssets() {
  const template = path.join(site, "tools/olt-pon-port-capacity-planner");
  for (const tool of TOOLS) {
    const dir = path.join(site, "tools", tool.id);
    fs.mkdirSync(path.join(dir, "css"), { recursive: true });
    fs.mkdirSync(path.join(dir, "js"), { recursive: true });
    fs.copyFileSync(path.join(template, "css/style.css"), path.join(dir, "css/style.css"));
    fs.copyFileSync(path.join(template, "js/app.js"), path.join(dir, "js/app.js"));
    fs.copyFileSync(path.join(template, "js/pwa.js"), path.join(dir, "js/pwa.js"));
  }
}

function patchRegistriesFirst() {
  const renderPages = require("../five-category-tools/render-pages");
  // render() also writes pages; call the same helpers by requiring after a dummy path.
  // Registry entries are written inside render(), so copyName must fall back to TOOLS.
  return renderPages;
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

function injectHubReturns() {
  const topicBySlug = new Map(TOPICS.map((topic) => [topic.slug, topic]));
  for (const tool of TOOLS) {
    const topic = topicBySlug.get(tool.topic.slug);
    for (const locale of LOCALES) {
      const file = locale === "en"
        ? path.join(site, "tools", tool.id, "index.html")
        : path.join(site, "tools", tool.id, locale, "index.html");
      let html = fs.readFileSync(file, "utf8");
      if (html.includes(`topics/${topic.slug}/`)) continue;
      const marker = "<!-- NEL_TOOL_GRAPH_START -->";
      if (!html.includes(marker)) throw new Error("graph marker missing in " + file);
      html = html.replace(marker, hubReturnHtml(topic, locale, locale !== "en") + marker);
      fs.writeFileSync(file, html);
    }
  }
}

function existingToolFile(id, locale) {
  return locale === "en"
    ? path.join(site, "tools", id, "index.html")
    : path.join(site, "tools", id, locale, "index.html");
}

function injectExistingReturns() {
  for (const topic of TOPICS) {
    for (const id of topic.existingReturns) {
      for (const locale of LOCALES) {
        const file = existingToolFile(id, locale);
        if (!fs.existsSync(file)) throw new Error("missing existing tool page " + file);
        let html = fs.readFileSync(file, "utf8");
        if (html.includes(`topics/${topic.slug}/`)) continue;
        const snippet = hubReturnHtml(topic, locale, locale !== "en");
        if (html.includes("<!-- NEL_TOOL_GRAPH_START -->")) {
          html = html.replace("<!-- NEL_TOOL_GRAPH_START -->", snippet + "<!-- NEL_TOOL_GRAPH_START -->");
        } else if (html.includes("<!-- NEL_FOOTER_START -->")) {
          html = html.replace("<!-- NEL_FOOTER_START -->", snippet + "<!-- NEL_FOOTER_START -->");
        } else if (html.includes("</main>")) {
          html = html.replace("</main>", snippet + "</main>");
        } else {
          throw new Error("no insertion point in " + file);
        }
        fs.writeFileSync(file, html);
      }
    }
  }
}

function languageMenu(slug, locale) {
  const current = { en: "English", zh: "简体中文", es: "Español", id: "Bahasa Indonesia", "pt-br": "Português do Brasil" }[locale];
  const menuLabel = { en: "Language: English", zh: "语言: 简体中文", es: "Idioma: Español", id: "Bahasa: Bahasa Indonesia", "pt-br": "Idioma: Português do Brasil" }[locale];
  const small = {
    en: { en: "English", zh: "Chinese", es: "Spanish", id: "Indonesian", "pt-br": "Brazilian Portuguese" },
    zh: { en: "英语", zh: "简体中文", es: "西班牙语", id: "印尼语", "pt-br": "巴西葡萄牙语" },
    es: { en: "Inglés", zh: "Chino", es: "Español", id: "Indonesio", "pt-br": "Portugués de Brasil" },
    id: { en: "Inggris", zh: "Tionghoa", es: "Spanyol", id: "Indonesia", "pt-br": "Portugis Brasil" },
    "pt-br": { en: "Inglês", zh: "Chinês", es: "Espanhol", id: "Indonésio", "pt-br": "Português do Brasil" }
  }[locale];
  const names = { en: "English", zh: "简体中文", es: "Español", id: "Bahasa Indonesia", "pt-br": "Português do Brasil" };
  const links = LOCALES.map((item) => {
    const href = topicHref(slug, item);
    const currentAttr = item === locale ? ` aria-current="page"` : "";
    return `<a class="language-option" role="menuitem" href="${href}" lang="${HTML_LANG[item]}" hreflang="${HTML_LANG[item]}"${currentAttr}><span>${names[item]}</span><small>${small[item]}</small></a>`;
  }).join("");
  return `<!-- NEL_LANGUAGE_MENU_START --><div class="language-menu" data-language-menu data-open="false"><button class="language-trigger" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${esc(menuLabel)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3.1a15.7 15.7 0 0 0-1.4-3.4A8.1 8.1 0 0 1 18.9 8ZM12 4c.9 1.1 1.6 2.4 2 4h-4c.4-1.6 1.1-2.9 2-4ZM4.3 14a8.4 8.4 0 0 1 0-4h3.4a16 16 0 0 0 0 4H4.3Zm.8 2h3.1a15.7 15.7 0 0 0 1.4 3.4A8.1 8.1 0 0 1 5.1 16Zm3.1-8H5.1a8.1 8.1 0 0 1 4.5-3.4A15.7 15.7 0 0 0 8.2 8ZM12 20c-.9-1.1-1.6-2.4-2-4h4c-.4 1.6-1.1 2.9-2 4Zm2.4-.6a15.7 15.7 0 0 0 1.4-3.4h3.1a8.1 8.1 0 0 1-4.5 3.4ZM16.3 14a14 14 0 0 0 0-4h3.4a8.4 8.4 0 0 1 0 4h-3.4ZM9.7 10h4.6a12 12 0 0 1 0 4H9.7a12 12 0 0 1 0-4Z"/></svg><span class="language-current">${esc(current)}</span><span class="language-caret" aria-hidden="true">▾</span></button><div class="language-options" role="menu" hidden>${links}</div></div><!-- NEL_LANGUAGE_MENU_END -->`;
}

function topicPage(topic, locale, byId) {
  const nested = locale !== "en";
  const up = nested ? "../../../" : "../../";
  const home = nested ? `${up}${FOLDER[locale]}/` : up;
  const tools = nested ? `${up}tools/${FOLDER[locale]}/` : `${up}tools/`;
  const guides = `${home}guides/`;
  const topics = nested ? "../" : "../";
  const canonical = `https://netengineerlab.com${topicHref(topic.slug, locale)}`;
  const title = topic.title[locale];
  const description = topic.description[locale];
  const ui = UI[locale];
  const toolCards = topic.tools.map((id) => {
    const name = byId.get(id).translations[CATALOG[locale]].name;
    const desc = byId.get(id).translations[CATALOG[locale]].description;
    return `<a href="${toolHref(id, locale)}"><strong>${esc(name)}</strong><br>${esc(desc)}</a>`;
  }).join("");
  const relatedEyebrow = { en: "RELATED TOOL", zh: "相关工具", es: "HERRAMIENTA", id: "ALAT TERKAIT", "pt-br": "FERRAMENTA" }[locale];
  const related = topic.tools.map((id) => {
    const name = byId.get(id).translations[CATALOG[locale]].name;
    return `<section class="topic-tools" aria-label="${esc(relatedEyebrow)}"><div><span class="eyebrow">${esc(relatedEyebrow)}</span><strong>${esc(name)}</strong><p>${esc(byId.get(id).translations[CATALOG[locale]].description)}</p></div><a href="${toolHref(id, locale)}">${esc({ en: "Open tool →", zh: "打开工具 →", es: "Abrir herramienta →", id: "Buka alat →", "pt-br": "Abrir ferramenta →" }[locale])}</a></section>`;
  }).join("\n");
  const sequence = topic.sequence[locale].map((item) => `<li>${esc(item)}</li>`).join("");
  const tasks = topic.tasks[locale].map(([title, text]) => `<li><strong>${esc(title)}</strong> ${esc(text)}</li>`).join("");
  const faqHtml = topic.faq[locale].map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: topic.faq[locale].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
  };
  const sources = topic.sources.map(([url, label]) => `<li><a href="${esc(url)}">${esc(label)}</a></li>`).join("");
  const relatedTopics = topic.relatedTopics.map((slug) => {
    const file = locale === "en"
      ? path.join(site, "topics", slug, "index.html")
      : path.join(site, locale, "topics", slug, "index.html");
    const html = fs.readFileSync(file, "utf8");
    const match = html.match(/<h1>([^<]+)<\/h1>/);
    const label = match ? match[1].replace(/&amp;/g, "&") : slug;
    return `<li><a href="${locale === "en" ? "../" + slug + "/" : "../" + slug + "/"}"><strong>${esc(label)}</strong></a></li>`;
  }).join("");
  const hasPart = topic.tools.map((id) => ({ "@type": "WebPage", url: `https://netengineerlab.com${toolHref(id, locale)}` }));
  const crumbHome = nested ? `https://netengineerlab.com/${FOLDER[locale]}/` : "https://netengineerlab.com/";
  const crumbTopics = nested ? `https://netengineerlab.com/${FOLDER[locale]}/topics/` : "https://netengineerlab.com/topics/";
  return `<!DOCTYPE html>
<html lang="${HTML_LANG[locale]}" dir="ltr" data-nel-locale="${locale === "pt-br" ? "pt-BR" : locale}" data-nel-route="topics/${topic.slug}/">
<head>
<meta charset="utf-8"><meta name="google-adsense-account" content="ca-pub-9550555712788565"><script data-nel-ads-consent>window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});</script><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9550555712788565" crossorigin="anonymous"></script>
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta property="og:type" content="website">
<meta property="og:site_name" content="NetEngineerLab">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="https://netengineerlab.com/assets/images/og-netengineerlab.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}assets/icons/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}assets/css/site.css">
<link rel="stylesheet" href="${up}assets/css/guide.css?v=c1ccd0f51d77">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="https://netengineerlab.com/assets/images/og-netengineerlab.png">
<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":ui.home,"item":crumbHome},{"@type":"ListItem","position":2,"name":ui.topics,"item":crumbTopics},{"@type":"ListItem","position":3,"name":topic.h1[locale],"item":canonical}]})}</script>
<link rel="stylesheet" href="/assets/css/cookie-consent.css?v=2f2c8ab643e6">
<link rel="stylesheet" href="${up}assets/css/site-pages-v2.css?v=20261105-v2">
<link rel="stylesheet" href="${up}assets/css/editorial-fresh.css?v=20261206-callout">
<script type="application/ld+json" data-nel-schema="collection">${JSON.stringify({"@context":"https://schema.org","@type":"CollectionPage","name":title,"url":canonical,"description":description,"inLanguage":HTML_LANG[locale],"hasPart":hasPart})}</script>
<link rel="stylesheet" href="${up}assets/css/topic-hub.css?v=5a0cf14d3558">
<script type="application/ld+json" data-nel-schema="webpage">${JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":title,"url":canonical,"description":description,"inLanguage":HTML_LANG[locale],"isPartOf":{"@type":"WebSite","name":"NetEngineerLab","url": nested ? `https://netengineerlab.com/${FOLDER[locale]}/` : "https://netengineerlab.com/"}})}</script>
<meta name="nel-framework" content="NetEngineerLab Config-Driven Multilingual V1.9.9-04-p0-p1-correctness-consent-offline">
<meta name="nel-locale" content="${locale === "pt-br" ? "pt-BR" : locale}">
<meta name="nel-route" content="topics/${topic.slug}/">
<meta name="nel-available-locales" content="en,zh,es,id,pt-BR">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="https://netengineerlab.com/topics/${topic.slug}/">
<link rel="alternate" hreflang="zh-CN" href="https://netengineerlab.com/zh/topics/${topic.slug}/">
<link rel="alternate" hreflang="es" href="https://netengineerlab.com/es/topics/${topic.slug}/">
<link rel="alternate" hreflang="id" href="https://netengineerlab.com/id/topics/${topic.slug}/">
<link rel="alternate" hreflang="pt-BR" href="https://netengineerlab.com/pt-br/topics/${topic.slug}/">
<link rel="alternate" hreflang="x-default" href="https://netengineerlab.com/topics/${topic.slug}/">
<script type="application/ld+json" data-nel-schema="faq">${JSON.stringify(faqLd)}</script>
<link rel="stylesheet" href="${up}assets/css/locale-menu.css?v=7804394246fb">
<link rel="stylesheet" href="${up}assets/css/design-tokens.css?v=e0f36c1e464e">
<link rel="stylesheet" href="${up}assets/css/site-shell.css?v=f427e2f1607b">
<script defer src="${up}data/locales.js?v=fe8713cf751a"></script>
<script defer src="${up}data/site-config.js?v=83744458e18b"></script>
<script defer src="${up}assets/js/analytics.js?v=1156b7864023"></script>
<script defer src="${up}assets/js/adsense.js?v=55f27581dc4a"></script>
<script defer src="${up}assets/js/site.js?v=3a8a80d18714"></script>
</head>
<body class="guide-page topic-hub-page guide-fresh">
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
      <a href="${tools}">${esc(ui.tools)}</a>
      <a href="${guides}">${esc(ui.guides)}</a>
      <a href="${topics}" aria-current="page">${esc(ui.topics)}</a>
    </nav>
    <div class="site-shell-actions">
      ${languageMenu(topic.slug, locale)}
      <div class="site-shell-context-action"></div>
    </div>
  </div>
</header>
<!-- NEL_HEADER_END -->
<nav class="topic-hub-breadcrumb" aria-label="Breadcrumb"><a href="${home}">${esc(ui.home)}</a><span aria-hidden="true">›</span><a href="${topics}">${esc(ui.topics)}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(topic.h1[locale])}</span></nav>
<main class="guide-shell" id="main">
<section class="guide-hero">
  <p class="eyebrow">${esc(topic.eyebrow[locale])}</p>
  <h1>${esc(topic.h1[locale])}</h1>
  <p class="guide-lead">${esc(topic.lead[locale])}</p>
  <div class="guide-meta">${topic.meta[locale].map((item) => `<span>${esc(item)}</span>`).join("")}</div>
</section>
${related}
<div class="guide-layout">
<article class="guide-article">
  <h2 id="start">${esc({ en: "Start here", zh: "从这里开始", es: "Empiece aquí", id: "Mulai di sini", "pt-br": "Comece aqui" }[locale])}</h2>
  <p>${esc(topic.start[locale])}</p>
  <h2 id="checks">${esc({ en: "What to check", zh: "核对什么", es: "Qué revisar", id: "Apa yang diperiksa", "pt-br": "O que conferir" }[locale])}</h2>
  <p>${esc(topic.checks[locale])}</p>
  <h2 id="sequence">${esc({ en: "Check order", zh: "核对顺序", es: "Orden de revisión", id: "Urutan pemeriksaan", "pt-br": "Ordem de conferência" }[locale])}</h2>
  <ol>${sequence}</ol>
  <h2 id="tasks">${esc({ en: "Choose the check", zh: "选择核对项", es: "Elija la comprobación", id: "Pilih pemeriksaan", "pt-br": "Escolha a conferência" }[locale])}</h2>
  <ul>${tasks}</ul>
  <h2 id="calculators">${esc({ en: "Open a calculator", zh: "打开计算器", es: "Abrir una calculadora", id: "Buka kalkulator", "pt-br": "Abrir uma calculadora" }[locale])}</h2>
  <div class="guide-related-grid">${toolCards}</div>
  <h2 id="sources">${esc({ en: "Sources", zh: "来源", es: "Fuentes", id: "Sumber", "pt-br": "Fontes" }[locale])}</h2>
  <ul>${sources}</ul>
  <h2 id="boundary">${esc({ en: "Boundary", zh: "边界", es: "Límite", id: "Batas", "pt-br": "Limite" }[locale])}</h2>
  <p>${esc(topic.boundary[locale])}</p>
  <h2 id="faq">${esc({ en: "Frequently asked questions", zh: "常见问题", es: "Preguntas frecuentes", id: "Pertanyaan yang sering diajukan", "pt-br": "Perguntas frequentes" }[locale])}</h2>
  ${faqHtml}
</article>
<aside class="guide-toc" aria-label="Topic contents">
  <strong>${esc({ en: "Topic contents", zh: "专题目录", es: "Contenido del tema", id: "Isi topik", "pt-br": "Conteúdo do tema" }[locale])}</strong>
  <a href="#main">${esc({ en: "Overview", zh: "概览", es: "Resumen", id: "Ikhtisar", "pt-br": "Visão geral" }[locale])}</a>
  <a href="#start">${esc({ en: "Start here", zh: "从这里开始", es: "Empiece aquí", id: "Mulai di sini", "pt-br": "Comece aqui" }[locale])}</a>
  <a href="#checks">${esc({ en: "What to check", zh: "核对什么", es: "Qué revisar", id: "Apa yang diperiksa", "pt-br": "O que conferir" }[locale])}</a>
  <a href="#sequence">${esc({ en: "Check order", zh: "核对顺序", es: "Orden de revisión", id: "Urutan pemeriksaan", "pt-br": "Ordem de conferência" }[locale])}</a>
  <a href="#tasks">${esc({ en: "Choose the check", zh: "选择核对项", es: "Elija la comprobación", id: "Pilih pemeriksaan", "pt-br": "Escolha a conferência" }[locale])}</a>
  <a href="#calculators">${esc({ en: "Open a calculator", zh: "打开计算器", es: "Abrir una calculadora", id: "Buka kalkulator", "pt-br": "Abrir uma calculadora" }[locale])}</a>
  <a href="#sources">${esc({ en: "Sources", zh: "来源", es: "Fuentes", id: "Sumber", "pt-br": "Fontes" }[locale])}</a>
  <a href="#boundary">${esc({ en: "Boundary", zh: "边界", es: "Límite", id: "Batas", "pt-br": "Limite" }[locale])}</a>
  <a href="#faq">${esc({ en: "Frequently asked questions", zh: "常见问题", es: "Preguntas frecuentes", id: "Pertanyaan yang sering diajukan", "pt-br": "Perguntas frequentes" }[locale])}</a>
</aside>
</div>
<section class="content-section"><h2>${esc({ en: "Related pages", zh: "相关页面", es: "Páginas relacionadas", id: "Halaman terkait", "pt-br": "Páginas relacionadas" }[locale])}</h2><ul>
${relatedTopics}
</ul></section>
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
<script src="/assets/js/cookie-consent.js?v=a60243da0fb7"></script>
</body>
</html>
`;
}

function writeTopics() {
  const byId = registryMap();
  // After render, registry has the new tools.
  const registry = JSON.parse(fs.readFileSync(path.join(root, "src/registry/tool-registry.json"), "utf8"));
  for (const tool of registry) byId.set(tool.id, tool);
  for (const topic of TOPICS) {
    for (const locale of LOCALES) {
      const file = locale === "en"
        ? path.join(site, "topics", topic.slug, "index.html")
        : path.join(site, FOLDER[locale], "topics", topic.slug, "index.html");
      writeText(file, topicPage(topic, locale, byId));
    }
  }
}

function insertDirectoryCards() {
  const files = {
    en: path.join(site, "topics/index.html"),
    zh: path.join(site, "zh/topics/index.html"),
    es: path.join(site, "es/topics/index.html"),
    id: path.join(site, "id/topics/index.html"),
    "pt-br": path.join(site, "pt-br/topics/index.html")
  };
  const open = {
    en: "Explore topic →",
    zh: "进入专题 →",
    es: "Abrir el tema →",
    id: "Buka topik →",
    "pt-br": "Abrir o tema →"
  };
  for (const locale of LOCALES) {
    const file = files[locale];
    let html = fs.readFileSync(file, "utf8");
    for (const topic of TOPICS) {
      if (html.includes(`href="${topic.slug}/"`)) continue;
      const card = `<a class="topic-card" href="${topic.slug}/"><span class="topic-tag">${esc(topic.directory.tag[locale])}</span><strong>${esc(topic.directory.name[locale])}</strong><p>${esc(topic.directory.blurb[locale])}</p><span class="topic-open">${esc(open[locale])}</span></a>`;
      const marker = 'href="path-cost-route-selection/"';
      const at = html.indexOf(marker);
      if (at < 0) throw new Error("directory marker missing in " + file);
      const close = html.indexOf("</a>", at);
      html = html.slice(0, close + 4) + card + html.slice(close + 4);
      const part = `{"@type":"CollectionPage","url":"https://netengineerlab.com/${locale === "en" ? "" : FOLDER[locale] + "/"}topics/${topic.slug}/"}`;
      if (!html.includes(`/topics/${topic.slug}/"}`)) {
        html = html.replace(/(\{"@type":"CollectionPage","url":"https:\/\/netengineerlab.com\/(?:zh\/|es\/|id\/|pt-br\/)?topics\/path-cost-route-selection\/"\})/, `$1,${part}`);
      }
    }
    fs.writeFileSync(file, html);
  }
}

function patchPilotRoutes() {
  const file = path.join(site, "data/locales.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  const routes = [
    ...TOOLS.map((tool) => `tools/${tool.id}/`),
    ...TOPICS.map((topic) => `topics/${topic.slug}/`)
  ];
  for (const locale of doc.locales) {
    if (locale.status !== "pilot" || !Array.isArray(locale.pilotRoutes)) continue;
    for (const route of routes) {
      if (!locale.pilotRoutes.includes(route)) locale.pilotRoutes.push(route);
    }
  }
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
}

function sitemapTopic(topic) {
  const translations = {};
  const searchIntent = {};
  const primaryTopic = {};
  const longTailQuestions = {};
  const reviewedAt = {};
  for (const locale of LOCALES) {
    const key = CATALOG[locale];
    translations[key] = { title: topic.title[locale], description: topic.description[locale] };
    searchIntent[key] = topic.description[locale];
    primaryTopic[key] = topic.h1[locale];
    longTailQuestions[key] = [topic.faq[locale][0][0]];
    reviewedAt[key] = "2026-12-29";
  }
  return {
    id: `topic-${topic.slug}`,
    publishedAt: topic.publishedAt,
    searchIntent,
    primaryTopic,
    breadcrumb: ["home", "topics-directory"],
    structuredData: ["CollectionPage", "WebPage", "FAQPage", "BreadcrumbList"],
    relatedContent: topic.tools.map((id) => `/tools/${id}/`),
    owner: "NetEngineerLab Editorial",
    reviewedAt,
    pageType: "hub",
    status: "active",
    indexable: true,
    route: `topics/${topic.slug}/`,
    changefreq: "monthly",
    priority: "0.8",
    translations,
    longTailQuestions,
    sources: topic.sources.map((pair) => pair[0]),
    withdrawal: null
  };
}

function patchSitemap() {
  const file = path.join(site, "data/sitemap-routes.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  const seen = new Set(doc.routes.map((route) => route.route));
  for (const topic of TOPICS) {
    if (!seen.has(`topics/${topic.slug}/`)) doc.routes.push(sitemapTopic(topic));
  }
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
}

function patchContentRegistry() {
  const file = path.join(site, "data/content-registry.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  const seen = new Set(doc.topics.map((topic) => topic.slug));
  for (const topic of TOPICS) {
    if (seen.has(topic.slug)) continue;
    doc.topics.push({
      id: `topic-${topic.slug}`,
      slug: topic.slug,
      title: topic.h1.en,
      definition: topic.description.en
    });
  }
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
}

function patchIntentMap() {
  const file = path.join(root, "scripts/seo-geo-coverage-audit.js");
  let text = fs.readFileSync(file, "utf8");
  const additions = [
    ['"ieee8023-poe-class-power-calculator":"sizing"', "sizing"],
    ['"tia568-copper-channel-loss-calculator":"validation"', "validation"],
    ['"clos-leaf-spine-radix-calculator":"planning"', "planning"],
    ['"ieee8023-oma-power-calculator":"calculation"', "calculation"],
    ['"ieee8023-pcs-lane-rate-calculator":"calculation"', "calculation"]
  ];
  for (const [entry] of additions) {
    if (text.includes(entry.split(":")[0])) continue;
    text = text.replace(
      '"olt-pon-port-capacity-planner":"planning"',
      `"olt-pon-port-capacity-planner":"planning",\n  ${entry}`
    );
  }
  fs.writeFileSync(file, text);
}

function patchBrowserSpec() {
  const file = path.join(root, "tests/browser/tools.spec.js");
  let text = fs.readFileSync(file, "utf8");
  const rows = [
    '  ,"ieee8023-poe-class-power-calculator":["#out-pdMaxW .num","—"]',
    '  ,"tia568-copper-channel-loss-calculator":["#out-limitDb .num","—"]',
    '  ,"clos-leaf-spine-radix-calculator":["#out-oversub .num","—"]',
    '  ,"ieee8023-oma-power-calculator":["#out-omaDbm .num","—"]',
    '  ,"ieee8023-pcs-lane-rate-calculator":["#out-laneRateGbps .num","—"]'
  ];
  for (const row of rows) {
    if (text.includes(row.trim().slice(1))) continue;
    text = text.replace(
      '  ,"pathway-fill-calculator":["#out-fillPercent .num","—"]',
      `  ,"pathway-fill-calculator":["#out-fillPercent .num","—"]\n${row}`
    );
  }
  fs.writeFileSync(file, text);
}

function patchPackage() {
  const file = path.join(root, "package.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  doc.scripts["test:five-tools-three-topics"] = TOOLS.map((tool) => `node website/tools/${tool.id}/docs/engine-test.js`).join(" && ");
  if (!doc.scripts.test.includes("test:five-tools-three-topics")) {
    doc.scripts.test = doc.scripts.test.replace("npm run test:five-more-tools", "npm run test:five-more-tools && npm run test:five-tools-three-topics");
  }
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
}

function patchIsolation() {
  const file = path.join(root, "scripts/pilot-locale-isolation-test.js");
  let text = fs.readFileSync(file, "utf8");
  for (const tool of TOOLS) {
    if (!text.includes(`"${tool.id}"`)) {
      text = text.replace('"restconf-request-builder"]', `"restconf-request-builder","${tool.id}"]`);
    }
  }
  fs.writeFileSync(file, text);
}

copyAssets();
renderTools();
injectHubReturns();
injectExistingReturns();
writeTopics();
insertDirectoryCards();
patchPilotRoutes();
patchSitemap();
patchContentRegistry();
patchIntentMap();
patchBrowserSpec();
patchPackage();
patchIsolation();
console.log("Generated 5 tools and 3 topic hubs");
