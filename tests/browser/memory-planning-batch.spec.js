const { test, expect } = require("@playwright/test");
const fs = require("fs");

const pages = [
  {
    locale: "en",
    vm: "/tools/vm-memory-planner/",
    server: "/tools/server-memory-planner/",
    util: "/tools/memory-utilization-calculator/"
  },
  {
    locale: "zh",
    vm: "/tools/vm-memory-planner/zh/",
    server: "/tools/server-memory-planner/zh/",
    util: "/tools/memory-utilization-calculator/zh/"
  }
];

async function ready(page, selector) {
  await page.waitForFunction((id) => {
    const node = document.querySelector(id);
    return node && node.textContent && !node.textContent.includes("—");
  }, selector);
}

test.describe("Memory planning batch", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "Memory planning batch runs once in Chromium");
  });

  for (const item of pages) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      test(`${item.locale} ${viewport.width} vm, server and utilization`, async ({ page, context }) => {
        await context.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
        await page.setViewportSize(viewport);
        await page.addInitScript(() => localStorage.setItem("nel_cookie_consent_v1", "false"));

        const vm = await page.goto(item.vm, { waitUntil: "load" });
        expect(vm.status()).toBeLessThan(400);
        await ready(page, "#overcommitRatio");
        await expect(page.locator("#overcommitRatio")).toHaveText("1.25");
        await expect(page.locator("#usable")).toContainText("232");
        await expect(page.locator("#usable")).toContainText("GB");
        await expect(page.locator("#usable")).toContainText("GiB");
        await expect(page.locator("#allocated")).toContainText("320");
        await expect(page.locator("#density")).toHaveText("14");
        await expect(page.locator("#formulaLine")).toContainText("1.25");
        await expect(page.locator("#flagList")).toContainText(/risk|风险/i);
        await page.locator('[data-preset="fits"]').click();
        await expect(page.locator("#overcommitRatio")).toHaveText("0.75");
        await expect(page.locator("#statusBadge")).toHaveClass(/status-ok/);

        const server = await page.goto(item.server, { waitUntil: "load" });
        expect(server.status()).toBeLessThan(400);
        await ready(page, "#installed");
        await expect(page.locator("#installed")).toContainText("384");
        await expect(page.locator("#installed")).toContainText("GiB");
        await expect(page.locator("#maximum")).toContainText("512");
        await expect(page.locator("#freeSlots")).toHaveText("4");
        await expect(page.locator("#usable")).toContainText("336");
        await expect(page.locator("#flagList")).not.toBeEmpty();
        await page.locator('[data-preset="balanced"]').click();
        await expect(page.locator("#freeSlots")).toHaveText("0");
        await expect(page.locator("#statusBadge")).toHaveClass(/status-ok/);

        const util = await page.goto(item.util, { waitUntil: "load" });
        expect(util.status()).toBeLessThan(400);
        await ready(page, "#clusterUtilization");
        await expect(page.locator("#clusterUtilization")).toHaveText("75.45%");
        await expect(page.locator("#clusterUsed")).toContainText("676");
        await expect(page.locator("#clusterUsed")).toContainText("GiB");
        await expect(page.locator("#clusterTotal")).toContainText("896");
        await expect(page.locator("#remaining")).toContainText("220");
        await expect(page.locator("#nodeMetrics")).toContainText("70.31%");
        await expect(page.locator("#nodeMetrics")).toContainText("78.13%");
        await expect(page.locator("#nodeMetrics")).toContainText("75.00%");
        await expect(page.locator("#formulaLine")).toContainText("75.45%");

        const overflow = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          inner: window.innerWidth
        }));
        expect(overflow.scroll).toBeLessThanOrEqual(overflow.inner + 1);
        if (viewport.width < 768) await expect(page.locator(".nel-field-ops")).toBeVisible();

        if (viewport.width === 1440) {
          const labels = item.locale === "zh"
            ? ["复制分享链接", "保存到对比", "导出 CSV", "导出工程报告", "场景已保存", "载入"]
            : ["Copy share link", "Save to compare", "Export CSV", "Export engineering report", "Scenario saved", "Load"];
          const workspace = page.locator(".nel-result-workspace");
          await expect(workspace).toBeVisible();
          for (const label of labels.slice(0, 4)) await expect(workspace.getByRole("button", { name: label, exact: true })).toBeVisible();
          await page.locator("#node3Used").fill("100");
          await workspace.getByRole("button", { name: labels[0], exact: true }).click();
          await expect(workspace.locator(".nel-rw-status")).toHaveText(item.locale === "zh" ? "链接已复制" : "Link copied");
          const shared = await page.evaluate(() => window.NELResultWorkspace.lastShareUrl);
          expect(shared).toContain("#nel=");
          await page.goto(shared, { waitUntil: "load" });
          await ready(page, "#clusterUtilization");
          await expect(page.locator("#node3Used")).toHaveValue("100");
          await workspace.getByRole("button", { name: labels[1], exact: true }).click();
          await expect(workspace.locator(".nel-rw-status")).toHaveText(labels[4]);
          await page.locator("#node3Used").fill("90");
          await workspace.getByRole("button", { name: labels[1], exact: true }).click();
          await expect(workspace.locator("table tbody tr").first()).toBeVisible();
          await workspace.getByRole("button", { name: labels[5], exact: true }).first().click();
          await expect(page.locator("#node3Used")).toHaveValue("100");
          const downloadPromise = page.waitForEvent("download");
          await workspace.getByRole("button", { name: labels[2], exact: true }).click();
          const download = await downloadPromise;
          const csv = fs.readFileSync(await download.path());
          expect(csv[0]).toBe(0xef);
          expect(csv.toString("utf8")).toContain("100");
          await workspace.getByRole("button", { name: labels[3], exact: true }).click();
          const frame = page.frameLocator("iframe.nel-report-frame");
          await expect.poll(async () => frame.locator("body").evaluate((el) => el.innerText)).toContain("NetEngineerLab.com");
        }
      });
    }
  }
});
