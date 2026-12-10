const { test, expect } = require("@playwright/test");

const pages = [
  { locale: "en", path: "/tools/memory-cost-calculator/", dir: "/tools/", topic: "/topics/memory-planning/", name: "Memory Cost Calculator" },
  { locale: "zh", path: "/tools/memory-cost-calculator/zh/", dir: "/tools/zh/", topic: "/zh/topics/memory-planning/", name: "内存成本计算器" },
  { locale: "es", path: "/tools/memory-cost-calculator/es/", dir: "/tools/es/", topic: "/es/topics/memory-planning/", name: "Calculadora de coste de memoria" },
  { locale: "id", path: "/tools/memory-cost-calculator/id/", dir: "/tools/id/", topic: "/id/topics/memory-planning/", name: "Kalkulator biaya memori" },
  { locale: "pt-BR", path: "/tools/memory-cost-calculator/pt-br/", dir: "/tools/pt-br/", topic: "/pt-br/topics/memory-planning/", name: "Calculadora de custo de memória" }
];

async function ready(page) {
  await page.waitForFunction(() => {
    const node = document.querySelector("#cost");
    return node && node.textContent && !node.textContent.includes("—");
  });
}

test.describe("Memory cost calculator", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "Memory cost calculator runs once in Chromium");
  });

  for (const item of pages) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      test(`${item.locale} ${viewport.width} prices capacity and stays in the directory`, async ({ page }) => {
        await page.setViewportSize(viewport);
        const response = await page.goto(item.path, { waitUntil: "domcontentloaded" });
        expect(response.status()).toBeLessThan(400);
        await ready(page);
        await expect(page.locator("#cost")).toHaveText("9600");
        await expect(page.locator("#capacityReadout")).toContainText("384");
        await expect(page.locator("#capacityReadout")).toContainText("GB");
        await expect(page.locator("#capacityReadout")).toContainText("GiB");
        await expect(page.locator("#pricePerGb")).toHaveText("25");
        await expect(page.locator("#pricePerGib")).toContainText("26.8435");
        await expect(page.locator("#formulaLine")).toContainText("9600");
        await expect(page.locator("#statusBadge")).toHaveClass(/status-ok/);
        await expect(page.locator(".hub-return")).toContainText(/memory planning|服务器与内存规划|memoria|memori|memória/i);

        await page.locator('[data-preset="perModule"]').click();
        await expect(page.locator("#cost")).toHaveText("9600");
        await page.locator('[data-preset="totalGib"]').click();
        await expect(page.locator("#cost")).toHaveText("1024");
        await expect(page.locator("#capacityReadout")).toContainText("GiB");
        await page.locator('[data-preset="compare"]').click();
        await expect(page.locator("#cost")).toHaveText("9600");
        await expect(page.locator("#costB")).toHaveText("5120");
        await expect(page.locator("#difference")).toHaveText("4480");

        const overflow = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          inner: window.innerWidth
        }));
        expect(overflow.scroll).toBeLessThanOrEqual(overflow.inner + 1);

        const topic = await page.goto(item.topic, { waitUntil: "domcontentloaded" });
        expect(topic.status()).toBeLessThan(400);
        await expect(page.locator(`a[href*="memory-cost-calculator"]`)).toContainText(item.name);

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
