const { test, expect } = require("@playwright/test");

const locales = [
  { id: "en", suffix: "", dir: "/tools/" },
  { id: "zh", suffix: "zh/", dir: "/tools/zh/" },
  { id: "es", suffix: "es/", dir: "/tools/es/" },
  { id: "id", suffix: "id/", dir: "/tools/id/" },
  { id: "pt-BR", suffix: "pt-br/", dir: "/tools/pt-br/" }
];

const tools = [
  {
    slug: "gpu-cluster-network-bandwidth",
    ready: "#aggregate",
    text: "3200",
    names: {
      en: "GPU Cluster Network Bandwidth Calculator",
      zh: "GPU 集群网络带宽计算器",
      es: "Calculadora de ancho de banda de red de un clúster de GPU",
      id: "Kalkulator bandwidth jaringan klaster GPU",
      "pt-BR": "Calculadora de largura de banda de rede de um cluster de GPU"
    }
  },
  {
    slug: "ai-training-fabric-capacity-planner",
    ready: "#oversub",
    text: "4",
    names: {
      en: "AI Training Fabric Capacity Planner",
      zh: "AI 训练网络容量规划",
      es: "Planificador de capacidad de fabric de entrenamiento de IA",
      id: "Perencana kapasitas fabric pelatihan AI",
      "pt-BR": "Planejador de capacidade de fabric de treinamento de IA"
    }
  },
  {
    slug: "vpc-cidr-planner",
    ready: "#vpcList",
    text: "10.1.0.0/16",
    names: {
      en: "VPC CIDR Planner",
      zh: "VPC CIDR 规划",
      es: "Planificador de CIDR de VPC",
      id: "Perencana CIDR VPC",
      "pt-BR": "Planejador de CIDR de VPC"
    }
  },
  {
    slug: "multi-vpc-cidr-conflict-checker",
    ready: "#conflictCount",
    text: "1",
    names: {
      en: "Multi-VPC CIDR Conflict Checker",
      zh: "多 VPC CIDR 冲突检查",
      es: "Comprobador de conflictos de CIDR entre VPC",
      id: "Pemeriksa konflik CIDR multi-VPC",
      "pt-BR": "Verificador de conflito de CIDR entre VPCs"
    }
  },
  {
    slug: "kubernetes-pod-cidr-planner",
    ready: "#nodePrefixOut",
    text: "/26",
    names: {
      en: "Kubernetes Pod CIDR Planner",
      zh: "Kubernetes Pod CIDR 规划",
      es: "Planificador de CIDR de pods de Kubernetes",
      id: "Perencana CIDR pod Kubernetes",
      "pt-BR": "Planejador de CIDR de pods do Kubernetes"
    }
  }
];

test.describe("Five network planners", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "chrome-desktop", "Five network planners run once in Chromium");
  });

  for (const locale of locales) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      test(`${locale.id} ${viewport.width} calculates and lists the five tools`, async ({ page }) => {
        await page.setViewportSize(viewport);
        for (const tool of tools) {
          const response = await page.goto(`/tools/${tool.slug}/${locale.suffix}`, { waitUntil: "domcontentloaded" });
          expect(response.status()).toBeLessThan(400);
          await page.waitForFunction((selector) => {
            const node = document.querySelector(selector);
            return node && node.textContent && !node.textContent.includes("—");
          }, tool.ready);
          await expect(page.locator(tool.ready)).toContainText(tool.text);
          await expect(page.locator(".hub-return a")).toHaveAttribute("href", /.+/);
          const overflow = await page.evaluate(() => ({
            scroll: document.documentElement.scrollWidth,
            inner: window.innerWidth
          }));
          expect(overflow.scroll).toBeLessThanOrEqual(overflow.inner + 1);
        }
        const directory = await page.goto(locale.dir, { waitUntil: "domcontentloaded" });
        expect(directory.status()).toBeLessThan(400);
        for (const tool of tools) {
          const card = page.locator("article.tool-card", { hasText: tool.names[locale.id] });
          await expect(card).toHaveCount(1);
        }
      });
    }
  }
});
