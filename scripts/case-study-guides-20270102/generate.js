"use strict";

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "../..");
const site = path.join(root, "website");
const GUIDES = require("./guides");

const LOCALES = ["en", "zh", "es", "id", "pt-br"];
const CATALOG = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "ptBR" };
const HTML_LANG = { en: "en", zh: "zh-CN", es: "es", id: "id", "pt-br": "pt-BR" };
const FOLDER = { en: "", zh: "zh", es: "es", id: "id", "pt-br": "pt-br" };
const NEL_LOCALE = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "pt-BR" };
const OG_LOCALE = { en: "en_US", zh: "zh_CN", es: "es_ES", id: "id_ID", "pt-br": "pt_BR" };
const DATE = "2027-01-02";

const ADS = `<meta name="google-adsense-account" content="ca-pub-9550555712788565"><script data-nel-ads-consent>window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});</script><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9550555712788565" crossorigin="anonymous"></script>`;
const GLOBE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3.1a15.7 15.7 0 0 0-1.4-3.4A8.1 8.1 0 0 1 18.9 8ZM12 4c.9 1.1 1.6 2.4 2 4h-4c.4-1.6 1.1-2.9 2-4ZM4.3 14a8.4 8.4 0 0 1 0-4h3.4a16 16 0 0 0 0 4H4.3Zm.8 2h3.1a15.7 15.7 0 0 0 1.4 3.4A8.1 8.1 0 0 1 5.1 16Zm3.1-8H5.1a8.1 8.1 0 0 1 4.5-3.4A15.7 15.7 0 0 0 8.2 8ZM12 20c-.9-1.1-1.6-2.4-2-4h4c-.4 1.6-1.1 2.9-2 4Zm2.4-.6a15.7 15.7 0 0 0 1.4-3.4h3.1a8.1 8.1 0 0 1-4.5 3.4ZM16.3 14a14 14 0 0 0 0-4h3.4a8.4 8.4 0 0 1 0 4h-3.4ZM9.7 10h4.6a12 12 0 0 1 0 4H9.7a12 12 0 0 1 0-4Z"/></svg>`;

const UI = {
  en: { home: "Home", tools: "Tools", guides: "Guides", topics: "Topics", brand: "Network Engineering Intelligence Platform", navLabel: "Primary navigation", openNav: "Open navigation", footer: "Professional online tools for telecom and network engineers.", aboutNav: "About", contact: "Contact", privacy: "Privacy", terms: "Terms", crumb: "Breadcrumb", crumbGuides: "Guides", toc: "On this page", faq: "Frequently asked questions", assoc: "Related engineering tools and guides", footerNav: "Footer navigation" },
  zh: { home: "首页", tools: "工具中心", guides: "工程指南", topics: "专题", brand: "网络工程师智能工具平台", navLabel: "主导航", openNav: "打开导航菜单", footer: "面向通信与网络工程师的专业在线工具平台。", aboutNav: "关于", contact: "联系", privacy: "隐私政策", terms: "使用条款", crumb: "面包屑", crumbGuides: "指南", toc: "本页", faq: "常见问题", assoc: "相关工程工具与指南", footerNav: "页脚导航" },
  es: { home: "Inicio", tools: "Herramientas", guides: "Guías", topics: "Temas", brand: "Plataforma de inteligencia para ingeniería de redes", navLabel: "Navegación principal", openNav: "Abrir navegación", footer: "Herramientas profesionales en línea para ingenieros de telecomunicaciones y redes.", aboutNav: "Acerca de", contact: "Contacto", privacy: "Privacidad", terms: "Términos", crumb: "Migas de pan", crumbGuides: "Guías", toc: "En esta página", faq: "Preguntas frecuentes", assoc: "Herramientas y guías de ingeniería relacionadas", footerNav: "Navegación del pie de página" },
  id: { home: "Beranda", tools: "Alat", guides: "Panduan", topics: "Topik", brand: "Platform intelijen rekayasa jaringan", navLabel: "Navigasi utama", openNav: "Buka navigasi", footer: "Alat daring profesional untuk insinyur telekomunikasi dan jaringan.", aboutNav: "Tentang", contact: "Kontak", privacy: "Privasi", terms: "Ketentuan", crumb: "Jejak navigasi", crumbGuides: "Panduan", toc: "Di halaman ini", faq: "Pertanyaan yang sering diajukan", assoc: "Alat dan panduan rekayasa terkait", footerNav: "Navigasi footer" },
  "pt-br": { home: "Início", tools: "Ferramentas", guides: "Guias", topics: "Tópicos", brand: "Plataforma de inteligência para engenharia de redes", navLabel: "Navegação principal", openNav: "Abrir navegação", footer: "Ferramentas profissionais online para engenheiros de telecomunicações e redes.", aboutNav: "Sobre", contact: "Contato", privacy: "Privacidade", terms: "Termos", crumb: "Trilha de navegação", crumbGuides: "Guias", toc: "Nesta página", faq: "Perguntas frequentes", assoc: "Ferramentas e guias de engenharia relacionados", footerNav: "Navegação do rodapé" }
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

function guideHref(slug, locale) {
  return locale === "en" ? `/guides/${slug}/` : `/${FOLDER[locale]}/guides/${slug}/`;
}

function toolHref(id, locale) {
  return locale === "en" ? `../../tools/${id}/` : `../../../tools/${id}/${locale}/`;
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
    const currentAttr = item === locale ? ` aria-current="page"` : "";
    return `<a class="language-option" role="menuitem" href="${guideHref(slug, item)}" lang="${HTML_LANG[item]}" hreflang="${HTML_LANG[item]}"${currentAttr}><span>${names[item]}</span><small>${small[item]}</small></a>`;
  }).join("");
  return `<!-- NEL_LANGUAGE_MENU_START --><div class="language-menu" data-language-menu data-open="false"><button class="language-trigger" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${esc(menuLabel)}">${GLOBE}<span class="language-current">${esc(current)}</span><span class="language-caret" aria-hidden="true">▾</span></button><div class="language-options" role="menu" hidden>${links}</div></div><!-- NEL_LANGUAGE_MENU_END -->`;
}

function hreflangTags(slug) {
  return [
    `<link rel="alternate" hreflang="en" href="https://netengineerlab.com/guides/${slug}/">`,
    `<link rel="alternate" hreflang="zh-CN" href="https://netengineerlab.com/zh/guides/${slug}/">`,
    `<link rel="alternate" hreflang="es" href="https://netengineerlab.com/es/guides/${slug}/">`,
    `<link rel="alternate" hreflang="id" href="https://netengineerlab.com/id/guides/${slug}/">`,
    `<link rel="alternate" hreflang="pt-BR" href="https://netengineerlab.com/pt-br/guides/${slug}/">`,
    `<link rel="alternate" hreflang="x-default" href="https://netengineerlab.com/guides/${slug}/">`
  ].join("\n");
}

function faqHtml(pairs) {
  return pairs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
}

function publisherUrl(locale) {
  return locale === "en" ? "https://netengineerlab.com/" : `https://netengineerlab.com/${FOLDER[locale]}/`;
}

function guidePage(guide, locale) {
  const nested = locale !== "en";
  const up = nested ? "../../../" : "../../";
  const home = nested ? "../../" : "../../";
  const tools = nested ? `../../../tools/${locale}/` : "../../tools/";
  const canonical = `https://netengineerlab.com${guideHref(guide.slug, locale)}`;
  const copy = guide[locale];
  const ui = UI[locale];
  const pub = publisherUrl(locale);
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${canonical}#article`,
        headline: copy.h1,
        description: copy.description,
        url: canonical,
        inLanguage: HTML_LANG[locale],
        datePublished: DATE,
        dateModified: DATE,
        proficiencyLevel: "Expert",
        author: { "@type": "Organization", name: "NetEngineerLab", url: pub },
        publisher: { "@type": "Organization", name: "NetEngineerLab", url: pub, logo: { "@type": "ImageObject", url: "https://netengineerlab.com/assets/images/og-netengineerlab.png" } },
        mainEntityOfPage: { "@type": "WebPage", "@id": canonical }
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        "@id": `${canonical}#faq`
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: pub },
          { "@type": "ListItem", position: 2, name: ui.crumbGuides, item: `https://netengineerlab.com${locale === "en" ? "/guides/" : `/${FOLDER[locale]}/guides/`}` },
          { "@type": "ListItem", position: 3, name: copy.h1, item: canonical }
        ]
      }
    ]
  };
  const toc = copy.toc.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join("");
  const sections = copy.sections.map((section) => `<h2 id="${section.id}">${esc(section.h2)}</h2>\n${section.html}`).join("\n");
  const extraCtas = copy.tools.map((tool) => `<li><a href="${toolHref(tool.id, locale)}">${esc(tool.label)}</a></li>`).join("");
  return `<!DOCTYPE html><html lang="${HTML_LANG[locale]}" dir="ltr"><head><meta charset="utf-8">${ADS}<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(copy.title)}</title><meta name="description" content="${esc(copy.description)}"><link rel="icon" href="${up}assets/icons/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${up}assets/css/site.css"><link rel="stylesheet" href="${up}assets/css/guide.css?v=c1ccd0f51d77"><meta property="og:type" content="article">
<meta property="og:locale" content="${OG_LOCALE[locale]}"><meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(copy.title)}">
<meta property="og:description" content="${esc(copy.description)}">
<meta property="og:image" content="https://netengineerlab.com/assets/images/og-netengineerlab.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(copy.title)}">
<meta name="twitter:description" content="${esc(copy.description)}">
<meta name="twitter:image" content="https://netengineerlab.com/assets/images/og-netengineerlab.png">
<meta name="robots" content="index,follow,max-image-preview:large">
<script type="application/ld+json" data-nel-schema="tech-article">${JSON.stringify(graph)}</script>
<link rel="stylesheet" href="/assets/css/cookie-consent.css?v=2f2c8ab643e6">
<link rel="stylesheet" href="${up}assets/css/design-tokens.css?v=e0f36c1e464e">
<link rel="stylesheet" href="${up}assets/css/site-shell.css?v=cfe5034132d8">
<script type="application/ld+json" data-nel-schema="webpage">${JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: copy.title, url: canonical, description: copy.description, inLanguage: HTML_LANG[locale], isPartOf: { "@type": "WebSite", name: "NetEngineerLab", url: pub } })}</script>
<meta name="nel-framework" content="NetEngineerLab Config-Driven Multilingual V1.9.9-04-p0-p1-correctness-consent-offline">
<meta name="nel-locale" content="${NEL_LOCALE[locale]}">
<meta name="nel-route" content="guides/${guide.slug}/">
<meta name="nel-available-locales" content="en,zh,es,id,pt-BR">
<link rel="canonical" href="${canonical}">
${hreflangTags(guide.slug)}
<link rel="stylesheet" href="${up}assets/css/locale-menu.css?v=7804394246fb">
<script defer src="${up}data/locales.js?v=82812e30c666"></script>
<script defer src="${up}data/site-config.js?v=83744458e18b"></script>
<script defer src="${up}assets/js/analytics.js?v=1156b7864023"></script>
<script defer src="${up}assets/js/adsense.js?v=55f27581dc4a"></script>
<script defer src="${up}assets/js/site.js?v=3a8a80d18714"></script>
</head><body>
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
      <a href="../" aria-current="page">${esc(ui.guides)}</a>
      <a href="../../topics/">${esc(ui.topics)}</a>
    </nav>
    <div class="site-shell-actions">
      ${languageMenu(guide.slug, locale)}
      <div class="site-shell-context-action"></div>
    </div>
  </div>
</header>
<!-- NEL_HEADER_END --><nav class="guide-breadcrumb" aria-label="${esc(ui.crumb)}"><a href="${home}">${esc(ui.home)}</a><span aria-hidden="true">›</span><a href="../">${esc(ui.crumbGuides)}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(copy.h1)}</span></nav><main class="guide-shell" id="main"><section class="guide-hero"><p class="eyebrow">${esc(copy.eyebrow)}</p><h1>${esc(copy.h1)}</h1><p class="guide-lead">${copy.lead}</p><div class="guide-meta">${copy.meta.map((item) => `<span>${esc(item)}</span>`).join("")}</div></section><div class="guide-tool-link"><strong>${esc(copy.toolName)}</strong><p>${copy.toolLead}</p><a href="${toolHref(copy.tools[0].id, locale)}">${esc(copy.toolCta)}</a></div><div class="guide-layout"><article class="guide-article">
${sections}
<div class="guide-tool-link"><strong>${esc(copy.toolName)}</strong><p>${copy.afterTable}</p><ul>${extraCtas}</ul></div>
<h2 id="faq">${esc(ui.faq)}</h2>${faqHtml(copy.faq)}
<!-- NEL_CONTENT_ASSOCIATIONS_START -->
<nav class="nel-content-associations" data-association-id="guide-${guide.slug}" aria-label="${esc(ui.assoc)}"><h2 id="related">${esc(ui.assoc)}</h2><ul></ul></nav>
<!-- NEL_CONTENT_ASSOCIATIONS_END -->
</article><aside class="guide-toc guide-related-side" aria-label="${esc(ui.toc)}"><strong>${esc(ui.toc)}</strong><ul>${toc}<li><a href="#faq">${esc(ui.faq)}</a></li><li><a href="#related">${esc(ui.assoc)}</a></li></ul></aside></div><p class="hub-return">${copy.hubReturn}</p></main><!-- NEL_FOOTER_START -->
<footer class="site-shell-footer">
  <div class="site-shell-footer-inner">
    <div class="site-shell-footer-brand"><strong>NetEngineerLab</strong><p>${esc(ui.footer)}</p></div>
    <nav class="site-shell-footer-links" aria-label="${esc(ui.footerNav)}">
      <a href="../../about/">${esc(ui.aboutNav)}</a><a href="../../contact/">${esc(ui.contact)}</a><a href="../../privacy/">${esc(ui.privacy)}</a><a href="../../terms/">${esc(ui.terms)}</a>
    </nav>
    <p class="site-shell-copyright">© 2026 NetEngineerLab.com</p>
  </div>
</footer>
<!-- NEL_FOOTER_END -->
<script src="/assets/js/cookie-consent.js?v=a60243da0fb7"></script>
</body></html>
`;
}

function writeGuides() {
  for (const guide of GUIDES) {
    for (const locale of LOCALES) {
      const file = locale === "en"
        ? path.join(site, "guides", guide.slug, "index.html")
        : path.join(site, FOLDER[locale], "guides", guide.slug, "index.html");
      writeText(file, guidePage(guide, locale));
    }
  }
}

function insertGuideCards() {
  const files = {
    en: path.join(site, "guides/index.html"),
    zh: path.join(site, "zh/guides/index.html"),
    es: path.join(site, "es/guides/index.html"),
    id: path.join(site, "id/guides/index.html"),
    "pt-br": path.join(site, "pt-br/guides/index.html")
  };
  const go = { en: "Read guide →", zh: "阅读指南 →", es: "Leer la guía →", id: "Baca panduan →", "pt-br": "Ler o guia →" };
  for (const locale of LOCALES) {
    const file = files[locale];
    let html = fs.readFileSync(file, "utf8");
    for (const guide of GUIDES) {
      if (html.includes(`href="${guide.slug}/"`)) continue;
      const copy = guide[locale];
      const card = `<a class="gd-card" href="${guide.slug}/"><strong>${esc(copy.cardTitle)}</strong><p>${esc(copy.cardBlurb)}</p><span class="go">${esc(go[locale])}</span></a>`;
      const group = guide.indexGroup[locale] || guide.indexGroup.en;
      const marker = `id="${group}"`;
      const at = html.indexOf(marker);
      if (at < 0) throw new Error(`guide group ${group} missing in ${file}`);
      const grid = html.indexOf('<div class="gd-grid">', at);
      const close = html.indexOf("</div></section>", grid);
      if (close < 0) throw new Error(`guide group close missing in ${file} for ${group}`);
      html = html.slice(0, close) + card + html.slice(close);
    }
    fs.writeFileSync(file, html);
  }
}

function patchPilotRoutes() {
  const file = path.join(site, "data/locales.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  const routes = GUIDES.map((guide) => `guides/${guide.slug}/`);
  for (const locale of doc.locales) {
    if (locale.status !== "pilot" || !Array.isArray(locale.pilotRoutes)) continue;
    for (const route of routes) {
      if (!locale.pilotRoutes.includes(route)) locale.pilotRoutes.push(route);
    }
  }
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
}

function sitemapGuide(guide) {
  const translations = {};
  const searchIntent = {};
  const primaryTopic = {};
  const longTailQuestions = {};
  const reviewedAt = {};
  for (const locale of LOCALES) {
    const key = CATALOG[locale];
    translations[key] = { title: guide[locale].title, description: guide[locale].description };
    searchIntent[key] = guide[locale].searchIntent;
    primaryTopic[key] = guide[locale].h1;
    longTailQuestions[key] = guide[locale].faq.map((pair) => pair[0]);
    reviewedAt[key] = DATE;
  }
  return {
    id: `guide-${guide.slug}`,
    publishedAt: DATE,
    searchIntent,
    primaryTopic,
    breadcrumb: ["home"],
    structuredData: ["TechArticle", "WebPage", "BreadcrumbList", "FAQPage"],
    relatedContent: guide.relatedContent,
    owner: "NetEngineerLab Editorial",
    reviewedAt,
    pageType: "guide",
    status: "active",
    indexable: true,
    route: `guides/${guide.slug}/`,
    changefreq: "monthly",
    priority: "0.8",
    translations,
    longTailQuestions,
    sources: guide.sources,
    withdrawal: null
  };
}

function patchSitemap() {
  const file = path.join(site, "data/sitemap-routes.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  const seen = new Set(doc.routes.map((route) => route.route));
  for (const guide of GUIDES) {
    if (!seen.has(`guides/${guide.slug}/`)) doc.routes.push(sitemapGuide(guide));
  }
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
}

function patchAssociations() {
  const file = path.join(site, "data/content-associations.json");
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  const seen = new Set(doc.pages.map((page) => page.id));
  for (const guide of GUIDES) {
    const id = `guide-${guide.slug}`;
    if (seen.has(id)) continue;
    const page = {
      id,
      tier: "integrated-new",
      status: "active",
      kind: "article",
      route: `/guides/${guide.slug}/`,
      locales: LOCALES,
      links: guide.associationLinks
    };
    if (guide.exceptions) page.exceptions = guide.exceptions;
    doc.pages.push(page);
  }
  for (const guide of GUIDES) {
    for (const topicRoute of guide.reciprocalTopics || []) {
      const topic = doc.pages.find((page) => page.route === topicRoute && page.kind === "topic");
      if (!topic) continue;
      const already = (topic.links || []).some((link) => link.route === `/guides/${guide.slug}/`);
      if (already) continue;
      const locales = LOCALES.filter((locale) => {
        if (!(topic.locales || []).includes(locale)) return false;
        const filePath = locale === "en"
          ? path.join(site, topicRoute.replace(/^\//, ""), "index.html")
          : path.join(site, FOLDER[locale], topicRoute.replace(/^\//, ""), "index.html");
        return fs.existsSync(filePath);
      });
      if (!locales.length) continue;
      topic.links.push({
        kind: "article",
        route: `/guides/${guide.slug}/`,
        locales,
        anchors: Object.fromEntries(locales.map((locale) => [locale, guide[locale].topicAnchor]))
      });
    }
  }
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
}

function assertMeta() {
  const banned = ["打出", "这一行", "走的这条链", "打开时打印", "抄回", "装入", "盖住", "已复核的工程关联", "继续阅读"];
  for (const guide of GUIDES) {
    for (const locale of LOCALES) {
      const copy = guide[locale];
      const titleLimit = locale === "zh" ? 42 : 65;
      if ([...copy.title].length > titleLimit) throw new Error(`${guide.slug} ${locale} title ${[...copy.title].length} > ${titleLimit}: ${copy.title}`);
      if ([...copy.description].length > 155) throw new Error(`${guide.slug} ${locale} description ${[...copy.description].length} > 155`);
      if (copy.title.includes("'") || copy.description.includes("'")) throw new Error(`${guide.slug} ${locale} apostrophe in meta`);
      if (locale === "zh") {
        const blob = JSON.stringify(copy);
        for (const word of banned) {
          if (blob.includes(word)) throw new Error(`${guide.slug} banned ZH word ${word}`);
        }
      }
    }
  }
}

assertMeta();
writeGuides();
insertGuideCards();
patchPilotRoutes();
patchSitemap();
patchAssociations();
console.log(`Generated ${GUIDES.length * LOCALES.length} case-study guide pages`);
