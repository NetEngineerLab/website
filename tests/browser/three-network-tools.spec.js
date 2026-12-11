const { test, expect } = require("@playwright/test");

const locales = [
  { folder: "", dir: "/tools/" },
  { folder: "zh/", dir: "/tools/zh/" },
  { folder: "es/", dir: "/tools/es/" },
  { folder: "id/", dir: "/tools/id/" },
  { folder: "pt-br/", dir: "/tools/pt-br/" }
];

test.describe("Three network tools", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "Three network tools run once in Chromium");
  });

  for (const item of locales) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      test(`${item.folder || "en"} ${viewport.width} service CIDR, NETCONF, and RESTCONF`, async ({ page }) => {
        await page.setViewportSize(viewport);

        const cidr = await page.goto("/tools/kubernetes-service-cidr-planner/" + item.folder, { waitUntil: "domcontentloaded" });
        expect(cidr.status()).toBeLessThan(400);
        await expect(page.locator("#usableOut")).toContainText("254");
        await expect(page.locator("#staticOut")).toContainText("10.96.0.1");
        await expect(page.locator("#staticOut")).toContainText("10.96.0.16");
        await expect(page.locator("#dynamicOut")).toContainText("238");
        await expect(page.locator("#kubernetesOut")).toContainText("10.96.0.1");
        await expect(page.locator("#slotsOut")).toContainText("253");
        await page.locator('[data-preset="narrow"]').click();
        await expect(page.locator("#usableOut")).toContainText("14");
        await expect(page.locator("#slotsOut")).toContainText("13");
        await expect(page.locator("#dynamicOut")).toContainText("0");

        const netconf = await page.goto("/tools/netconf-rpc-builder/" + item.folder, { waitUntil: "domcontentloaded" });
        expect(netconf.status()).toBeLessThan(400);
        await expect(page.locator("#requestOut")).toContainText("<get-config>");
        await expect(page.locator("#requestOut")).toContainText('message-id="101"');
        await expect(page.locator("#requestOut")).toContainText("<running/>");
        await expect(page.locator("#requestOut")).toContainText("urn:ietf:params:xml:ns:netconf:base:1.0");

        const restconf = await page.goto("/tools/restconf-request-builder/" + item.folder, { waitUntil: "domcontentloaded" });
        expect(restconf.status()).toBeLessThan(400);
        await expect(page.locator("#requestOut")).toContainText("GET /restconf/data/example-jukebox:jukebox HTTP/1.1");
        await expect(page.locator("#requestOut")).toContainText("Host: example.com");
        await expect(page.locator("#requestOut")).toContainText("Accept: application/yang-data+json");

        const directory = await page.goto(item.dir, { waitUntil: "domcontentloaded" });
        expect(directory.status()).toBeLessThan(400);
        for (const slug of ["kubernetes-service-cidr-planner", "netconf-rpc-builder", "restconf-request-builder"]) {
          const link = page.locator(`a.open[href*="${slug}"]`).first();
          await expect(link).toHaveCount(1);
          for (let step = 0; step < 8 && !(await link.isVisible()); step++) {
            const more = page.locator("[data-tools-show-more]");
            await expect(more).toBeVisible();
            await more.click();
          }
          await expect(link).toBeVisible();
        }
      });
    }
  }
});
