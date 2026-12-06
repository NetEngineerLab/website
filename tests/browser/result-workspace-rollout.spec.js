const { test, expect } = require("@playwright/test");

const cases = [
  ["subnet-calculator", "en", "#ipv4Prefix", "27", "#ipv4Usable"],
  ["vlan-ip-capacity-planner", "zh", "#users", "240", "#usablePerVlan"],
  ["48v-battery-runtime", "en", "#capacityAh", "150", "#runtimeValue"],
  ["chromatic-dispersion-calculator", "zh", "#lengthKm", "40", "#fiberCd"],
  ["telecom-rectifier-dc-power-sizing", "en", "#loadA", "220", "#reqA"],
  ["otdr-event", "zh", "#criticalLoss", "1.25", "#eventCount"],
  ["wireless-link-budget-calculator", "es", "#distanceKm", "12", "#pathLoss"],
  ["pmd-budget-calculator", "id", "#lengthKm", "40", "#meanDgd"]
];

const shareLabel = {
  en: "Copy share link",
  zh: "复制分享链接",
  es: "Copiar enlace",
  id: "Salin tautan",
  "pt-br": "Copiar link"
};
const summaryLabel = {
  en: "Copy summary",
  zh: "复制文本摘要",
  es: "Copiar resumen",
  id: "Salin ringkasan",
  "pt-br": "Copiar resumo"
};

function route(slug, locale) {
  return `/tools/${slug}/${locale === "en" ? "" : locale + "/"}`;
}

test.describe("result workspace rollout", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "rollout checks run once in Chromium");
  });

  for (const [slug, locale, input, value, result] of cases) {
    test(`${slug} ${locale} restores a shared result`, async ({ page, context }) => {
      test.setTimeout(60000);
      await context.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
      const errors = [];
      page.on("pageerror", (error) => {
        const stack = String(error.stack || "");
        if (stack.includes("result-workspace.js")) errors.push(error.message);
      });
      await page.goto(route(slug, locale), { waitUntil: "domcontentloaded" });
      await page.evaluate((tool) => localStorage.removeItem("nel:scenarios:v1:" + tool), slug);
      const workspace = page.locator(".nel-result-workspace");
      await expect(workspace).toBeVisible();
      await expect(workspace.getByRole("button", { name: shareLabel[locale], exact: true })).toBeVisible();
      await expect(workspace.getByRole("button", { name: summaryLabel[locale], exact: true })).toBeVisible();
      await expect(page.locator(".nel-field-ops")).toHaveCount(1);

      const control = page.locator(input);
      const type = await control.getAttribute("type");
      const mode = await control.getAttribute("inputmode");
      const current = await control.inputValue();
      if (type === "number" || /^-?\d+(?:[.,]\d+)?$/.test(current)) {
        expect(["decimal", "numeric"]).toContain(mode);
      }

      await page.locator(input).fill(value);
      await page.locator(input).dispatchEvent("change");
      await workspace.getByRole("button", { name: shareLabel[locale], exact: true }).click();
      const shared = await page.evaluate(() => window.NELResultWorkspace.lastShareUrl);
      expect(shared).toContain("#nel=");
      await page.goto(shared, { waitUntil: "domcontentloaded" });
      await expect(page.locator(input)).toHaveValue(value);
      await expect.poll(async () => (await page.locator(result).innerText()).trim(), { timeout: 5000 }).not.toBe("");
      const restored = (await page.locator(result).innerText()).trim();
      expect(restored).not.toBe("—");
      expect(restored).not.toBe("-");
      expect(errors).toEqual([]);
    });
  }

  test("phone field bar stays clear of the subnet result", async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => localStorage.setItem("nel_cookie_consent_v1", "false"));
    await page.goto(route("subnet-calculator", "zh"), { waitUntil: "domcontentloaded" });
    await expect(page.locator(".nel-result-workspace")).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const bar = page.locator(".nel-field-ops");
    await expect(bar).toBeVisible();
    const overlap = await page.evaluate(() => {
      const bar = document.querySelector(".nel-field-ops");
      const barBox = bar.getBoundingClientRect();
      const targets = [...document.querySelectorAll("#calculator input, #calculator .result-panel, .nel-result-workspace .nel-rw-actions button")];
      return targets.some((el) => {
        const style = getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden") return false;
        const box = el.getBoundingClientRect();
        if (box.width < 8 || box.height < 8) return false;
        const horizontal = box.left < barBox.right && box.right > barBox.left;
        const vertical = box.top < barBox.bottom && box.bottom > barBox.top;
        return horizontal && vertical;
      });
    });
    expect(overlap).toBe(false);
  });
});
