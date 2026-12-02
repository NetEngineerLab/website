const { test, expect } = require("@playwright/test");

const tools = [
  "pon-splitter-loss",
  "onu-rx-power",
  "stp-path-cost-calculator",
  "poe-power-budget-calculator",
  "dns-ttl-propagation-calculator",
  "fiber-latency-calculator",
  "fiber-loss",
  "pon-distance",
  "optical-power-budget",
  "ups-capacity-battery-runtime-calculator"
];

const locales = ["en", "zh", "es", "id", "pt-br"];
const clearLabel = {
  en: "Clear all",
  zh: "清空全部",
  es: "Borrar todo",
  id: "Hapus semua",
  "pt-br": "Limpar tudo"
};
const saveLabel = {
  en: "Save to compare",
  zh: "保存到对比",
  es: "Guardar para comparar",
  id: "Simpan untuk dibandingkan",
  "pt-br": "Salvar para comparar"
};

function route(slug, locale) {
  return `/tools/${slug}/${locale === "en" ? "" : locale + "/"}`;
}

async function metrics(page) {
  return page.evaluate(() => {
    const card = document.querySelector(".nel-result-workspace");
    const workspace = document.querySelector("#calculator > .workspace, #calculator > .ws");
    const cardRect = card.getBoundingClientRect();
    const below = [...document.querySelectorAll("#calculator > *")].filter((el) => {
      if (el === card) return false;
      const r = el.getBoundingClientRect();
      return r.height > 24 && r.width > 200 && r.top >= cardRect.bottom - 1;
    }).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0] || null;
    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return {
        x: r.x, y: r.y, w: r.width, h: r.height, right: r.right,
        radius: s.borderTopLeftRadius,
        display: s.display
      };
    };
    const share = card.querySelector(".nel-rw-actions .btn-primary");
    const ghost = card.querySelector(".nel-rw-actions .btn-ghost");
    const wrap = card.querySelector(".nel-rw-table-wrap");
    const buttons = [...card.querySelectorAll(".nel-rw-actions .btn, .nel-rw-clear")].map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, right: r.right, y: r.y, h: r.height, text: el.textContent };
    });
    return {
      card: box(card),
      workspace: box(workspace),
      below: below && getComputedStyle(below).display !== "none" ? box(below) : null,
      scroll: document.documentElement.scrollWidth,
      inner: window.innerWidth,
      clearInActions: Boolean(card.querySelector(".nel-rw-actions .nel-rw-clear")),
      clearCount: card.querySelectorAll(".nel-rw-clear").length,
      shareBg: getComputedStyle(share).backgroundColor,
      shareColor: getComputedStyle(share).color,
      ghostBg: getComputedStyle(ghost).backgroundColor,
      title: box(card.querySelector("h2")),
      copy: box(card.querySelector(".nel-rw-copy")),
      actions: box(card.querySelector(".nel-rw-actions")),
      buttons,
      wrap: wrap ? { client: wrap.clientWidth, scroll: wrap.scrollWidth } : null
    };
  });
}

test.describe("result workspace layout", () => {
  for (const width of [1280, 390]) {
    for (const locale of locales) {
      test(`${width}px ${locale}`, async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== "chrome-desktop", "layout matrix runs once in Chromium");
        test.setTimeout(180000);
        await page.setViewportSize({ width, height: 900 });
        const problems = [];
        for (const slug of tools) {
          await page.goto(route(slug, locale), { waitUntil: "domcontentloaded" });
          await page.evaluate((tool) => localStorage.removeItem("nel:scenarios:v1:" + tool), slug);
          await page.reload({ waitUntil: "domcontentloaded" });
          await expect(page.locator(".nel-result-workspace")).toBeVisible();
          const empty = await metrics(page);
          const edge = Math.abs(empty.card.x - empty.workspace.x) > 1.5 || Math.abs(empty.card.w - empty.workspace.w) > 1.5;
          const belowEdge = empty.below && (Math.abs(empty.card.x - empty.below.x) > 1.5 || Math.abs(empty.card.w - empty.below.w) > 1.5);
          const gapAbove = empty.card.y - (empty.workspace.y + empty.workspace.h);
          const gapBelow = empty.below ? empty.below.y - (empty.card.y + empty.card.h) : 24;
          const overflow = empty.scroll > empty.inner + 1;
          const copyMid = empty.copy.y + empty.copy.h / 2;
          const actionsMid = empty.actions.y + empty.actions.h / 2;
          const sameRow = width === 1280 && empty.actions.x > empty.copy.x + empty.copy.w - 8 && Math.abs(copyMid - actionsMid) < 8 && empty.actions.h < 96;
          const stacked = width === 390 && empty.actions.y >= empty.title.y + empty.title.h - 4;
          const buttonOutside = empty.buttons.some((button) => button.x < empty.card.x - 1 || button.right > empty.card.right + 1);
          const tooTall = empty.card.h > (width === 1280 ? 160 : 260);
          if (edge || belowEdge || overflow || empty.clearCount || empty.clearInActions || buttonOutside || tooTall || gapAbove < 16 || gapAbove > 24 || (empty.below && (gapBelow < 16 || gapBelow > 28)) || (width === 1280 && !sameRow) || (width === 390 && !stacked) || empty.shareBg !== "rgb(23, 111, 242)" || empty.shareColor !== "rgb(255, 255, 255)" || empty.shareBg === empty.ghostBg) {
            problems.push({ slug, state: "empty", edge, belowEdge, overflow, gapAbove, gapBelow, sameRow, stacked, shareBg: empty.shareBg, ghostBg: empty.ghostBg, clearCount: empty.clearCount, card: empty.card, workspace: empty.workspace, below: empty.below, actions: empty.actions, title: empty.title });
          }

          const save = page.locator(".nel-result-workspace").getByRole("button", { name: saveLabel[locale], exact: true });
          await save.click();
          await save.click();
          await save.click();
          await expect(page.locator(".nel-result-workspace table")).toBeVisible();
          const filled = await metrics(page);
          const filledOverflow = filled.scroll > filled.inner + 1;
          const filledEdge = Math.abs(filled.card.x - filled.workspace.x) > 1.5 || Math.abs(filled.card.w - filled.workspace.w) > 1.5;
          const tableScrolls = width === 390 ? filled.wrap && filled.wrap.scroll > filled.wrap.client + 1 : true;
          const clearOutside = filled.buttons.some((button) => button.x < filled.card.x - 1 || button.right > filled.card.right + 1);
          if (filledOverflow || filledEdge || filled.clearCount !== 1 || filled.clearInActions || !tableScrolls || clearOutside) {
            problems.push({ slug, state: "filled", filledOverflow, filledEdge, clearCount: filled.clearCount, clearInActions: filled.clearInActions, wrap: filled.wrap, scroll: filled.scroll, inner: filled.inner });
          }
          await expect(page.locator(".nel-rw-clear")).toHaveText(clearLabel[locale]);
        }
        expect(problems, JSON.stringify(problems, null, 2)).toEqual([]);
      });
    }
  }
});
