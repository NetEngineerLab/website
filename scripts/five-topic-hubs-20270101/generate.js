"use strict";

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "../..");
const site = path.join(root, "website");
const TOPICS = require("./topics");
const LOCALES = ["en", "zh", "es", "id", "pt-br"];
const CATALOG = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "ptBR" };
const HTML_LANG = { en: "en", zh: "zh-CN", es: "es", id: "id", "pt-br": "pt-BR" };
const FOLDER = { en: "", zh: "zh", es: "es", id: "id", "pt-br": "pt-br" };
const NEL_LOCALE = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "pt-BR" };

const UI = {
  en: { home: "Home", tools: "Tools", guides: "Guides", topics: "Topics", brand: "Network Engineering Intelligence Platform", navLabel: "Primary navigation", openNav: "Open navigation", footer: "Professional online tools for telecom and network engineers.", aboutNav: "About", contact: "Contact", privacy: "Privacy", terms: "Terms", crumb: "Breadcrumb", toc: "Topic contents", open: "Open tool →", related: "RELATED TOOL", start: "Start here", checks: "What to check", sequence: "Check order", tasks: "Choose the check", calculators: "Open a calculator", sources: "Sources", boundary: "Boundary", faq: "Frequently asked questions", relatedPages: "Related pages", overview: "Overview" },
  zh: { home: "首页", tools: "工具中心", guides: "工程指南", topics: "专题", brand: "网络工程师智能工具平台", navLabel: "主导航", openNav: "打开导航菜单", footer: "面向通信与网络工程师的专业在线工具平台。", aboutNav: "关于", contact: "联系", privacy: "隐私政策", terms: "使用条款", crumb: "面包屑", toc: "本页内容", open: "打开工具 →", related: "相关工具", start: "从这里开始", checks: "要核对什么", sequence: "核对顺序", tasks: "按任务选择", calculators: "打开计算器", sources: "依据", boundary: "边界", faq: "常见问题", relatedPages: "相关页面", overview: "概览" },
  es: { home: "Inicio", tools: "Herramientas", guides: "Guías", topics: "Temas", brand: "Plataforma de inteligencia para ingeniería de redes", navLabel: "Navegación principal", openNav: "Abrir navegación", footer: "Herramientas profesionales en línea para ingenieros de telecomunicaciones y redes.", aboutNav: "Acerca de", contact: "Contacto", privacy: "Privacidad", terms: "Términos", crumb: "Migas de pan", toc: "Contenido del tema", open: "Abrir herramienta →", related: "HERRAMIENTA", start: "Empiece aquí", checks: "Qué revisar", sequence: "Orden de revisión", tasks: "Elija la comprobación", calculators: "Abrir una calculadora", sources: "Fuentes", boundary: "Límite", faq: "Preguntas frecuentes", relatedPages: "Páginas relacionadas", overview: "Resumen" },
  id: { home: "Beranda", tools: "Alat", guides: "Panduan", topics: "Topik", brand: "Platform intelijen rekayasa jaringan", navLabel: "Navigasi utama", openNav: "Buka navigasi", footer: "Alat daring profesional untuk insinyur telekomunikasi dan jaringan.", aboutNav: "Tentang", contact: "Kontak", privacy: "Privasi", terms: "Ketentuan", crumb: "Jejak navigasi", toc: "Isi topik", open: "Buka alat →", related: "ALAT TERKAIT", start: "Mulai di sini", checks: "Apa yang diperiksa", sequence: "Urutan pemeriksaan", tasks: "Pilih pemeriksaan", calculators: "Buka kalkulator", sources: "Sumber", boundary: "Batas", faq: "Pertanyaan yang sering diajukan", relatedPages: "Halaman terkait", overview: "Ikhtisar" },
  "pt-br": { home: "Início", tools: "Ferramentas", guides: "Guias", topics: "Tópicos", brand: "Plataforma de inteligência para engenharia de redes", navLabel: "Navegação principal", openNav: "Abrir navegação", footer: "Ferramentas profissionais online para engenheiros de telecomunicações e redes.", aboutNav: "Sobre", contact: "Contato", privacy: "Privacidade", terms: "Termos", crumb: "Trilha de navegação", toc: "Conteúdo do tema", open: "Abrir ferramenta →", related: "FERRAMENTA", start: "Comece aqui", checks: "O que conferir", sequence: "Ordem de conferência", tasks: "Escolha a conferência", calculators: "Abrir uma calculadora", sources: "Fontes", boundary: "Limite", faq: "Perguntas frequentes", relatedPages: "Páginas relacionadas", overview: "Visão geral" }
};

function esc(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;"
  }[character]));
}

function writeText(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}

function toolHref(id, locale) {
  return locale === "en" ? `../../tools/${id}/` : `../../../tools/${id}/${locale}/`;
}

function guideHref(slug, locale) {
  return locale === "en" ? `../../guides/${slug}/` : `../../guides/${slug}/`;
}

function topicHref(slug, locale) {
  return locale === "en" ? `/topics/${slug}/` : `/${FOLDER[locale]}/topics/${slug}/`;
}

function helpers(locale) {
  return {
    tool: (id) => toolHref(id, locale),
    guide: (slug) => guideHref(slug, locale),
    topic: (slug) => `../${slug}/`
  };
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

function registryMap() {
  const registry = JSON.parse(fs.readFileSync(path.join(root, "src/registry/tool-registry.json"), "utf8"));
  return new Map(registry.map((tool) => [tool.id, tool]));
}

function copyName(byId, id, locale) {
  return byId.get(id).translations[CATALOG[locale]].name;
}

function copyDesc(byId, id, locale) {
  return byId.get(id).translations[CATALOG[locale]].description;
}

function topicPage(topic, locale, byId) {
  const nested = locale !== "en";
  const up = nested ? "../../../" : "../../";
  const home = nested ? `${up}${FOLDER[locale]}/` : up;
  const tools = nested ? `${up}tools/${FOLDER[locale]}/` : `${up}tools/`;
  const guides = `${home}guides/`;
  const topics = "../";
  const canonical = `https://netengineerlab.com${topicHref(topic.slug, locale)}`;
  const title = topic.title[locale];
  const description = topic.description[locale];
  const ui = UI[locale];
  const h = helpers(locale);
  const toolCards = topic.tools.map((id) => `<a href="${toolHref(id, locale)}"><strong>${esc(copyName(byId, id, locale))}</strong><br>${esc(copyDesc(byId, id, locale))}</a>`).join("");
  const related = topic.tools.map((id) => `<section class="topic-tools" aria-label="${esc(ui.related)}"><div><span class="eyebrow">${esc(ui.related)}</span><strong>${esc(copyName(byId, id, locale))}</strong><p>${esc(copyDesc(byId, id, locale))}</p></div><a href="${toolHref(id, locale)}">${esc(ui.open)}</a></section>`).join("\n");
  const sequence = topic.sequence[locale].map((item) => `<li>${esc(item)}</li>`).join("");
  const tasks = topic.tasks[locale](h).map(([heading, text]) => `<li><strong>${esc(heading)}</strong> ${text}</li>`).join("");
  const faqHtml = topic.faq[locale].map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: topic.faq[locale].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
  };
  const sources = topic.sources.map(([url, label, note]) => `<li><a href="${esc(url)}">${esc(label)}</a>. ${esc(note[locale])}</li>`).join("");
  const relatedTopics = topic.relatedTopics.map((slug) => {
    const file = locale === "en"
      ? path.join(site, "topics", slug, "index.html")
      : path.join(site, locale, "topics", slug, "index.html");
    const html = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
    const match = html.match(/<h1>([^<]+)<\/h1>/);
    const label = match ? match[1].replace(/&amp;/g, "&") : slug;
    return `<li><a href="../${slug}/"><strong>${esc(label)}</strong></a></li>`;
  }).join("");
  const hasPart = [
    ...topic.tools.map((id) => ({ "@type": "WebPage", url: `https://netengineerlab.com${locale === "en" ? `/tools/${id}/` : `/tools/${id}/${locale}/`}` })),
    ...topic.relatedTopics.map((slug) => ({ "@type": "WebPage", url: `https://netengineerlab.com${topicHref(slug, locale)}` }))
  ];
  const crumbHome = nested ? `https://netengineerlab.com/${FOLDER[locale]}/` : "https://netengineerlab.com/";
  const crumbTopics = nested ? `https://netengineerlab.com/${FOLDER[locale]}/topics/` : "https://netengineerlab.com/topics/";
  return `<!DOCTYPE html>
<html lang="${HTML_LANG[locale]}" dir="ltr" data-nel-locale="${NEL_LOCALE[locale]}" data-nel-route="topics/${topic.slug}/">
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
<meta name="nel-locale" content="${NEL_LOCALE[locale]}">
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
<link rel="stylesheet" href="${up}assets/css/site-shell.css?v=cfe5034132d8">
<script defer src="${up}data/locales.js?v=f45b35c21da2"></script>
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
<nav class="topic-hub-breadcrumb" aria-label="${esc(ui.crumb)}"><a href="${home}">${esc(ui.home)}</a><span aria-hidden="true">›</span><a href="${topics}">${esc(ui.topics)}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(topic.h1[locale])}</span></nav>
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
  <h2 id="start">${esc(ui.start)}</h2>
  <p>${topic.start[locale](h)}</p>
  <h2 id="checks">${esc(ui.checks)}</h2>
  <p>${topic.checks[locale](h)}</p>
  <h2 id="sequence">${esc(ui.sequence)}</h2>
  <ol>${sequence}</ol>
  <h2 id="tasks">${esc(ui.tasks)}</h2>
  <ul>${tasks}</ul>
  <h2 id="calculators">${esc(ui.calculators)}</h2>
  <div class="guide-related-grid">${toolCards}</div>
  <h2 id="sources">${esc(ui.sources)}</h2>
  <p>${esc(topic.sourcesLead[locale])}</p>
  <ul>${sources}</ul>
  <h2 id="boundary">${esc(ui.boundary)}</h2>
  <p>${topic.boundary[locale](h)}</p>
  <h2 id="faq">${esc(ui.faq)}</h2>
  ${faqHtml}
</article>
<aside class="guide-toc" aria-label="${esc(ui.toc)}">
  <strong>${esc(ui.toc)}</strong>
  <a href="#main">${esc(ui.overview)}</a>
  <a href="#start">${esc(ui.start)}</a>
  <a href="#checks">${esc(ui.checks)}</a>
  <a href="#sequence">${esc(ui.sequence)}</a>
  <a href="#tasks">${esc(ui.tasks)}</a>
  <a href="#calculators">${esc(ui.calculators)}</a>
  <a href="#sources">${esc(ui.sources)}</a>
  <a href="#boundary">${esc(ui.boundary)}</a>
  <a href="#faq">${esc(ui.faq)}</a>
</aside>
</div>
<section class="content-section"><h2>${esc(ui.relatedPages)}</h2><ul>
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
  for (let pass = 0; pass < 2; pass += 1) {
    for (const topic of TOPICS) {
      for (const locale of LOCALES) {
        const file = locale === "en"
          ? path.join(site, "topics", topic.slug, "index.html")
          : path.join(site, FOLDER[locale], "topics", topic.slug, "index.html");
        writeText(file, topicPage(topic, locale, byId));
      }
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
      const marker = topic.directory.after;
      const at = html.indexOf(`href="${marker}/"`);
      if (at < 0) throw new Error(`directory marker ${marker} missing in ${file}`);
      const close = html.indexOf("</a>", at);
      html = html.slice(0, close + 4) + card + html.slice(close + 4);
      const prefix = locale === "en" ? "" : `${FOLDER[locale]}/`;
      const part = `{"@type":"CollectionPage","url":"https://netengineerlab.com/${prefix}topics/${topic.slug}/"}`;
      if (!html.includes(`/topics/${topic.slug}/"}`)) {
        const jsonMarker = `{"@type":"CollectionPage","url":"https://netengineerlab.com/${prefix}topics/${marker}/"}`;
        if (!html.includes(jsonMarker)) throw new Error(`json-ld marker missing in ${file} for ${marker}`);
        html = html.replace(jsonMarker, `${jsonMarker},${part}`);
      }
    }
    fs.writeFileSync(file, html);
  }
}

function patchPilotRoutes() {
  const file = path.join(site, "data/locales.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  const routes = TOPICS.map((topic) => `topics/${topic.slug}/`);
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
    reviewedAt[key] = "2027-01-01";
  }
  return {
    id: `topic-${topic.slug}`,
    publishedAt: "2027-01-01",
    searchIntent,
    primaryTopic,
    breadcrumb: ["home", "topics-directory"],
    structuredData: ["CollectionPage", "WebPage", "FAQPage", "BreadcrumbList"],
    relatedContent: [
      ...topic.tools.map((id) => `/tools/${id}/`),
      ...topic.relatedTopics.map((slug) => `/topics/${slug}/`)
    ],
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

function patchAssociations() {
  const file = path.join(site, "data/content-associations.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  const seen = new Set(doc.pages.map((page) => page.id));
  for (const topic of TOPICS) {
    const id = `topic-${topic.slug}`;
    if (seen.has(id)) continue;
    const locales = ["en", "zh", "es", "id", "pt-br"];
    const links = [];
    for (const tool of topic.associationTools) {
      links.push({
        kind: "tool",
        route: `/tools/${tool.id}/`,
        locales,
        anchors: tool.anchors
      });
    }
    for (const guide of topic.associationGuides) {
      links.push({
        kind: "article",
        route: `/guides/${guide.slug}/`,
        locales,
        anchors: guide.anchors
      });
    }
    const page = {
      id,
      tier: "integrated-new",
      status: "active",
      kind: "topic",
      route: `/topics/${topic.slug}/`,
      locales,
      links
    };
    if (topic.associationGuides.length < 2) {
      page.exceptions = [{
        rule: "topicArticles",
        locales,
        reason: topic.articleException
      }];
    }
    doc.pages.push(page);
  }
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
}

writeTopics();
insertDirectoryCards();
patchPilotRoutes();
patchSitemap();
patchContentRegistry();
patchAssociations();
console.log("Generated 5 topic hubs in 5 locales");
