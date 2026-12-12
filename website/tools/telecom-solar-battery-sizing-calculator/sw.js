"use strict";
const CACHE = "nel-telecom-solar-battery-sizing-calculator-locale-v1.9.9-04-p0-p1-correctness-consent-offline-scoped-v2-72b1f45631a8-cc2f6421c4f5";
const CORE = [
  "./",
  "./index.html",
  "./offline.html",
  "./manifest.webmanifest",
  "./css/style.css?v=f3480a1396c3",
  "./css/deep-workflow.css",
  "./js/engine.js",
  "./js/app.js?v=f8c07da7db5b",
  "./js/deep-workflow.js",
  "./js/pwa.js",
  "../../assets/css/tool-layout.css?v=268d0f012ab8",
  "../../assets/images/logo.svg",
  "../../assets/js/es-launch-runtime.js?v=e0fea69289b0",
  "./js/engine.js?v=0a575bec2bc5",
  "./js/deep-workflow.js?v=20261107-solar-bw3",
  "../../assets/js/id-launch-runtime.js?v=15e82e115f7b",
  "../../assets/js/pt-br-launch-runtime.js?v=0fd2f9c5dc5d",
  "../../assets/css/pilot-locale-toc.css?v=20261206toc",
  "../../assets/css/result-workspace.css?v=5258447fed29",
  "../../assets/css/mobile-field-ops.css?v=192defbf3dcc",
  "../../assets/js/result-workspace.js?v=c1779842c3c5",
  "../../data/locales.js?v=5baa06cab2dc",
  "../../data/site-config.js?v=83744458e18b",
  "../../assets/css/locale-menu.css?v=7804394246fb",
  "../../assets/css/design-tokens.css?v=e0f36c1e464e",
  "../../assets/css/site-shell.css?v=f427e2f1607b",
  "../../assets/css/tool-design-system.css?v=fbfd8fc05bdc",
  "../../assets/css/tool-workflow.css?v=8c74b394ef2c",
  "../../assets/css/fb-v3.css?v=b1f693e941a5",
  "../../assets/css/fb-v3-prod.css?v=1f1b69d09674",
  "../../assets/js/tool-v3-navigation.js?v=b8d825e0f678",
  "../../assets/js/tool-detail-v3.js?v=6f38212f00f3",
  "../../assets/js/analytics.js?v=1156b7864023",
  "../../assets/js/adsense.js?v=55f27581dc4a",
  "../../assets/js/site.js?v=3a8a80d18714",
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
];self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("nel-telecom-solar-battery-sizing-calculator-")&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(nelScopedCacheMatch(e.request,{ignoreSearch:true}).then(c=>c||fetch(e.request)))});
/* NEL_SCOPED_CACHE_START */
// A different tool may retain another version of a shared asset. Never search
// its cache, and never discard a resource's content-hash query when matching.
function nelScopedCacheMatch(request, options) {
  const navigation = typeof request !== "string" && request.mode === "navigate";
  return caches.open(CACHE).then(cache => cache.match(request, navigation ? { ...options, ignoreSearch: true } : undefined));
}
/* NEL_SCOPED_CACHE_END */
