"use strict";

// Near-duplicate FAQ headings. Token overlap is not enough: a second Chinese
// block can differ only by spaces ("为什么 100 Mbps" vs "为什么100 Mbps"), and
// those spaces change where the tokens split. This comparator also treats
// minor phrasing ("该用" vs "应该用") and reordered questions as the same
// heading, while a changed number or unit (10G vs 100G, PoE vs PUE) stays distinct.

const FAQ_HEADING = /<h([1-3])\b[^>]*>\s*(?:Frequently asked questions|常见问题|Preguntas frecuentes|Perguntas frequentes|Pertanyaan yang sering diajukan|Tanya jawab|FAQ)(?:\s+[^<]{0,48})?\s*<\/h\1>/i;
const UNIT_RE = /\b(?:gbps|mbps|kbps|gib|mib|kib|tib|gb|mb|kb|tb|rtt|tcp|udp|qos|poe|pue|vlan|mtu|qsfp|sfp|gpon|epon|otdr|lacp|rstp|stp|ospf|bgp|ipv6|ipv4|\d+[a-z]{1,6}|[a-z]{1,6}\d+)\b/gi;

function plain(value) {
  return String(value || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;|\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function questionText(item) {
  return plain(item && (item.question || item.name));
}

function answerText(item) {
  return plain(item && item.answer);
}

function normalized(value) {
  return plain(value).normalize("NFKC").toLowerCase().replace(/应该/g, "应").replace(/该/g, "应").replace(/[\s\p{P}\p{S}]+/gu, "");
}

function numberKey(value) {
  return (plain(value).normalize("NFKC").toLowerCase().match(/\d+(?:[.,]\d+)?/g) || []).sort().join("\0");
}

function unitKey(value) {
  return (plain(value).normalize("NFKC").toLowerCase().match(UNIT_RE) || []).sort().join("\0");
}

function levenshtein(left, right) {
  if (left === right) return 0;
  const gap = Math.abs(left.length - right.length);
  if (gap / Math.max(left.length, right.length) > 0.4) return Math.max(left.length, right.length);
  const row = new Array(right.length + 1);
  for (let column = 0; column <= right.length; column++) row[column] = column;
  for (let i = 1; i <= left.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let column = 1; column <= right.length; column++) {
      const current = row[column];
      const cost = left[i - 1] === right[column - 1] ? 0 : 1;
      row[column] = Math.min(row[column] + 1, row[column - 1] + 1, previous + cost);
      previous = current;
    }
  }
  return row[right.length];
}

function similarity(left, right) {
  if (!left || !right) return 0;
  if (left === right) return 1;
  return 1 - levenshtein(left, right) / Math.max(left.length, right.length);
}

function characterJaccard(left, right) {
  const leftCounts = new Map();
  const rightCounts = new Map();
  for (const char of left) leftCounts.set(char, (leftCounts.get(char) || 0) + 1);
  for (const char of right) rightCounts.set(char, (rightCounts.get(char) || 0) + 1);
  let shared = 0;
  let union = 0;
  for (const key of new Set([...leftCounts.keys(), ...rightCounts.keys()])) {
    const leftCount = leftCounts.get(key) || 0;
    const rightCount = rightCounts.get(key) || 0;
    shared += Math.min(leftCount, rightCount);
    union += Math.max(leftCount, rightCount);
  }
  return union ? shared / union : 0;
}

function faqNearDuplicate(left, right) {
  const leftQuestion = questionText(left);
  const rightQuestion = questionText(right);
  if (!leftQuestion || !rightQuestion) return false;
  if (numberKey(leftQuestion) !== numberKey(rightQuestion)) return false;
  if (unitKey(leftQuestion) !== unitKey(rightQuestion)) return false;
  const leftNorm = normalized(leftQuestion);
  const rightNorm = normalized(rightQuestion);
  if (!leftNorm || !rightNorm) return false;
  if (leftNorm === rightNorm) return true;
  const questionScore = similarity(leftNorm, rightNorm);
  if (questionScore >= 0.8) return true;
  if (characterJaccard(leftNorm, rightNorm) >= 0.82) return true;
  const leftAnswer = normalized(answerText(left));
  const rightAnswer = normalized(answerText(right));
  if (!leftAnswer || !rightAnswer) return false;
  return questionScore >= 0.62 && similarity(leftAnswer, rightAnswer) >= 0.62;
}

function formatScore(item) {
  const question = questionText(item);
  const answer = answerText(item);
  const spaced = /[\u3400-\u9fff]\s+[A-Za-z0-9]|[A-Za-z0-9]\s+[\u3400-\u9fff]/;
  let score = 0;
  if (spaced.test(question)) score += 2;
  if (spaced.test(answer)) score += 2;
  if (/[。！？.!?]$/.test(answer)) score += 1;
  return score;
}

function preferFaqItem(left, right) {
  const delta = formatScore(left) - formatScore(right);
  if (delta !== 0) return delta > 0 ? left : right;
  return (left.start || 0) <= (right.start || 0) ? left : right;
}

function elementBounds(html, tag, openEnd) {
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

function questionsInRegion(region) {
  const found = [];
  const pattern = /<details\b([^>]*)>/gi;
  let match;
  while ((match = pattern.exec(region))) {
    if (/\bclass\s*=\s*["'][^"']*\b(?:fb-fold|adv)\b/.test(match[1] || "")) continue;
    const bounds = elementBounds(region, "details", pattern.lastIndex);
    if (!bounds) continue;
    const block = region.slice(match.index, bounds.end);
    const summary = block.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
    const paragraph = block.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
    const question = plain(summary && summary[1]);
    const answer = plain(paragraph && paragraph[1]);
    if (question && answer) found.push({ question, answer, start: match.index, end: bounds.end });
    pattern.lastIndex = bounds.end;
  }
  if (found.length) return found;
  const pairs = /<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  while ((match = pairs.exec(region))) {
    const question = plain(match[1]);
    const answer = plain(match[2]);
    if (question && answer) found.push({ question, answer, start: match.index, end: pairs.lastIndex });
  }
  return found;
}

function faqRegions(html) {
  const regions = [];
  const idRe = /\bid=["']faq["']/gi;
  let id;
  while ((id = idRe.exec(html))) {
    const tagStart = html.lastIndexOf("<", id.index);
    const open = /^<([a-z0-9]+)\b[^>]*>/i.exec(html.slice(tagStart));
    if (!open) continue;
    const tag = open[1].toLowerCase();
    const openEnd = tagStart + open[0].length;
    let region;
    if (tag === "h1" || tag === "h2" || tag === "h3") {
      const rest = html.slice(openEnd);
      const next = rest.search(/<h2\b/i);
      region = { start: openEnd, end: next >= 0 ? openEnd + next : html.length };
    } else {
      const bounds = elementBounds(html, tag, openEnd);
      if (!bounds) continue;
      region = { start: tagStart, end: bounds.end };
    }
    regions.push(region);
    idRe.lastIndex = region.end;
  }
  if (regions.length) return regions;
  const heading = FAQ_HEADING.exec(html);
  if (!heading) return [];
  const start = heading.index + heading[0].length;
  const rest = html.slice(start);
  const next = rest.search(/<h2\b/i);
  return [{ start, end: next >= 0 ? start + next : html.length }];
}

function visibleFaqItems(html) {
  const items = [];
  for (const region of faqRegions(html)) {
    const local = html.slice(region.start, region.end);
    for (const item of questionsInRegion(local)) {
      items.push({ question: item.question, answer: item.answer, start: region.start + item.start, end: region.start + item.end });
    }
  }
  return items;
}

function schemaFaqItems(html) {
  const found = [];
  const walk = node => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    const type = node["@type"];
    const types = Array.isArray(type) ? type : [type];
    if (types.includes("FAQPage") && Array.isArray(node.mainEntity)) {
      for (const entity of node.mainEntity) {
        const question = plain(entity && entity.name);
        const answer = plain(entity && entity.acceptedAnswer && entity.acceptedAnswer.text);
        if (question && answer) found.push({ question, answer });
      }
    }
    if (node["@graph"]) walk(node["@graph"]);
  };
  for (const block of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { walk(JSON.parse(block[1].trim())); } catch { /* invalid JSON-LD is reported by the schema tests */ }
  }
  return found;
}

function pageFaqEntries(html) {
  return {
    visible: visibleFaqItems(html).map(item => ({ question: item.question, answer: item.answer })),
    schema: schemaFaqItems(html)
  };
}

function dedupeFaqMarkup(html) {
  const items = visibleFaqItems(html);
  if (items.length < 2) return html;
  const parent = items.map((_, index) => index);
  const find = index => parent[index] === index ? index : (parent[index] = find(parent[index]));
  for (let left = 0; left < items.length; left++) {
    for (let right = left + 1; right < items.length; right++) {
      if (faqNearDuplicate(items[left], items[right])) parent[find(left)] = find(right);
    }
  }
  const groups = new Map();
  items.forEach((_, index) => {
    const root = find(index);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(index);
  });
  const drop = [];
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    let best = group[0];
    for (const index of group.slice(1)) {
      if (preferFaqItem(items[best], items[index]) === items[index]) best = index;
    }
    for (const index of group) if (index !== best) drop.push(items[index]);
  }
  if (!drop.length) return html;
  drop.sort((left, right) => right.start - left.start);
  let next = html;
  for (const item of drop) next = next.slice(0, item.start) + next.slice(item.end);
  return next;
}

function duplicateFaqPairs(items) {
  const pairs = [];
  for (let left = 0; left < items.length; left++) {
    for (let right = left + 1; right < items.length; right++) {
      if (faqNearDuplicate(items[left], items[right])) pairs.push([items[left], items[right]]);
    }
  }
  return pairs;
}

module.exports = {
  dedupeFaqMarkup,
  duplicateFaqPairs,
  faqNearDuplicate,
  pageFaqEntries,
  preferFaqItem
};
