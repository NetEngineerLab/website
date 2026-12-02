const { test, expect } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const tools = fs.readdirSync(path.join(__dirname, "../../website/tools")).filter((name) => {
  return fs.existsSync(path.join(__dirname, "../../website/tools", name, "index.html"));
});

test("unit inputs have a single outer border on every tool", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chrome-desktop", "layout audit runs once in Chromium");
  test.setTimeout(180000);
  await page.setViewportSize({ width: 1280, height: 900 });
  const problems = [];
  for (const slug of tools) {
    const response = await page.goto(`/tools/${slug}/`, { waitUntil: "domcontentloaded" });
    if (!response || response.status() >= 400) {
      problems.push({ slug, status: response ? response.status() : 0 });
      continue;
    }
    const doubled = await page.evaluate(() => {
      const hits = [];
      const wrappers = document.querySelectorAll(".input, .input-unit, .field-unit, .unit-input, .input-group, .input-with-unit, .inp, .input-wrap");
      wrappers.forEach((wrap) => {
        const inner = [...wrap.children].find((child) => child.matches("input, select, textarea"));
        if (!inner || inner.type === "hidden" || inner.hidden || !inner.getClientRects().length) return;
        const suffix = [...wrap.children].some((child) => child !== inner && child.matches("span, abbr, small, b, i"));
        if (!suffix && !wrap.classList.contains("input")) return;
        const outerWidth = parseFloat(getComputedStyle(wrap).borderTopWidth) || 0;
        const innerStyle = getComputedStyle(inner);
        const innerWidth = parseFloat(innerStyle.borderTopWidth) || 0;
        const shadow = innerStyle.boxShadow !== "none";
        if (outerWidth >= 1 && (innerWidth >= 0.5 || shadow)) {
          hits.push({ id: inner.id, innerWidth, shadow, wrap: wrap.className });
        }
      });
      return hits;
    });
    if (doubled.length) problems.push({ slug, doubled: doubled.slice(0, 4), count: doubled.length });
  }
  expect(problems, JSON.stringify(problems, null, 2)).toEqual([]);
});
