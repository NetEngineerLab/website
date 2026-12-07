const { test, expect } = require("@playwright/test");
const handoff = require("../../website/assets/js/tool-handoff.js");

const locales = ["en", "zh"];
const titles = { en: "Continue workflow", zh: "继续工作流" };
const importedFrom = { en: "Imported from", zh: "已从" };

function route(slug, locale) {
  return `/tools/${slug}/${locale === "en" ? "" : locale + "/"}`;
}

async function setNumber(page, id, value) {
  const field = page.locator("#" + id);
  await field.fill(String(value));
  await field.dispatchEvent("change");
}

async function setSelect(page, id, value) {
  await page.locator("#" + id).selectOption(String(value));
}

async function openHandoff(page, locale, source, target, prepare) {
  await page.goto(route(source, locale), { waitUntil: "domcontentloaded" });
  await expect(page.locator(".nel-tool-handoff h2")).toHaveText(titles[locale]);
  const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
  expect(canonical).not.toContain("#");
  expect(canonical).not.toContain("nel-next");
  if (prepare) await prepare(page);
  const link = page.locator(`.nel-th-link[data-nel-handoff-target="${target}"]`);
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", /#nel-next=/);
  const href = await link.getAttribute("href");
  const targetUrl = new URL(href, "http://127.0.0.1");
  expect(targetUrl.pathname).toBe(route(target, locale));
  expect(targetUrl.search).toBe("");
  await page.goto(href, { waitUntil: "domcontentloaded" });
  const banner = page.locator(".nel-th-import");
  await expect(banner).toBeVisible();
  await expect(banner).toContainText(importedFrom[locale]);
  await expect(banner).toContainText(handoff.STRINGS[locale === "zh" ? "zh" : "en"].tools[source]);
  if (locale !== "en") {
    const bannerText = await banner.innerText();
    expect(bannerText).not.toContain("Imported from");
    expect(bannerText).not.toContain("Prefilled");
  }
  return href;
}

test.describe("workstream B handoff chains", () => {
  for (const locale of locales) {
    test(locale, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "chrome-desktop", "handoff chains run in Chromium");
      test.setTimeout(240000);

      await openHandoff(page, locale, "48v-battery-runtime", "telecom-rectifier-dc-power-sizing", async (view) => {
        await setSelect(view, "loadMode", "current");
        await setNumber(view, "loadCurrentA", "50");
        await setNumber(view, "floatCellV", "2.23");
        await setNumber(view, "seriesCells", "24");
        await setNumber(view, "loadMarginPct", "15");
      });
      await expect(page.locator("#loadA")).toHaveValue("50");
      await expect(page.locator("#dcVoltage")).toHaveValue("53.52");
      await expect(page.locator("#headroom")).toHaveValue("15");
      await expect(page.locator("#ackw")).not.toHaveText("—");

      await openHandoff(page, locale, "telecom-rectifier-dc-power-sizing", "telecom-ac-dc-breaker-sizing", async (view) => {
        await setNumber(view, "dcVoltage", "53.5");
        await setNumber(view, "loadA", "180");
        await setNumber(view, "chargeA", "60");
        await setNumber(view, "eff", "94");
        await setSelect(view, "phase", "3p");
      });
      await expect(page.locator("#loadKW")).toHaveValue("12.84");
      await expect(page.locator("#dcA")).toHaveValue("240");
      await expect(page.locator("#dcV")).toHaveValue("53.5");
      await expect(page.locator("#phase")).toHaveValue("3p");
      await expect(page.locator("#acbase")).not.toHaveText("—");

      await openHandoff(page, locale, "telecom-ac-dc-breaker-sizing", "dc-feeder-voltage-drop-calculator", async (view) => {
        await setNumber(view, "dcV", "53.5");
        await setNumber(view, "dcA", "80");
        await setNumber(view, "lengthM", "60");
        await setNumber(view, "areaMm2", "25");
      });
      await expect(page.locator("#voltage")).toHaveValue("53.5");
      await expect(page.locator("#current")).toHaveValue("80");
      await expect(page.locator("#length")).toHaveValue("60");
      await expect(page.locator("#lengthUnit")).toHaveValue("m");
      await expect(page.locator("#area")).toHaveValue("25");
      await expect(page.locator("#areaUnit")).toHaveValue("mm2");
      await expect(page.locator("#out-dropV .num")).not.toHaveText("—");

      await openHandoff(page, locale, "subnet-calculator", "vlan-ip-capacity-planner", async (view) => {
        await setSelect(view, "ipv4PrefixMode", "cidr");
        await setNumber(view, "ipv4Prefix", "24");
      });
      await expect(page.locator("#maxHosts")).toHaveValue("254");
      await expect(page.locator("#plannedHosts")).not.toHaveText("—");

      await openHandoff(page, locale, "vlan-ip-capacity-planner", "switch-uplink-oversubscription-calculator", async (view) => {
        await setNumber(view, "users", "180");
        await setNumber(view, "perUser", "0.35");
        await setNumber(view, "infra", "25");
        await setNumber(view, "growth", "25");
        await setNumber(view, "maxHosts", "200");
        await setNumber(view, "vlanStart", "100");
      });
      await expect(page.locator("#ports")).toHaveValue("335");
      await expect(page.locator("#oversubscription")).not.toHaveText("—");

      await openHandoff(page, locale, "wifi-coverage-capacity-planner", "poe-power-budget-calculator", async (view) => {
        await view.locator("#tab-capacity").click();
        await setNumber(view, "totalUsers", "300");
      });
      await expect(page.locator("#deviceCount")).toHaveValue("20");
      await expect(page.locator("#required")).not.toHaveText("—");

      await openHandoff(page, locale, "poe-voltage-drop-calculator", "ups-capacity-battery-runtime-calculator", async (view) => {
        await setNumber(view, "loadW", "15.5");
      });
      await expect(page.locator("#loadKW")).toHaveValue("0.0155");
      await expect(page.locator("#reqKVA")).not.toHaveText("—");

      await openHandoff(page, locale, "fiber-loss", "chromatic-dispersion-calculator", async (view) => {
        await setSelect(view, "wavelength", "1310");
        await setNumber(view, "distance", "18.75");
      });
      await expect(page.locator("#lengthKm")).toHaveValue("18.75");
      await expect(page.locator("#wavelength")).toHaveValue("1310");
      await expect(page.locator("#residualCd")).not.toHaveText("—");

      await openHandoff(page, locale, "optical-power-budget", "chromatic-dispersion-calculator", async (view) => {
        await setSelect(view, "wavelength", "1550");
        await setNumber(view, "distance", "9.5");
      });
      await expect(page.locator("#lengthKm")).toHaveValue("9.5");
      await expect(page.locator("#wavelength")).toHaveValue("1550");
      await expect(page.locator("#residualCd")).not.toHaveText("—");

      await openHandoff(page, locale, "chromatic-dispersion-calculator", "pmd-budget-calculator", async (view) => {
        await setNumber(view, "lengthKm", "80");
        await setNumber(view, "wavelength", "1550");
      });
      await expect(page.locator("#lengthKm")).toHaveValue("80");
      await expect(page.locator("#meanDgd")).not.toHaveText("—");
      await expect(page.locator("#powerDbm")).toHaveCount(0);
    });
  }
});
