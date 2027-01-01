#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { applyGlossaryToHtml, repairJsonLdHtml } = require("./lib/jsonld-localize");
const { normalizeBreadcrumbs } = require("./lib/seo-resolver");
const dom = require("./lib/tool-v3-dom");

const siteRoot = path.join(__dirname, "..", "website");

// schema.org types and properties this site actually emits. @-keywords are included.
const SCHEMA_TYPES = new Set([
  "Answer",
  "AboutPage",
  "Article",
  "BreadcrumbList",
  "CollectionPage",
  "FAQPage",
  "ImageObject",
  "ItemList",
  "LearningResource",
  "ListItem",
  "Offer",
  "Organization",
  "Person",
  "Question",
  "TechArticle",
  "WebApplication",
  "WebPage",
  "WebPageElement",
  "WebSite"
]);

const SCHEMA_KEYS = new Set([
  "@context",
  "@graph",
  "@id",
  "@type",
  "acceptedAnswer",
  "alternateName",
  "applicationCategory",
  "applicationSubCategory",
  "author",
  "breadcrumb",
  "browserRequirements",
  "dateModified",
  "datePublished",
  "description",
  "hasPart",
  "headline",
  "inLanguage",
  "isAccessibleForFree",
  "isPartOf",
  "item",
  "itemListElement",
  "logo",
  "mainEntity",
  "mainEntityOfPage",
  "name",
  "numberOfItems",
  "offers",
  "operatingSystem",
  "position",
  "price",
  "proficiencyLevel",
  "priceCurrency",
  "publisher",
  "sameAs",
  "softwareVersion",
  "text",
  "url"
]);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function jsonLdBlocks(html) {
  const blocks = [];
  const pattern = /<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = pattern.exec(html))) blocks.push(match[1].trim());
  return blocks;
}

function checkNode(node, file, errors) {
  if (Array.isArray(node)) {
    node.forEach(item => checkNode(item, file, errors));
    return;
  }
  if (!node || typeof node !== "object") return;
  if (Object.prototype.hasOwnProperty.call(node, "@type")) {
    const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
    for (const type of types) {
      if (typeof type !== "string" || !SCHEMA_TYPES.has(type)) {
        errors.push(`${file}: @type ${JSON.stringify(type)} is not an allowlisted schema.org type`);
      }
    }
  }
  for (const key of Object.keys(node)) {
    if (!SCHEMA_KEYS.has(key)) errors.push(`${file}: JSON-LD key ${JSON.stringify(key)} is not an allowlisted schema.org property or @-keyword`);
    checkNode(node[key], file, errors);
  }
}

const sitemapLocs = new Set([...fs.readFileSync(path.join(siteRoot, "sitemap.xml"), "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]));
const errors = [];
let blocks = 0;
let pages = 0;
for (const file of walk(siteRoot)) {
  const rel = path.relative(siteRoot, file).split(path.sep).join("/");
  const html = fs.readFileSync(file, "utf8");
  const found = jsonLdBlocks(html);
  if (!found.length) continue;
  pages += 1;
  for (const body of found) {
    blocks += 1;
    let data;
    try {
      data = JSON.parse(body);
    } catch (error) {
      errors.push(`${rel}: JSON-LD did not parse (${error.message})`);
      continue;
    }
    checkNode(data, rel, errors);
    checkBreadcrumbs(data, rel, errors);
  }
}
assert.ok(pages > 0 && blocks > 0, "built HTML should contain JSON-LD blocks");
assert.deepEqual(errors, [], errors.slice(0, 20).join("\n"));

const droppedGuides = normalizeBreadcrumbs(
  '<script type="application/ld+json">{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://netengineerlab.com/"},{"@type":"ListItem","position":2,"name":"Guides","item":"https://netengineerlab.com/guides"},{"@type":"ListItem","position":3,"name":"Page","item":"https://netengineerlab.com/guides/pon-splitter-loss-guide"}]}</script>',
  { canonical: "https://netengineerlab.com/guides/pon-splitter-loss-guide/", siteUrl: "https://netengineerlab.com", sitemapPaths: sitemapLocs }
);
assert.ok(!droppedGuides.includes("/guides\""), "breadcrumb JSON-LD must drop the /guides index");
assert.ok(droppedGuides.includes("https://netengineerlab.com/guides/pon-splitter-loss-guide/"), "breadcrumb JSON-LD must keep the canonical trailing-slash URL");

function checkBreadcrumbs(node, file, sink) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    node.forEach(item => checkBreadcrumbs(item, file, sink));
    return;
  }
  if (node["@type"] === "BreadcrumbList" && Array.isArray(node.itemListElement)) {
    for (const item of node.itemListElement) {
      const url = item && item.item;
      if (typeof url !== "string" || !sitemapLocs.has(url)) {
        sink.push(`${file}: breadcrumb item URL ${JSON.stringify(url)} is not a sitemap loc`);
      }
    }
  }
  for (const value of Object.values(node)) checkBreadcrumbs(value, file, sink);
}

const glossary = [
  ["FAQ", "Preguntas frecuentes"],
  ["FAQ", "常见问题"],
  ["FAQ", "Tanya jawab"],
  ["FAQ", "Perguntas"],
  ["of", "de"],
  ["Run", "Ejecutar"],
  ["soft", "sdet"],
  ["off", "def"]
];
const sample = [
  "<h2>FAQ</h2><p>Professional software offers a Runtime estimate.</p>",
  '<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","name":"FAQ","description":"Professional","softwareVersion":"1.0.0","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}</script>'
].join("");
const localized = applyGlossaryToHtml(sample, glossary);
assert.match(localized, /<h2>Preguntas frecuentes<\/h2>/, "visible copy may be glossary-translated");
const localizedData = JSON.parse(jsonLdBlocks(localized)[0]);
assert.equal(localizedData["@type"], "FAQPage");
assert.equal(localizedData.name, "Preguntas frecuentes");
assert.equal(localizedData.softwareVersion, "1.0.0");
assert.equal(localizedData.offers["@type"], "Offer");
assert.equal(Object.prototype.hasOwnProperty.call(localizedData, "sdetwareVersion"), false);
assert.equal(Object.prototype.hasOwnProperty.call(localizedData, "defers"), false);

const broken = '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Preguntas frecuentesPage","sdetwareVersion":"1.1.1","defers":{"@type":"Offer","name":"FAQ"}}</script><script type="application/ld+json">{"@graph":[{"@type":"常见问题Page","name":"常见问题"},{"@type":"Tanya jawabPage","mainEntity":[{"@type":"Question","name":"Q","acceptedAnswer":{"@type":"Answer","text":"A"}}]},{"@type":"PerguntasPage"},{"@type":"Perguntas frequentesPage"}]}</script>';
const repaired = repairJsonLdHtml(broken);
const repairedBlocks = jsonLdBlocks(repaired).map(body => JSON.parse(body));
assert.equal(repairedBlocks[0]["@type"], "FAQPage");
assert.equal(repairedBlocks[0].softwareVersion, "1.1.1");
assert.equal(repairedBlocks[0].offers["@type"], "Offer");
assert.equal(repairedBlocks[0].offers.name, "FAQ");
assert.equal(repairedBlocks[1]["@graph"][0]["@type"], "FAQPage");
assert.equal(repairedBlocks[1]["@graph"][1]["@type"], "FAQPage");
assert.equal(repairedBlocks[1]["@graph"][1].mainEntity[0]["@type"], "Question");
assert.equal(repairedBlocks[1]["@graph"][1].mainEntity[0].acceptedAnswer["@type"], "Answer");
assert.equal(repairedBlocks[1]["@graph"][2]["@type"], "FAQPage");
assert.equal(repairedBlocks[1]["@graph"][3]["@type"], "FAQPage");
assert.doesNotMatch(repaired, /Preguntas frecuentesPage|常见问题Page|Tanya jawabPage|PerguntasPage|sdetwareVersion|"defers"/);

// One visible FAQ per page. Guide and topic mains are the centered column, so a
// FAQ, cluster link, or related-pages block after </main> is the unstyled
// duplicate this build step must not emit. Calculator mains are a two-column
// grid; their single supporting FAQ stays a body > .content-section, which the
// tool stylesheet centers. Nesting that section would put it in the grid.
const FAQ_HEADING = /<h([1-3])\b[^>]*>\s*((?:Frequently asked questions|常见问题|Preguntas frecuentes)(?:\s+[^<]{0,40})?)\s*<\/h\1>/gi;
const FAQ_PAIRS = /<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p\b[^>]*>([\s\S]*?)<\/p>/gi;

function faqPlain(value) {
  return String(value || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tagBounds(html, tag, openEnd) {
  const pattern = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
  pattern.lastIndex = openEnd;
  let depth = 1;
  let match;
  while ((match = pattern.exec(html))) {
    depth += match[1] ? -1 : 1;
    if (depth === 0) return { innerEnd: match.index, end: pattern.lastIndex };
  }
  return null;
}

function pageMain(html) {
  const open = html.match(/<main\b[^>]*>/i);
  if (!open) return null;
  const innerStart = open.index + open[0].length;
  const bounds = tagBounds(html, "main", innerStart);
  if (!bounds) return null;
  const tool = /\b(?:tool-shell|nel-tool-grid|nel-tool-main|calculator-shell)\b/.test(open[0])
    || /\bid\s*=\s*["']calculator["']/i.test(open[0]);
  return { innerStart, innerEnd: bounds.innerEnd, tool };
}

function questionsIn(region, includeFolds) {
  const tree = dom.parse(region);
  const details = dom.all(tree, node => node.tag === "details" && (includeFolds || !dom.has(node, "fb-fold")))
    .map(node => {
      const summary = node.children.find(child => typeof child !== "string" && child.tag === "summary");
      // A nested details entry owns its own answer; never borrow that paragraph.
      function firstParagraph(parent) {
        for (const child of parent.children || []) {
          if (typeof child === "string" || child.tag === "details" || child.tag === "summary") continue;
          if (child.tag === "p") return child;
          const found = firstParagraph(child);
          if (found) return found;
        }
      }
      const answer = firstParagraph(node);
      return { question: faqPlain(summary && dom.render(summary)), answer: faqPlain(answer && dom.render(answer)) };
    })
    .filter(item => item.question && item.answer);
  if (details.length) return details;
  return [...region.matchAll(new RegExp(FAQ_PAIRS.source, "gi"))]
    .map(match => ({ question: faqPlain(match[1]), answer: faqPlain(match[2]) }))
    .filter(item => item.question && item.answer);
}

function faqSchemas(html) {
  const found = [];
  const walkNode = node => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach(walkNode);
      return;
    }
    if (node["@type"] === "FAQPage" && Array.isArray(node.mainEntity)) found.push(node);
    if (node["@graph"]) walkNode(node["@graph"]);
  };
  for (const body of jsonLdBlocks(html)) {
    try { walkNode(JSON.parse(body)); } catch { /* schema parse errors are reported above */ }
  }
  return found;
}

const faqErrors = [];
let faqPages = 0;
for (const file of walk(siteRoot)) {
  const rel = path.relative(siteRoot, file).split(path.sep).join("/");
  if (rel.includes("offline.html")) continue;
  const html = fs.readFileSync(file, "utf8");
  const headings = [...html.matchAll(new RegExp(FAQ_HEADING.source, "gi"))];
  if (headings.length) faqPages += 1;
  if (headings.length > 1) faqErrors.push(`${rel}: ${headings.length} FAQ headings`);
  const injected = [...html.matchAll(/<section\b[^>]*\bdata-nel-faq\s*=\s*["']visible["']/gi)];
  if (injected.length > 1) faqErrors.push(`${rel}: ${injected.length} injected FAQ sections`);
  const main = pageMain(html);
  if (main && !main.tool) {
    for (const heading of headings) {
      if (heading.index < main.innerStart || heading.index > main.innerEnd) {
        faqErrors.push(`${rel}: FAQ heading is outside <main>`);
      }
    }
    for (const marker of ["data-nel-faq=\"visible\"", "data-nel-editorial-links", "data-nel-cluster-link"]) {
      let from = 0;
      let index = html.indexOf(marker, from);
      while (index !== -1) {
        if (index < main.innerStart || index > main.innerEnd) faqErrors.push(`${rel}: ${marker} is outside <main>`);
        from = index + marker.length;
        index = html.indexOf(marker, from);
      }
    }
  }
  const schemas = faqSchemas(html);
  if (schemas.length > 1) faqErrors.push(`${rel}: ${schemas.length} FAQPage schemas`);
  const tree = dom.parse(html);
  const migrated = dom.all(tree, node => node.tag === "body" && /\sdata-nel-v3-migrated(?:\s|=|>)/i.test(node.start)).length > 0;
  let regionQuestions = [];
  const canonicalFaq = dom.all(tree, node => (node.tag === "div" || node.tag === "section") && dom.attr(node, "id") === "faq");
  if (migrated && canonicalFaq.length !== 1) {
    if (schemas.length || headings.length) faqErrors.push(`${rel}: migrated page must have exactly one canonical div#faq (${canonicalFaq.length} found)`);
  }
  if (canonicalFaq.length === 1) {
    regionQuestions = questionsIn(dom.render(canonicalFaq[0]));
  } else if (headings.length === 1) {
    const start = headings[0].index + headings[0][0].length;
    const rest = html.slice(start);
    const nextHeading = rest.search(/<h2\b/i);
    regionQuestions = questionsIn(nextHeading >= 0 ? rest.slice(0, nextHeading) : rest, true);
  }
  if (schemas.length === 1) {
    const visible = migrated ? regionQuestions : (regionQuestions.length ? regionQuestions : questionsIn(html));
    const entities = schemas[0].mainEntity.map(entity => ({
      question: faqPlain(entity?.name),
      answer: faqPlain(entity?.acceptedAnswer?.text)
    }));
    if (!visible.length) faqErrors.push(`${rel}: FAQPage has no matching visible FAQ`);
    else if (entities.length !== visible.length || entities.some((entity, index) => entity.question !== visible[index].question || entity.answer !== visible[index].answer)) {
      faqErrors.push(`${rel}: FAQPage does not match the visible FAQ (${entities.length} schema, ${visible.length} visible)`);
    }
  } else if (regionQuestions.length) {
    faqErrors.push(`${rel}: visible FAQ has no FAQPage schema`);
  }
}
assert.deepEqual(faqErrors, [], faqErrors.slice(0, 20).join("\n"));

console.log(`JSON-LD schema tests: PASS (${pages} pages, ${blocks} blocks; glossary does not rewrite keys or @type; ${faqPages} pages have one FAQ heading).`);
