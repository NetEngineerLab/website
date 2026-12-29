const { test, expect } = require("@playwright/test");

const sources = [
  "pon-splitter-loss",
  "fiber-loss",
  "optical-power-budget",
  "poe-power-budget-calculator",
  "data-center-cooling-load-calculator"
];
const locales = ["en", "zh", "es", "id", "pt-br"];
const titles = {
  en: "Continue workflow",
  zh: "继续工作流",
  es: "Continuar el flujo",
  id: "Lanjutkan alur kerja",
  "pt-br": "Continuar o fluxo"
};
const english = ["Continue workflow", "Send the current parameters", "Fiber distance", "Dismiss", "Imported from", "Prefilled"];

function route(slug, locale) {
  return `/tools/${slug}/${locale === "en" ? "" : locale + "/"}`;
}

async function metrics(page) {
  return page.evaluate(() => {
    const card = document.querySelector(".nel-tool-handoff");
    const workspace = document.querySelector("#calculator > .workspace, #calculator > .ws");
    const result = document.querySelector("#calculator > .nel-result-workspace");
    const anchor = result || workspace;
    const box = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right };
    };
    const links = [...card.querySelectorAll(".nel-th-link")].map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right };
    });
    return {
      card: box(card),
      workspace: box(workspace),
      anchor: box(anchor),
      radius: getComputedStyle(card).borderTopLeftRadius,
      scroll: document.documentElement.scrollWidth,
      inner: window.innerWidth,
      links
    };
  });
}

test.describe("handoff layout", () => {
  for (const width of [1280, 390]) {
    for (const locale of locales) {
      test(`${width}px ${locale}`, async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== "chrome-desktop", "layout matrix runs once in Chromium");
        test.setTimeout(180000);
        await page.setViewportSize({ width, height: 900 });
        const problems = [];
        for (const slug of sources) {
          await page.goto(route(slug, locale), { waitUntil: "load" });
          await expect(page.locator(".nel-tool-handoff h2")).toHaveText(titles[locale]);
          const text = await page.locator(".nel-tool-handoff").innerText();
          if (locale !== "en" && english.some((phrase) => text.includes(phrase))) {
            problems.push({ slug, english: text });
          }
          const box = await metrics(page);
          const aligned = Math.abs(box.card.x - box.workspace.x) <= 1.5 && Math.abs(box.card.w - box.workspace.w) <= 1.5 && Math.abs(box.card.x - box.anchor.x) <= 1.5 && Math.abs(box.card.w - box.anchor.w) <= 1.5;
          const gap = box.card.y - (box.anchor.y + box.anchor.h);
          const expectedWidth = width === 1280 ? 1124 : 354;
          const widthOk = Math.abs(box.card.w - expectedWidth) <= 2;
          const overflow = box.scroll > box.inner + 1;
          const linksInside = box.links.every((link) => link.x >= box.card.x - 1 && link.right <= box.card.right + 1);
          const stacked = width !== 390 || (box.links.length >= 2 && box.links.every((link, index) => index === 0 || link.y >= box.links[index - 1].y + box.links[index - 1].h - 4));
          const sideBySide = width !== 1280 || (box.links.length >= 2 && box.links[1].x >= box.links[0].x + box.links[0].w - 8);
          if (!aligned || gap < 16 || gap > 28 || box.radius !== "16px" || !widthOk || overflow || !linksInside || !stacked || !sideBySide) {
            problems.push({ slug, aligned, gap, radius: box.radius, width: box.card.w, expectedWidth, overflow, linksInside, stacked, sideBySide, scroll: box.scroll, inner: box.inner, card: box.card, workspace: box.workspace });
          }
        }
        expect(problems, JSON.stringify(problems, null, 2)).toEqual([]);
      });
    }
  }

  test("imported banner stays inside the mobile page", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "layout matrix runs once in Chromium");
    test.setTimeout(180000);
    await page.setViewportSize({ width: 390, height: 900 });
    for (const locale of locales) {
      await page.goto(route("fiber-loss", locale), { waitUntil: "load" });
      await page.locator("#distance").fill("18.75");
      const href = await page.locator('.nel-th-link[data-nel-handoff-target="fiber-latency-calculator"]').getAttribute("href");
      await page.goto(href, { waitUntil: "load" });
      await expect(page.locator(".nel-th-import")).toBeVisible();
      const box = await page.evaluate(() => {
        const card = document.querySelector(".nel-tool-handoff");
        const workspace = document.querySelector("#calculator > .workspace");
        const banner = document.querySelector(".nel-th-import");
        const rect = (el) => {
          const r = el.getBoundingClientRect();
          return { x: r.x, w: r.width, right: r.right };
        };
        return {
          card: rect(card),
          workspace: rect(workspace),
          banner: rect(banner),
          scroll: document.documentElement.scrollWidth,
          inner: window.innerWidth
        };
      });
      expect(Math.abs(box.card.x - box.workspace.x)).toBeLessThanOrEqual(1.5);
      expect(Math.abs(box.card.w - box.workspace.w)).toBeLessThanOrEqual(1.5);
      expect(Math.abs(box.card.w - 354)).toBeLessThanOrEqual(2);
      expect(box.banner.x).toBeGreaterThanOrEqual(box.card.x - 1);
      expect(box.banner.right).toBeLessThanOrEqual(box.card.right + 1);
      expect(box.scroll).toBeLessThanOrEqual(box.inner + 1);
      if (locale !== "en") {
        const text = await page.locator(".nel-th-import").innerText();
        expect(text).not.toContain("Imported from");
        expect(text).not.toContain("Prefilled");
      }
    }
  });
});
