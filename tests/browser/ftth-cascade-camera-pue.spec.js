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

async function polish(page, width) {
  const report = await page.evaluate(() => {
    const gap = (a, b) => (a && b ? b.getBoundingClientRect().top - a.getBoundingClientRect().bottom : null);
    const workspace = document.querySelector("#calculator > .workspace");
    const result = document.querySelector("#calculator > .nel-result-workspace");
    const handoff = document.querySelector("#calculator > .nel-tool-handoff");
    const below = document.querySelector("#calculator > .below");
    const holes = [];
    document.querySelectorAll("#calculator .input-panel .grid.fields, #calculator .input-panel > .grid, #calculator .panel .fields").forEach((grid) => {
      const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").filter((part) => part && part !== "/");
      if (columns.length < 2) return;
      const gridRect = grid.getBoundingClientRect();
      const rows = new Map();
      [...grid.children].forEach((field) => {
        if (!field.classList.contains("field") || !field.getClientRects().length) return;
        const rect = field.getBoundingClientRect();
        const key = Math.round(rect.top);
        if (!rows.has(key)) rows.set(key, []);
        rows.get(key).push(rect);
      });
      rows.forEach((row) => {
        if (row.length === 1 && gridRect.right - row[0].right > 24) holes.push(Math.round(gridRect.right - row[0].right));
      });
    });
    const toc = document.querySelector("#calculator > .below > .toc");
    const tocStyle = toc ? getComputedStyle(toc) : null;
    const tocHeading = toc?.querySelector("h4");
    const tocLink = toc?.querySelector("a");
    const links = document.querySelector("#calculator .nel-content-associations");
    const linkStyle = links ? getComputedStyle(links) : null;
    const field = document.querySelector("#calculator .input-panel .field:not([hidden])");
    const label = field?.querySelector("label");
    const control = field?.querySelector(".inp, .input-wrap, .input, input, select");
    const labelGap = label && control ? control.getBoundingClientRect().top - label.getBoundingClientRect().bottom : null;
    const doubled = [];
    document.querySelectorAll(".input, .input-unit, .field-unit, .unit-input, .input-group, .input-with-unit, .inp, .input-wrap").forEach((wrap) => {
      const inner = wrap.querySelector(":scope > input, :scope > select, :scope > textarea");
      if (!inner || inner.hidden || !inner.getClientRects().length) return;
      const outer = parseFloat(getComputedStyle(wrap).borderTopWidth) || 0;
      const innerStyle = getComputedStyle(inner);
      const innerBorder = parseFloat(innerStyle.borderTopWidth) || 0;
      if (outer >= 1 && innerBorder >= 0.5) doubled.push(inner.id || innerStyle.borderTopWidth);
    });
    return {
      gaps: { wr: gap(workspace, result), rh: gap(result, handoff), hb: gap(handoff, below) },
      holes,
      labelGap,
      doubled,
      toc: tocStyle && tocStyle.display !== "none" ? {
        bg: tocStyle.backgroundColor,
        border: tocStyle.borderTopWidth,
        shadow: tocStyle.boxShadow,
        heading: tocHeading ? getComputedStyle(tocHeading).fontWeight : "",
        link: tocLink ? getComputedStyle(tocLink).fontWeight : ""
      } : null,
      links: linkStyle ? { border: linkStyle.borderTopWidth, radius: linkStyle.borderTopLeftRadius, bg: linkStyle.backgroundColor } : null
    };
  });
  expect(report.gaps.wr, "workbench to share").toBeGreaterThanOrEqual(16);
  expect(report.gaps.wr, "workbench to share").toBeLessThanOrEqual(24);
  expect(report.gaps.rh, "share to handoff").toBeGreaterThanOrEqual(16);
  expect(report.gaps.rh, "share to handoff").toBeLessThanOrEqual(24);
  expect(report.gaps.hb, "handoff to article").toBeGreaterThanOrEqual(16);
  expect(report.gaps.hb, "handoff to article").toBeLessThanOrEqual(24);
  expect(report.holes, "trailing half-row").toEqual([]);
  expect(report.doubled, "unit input inner border").toEqual([]);
  expect(report.labelGap, "label to input").toBeLessThanOrEqual(8);
  if (width >= 961) {
    expect(report.toc.bg).toBe("rgba(0, 0, 0, 0)");
    expect(report.toc.border).toBe("0px");
    expect(report.toc.shadow).toBe("none");
    expect(Number(report.toc.heading)).toBeGreaterThanOrEqual(700);
    expect(Number(report.toc.link)).toBeGreaterThanOrEqual(600);
  }
  if (report.links) {
    expect(report.links.border).not.toBe("0px");
    expect(report.links.radius).toBe("16px");
    expect(report.links.bg).toBe("rgb(255, 255, 255)");
  }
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
      await polish(page, 1280);
      await page.locator("#topology").selectOption("tap");
      await expect(page.locator("#onuCount")).toHaveText("24");
      await expect(page.locator("#cascadeDiagram svg")).toBeVisible();
      await polish(page, 1280);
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
      await polish(page, 390);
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
      await polish(page, 1280);
      const desktop = await shell(page);
      expect(desktop.scroll).toBeLessThanOrEqual(desktop.inner + 1);
      await page.locator(".nel-th-link[data-nel-handoff-target='poe-power-budget-calculator']").click();
      await expect(page.locator("#deviceCount")).toHaveValue("100");
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route("ip-camera-network-planner", locale), { waitUntil: "domcontentloaded" });
      const mobile = await shell(page);
      expect(mobile.scroll).toBeLessThanOrEqual(mobile.inner + 1);
      await polish(page, 390);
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
      await polish(page, 1280);
      const desktop = await shell(page);
      expect(desktop.scroll).toBeLessThanOrEqual(desktop.inner + 1);
      await page.locator(".nel-th-link[data-nel-handoff-target='data-center-cooling-load-calculator']").click();
      await expect(page.locator("#itKW")).toHaveValue(/350/);
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route("pue-data-center-energy-efficiency", locale), { waitUntil: "domcontentloaded" });
      const mobile = await shell(page);
      expect(mobile.scroll).toBeLessThanOrEqual(mobile.inner + 1);
      await polish(page, 390);
    });
  }
});
