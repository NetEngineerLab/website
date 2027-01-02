const { test, expect } = require("@playwright/test");

const pages = [
  { locale: "en", path: "/tools/raid-storage-capacity-calculator/", critical: "Critical", moderate: "Moderate", even: "even number" },
  { locale: "zh", path: "/tools/raid-storage-capacity-calculator/zh/", critical: "严重", moderate: "中等", even: "偶数" }
];

async function ready(page) {
  await page.waitForFunction(() => {
    const node = document.querySelector("#usableAfter");
    return node && node.textContent && !node.textContent.includes("—");
  });
}

test.describe("RAID storage capacity calculator", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "RAID layout matrix runs once in Chromium");
  });

  for (const item of pages) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      test(`${item.locale} ${viewport.width}x${viewport.height} forward and reverse modes`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.addInitScript(() => localStorage.setItem("nel_cookie_consent_v1", "false"));
        const response = await page.goto(item.path, { waitUntil: "load" });
        expect(response.status()).toBeLessThan(400);
        await ready(page);

        await expect(page.locator("#usableAfter")).toContainText("22.80 TB");
        await expect(page.locator("#usableAfter")).toContainText("20.7365 TiB");
        await expect(page.locator("#statusBadge")).toContainText(item.critical);
        await expect(page.locator("#capacityBar .bar-seg.usable")).toBeVisible();
        await expect(page.locator("#levelBody tr")).toHaveCount(7);
        await expect(page.locator(".nel-result-workspace")).toBeVisible();

        const unitBorder = await page.locator("#driveCount").evaluate((input) => {
          const wrap = input.closest(".inp");
          const wrapBorder = parseFloat(getComputedStyle(wrap).borderTopWidth);
          const inputBorder = parseFloat(getComputedStyle(input).borderTopWidth);
          const shadow = getComputedStyle(input).boxShadow;
          return { wrapBorder, inputBorder, shadow };
        });
        expect(unitBorder.wrapBorder).toBeGreaterThanOrEqual(1);
        expect(unitBorder.inputBorder).toBeLessThan(0.5);
        expect(unitBorder.shadow === "none" || unitBorder.shadow === "").toBeTruthy();

        await page.selectOption("#fsPreset", "ntfs");
        await expect(page.locator("#usableAfter")).toContainText("23.76 TB");

        await page.selectOption("#raidLevel", "raid10");
        await page.fill("#driveCount", "5");
        await expect(page.locator("#formError")).toContainText(item.even);

        await page.selectOption("#raidLevel", "raid50");
        await page.fill("#driveCount", "6");
        await page.fill("#spanCount", "2");
        await expect(page.locator("#formError")).toHaveText("");
        await expect(page.locator("#usableAfter")).toContainText("31.68 TB");
        await expect(page.locator("#faultTolerance")).toContainText("1");

        await page.locator("[data-preset='nvr']").click();
        await expect(page.locator("#rawCapacity")).toContainText("208.00 TB");
        await expect(page.locator("#hotSpareCapacity")).toContainText("16.00 TB");
        await expect(page.locator("#statusBadge")).toContainText(item.moderate);

        await page.locator("[data-preset='cctv']").click();
        await expect(page.locator("#calcMode")).toHaveValue("reverse");
        await expect(page.locator("#requiredStorage")).toContainText("165.89 TB");
        await expect(page.locator("#recommendedActive")).toHaveText("13");
        await expect(page.locator("#recommendedTotal")).toHaveText("14");
        await expect(page.locator("#statusBadge")).toContainText(item.moderate);
        await page.locator("#loadForward").click();
        await expect(page.locator("#calcMode")).toHaveValue("forward");
        await expect(page.locator("#driveCount")).toHaveValue("13");

        const overflow = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          inner: window.innerWidth
        }));
        expect(overflow.scroll).toBeLessThanOrEqual(overflow.inner + 1);

        if (viewport.width <= 768) {
          await page.evaluate(() => { if (document.activeElement) document.activeElement.blur(); });
          const bar = page.locator(".nel-field-ops.is-visible");
          await expect(bar).toBeVisible();
          const height = await page.locator(".mode-tab").first().evaluate((node) => node.getBoundingClientRect().height);
          expect(height).toBeGreaterThanOrEqual(44);
        }
      });
    }
  }
});
