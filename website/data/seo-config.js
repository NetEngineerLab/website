(function (window) {
  "use strict";

  window.NetEngineerLabSEO = Object.freeze({
    version: "1.9.0",
    siteName: "NetEngineerLab",
    origin: "https://netengineerlab.com",
    defaultLocale: "en",
    locales: Object.freeze({
      en: Object.freeze({ hreflang: "en", prefix: "" }),
      zh: Object.freeze({ hreflang: "zh-CN", prefix: "/zh" }),
      es: Object.freeze({ hreflang: "es", prefix: "/es" })
    }),
    defaults: Object.freeze({
      en: Object.freeze({
        title: "Network Engineering Calculators & Telecom Tools | NetEngineerLab",
        description: "Online network calculators for fiber, PON, IP, wireless and telecom power, used for network planning and troubleshooting. Each page states the formula and its limit."
      }),
      zh: Object.freeze({
        title: "网络工程计算器与通信工具｜NetEngineerLab",
        description: "在线网络计算器，覆盖光纤、PON、IP、无线与通信电源，用于网络规划与排障。每页写明公式和适用范围。"
      }),
      es: Object.freeze({
        title: "Calculadoras y herramientas de redes y telecom | NetEngineerLab",
        description: "Calculadoras de red en línea para fibra, PON, IP, radio y energía de telecomunicaciones, para planificación y diagnóstico. Cada página indica la fórmula y el límite."
      })
    }),
    socialImage: "/assets/images/og-netengineerlab.png",
    twitterCard: "summary_large_image",
    robots: "index,follow,max-image-preview:large,max-snippet:-1",
    enableCanonical: true,
    enableHreflang: true,
    enableOpenGraph: true,
    enableTwitter: true,
    enableWebPageSchema: true,
    debug: false
  });
})(window);
