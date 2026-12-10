const { test, expect } = require("@playwright/test");

const pages = [
  { locale: "en", path: "/tools/database-memory-planner/", dir: "/tools/", topic: "/topics/memory-planning/", name: "Database Memory Planner" },
  { locale: "zh", path: "/tools/database-memory-planner/zh/", dir: "/tools/zh/", topic: "/zh/topics/memory-planning/", name: "数据库内存规划" },
  { locale: "es", path: "/tools/database-memory-planner/es/", dir: "/tools/es/", topic: "/es/topics/memory-planning/", name: "Planificador de memoria de base de datos" },
  { locale: "id", path: "/tools/database-memory-planner/id/", dir: "/tools/id/", topic: "/id/topics/memory-planning/", name: "Perencana memori basis data" },
  { locale: "pt-BR", path: "/tools/database-memory-planner/pt-br/", dir: "/tools/pt-br/", topic: "/pt-br/topics/memory-planning/", name: "Planejador de memória de banco de dados" }
];

async function ready(page) {
  await page.waitForFunction(() => {
    const node = document.querySelector("#demand");
    return node && node.textContent && !node.textContent.includes("—");
  });
}

test.describe("Database memory planner", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "Database memory planner runs once in Chromium");
  });

  for (const item of pages) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      test(`${item.locale} ${viewport.width} sums the pieces and stays in the directory`, async ({ page }) => {
        await page.setViewportSize(viewport);
        const response = await page.goto(item.path, { waitUntil: "domcontentloaded" });
        expect(response.status()).toBeLessThan(400);
        await ready(page);
        await expect(page.locator("#demand")).toContainText("22.8");
        await expect(page.locator("#demand")).toContainText("GB");
        await expect(page.locator("#demand")).toContainText("GiB");
        await expect(page.locator("#connectionDemand")).toContainText("0.8");
        await expect(page.locator("#remaining")).toContainText("9.2");
        await expect(page.locator("#formulaLine")).toContainText("22.8");
        await expect(page.locator("#statusBadge")).toHaveClass(/status-ok/);
        await expect(page.locator(".hub-return")).toContainText(/memory planning|服务器与内存规划|memoria|memori|memória/i);

        await page.locator('[data-preset="demandOnly"]').click();
        await expect(page.locator("#demand")).toContainText("22.8");
        await expect(page.locator("#remaining")).toHaveText("—");
        await page.locator('[data-preset="over"]').click();
        await expect(page.locator("#demand")).toContainText("40");
        await expect(page.locator("#statusBadge")).toHaveClass(/status-check/);
        await page.locator('[data-preset="compare"]').click();
        await expect(page.locator("#demand")).toContainText("22.8");
        await expect(page.locator("#demandB")).toContainText("40");
        await expect(page.locator("#difference")).toContainText("-17.2");

        const overflow = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          inner: window.innerWidth
        }));
        expect(overflow.scroll).toBeLessThanOrEqual(overflow.inner + 1);

        const topic = await page.goto(item.topic, { waitUntil: "domcontentloaded" });
        expect(topic.status()).toBeLessThan(400);
        await expect(page.locator(`a[href*="database-memory-planner"]`).first()).toContainText(item.name);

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
