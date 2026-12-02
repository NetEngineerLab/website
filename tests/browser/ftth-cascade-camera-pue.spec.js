const { test, expect } = require("@playwright/test");

const locales = ["en", "zh", "es", "id", "pt-br"];
const copy = {
  en: { pass: "Pass", save: "Save to compare", csv: "Export CSV", duty: "Motion duty cycle", payback: "Simple payback" },
  zh: { pass: "通过", save: "保存到对比", csv: "导出 CSV", duty: "移动侦测占空比", payback: "简单回收期" },
  es: { pass: "Pasa", save: "Guardar para comparar", csv: "Exportar CSV", duty: "Ciclo de trabajo por movimiento", payback: "Retorno simple" },
  id: { pass: "Lolos", save: "Simpan untuk dibandingkan", csv: "Ekspor CSV", duty: "Siklus kerja gerak", payback: "Payback sederhana" },
  "pt-br": { pass: "Aprovado", save: "Salvar para comparar", csv: "Exportar CSV", duty: "Ciclo de trabalho por movimento", payback: "Payback simples" }
};

function route(slug, locale) {
  return `/tools/${slug}/${locale === "en" ? "" : locale + "/"}`;
}

async function shell(page) {
  return page.evaluate(() => {
    const workspace = document.querySelector("#calculator > .workspace, #calculator > .ws, main > .workspace");
    const handoff = document.querySelector(".nel-tool-handoff");
    const rect = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right };
    };
    return {
      workspace: rect(workspace),
      handoff: handoff ? rect(handoff) : null,
      radius: handoff ? getComputedStyle(handoff).borderTopLeftRadius : "",
      scroll: document.documentElement.scrollWidth,
      inner: window.innerWidth
    };
  });
}

test.describe("FTTH cascade, camera storage, and PUE savings", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "layout matrix runs once in Chromium");
  });

  for (const locale of locales) {
    test(`cascade ${locale}`, async ({ page }) => {
      test.setTimeout(90000);
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(route("ftth-cascade-splitter-topology-calculator", locale), { waitUntil: "domcontentloaded" });
      await expect(page.locator("#cascadeDiagram svg")).toBeVisible();
      await expect(page.locator("#stageTable tbody tr").first()).toBeVisible();
      await expect(page.locator("#marginBadge")).toHaveText(copy[locale].pass);
      await expect(page.locator("#onuCount")).toHaveText("32");
      await page.locator("#topology").selectOption("tap");
      await expect(page.locator("#onuCount")).toHaveText("24");
      await expect(page.locator("#cascadeDiagram svg")).toBeVisible();
      const desktop = await shell(page);
      expect(Math.abs(desktop.workspace.w - 1124)).toBeLessThanOrEqual(2);
      expect(Math.abs(desktop.handoff.w - desktop.workspace.w)).toBeLessThanOrEqual(2);
      expect(desktop.radius).toBe("16px");
      expect(desktop.handoff.y - (desktop.workspace.y + desktop.workspace.h)).toBeGreaterThanOrEqual(16);
      expect(desktop.scroll).toBeLessThanOrEqual(desktop.inner + 1);
      await page.locator(".nel-th-link[data-nel-handoff-target='onu-rx-power']").click();
      await expect(page).toHaveURL(/onu-rx-power/);
      await expect(page.locator("#distance")).not.toHaveValue("");
      await page.goto(route("ftth-cascade-splitter-topology-calculator", locale), { waitUntil: "domcontentloaded" });
      await page.evaluate((tool) => localStorage.removeItem("nel:scenarios:v1:" + tool), "ftth-cascade-splitter-topology-calculator");
      await page.getByRole("button", { name: copy[locale].save, exact: true }).click();
      await expect(page.locator(".nel-result-workspace table")).toBeVisible();
      const download = page.waitForEvent("download");
      await page.getByRole("button", { name: copy[locale].csv, exact: true }).click();
      expect((await download).suggestedFilename()).toContain(".csv");
      await page.setViewportSize({ width: 390, height: 844 });
      const mobile = await shell(page);
      expect(Math.abs(mobile.workspace.w - 354)).toBeLessThanOrEqual(2);
      expect(mobile.scroll).toBeLessThanOrEqual(mobile.inner + 1);
    });

    test(`camera storage ${locale}`, async ({ page }) => {
      test.setTimeout(90000);
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(route("ip-camera-network-planner", locale), { waitUntil: "domcontentloaded" });
      await expect(page.locator("label[for='duty']")).toHaveText(copy[locale].duty);
      await page.locator("#duty").fill("40");
      await page.locator("#raid").selectOption("raid5");
      await page.locator("#driveTb").selectOption("8");
      await page.locator("#raid").dispatchEvent("input");
      await expect(page.locator("#dailyGb")).not.toHaveText("—");
      const bays = Number(await page.locator("#driveBays").textContent());
      expect(bays).toBeGreaterThanOrEqual(3);
      const desktop = await shell(page);
      expect(desktop.scroll).toBeLessThanOrEqual(desktop.inner + 1);
      await page.locator(".nel-th-link[data-nel-handoff-target='poe-power-budget-calculator']").click();
      await expect(page.locator("#deviceCount")).toHaveValue("100");
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route("ip-camera-network-planner", locale), { waitUntil: "domcontentloaded" });
      const mobile = await shell(page);
      expect(mobile.scroll).toBeLessThanOrEqual(mobile.inner + 1);
    });

    test(`pue savings ${locale}`, async ({ page }) => {
      test.setTimeout(90000);
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(route("pue-data-center-energy-efficiency", locale), { waitUntil: "domcontentloaded" });
      await expect(page.locator("label[for='retrofitCapex']")).toBeVisible();
      await expect(page.getByText(copy[locale].payback, { exact: true })).toBeVisible();
      await page.locator("#targetPUE").fill("1.4");
      await page.locator("#retrofitCapex").fill("21024");
      await expect(page.locator("#payback")).toContainText("2");
      await expect(page.locator("#co2Tonnes")).not.toHaveText("—");
      const desktop = await shell(page);
      expect(desktop.scroll).toBeLessThanOrEqual(desktop.inner + 1);
      await page.locator(".nel-th-link[data-nel-handoff-target='data-center-cooling-load-calculator']").click();
      await expect(page.locator("#itKW")).toHaveValue(/350/);
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route("pue-data-center-energy-efficiency", locale), { waitUntil: "domcontentloaded" });
      const mobile = await shell(page);
      expect(mobile.scroll).toBeLessThanOrEqual(mobile.inner + 1);
    });
  }
});
