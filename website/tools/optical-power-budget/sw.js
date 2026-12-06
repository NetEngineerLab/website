"use strict";
const CACHE = "nel-optical-power-budget-locale-v1.9.9-04-p0-p1-correctness-consent-offline-scoped-v2-291c0925f137-29ec0ca77eb2";
const CORE = [
  "./index.html",
  "./",
  "./offline.html",
  "./manifest.webmanifest",
  "./css/style.css?v=c128d02623c2",
  "./js/app.js?v=4450628765b4",
  "./js/engine.js",
  "./images/logo.svg",
  "../../assets/css/mobile-branding.css?v=345784b6b020",
  "../../data/seo-config.js",
  "../../assets/js/seo-engine.js?v=15ac96553c44",
  "../../assets/icons/favicon.svg?v=1.9.5-06",
  "../../assets/icons/favicon-32x32.png?v=1.9.5-06",
  "../../favicon.ico?v=1.9.5-06",
  "../../assets/icons/apple-touch-icon.png?v=1.9.5-06",
  "./css/fb.css?v=443516a9a3c6",
  "./css/fb-v3.css?v=6e3b0d78f411",
  "./css/fb-v3-prod.css?v=b98ad8d877b3",
  "../../assets/css/tool-layout.css?v=268d0f012ab8",
  "../../assets/images/logo.svg",
  "./js/engine.js?v=5e03675c092d",
  "./js/pwa.js",
  "../../data/optical-standards.js",
  "./js/app-v3.js?v=20261107-opb-bw4",
  "../../assets/js/es-launch-runtime.js?v=e0fea69289b0",
  "./css/fb-v3.css?v=718e11ad9233-bw1f",
  "../../assets/js/id-launch-runtime.js?v=15e82e115f7b",
  "../../assets/js/pt-br-launch-runtime.js?v=0fd2f9c5dc5d",
  "../../assets/css/result-workspace.css?v=5258447fed29",
  "../../assets/js/result-workspace.js?v=fd4ef01ed60d",
  "../../assets/css/tool-handoff.css?v=21234a1e7e7d",
  "../../assets/js/tool-handoff.js?v=c494477d2c48",
  "../../assets/css/mobile-field-ops.css?v=192defbf3dcc",
  "../../data/locales.js?v=55407e64dd99",
  "../../data/site-config.js?v=83744458e18b",
  "../../assets/css/locale-menu.css?v=7804394246fb",
  "../../assets/css/design-tokens.css?v=e0f36c1e464e",
  "../../assets/css/site-shell.css?v=f427e2f1607b",
  "../../assets/css/tool-design-system.css?v=fbfd8fc05bdc",
  "../../assets/css/tool-workflow.css?v=8c74b394ef2c",
  "../../assets/css/fb-v3.css?v=1cd339c20a67",
  "../../assets/css/fb-v3-prod.css?v=8542481697f1",
  "../../assets/js/tool-v3-navigation.js?v=b8d825e0f678",
  "../../assets/js/tool-detail-v3.js?v=6f38212f00f3",
  "../../assets/js/analytics.js?v=1156b7864023",
  "../../assets/js/adsense.js?v=55f27581dc4a",
  "../../assets/js/site.js?v=3feb9dda55e8",
  "../../assets/js/tool-integration.js?v=05f7934f4687",
  "../../assets/js/tool-shell-v1.9.9-04.js?v=ee9b24f19870",
  "../../assets/css/cookie-consent.css?v=2f2c8ab643e6",
  "../../assets/js/cookie-consent.js?v=a60243da0fb7",
  "../../assets/js/rules-engine/normalize.js?v=9e2cb44bca10",
  "../../assets/js/rules-engine/evidence.js?v=275bb87b037a",
  "../../assets/js/rules-engine/evaluate.js?v=fdd7e0e551ef",
  "../../assets/js/rules-engine/score.js?v=fce2240d4bb7",
  "../../assets/js/rules-engine/report.js?v=01f2524dcdac",
  "../../assets/generated/rules-engine/rules-bundle.9d06acb2a0ff.js?v=9d06acb2a0ff",
  "./zh/",
  "./zh/index.html",
  "./manifest-zh.webmanifest",
  "./es/",
  "./es/index.html",
  "./manifest-es.webmanifest",
  "./id/",
  "./id/index.html",
  "./manifest-id.webmanifest",
  "./pt-br/",
  "./pt-br/index.html",
  "./manifest-pt-br.webmanifest"
];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith("nel-optical-power-budget-") && key !== CACHE).map((key) => caches.delete(key))
  )));
  self.clients.claim();
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copy));
      return response;
    }).catch(() => nelScopedCacheMatch(request, { ignoreSearch: true }).then(
      (cached) => cached || nelScopedCacheMatch("./offline.html")
    )));
    return;
  }
  event.respondWith(nelScopedCacheMatch(request, { ignoreSearch: true }).then((cached) => cached || fetch(request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copy));
    }
    return response;
  })));
});
/* NEL_SCOPED_CACHE_START */
// A different tool may retain another version of a shared asset. Never search
// its cache, and never discard a resource's content-hash query when matching.
function nelScopedCacheMatch(request, options) {
  const navigation = typeof request !== "string" && request.mode === "navigate";
  return caches.open(CACHE).then(cache => cache.match(request, navigation ? { ...options, ignoreSearch: true } : undefined));
}
/* NEL_SCOPED_CACHE_END */
