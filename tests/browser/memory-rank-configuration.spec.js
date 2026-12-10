const { test, expect } = require("@playwright/test");

const pages = [
  { locale: "en", path: "/tools/memory-rank-configuration/", dir: "/tools/", topic: "/topics/memory-planning/", name: "Memory Rank, DIMM, and Channel Configuration" },
  { locale: "zh", path: "/tools/memory-rank-configuration/zh/", dir: "/tools/zh/", topic: "/zh/topics/memory-planning/", name: "内存 Rank、DIMM 与通道配置" },
  { locale: "es", path: "/tools/memory-rank-configuration/es/", dir: "/tools/es/", topic: "/es/topics/memory-planning/", name: "Configuración de rank, DIMM y canales de memoria" },
  { locale: "id", path: "/tools/memory-rank-configuration/id/", dir: "/tools/id/", topic: "/id/topics/memory-planning/", name: "Konfigurasi rank, DIMM, dan kanal memori" },
  { locale: "pt-BR", path: "/tools/memory-rank-configuration/pt-br/", dir: "/tools/pt-br/", topic: "/pt-br/topics/memory-planning/", name: "Configuração de rank, DIMM e canais de memória" }
];

async function ready(page) {
  await page.waitForFunction(() => {
    const node = document.querySelector("#freeSlots");
    return node && node.textContent && node.textContent.trim() !== "—";
  });
}

test.describe("Memory rank configuration", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "Memory rank configuration runs once in Chromium");
  });

  for (const item of pages) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      test(`${item.locale} ${viewport.width} counts the population and stays in the directory`, async ({ page }) => {
        await page.setViewportSize(viewport);
        const response = await page.goto(item.path, { waitUntil: "domcontentloaded" });
        expect(response.status()).toBeLessThan(400);
        await ready(page);
        await expect(page.locator("#freeSlots")).toHaveText("4");
        await expect(page.locator("#modulesPerChannel")).toHaveText("—");
        await expect(page.locator("#ranksPerChannel")).toHaveText("3");
        await expect(page.locator("#slotsPerChannel")).toHaveText("2");
        await expect(page.locator("#totalRanks")).toHaveText("24");
        await expect(page.locator("#formulaLine")).toContainText("12");
        await expect(page.locator("#statusBadge")).toHaveClass(/status-check/);
        await expect(page.locator(".hub-return")).toContainText(/memory planning|服务器与内存规划|memoria|memori|memória/i);

        await page.locator('[data-preset="balanced"]').click();
        await expect(page.locator("#freeSlots")).toHaveText("0");
        await expect(page.locator("#modulesPerChannel")).toHaveText("2");
        await expect(page.locator("#ranksPerChannel")).toHaveText("2");
        await expect(page.locator("#statusBadge")).toHaveClass(/status-ok/);
        await page.locator('[data-preset="ranksOnly"]').click();
        await expect(page.locator("#modulesPerChannel")).toHaveText("—");
        await expect(page.locator("#ranksPerChannel")).toHaveText("3");
        await page.locator('[data-preset="compare"]').click();
        await expect(page.locator("#freeSlots")).toHaveText("4");
        await expect(page.locator("#freeSlotsB")).toHaveText("0");
        await expect(page.locator("#freeSlotDifference")).toHaveText("4");

        const overflow = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          inner: window.innerWidth
        }));
        expect(overflow.scroll).toBeLessThanOrEqual(overflow.inner + 1);

        const topic = await page.goto(item.topic, { waitUntil: "domcontentloaded" });
        expect(topic.status()).toBeLessThan(400);
        await expect(page.locator(`a[href*="memory-rank-configuration"]`).first()).toContainText(item.name);

        const directory = await page.goto(item.dir, { waitUntil: "domcontentloaded" });
        expect(directory.status()).toBeLessThan(400);
        const card = page.locator(`article.tool-card[data-category="memory"]`, { hasText: item.name });
        await expect(card).toHaveCount(1);
        if (item.locale === "zh") await expect(page.locator('[data-filter="memory"]')).toContainText("内存");
        if (item.locale === "en") await expect(page.locator('[data-filter="memory"]')).toContainText("Memory");
      });
    }
  }
});
