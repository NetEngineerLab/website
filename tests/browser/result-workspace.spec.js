const { test, expect } = require("@playwright/test");
const fs = require("fs");

const cases = [
  ["pon-splitter-loss", "en", "#distance", "18.5", "#maxDistance"],
  ["pon-splitter-loss", "zh", "#distance", "7.5", "#remaining"],
  ["onu-rx-power", "id", "#measuredRx", "-23.5", "#healthBadge"],
  ["stp-path-cost-calculator", "pt-br", "#projectName", "Anel norte", "#winnerText"],
  ["poe-power-budget-calculator", "en", "#deviceCount", "12", "#required"],
  ["dns-ttl-propagation-calculator", "es", "#oldTtl", "7200", "#remaining"],
  ["fiber-latency-calculator", "id", "#distance", "42", "#oneWay"],
  ["fiber-loss", "es", "#distance", "16", "#physicalLoss"],
  ["pon-distance", "zh", "#plannedDistance", "9.5", "#healthBadge"],
  ["optical-power-budget", "pt-br", "#distance", "14", "#physicalLoss"],
  ["ups-capacity-battery-runtime-calculator", "en", "#loadKW", "85", "#reqKVA"]
];

const labels = {
  en: ["Copy share link", "Save to compare", "Export CSV", "Export engineering report"],
  zh: ["复制分享链接", "保存到对比", "导出 CSV", "导出工程报告"],
  es: ["Copiar enlace", "Guardar para comparar", "Exportar CSV", "Exportar informe de ingeniería"],
  id: ["Salin tautan", "Simpan untuk dibandingkan", "Ekspor CSV", "Ekspor laporan rekayasa"],
  "pt-br": ["Copiar link", "Salvar para comparar", "Exportar CSV", "Exportar relatório de engenharia"]
};

function route(slug, locale) {
  return `/tools/${slug}/${locale === "en" ? "" : locale + "/"}`;
}

async function ready(page, slug) {
  await page.evaluate((tool) => localStorage.removeItem("nel:scenarios:v1:" + tool), slug);
  await expect(page.locator(".nel-result-workspace")).toBeVisible();
  await expect(page.locator("#nel-result-workspace-title")).toBeVisible();
}

test.describe("share, compare, and engineering report", () => {
  for (const [slug, locale, input, value, result] of cases) {
    test(`${slug} ${locale}`, async ({ page, context }, testInfo) => {
      test.skip(testInfo.project.name !== "chrome-desktop" && !["pon-splitter-loss", "fiber-loss", "ups-capacity-battery-runtime-calculator"].includes(slug), "full matrix on desktop; mobile covers three tools");
      await context.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(route(slug, locale), { waitUntil: "networkidle" });
      await ready(page, slug);
      const workspace = page.locator(".nel-result-workspace");
      for (const label of labels[locale]) await expect(workspace.getByRole("button", { name: label, exact: true })).toBeVisible();
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).not.toContain("#");
      expect(canonical).not.toContain("nel=");

      const before = (await page.locator(result).innerText()).trim();
      await page.locator(input).fill(value);
      await page.locator(input).dispatchEvent("change");
      await workspace.getByRole("button", { name: labels[locale][0], exact: true }).click();
      await expect(workspace.locator(".nel-rw-status")).toHaveText(locale === "zh" ? "链接已复制" : locale === "es" ? "Enlace copiado" : locale === "id" ? "Tautan disalin" : locale === "pt-br" ? "Link copiado" : "Link copied");
      const shared = await page.evaluate(() => window.NELResultWorkspace.lastShareUrl);
      expect(shared).toContain("#nel=");
      expect(shared).not.toContain(canonical.split("/tools/")[0] === "" ? "undefined" : "\n");
      const sharedUrl = new URL(shared);
      expect(sharedUrl.pathname).toBe(new URL(page.url()).pathname);
      expect(sharedUrl.search).toBe(new URL(page.url()).search);

      await page.goto(shared, { waitUntil: "networkidle" });
      await ready(page, slug);
      await expect(page.locator(input)).toHaveValue(value);
      await expect.poll(async () => (await page.locator(result).innerText()).trim(), { timeout: 5000 }).not.toBe("");
      const restored = (await page.locator(result).innerText()).trim();
      expect(restored).not.toBe("—");
      if (before && before !== "—" && before !== restored) expect(restored).not.toBe(before);

      const saveName = labels[locale][1];
      await page.locator(input).fill(value);
      await workspace.getByRole("button", { name: saveName, exact: true }).click();
      await expect(workspace.locator(".nel-rw-status")).toHaveText(locale === "zh" ? "场景已保存" : locale === "es" ? "Escenario guardado" : locale === "id" ? "Skenario disimpan" : locale === "pt-br" ? "Cenário salvo" : "Scenario saved");
      const second = value === "Anel norte" ? "Anel sul" : String(Number(value) + 1);
      await page.locator(input).fill(second);
      await workspace.getByRole("button", { name: saveName, exact: true }).click();
      await expect(workspace.locator("table tbody tr").first()).toBeVisible();
      const columnCount = await workspace.locator("table thead th").count();
      expect(columnCount).toBe(3);

      await workspace.getByRole("button", { name: labels[locale][0] === "Copy share link" ? "Load" : locale === "zh" ? "载入" : locale === "es" ? "Cargar" : locale === "id" ? "Muat" : "Carregar" }).first().click();
      await expect(page.locator(input)).toHaveValue(value);

      const downloadPromise = page.waitForEvent("download");
      await workspace.getByRole("button", { name: labels[locale][2], exact: true }).click();
      const download = await downloadPromise;
      const csv = fs.readFileSync(await download.path());
      expect(csv[0]).toBe(0xef);
      expect(csv[1]).toBe(0xbb);
      expect(csv[2]).toBe(0xbf);
      const text = csv.toString("utf8");
      expect(text).toContain(value);
      expect(text).toContain(second);

      await workspace.getByRole("button", { name: labels[locale][3], exact: true }).click();
      const frame = page.frameLocator("iframe.nel-report-frame");
      await expect.poll(async () => frame.locator("body").evaluate((el) => el.innerText)).toContain("NetEngineerLab.com");
      const reportText = await frame.locator("body").evaluate((el) => el.innerText);
      expect(reportText).toContain(value);
      if (locale === "zh") expect(reportText).toMatch(/工程报告/);
      if (locale === "es") expect(reportText).toMatch(/Informe de ingeniería/);
      if (locale === "id") expect(reportText).toMatch(/Laporan rekayasa/);
      if (locale === "pt-br") expect(reportText).toMatch(/Relatório de engenharia/);

      page.once("dialog", (dialog) => dialog.accept());
      await workspace.getByRole("button", { name: locale === "zh" ? "清空全部" : locale === "es" ? "Borrar todo" : locale === "id" ? "Hapus semua" : locale === "pt-br" ? "Limpar tudo" : "Clear all", exact: true }).click();
      await expect(workspace.locator("table")).toHaveCount(0);
      expect(await page.evaluate((tool) => localStorage.getItem("nel:scenarios:v1:" + tool), slug)).toBeNull();

      const box = await workspace.boundingBox();
      expect(box.width).toBeLessThanOrEqual(page.viewportSize().width + 1);
      expect(errors).toEqual([]);
    });
  }
});
