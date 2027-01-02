const { test, expect } = require("@playwright/test");

const pages = [
  { locale: "en", capacity: "/tools/ram-capacity-calculator/", bandwidth: "/tools/memory-bandwidth-calculator/", latency: "/tools/ram-latency-calculator/" },
  { locale: "zh", capacity: "/tools/ram-capacity-calculator/zh/", bandwidth: "/tools/memory-bandwidth-calculator/zh/", latency: "/tools/ram-latency-calculator/zh/" }
];

async function ready(page, selector) {
  await page.waitForFunction((id) => {
    const node = document.querySelector(id);
    return node && node.textContent && !node.textContent.includes("—");
  }, selector);
}

async function titleClearsHeader(page) {
  return page.evaluate(() => {
    const header = document.querySelector(".site-shell-header");
    const label = document.querySelector(".tool-page-label");
    if (!header || !label) return false;
    const headerBox = header.getBoundingClientRect();
    const labelBox = label.getBoundingClientRect();
    return labelBox.top >= headerBox.bottom - 1 && labelBox.height > 20 && labelBox.width > 40;
  });
}

async function unitBorder(page, id) {
  return page.locator(id).evaluate((input) => {
    const wrap = input.closest(".inp");
    return {
      wrapBorder: parseFloat(getComputedStyle(wrap).borderTopWidth),
      inputBorder: parseFloat(getComputedStyle(input).borderTopWidth),
      shadow: getComputedStyle(input).boxShadow
    };
  });
}

test.describe("Memory engineering calculators", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "Memory layout matrix runs once in Chromium");
  });

  for (const item of pages) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      test(`${item.locale} ${viewport.width} bandwidth, latency and capacity`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.addInitScript(() => localStorage.setItem("nel_cookie_consent_v1", "false"));

        const bandwidth = await page.goto(item.bandwidth, { waitUntil: "load" });
        expect(bandwidth.status()).toBeLessThan(400);
        await ready(page, "#headline");
        await expect(page.locator("#headline")).toContainText("89.60");
        await expect(page.locator("#headline")).toContainText("GB/s");
        await expect(page.locator("#headline")).toContainText("83.45");
        await expect(page.locator("#headline")).toContainText("GiB/s");
        await expect(page.locator("#formulaLine")).toContainText("89.60");
        await expect(page.locator("#megabytes")).toContainText("89600");
        await expect(page.locator("#theoryNote")).not.toBeEmpty();
        expect(await titleClearsHeader(page)).toBeTruthy();
        const bandwidthBorder = await unitBorder(page, "#transferRate");
        expect(bandwidthBorder.wrapBorder).toBeGreaterThanOrEqual(1);
        expect(bandwidthBorder.inputBorder).toBeLessThan(0.5);
        const pairLines = await page.locator("#headline .unit-pair").first().evaluate((node) => node.getClientRects().length);
        expect(pairLines).toBe(1);

        const latency = await page.goto(item.latency, { waitUntil: "load" });
        expect(latency.status()).toBeLessThan(400);
        await ready(page, "#casNs");
        await expect(page.locator("#casNs")).toContainText("14.29");
        await expect(page.locator("#casNs")).toContainText("ns");
        await expect(page.locator("#clockOut")).toContainText("2800");
        await expect(page.locator("#formulaLine")).toContainText("14.29");
        await expect(page.locator("#kitBody tr.is-active")).toContainText("14.29");
        expect(await titleClearsHeader(page)).toBeTruthy();
        const latencyBorder = await unitBorder(page, "#cl");
        expect(latencyBorder.wrapBorder).toBeGreaterThanOrEqual(1);
        expect(latencyBorder.inputBorder).toBeLessThan(0.5);

        const capacity = await page.goto(item.capacity, { waitUntil: "load" });
        expect(capacity.status()).toBeLessThan(400);
        await ready(page, "#totalCapacity");
        await expect(page.locator("#totalCapacity")).toContainText("32");
        await expect(page.locator("#totalCapacity")).toContainText("GB");
        await expect(page.locator("#totalCapacity")).toContainText("GiB");
        await expect(page.locator("#utilization")).toContainText("34.38%");
        expect(await titleClearsHeader(page)).toBeTruthy();
        const capacityBorder = await unitBorder(page, "#moduleCount");
        expect(capacityBorder.wrapBorder).toBeGreaterThanOrEqual(1);
        expect(capacityBorder.inputBorder).toBeLessThan(0.5);
        await expect(page.locator(".nel-result-workspace")).toBeVisible();
        if (viewport.width < 768) await expect(page.locator(".nel-field-ops")).toBeVisible();

        const overflow = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          inner: window.innerWidth
        }));
        expect(overflow.scroll).toBeLessThanOrEqual(overflow.inner + 1);
      });
    }
  }

  test("channel handoff keeps the eight-channel plan", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/tools/ram-capacity-calculator/", { waitUntil: "load" });
    await ready(page, "#totalCapacity");
    await page.selectOption("#channels", "8");
    await page.locator('a.nel-th-link[href*="memory-bandwidth-calculator"]').click();
    await ready(page, "#headline");
    await expect(page.locator("#channels")).toHaveValue("8");
    await expect(page.locator("#transferRate")).toHaveValue("5600");
    await expect(page.locator("#headline")).toContainText("358.40");
    await page.locator('a.nel-th-link[href*="ram-latency-calculator"]').click();
    await ready(page, "#casNs");
    await expect(page.locator("#dataRate")).toHaveValue("5600");
    await expect(page.locator("#casNs")).toContainText("14.29");
  });
});
