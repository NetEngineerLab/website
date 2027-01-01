const { test, expect } = require("@playwright/test");

const tools = [
  // Sticky KPIs show the first two results. Edit a control that changes those values.
  ["pon-splitter-loss", "#preset", "1x32"],
  ["onu-rx-power", "#measuredRx", "-23.5"],
  ["stp-path-cost-calculator", "#pathA", "1000, 1000"],
  ["poe-power-budget-calculator", "#deviceCount", "12"],
  ["dns-ttl-propagation-calculator", "#oldTtl", "7200"],
  ["fiber-latency-calculator", "#distance", "42"],
  ["fiber-loss", "#distance", "16"],
  ["pon-distance", "#margin", "4.5"],
  ["optical-power-budget", "#distance", "14"],
  ["ups-capacity-battery-runtime-calculator", "#loadKW", "85"]
];

const locales = ["en", "zh", "es", "id", "pt-br"];
const copySummary = {
  en: "Copy summary",
  zh: "复制文本摘要",
  es: "Copiar resumen",
  id: "Salin ringkasan",
  "pt-br": "Copiar resumo"
};
const resultsLabel = {
  en: "Results",
  zh: "查看结果",
  es: "Resultados",
  id: "Hasil",
  "pt-br": "Resultados"
};
const copyShort = {
  en: "Copy",
  zh: "复制",
  es: "Copiar",
  id: "Salin",
  "pt-br": "Copiar"
};

function route(slug, locale) {
  return `/tools/${slug}/${locale === "en" ? "" : locale + "/"}`;
}

async function openTool(page, slug, locale) {
  await page.addInitScript(() => localStorage.setItem("nel_cookie_consent_v1", "false"));
  await page.goto(route(slug, locale), { waitUntil: "load" });
  await expect(page.locator(".nel-result-workspace")).toBeVisible();
  await page.evaluate(() => {
    const active = document.activeElement;
    if (active && typeof active.blur === "function") active.blur();
  });
}

test.describe("mobile field ops", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "field-ops matrix runs once in Chromium");
  });

  test("390px keeps every core calculator on the screen in all locales", async ({ page }) => {
    test.setTimeout(420000);
    await page.setViewportSize({ width: 390, height: 844 });
    const problems = [];
    for (const [slug] of tools) {
      for (const locale of locales) {
        await openTool(page, slug, locale);
        const report = await page.evaluate(() => {
          const badModes = [];
          for (const el of document.querySelectorAll("#calculator input, main input")) {
            const type = (el.getAttribute("type") || "text").toLowerCase();
            if (["hidden", "checkbox", "radio", "button", "submit", "reset", "file", "range", "color"].includes(type)) continue;
            if (el.closest(".nel-result-workspace, .nel-field-ops")) continue;
            const numeric = type === "number" || /^-?\d+(?:[.,]\d+)?$/.test((el.value || "").trim());
            if (!numeric) continue;
            const mode = el.getAttribute("inputmode");
            if (mode !== "decimal" && mode !== "numeric") badModes.push((el.id || type) + ":" + mode);
          }
          const short = [];
          for (const el of document.querySelectorAll("#calculator :is(.inp, .input-wrap), #calculator :is(.input-actions, .panel-f) :is(button, .btn), #calculator select")) {
            const style = getComputedStyle(el);
            if (style.display === "none" || style.visibility === "hidden") continue;
            const rect = el.getBoundingClientRect();
            if (rect.width < 2 || rect.height < 2) continue;
            if (rect.height < 43.5) short.push((el.id || el.className || el.tagName) + ":" + Math.round(rect.height));
          }
          const doubled = [];
          for (const el of document.querySelectorAll("#calculator :is(.inp, .input-wrap) :is(input, select)")) {
            const wrap = el.closest(".inp, .input-wrap");
            if (!wrap) continue;
            const edge = (node) => parseFloat(getComputedStyle(node).borderTopWidth) || 0;
            if (edge(el) > 0 && edge(wrap) > 0) doubled.push(el.id || el.tagName);
          }
          return {
            scroll: document.documentElement.scrollWidth,
            inner: window.innerWidth,
            badModes,
            short: short.slice(0, 8),
            doubled
          };
        });
        if (report.scroll > report.inner + 1 || report.badModes.length || report.short.length || report.doubled.length) {
          problems.push({ slug, locale, scroll: report.scroll, inner: report.inner, badModes: report.badModes, short: report.short, doubled: report.doubled });
        }
      }
    }
    expect(problems, JSON.stringify(problems, null, 2)).toEqual([]);
  });

  test("sticky summary follows the result and copies a field note", async ({ page, context }) => {
    test.setTimeout(420000);
    await page.setViewportSize({ width: 390, height: 844 });
    await context.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
    for (const [slug, input, value] of tools) {
      for (const locale of ["en", "zh"]) {
        await openTool(page, slug, locale);
        const result = page.locator("#calculator .nel-tool-result, #calculator .result-panel").first();
        await result.evaluate((el) => el.scrollIntoView({ block: "center" }));
        await expect(page.locator(".nel-field-ops")).toBeHidden();
        await page.evaluate(() => window.scrollTo(0, 0));
        const bar = page.locator(".nel-field-ops.is-visible");
        await expect(bar).toBeVisible();
        await expect(bar.getByRole("button", { name: resultsLabel[locale], exact: true })).toBeVisible();
        await expect(bar.getByRole("button", { name: copyShort[locale], exact: true })).toBeVisible();
        const before = (await page.locator(".nel-field-ops-kpis").innerText()).trim();
        expect(before).not.toBe("");
        const control = page.locator(input);
        if (await control.evaluate((el) => el.tagName === "SELECT")) await control.selectOption(value);
        else {
          await control.fill(value);
          await control.dispatchEvent("change");
          await control.blur();
        }
        await expect.poll(async () => (await page.locator(".nel-field-ops-kpis").innerText()).trim(), { timeout: 5000 }).not.toBe(before);
        await bar.getByRole("button", { name: resultsLabel[locale], exact: true }).click();
        await expect(page.locator(".nel-field-ops")).toBeHidden();
        await page.locator(".nel-result-workspace").getByRole("button", { name: copySummary[locale], exact: true }).click();
        await expect(page.locator(".nel-rw-status")).toHaveText(locale === "zh" ? "摘要已复制" : "Summary copied");
        const text = await page.evaluate(() => navigator.clipboard.readText());
        const title = (await page.locator("h1, .tool-page-label").first().innerText()).trim();
        expect(text).toContain(title);
        expect(text).toContain("#nel=");
        expect(text).toMatch(/\d/);
        expect(text.split("\n").filter(Boolean).length).toBeGreaterThan(2);
      }
    }
  });

  test("Chinese mobile share sheet falls back to the same summary", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => {
      window.__shared = null;
      navigator.share = (data) => {
        window.__shared = data;
        return Promise.resolve();
      };
    });
    await openTool(page, "pon-splitter-loss", "zh");
    await page.evaluate(() => window.scrollTo(0, 0));
    const share = page.locator(".nel-field-ops-share");
    await expect(share).toBeVisible();
    await expect(share).toHaveText("分享");
    await share.click();
    await expect.poll(() => page.evaluate(() => window.__shared && window.__shared.text)).toContain("#nel=");
    const shared = await page.evaluate(() => window.__shared.text);
    expect(shared).toMatch(/\p{Script=Han}/u);
    expect(shared).toMatch(/\d/);
  });

  test("desktop keeps the sticky bar hidden and the toolbar compact", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openTool(page, "fiber-loss", "en");
    await expect(page.locator(".nel-field-ops")).toBeHidden();
    const box = await page.locator(".nel-result-workspace").boundingBox();
    expect(box.height).toBeLessThanOrEqual(110);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    expect(overflow).toBe(true);
    const doubled = await page.evaluate(() => {
      const hits = [];
      for (const el of document.querySelectorAll("#calculator :is(.inp, .input-wrap) input")) {
        const wrap = el.closest(".inp, .input-wrap");
        const edge = (node) => parseFloat(getComputedStyle(node).borderTopWidth) || 0;
        if (wrap && edge(el) > 0 && edge(wrap) > 0) hits.push(el.id);
      }
      return hits;
    });
    expect(doubled).toEqual([]);
  });
});
