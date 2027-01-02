const { test, expect } = require("@playwright/test");

const pages = [
  { locale: "en", path: "/tools/kubernetes-memory-planner/", yes: "Yes", no: "No" },
  { locale: "zh", path: "/tools/kubernetes-memory-planner/zh/", yes: "是", no: "否" },
  { locale: "es", path: "/tools/kubernetes-memory-planner/es/", yes: "Sí", no: "No" },
  { locale: "id", path: "/tools/kubernetes-memory-planner/id/", yes: "Ya", no: "Tidak" },
  { locale: "pt-br", path: "/tools/kubernetes-memory-planner/pt-br/", yes: "Sim", no: "Não" }
];

async function ready(page) {
  await page.waitForFunction(() => {
    const node = document.querySelector("#totalRequest");
    return node && node.textContent && !node.textContent.includes("—");
  });
}

test.describe("Kubernetes memory planner", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "Kubernetes memory layout runs once in Chromium");
  });

  for (const item of pages) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      test(`${item.locale} ${viewport.width} requests fit on the default node`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.addInitScript(() => localStorage.setItem("nel_cookie_consent_v1", "false"));
        const response = await page.goto(item.path, { waitUntil: "domcontentloaded" });
        expect(response.status()).toBeLessThan(400);
        await ready(page);
        await expect(page.locator("#totalRequest")).toContainText("8.5899");
        await expect(page.locator("#totalRequest")).toContainText("GiB");
        await expect(page.locator("#allocatableOut")).toContainText("15.0324");
        await expect(page.locator("#remaining")).toContainText("6.4425");
        await expect(page.locator("#requestUtilization")).toContainText("57.14%");
        await expect(page.locator("#requestsFit")).toHaveText(item.yes);
        await expect(page.locator("#limitOvercommit")).toHaveText(item.no);
        await expect(page.locator("#formulaLine")).toContainText("8");
        await expect(page.locator(".nel-result-workspace")).toBeVisible();
        await expect(page.locator('a[href*="ram-capacity-calculator"]')).toHaveCount(4);
        await expect(page.locator('a[href*="server-hardware-planner"]')).toHaveCount(3);
        if (viewport.width < 768) await expect(page.locator(".nel-field-ops")).toBeVisible();
        const overflow = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          inner: window.innerWidth
        }));
        expect(overflow.scroll).toBeLessThanOrEqual(overflow.inner + 1);
      });
    }
  }

  test("limit overcommit is a risk and requests that do not fit are separate", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/tools/kubernetes-memory-planner/", { waitUntil: "domcontentloaded" });
    await ready(page);
    await page.getByRole("button", { name: "Limits overcommit" }).click();
    await expect(page.locator("#requestsFit")).toHaveText("Yes");
    await expect(page.locator("#limitOvercommit")).toHaveText("Yes");
    await expect(page.locator("#totalLimit")).toContainText("21.4748");
    await expect(page.locator("#flagList")).toContainText("risk");
    await page.getByRole("button", { name: "Requests do not fit" }).click();
    await expect(page.locator("#requestsFit")).toHaveText("No");
    await expect(page.locator("#limitOvercommit")).toHaveText("Yes");
    await expect(page.locator("#requestUtilization")).toContainText("125.00%");
    await expect(page.locator("#remaining")).toContainText("-2.1475");
  });
});
