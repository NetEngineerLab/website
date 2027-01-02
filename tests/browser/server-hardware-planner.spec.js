const { test, expect } = require("@playwright/test");

const pages = [
  { locale: "en", path: "/tools/server-hardware-planner/" },
  { locale: "zh", path: "/tools/server-hardware-planner/zh/" }
];

async function ready(page) {
  await page.waitForFunction(() => {
    const node = document.querySelector("#ramOut");
    return node && node.textContent && !node.textContent.includes("—");
  });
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

test.describe("Server hardware planner", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "Planner layout runs once in Chromium");
  });

  for (const item of pages) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      test(`${item.locale} ${viewport.width} NAS assessment`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.addInitScript(() => localStorage.setItem("nel_cookie_consent_v1", "false"));
        const response = await page.goto(item.path, { waitUntil: "load" });
        expect(response.status()).toBeLessThan(400);
        await ready(page);
        await expect(page.locator("#ramOut")).toContainText("32");
        await expect(page.locator("#ramOut")).toContainText("GB");
        await expect(page.locator("#ramOut")).toContainText("29.8023");
        await expect(page.locator("#ramOut")).toContainText("GiB");
        await expect(page.locator("#storageOut")).toContainText("22.8");
        await expect(page.locator("#storageOut")).toContainText("TB");
        await expect(page.locator("#bandwidthOut")).toContainText("51.2");
        await expect(page.locator("#bandwidthOut")).toContainText("GB/s");
        await expect(page.locator("#powerOut")).toContainText("133");
        await expect(page.locator("#faultOut")).toContainText("1");
        await expect(page.locator("#slotsOut")).toHaveText("2");
        await expect(page.locator("#flagList")).not.toBeEmpty();
        await expect(page.locator("#assumptionNote")).not.toBeEmpty();
        expect(await titleClearsHeader(page)).toBeTruthy();
        const border = await page.locator("#cpuTdp").evaluate((input) => {
          const wrap = input.closest(".inp");
          return {
            wrapBorder: parseFloat(getComputedStyle(wrap).borderTopWidth),
            inputBorder: parseFloat(getComputedStyle(input).borderTopWidth)
          };
        });
        expect(border.wrapBorder).toBeGreaterThanOrEqual(1);
        expect(border.inputBorder).toBeLessThan(0.5);
        const pairLines = await page.locator("#ramOut .unit-pair").first().evaluate((node) => node.getClientRects().length);
        expect(pairLines).toBe(1);
        const storageLines = await page.locator("#storageOut .unit-pair").first().evaluate((node) => node.getClientRects().length);
        expect(storageLines).toBe(1);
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

  test("dual-socket preset fits the VM plan and a short RAID warns", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/tools/server-hardware-planner/", { waitUntil: "load" });
    await ready(page);
    await page.locator("[data-preset='virt']").click();
    await expect(page.locator("#ramOut")).toContainText("512");
    await expect(page.locator("#powerOut")).toContainText("586");
    await expect(page.locator("#vmOut")).toContainText(/Fits|放得下/);
    await page.locator("#driveCount").fill("2");
    await page.locator("#driveCount").dispatchEvent("input");
    await expect(page.locator("#flagList")).toContainText(/minimum|最低/);
    await expect(page.locator("#ramOut")).toContainText("512");
  });

  test("NAS preset hands the disk plan and the watt estimate onward", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/tools/server-hardware-planner/", { waitUntil: "load" });
    await ready(page);
    await page.locator('a.nel-th-link[href*="raid-storage-capacity-calculator"]').click();
    await page.waitForFunction(() => {
      const node = document.querySelector("#usableAfter, #usable, .metric strong");
      return node && node.textContent && !node.textContent.includes("—");
    });
    await expect(page.locator("#raidLevel")).toHaveValue("raid5");
    await expect(page.locator("#driveCount")).toHaveValue("4");
    await expect(page.locator("#driveCapacity")).toHaveValue("8");
    await expect(page.locator("#capacityUnit")).toHaveValue("tb");
    await page.goto("/tools/server-hardware-planner/", { waitUntil: "load" });
    await ready(page);
    await page.locator('a.nel-th-link[href*="ups-capacity-battery-runtime-calculator"]').click();
    await expect(page.locator("#loadKW")).toHaveValue("0.133");
    await page.goto("/tools/server-hardware-planner/", { waitUntil: "load" });
    await ready(page);
    await page.locator('a.nel-th-link[href*="memory-bandwidth-calculator"]').click();
    await expect(page.locator("#channels")).toHaveValue("2");
    await expect(page.locator("#transferRate")).toHaveValue("3200");
    await expect(page.locator("#busWidth")).toHaveValue("64");
  });
});
