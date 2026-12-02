const { test, expect } = require("@playwright/test");
const handoff = require("../../website/assets/js/tool-handoff.js");
const dropEngine = require("../../website/tools/poe-voltage-drop-calculator/js/engine.js");

const locales = ["en", "zh", "es", "id", "pt-br"];
const titles = {
  en: "Continue workflow",
  zh: "继续工作流",
  es: "Continuar el flujo",
  id: "Lanjutkan alur kerja",
  "pt-br": "Continuar o fluxo"
};
const dismissLabel = {
  en: "Dismiss",
  zh: "关闭",
  es: "Cerrar",
  id: "Tutup",
  "pt-br": "Fechar"
};
const importedFrom = {
  en: "Imported from",
  zh: "已从",
  es: "Importado desde",
  id: "Diimpor dari",
  "pt-br": "Importado de"
};

function route(slug, locale) {
  return `/tools/${slug}/${locale === "en" ? "" : locale + "/"}`;
}

function localeId(locale) {
  return locale === "pt-br" ? "pt-BR" : locale;
}

async function setNumber(page, id, value) {
  const field = page.locator("#" + id);
  await field.fill(String(value));
  await field.dispatchEvent("change");
}

async function setSelect(page, id, value) {
  await page.locator("#" + id).selectOption(String(value));
}

const chains = [
  {
    name: "splitter to onu",
    source: "pon-splitter-loss",
    target: "onu-rx-power",
    async prepare(page) {
      await setSelect(page, "wavelength", "custom");
      await setNumber(page, "distance", "12.4");
      await setNumber(page, "attenuation", "0.28");
      await setSelect(page, "splitter1", "10.5");
      await setSelect(page, "splitter2", "7.2");
      await setSelect(page, "splitter3", "3.7");
      await setNumber(page, "otherLoss", "0.4");
      await setNumber(page, "spliceCount", "2");
      await setNumber(page, "spliceLoss", "0.05");
      await setNumber(page, "connectorCount", "2");
      await setNumber(page, "connectorLoss", "0.2");
      await setNumber(page, "txPower", "4.5");
      await setNumber(page, "rxSensitivity", "-29");
      await setNumber(page, "rxOverload", "-7");
      await setNumber(page, "margin", "2.5");
      await setNumber(page, "aging", "0.4");
      await setNumber(page, "temperature", "0.1");
      await setNumber(page, "opticalPenalty", "1.2");
      await setNumber(page, "txMaxPower", "6.5");
    },
    values: {
      distance: "12.4", wavelength: "custom", attenuation: "0.28", splitter1: "10.5", splitter2: "7.2", splitter3: "3.7",
      otherLoss: "0.4", spliceCount: "2", spliceLoss: "0.05", connectorCount: "2", connectorLoss: "0.2",
      txPower: "4.5", rxSensitivity: "-29", rxOverload: "-7", margin: "2.5", aging: "0.4", temperature: "0.1",
      opticalPenalty: "1.2", txMaxPower: "6.5"
    },
    async expectResult(page) {
      await expect(page.locator("#sensitivityMargin")).toHaveText("7.70");
    }
  },
  {
    name: "splitter to budget",
    source: "pon-splitter-loss",
    target: "optical-power-budget",
    prepare(page) { return chains[0].prepare(page); },
    values: null,
    async expectResult(page) {
      await expect(page.locator("#physicalLoss")).toHaveText(/25\.37/);
    }
  },
  {
    name: "fiber to budget",
    source: "fiber-loss",
    target: "optical-power-budget",
    async prepare(page) {
      await setSelect(page, "wavelength", "1310");
      await setNumber(page, "distance", "18.75");
      await setSelect(page, "splitter1", "7.2");
      await setSelect(page, "splitter2", "0");
      await setNumber(page, "otherLoss", "0.15");
      await setNumber(page, "spliceCount", "5");
      await setNumber(page, "spliceLoss", "0.08");
      await setNumber(page, "connectorCount", "3");
      await setNumber(page, "connectorLoss", "0.25");
      await setNumber(page, "engineeringMargin", "2.5");
      await setNumber(page, "txPower", "2");
      await setNumber(page, "rxThreshold", "-28");
      await expect(page.locator("#attenuation")).toHaveValue("0.35");
    },
    values: {
      distance: "18.75", wavelength: "1310", attenuation: "0.35", splitter1: "7.2", splitter2: "0", otherLoss: "0.15",
      spliceCount: "5", spliceLoss: "0.08", connectorCount: "3", connectorLoss: "0.25", engineeringMargin: "2.5",
      txPower: "2", rxThreshold: "-28"
    },
    async expectResult(page) {
      await expect(page.locator("#physicalLoss")).toHaveText(/14\.86/);
    }
  },
  {
    name: "fiber to latency",
    source: "fiber-loss",
    target: "fiber-latency-calculator",
    prepare(page) { return chains[2].prepare(page); },
    values: null,
    async expectResult(page) {
      await expect(page.locator("#groupIndex")).toHaveValue("1.4677");
      await expect(page.locator("#oneWay")).not.toHaveText("—");
      await expect(page.locator("#fiberLength")).toContainText("18.75");
    }
  },
  {
    name: "budget to onu",
    source: "optical-power-budget",
    target: "onu-rx-power",
    async prepare(page) {
      await page.locator("details.adv").evaluate((el) => { el.open = true; });
      await setSelect(page, "wavelength", "1550");
      await setNumber(page, "distance", "9.5");
      await setSelect(page, "splitter1", "3.5");
      await setSelect(page, "splitter2", "0");
      await setSelect(page, "splitter3", "7.0");
      await setNumber(page, "otherLoss", "0.25");
      await setNumber(page, "spliceCount", "1");
      await setNumber(page, "spliceLoss", "0.1");
      await setNumber(page, "connectorCount", "1");
      await setNumber(page, "connectorLoss", "0.5");
      await setNumber(page, "txPower", "2.5");
      await setNumber(page, "txMaxPower", "6");
      await setNumber(page, "rxSensitivity", "-27");
      await setNumber(page, "rxOverload", "-8");
      await setNumber(page, "opticalPenalty", "0.5");
      await setNumber(page, "engineeringMargin", "2");
      await expect(page.locator("#attenuation")).toHaveValue("0.2");
    },
    values: {
      distance: "9.5", wavelength: "1550", attenuation: "0.2", splitter1: "3.5", splitter2: "0", splitter3: "7.0",
      otherLoss: "0.25", spliceCount: "1", spliceLoss: "0.1", connectorCount: "1", connectorLoss: "0.5",
      txPower: "2.5", txMaxPower: "6", rxSensitivity: "-27", rxOverload: "-8", opticalPenalty: "0.5", engineeringMargin: "2"
    },
    async expectResult(page) {
      await expect(page.locator("#measuredRx")).toHaveValue("-10.7");
      await expect(page.locator("#sensitivityMargin")).toHaveText("16.30");
    }
  },
  {
    name: "budget to distance",
    source: "optical-power-budget",
    target: "pon-distance",
    prepare(page) { return chains[4].prepare(page); },
    values: null,
    async expectResult(page) {
      await expect(page.locator("#plannedDistance")).toHaveValue("9.5");
      await expect(page.locator("#effectiveMax")).not.toHaveText("—");
      await expect(page.locator("#marginResult")).not.toHaveText(/—/);
    }
  },
  {
    name: "poe to voltage drop",
    source: "poe-power-budget-calculator",
    target: "poe-voltage-drop-calculator",
    async prepare(page) {
      await setNumber(page, "deviceCount", "8");
      await setNumber(page, "deviceWatts", "15.5");
      await setNumber(page, "cableLoss", "10");
      await setNumber(page, "headroom", "20");
      await setSelect(page, "standard", "at");
    },
    values: { deviceWatts: "15.5", deviceCount: "8", cableLoss: "10", headroom: "20", standard: "at" },
    async expectResult(page) {
      const expected = dropEngine.calculate({ lengthM: 90, sourceV: 48, loadW: 15.5, awg: 24, pairs: 2, tempC: 30, contactOhm: 0.2, efficiency: 90, minV: 44 });
      await expect(page.locator("#loadW")).toHaveValue("15.5");
      await expect(page.locator("#standard")).toHaveValue("802.3at");
      await expect(page.locator("#remoteV")).toHaveText(String(expected.remoteV));
    }
  },
  {
    name: "poe to ups",
    source: "poe-power-budget-calculator",
    target: "ups-capacity-battery-runtime-calculator",
    prepare(page) { return chains[6].prepare(page); },
    values: null,
    async expectResult(page) {
      await expect(page.locator("#loadKW")).toHaveValue("0.1653");
      await expect(page.locator("#reqKVA")).not.toHaveText("—");
    }
  },
  {
    name: "cooling to rack",
    source: "data-center-cooling-load-calculator",
    target: "network-rack-power-cooling-calculator",
    async prepare(page) {
      await setNumber(page, "itKW", "12.5");
    },
    values: { itKW: "12.5" },
    async expectResult(page) {
      await expect(page.locator("#loadW")).toHaveValue("12500");
      await expect(page.locator("#qty")).toHaveValue("1");
      await expect(page.locator("#util")).toHaveValue("100");
      await expect(page.locator("#designKW")).not.toHaveText("—");
    }
  },
  {
    name: "cooling to ups",
    source: "data-center-cooling-load-calculator",
    target: "ups-capacity-battery-runtime-calculator",
    prepare(page) { return chains[8].prepare(page); },
    values: null,
    async expectResult(page) {
      await expect(page.locator("#loadKW")).toHaveValue("12.5");
      await expect(page.locator("#reqKVA")).not.toHaveText("—");
    }
  }
];
chains[1].values = chains[0].values;
chains[3].values = chains[2].values;
chains[5].values = chains[4].values;
chains[7].values = chains[6].values;
chains[9].values = chains[8].values;

test.describe("cross-tool parameter handoff", () => {
  for (const locale of locales) {
    test(locale, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "chrome-desktop", "handoff matrix runs in Chromium");
      test.setTimeout(240000);
      const copy = handoff.STRINGS[localeId(locale)];
      for (const chain of chains) {
        await page.goto(route(chain.source, locale), { waitUntil: "domcontentloaded" });
        await expect(page.locator(".nel-tool-handoff h2")).toHaveText(titles[locale]);
        const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
        expect(canonical).not.toContain("#");
        expect(canonical).not.toContain("nel-next");
        await chain.prepare(page);
        const link = page.locator(`.nel-th-link[data-nel-handoff-target="${chain.target}"]`);
        await expect(link).toBeVisible();
        await expect(link.locator(".nel-th-name")).toHaveText(copy.tools[chain.target]);
        const href = await link.getAttribute("href");
        const targetUrl = new URL(href, "http://127.0.0.1");
        expect(targetUrl.pathname).toBe(route(chain.target, locale));
        expect(targetUrl.search).toBe("");
        expect(targetUrl.hash.startsWith("#nel-next=")).toBe(true);
        const decoded = handoff.decodeHandoff(targetUrl.hash);
        const expected = handoff.project(chain.source, chain.target, chain.values);
        expect(decoded.fields).toEqual(expected.fields);
        expect(decoded.from).toBe(chain.source);
        await page.goto(href, { waitUntil: "domcontentloaded" });
        expect(new URL(page.url()).pathname).toBe(route(chain.target, locale));
        for (const [id, value] of Object.entries(expected.fields)) {
          if (id === "groupIndexPreset") continue;
          const control = page.locator("#" + id);
          const spec = await control.evaluate((el) => ({ tag: el.tagName, type: el.type, min: el.min, max: el.max, step: el.step }));
          const shown = spec.tag === "SELECT" || spec.type !== "number" ? value : handoff.quantizeNumber(value, spec);
          await expect(control).toHaveValue(shown);
        }
        const banner = page.locator(".nel-th-import");
        await expect(banner).toBeVisible();
        await expect(banner).toContainText(importedFrom[locale]);
        await expect(banner).toContainText(copy.tools[chain.source]);
        await expect(banner).toContainText(copy.params[expected.highlights[0].key]);
        if (locale !== "en") {
          const bannerText = await banner.innerText();
          expect(bannerText).not.toContain("Imported from");
          expect(bannerText).not.toContain("Prefilled");
          expect(bannerText).not.toContain("Fiber distance");
        }
        await chain.expectResult(page);
        await banner.getByRole("button", { name: dismissLabel[locale], exact: true }).click();
        await expect(page.locator(".nel-th-import")).toHaveCount(0);
        expect(new URL(page.url()).hash).not.toContain("nel-next=");
        expect(new URL(page.url()).search).toBe("");
      }
    });
  }

  test("share links and handoff tokens coexist", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "handoff matrix runs in Chromium");
    await page.goto("/tools/fiber-latency-calculator/", { waitUntil: "networkidle" });
    await page.locator("#distance").fill("5");
    await page.locator("#distance").dispatchEvent("change");
    await expect(page.locator("#oneWay")).not.toHaveText("—");
    const shareButton = page.locator(".nel-result-workspace").getByRole("button", { name: "Copy share link", exact: true });
    await expect(async () => {
      await shareButton.click();
      await expect(page.locator(".nel-rw-status")).toHaveText(/Link copied|Could not copy/);
    }).toPass({ timeout: 15000 });
    const share = await page.evaluate(() => window.NELResultWorkspace.lastShareUrl);
    expect(share).toContain("#nel=");
    expect(share).not.toContain("nel-next=");
    await page.goto(share, { waitUntil: "domcontentloaded" });
    await expect(page.locator("#distance")).toHaveValue("5");
    await expect(page.locator(".nel-th-import")).toHaveCount(0);
    await expect(page.locator(".nel-result-workspace")).toBeVisible();

    const payload = handoff.project("fiber-loss", "fiber-latency-calculator", { distance: "18.75", wavelength: "1490", attenuation: "0.3" });
    const combined = new URL(share);
    combined.hash = combined.hash.replace(/^#/, "") + "&" + handoff.encodeHandoff(payload);
    await page.goto(combined.toString(), { waitUntil: "domcontentloaded" });
    await expect.poll(async () => page.locator("#distance").inputValue(), { timeout: 5000 }).toBe("18.75");
    await expect(page.locator("#distanceUnit")).toHaveValue("km");
    await expect(page.locator(".nel-th-import")).toContainText("Fiber loss");
    await expect(page.locator(".nel-result-workspace")).toBeVisible();
    await expect(page.locator("#oneWay")).not.toHaveText("—");
  });
});
