#!/usr/bin/env node
"use strict";

const fs=require("fs");
const path=require("path");
const{execFileSync}=require("child_process");
const{stableFileHash,stableHash}=require("./stable-text-hash");
const{rulesRuntimeAssets}=require("./rules-runtime-assets");
const{parsePrecacheArrayLiteral,serviceWorkerCacheVersion}=require("./service-worker-precache");
const{repairJsonLdHtml}=require("./lib/jsonld-localize");
const{
 contentFingerprint,
 ensureClusterLinks,
 alignFaqBlockSchema,
 ensureEditorialLinks,
 ensureGuideSchemas,
 ensureRobots,
 ensureToolSchemas,
 ensureTwitter,
 normalizeBreadcrumbs,
 pageDescription,
 pageTitle,
 replaceMarkdownLinks,
 renderLlmsTxt,
 syncVisibleFaq
}=require("./lib/seo-resolver");
const{repairPageLayout}=require("./lib/page-layout");
const supplementalSlugs=require("./lib/supplemental-tool-slugs");

const packageRoot=path.resolve(__dirname,"..");
const siteRoot=path.join(packageRoot,"website");
const dataDir=path.join(siteRoot,"data");
const templateDir=path.join(siteRoot,"templates");
const localeConfig=JSON.parse(fs.readFileSync(path.join(dataDir,"locales.json"),"utf8"));
const toolCatalog=JSON.parse(fs.readFileSync(path.join(dataDir,"tools-catalog.json"),"utf8"));
const sitemapConfig=JSON.parse(fs.readFileSync(path.join(dataDir,"sitemap-routes.json"),"utf8"));
const defaultLocale=localeConfig.locales.find(item=>item.id===localeConfig.defaultLocale);
if(!defaultLocale)throw new Error("Default locale is missing from locales.json");
const folderMap=new Map(localeConfig.locales.filter(item=>item.folder).map(item=>[item.folder,item]));
const localeMap=new Map(localeConfig.locales.map(item=>[item.id,item]));
const activeLocales=localeConfig.locales.filter(item=>item.status==="active");
const pilotLocales=localeConfig.locales.filter(item=>item.status==="pilot");
function publishesRoute(locale,route){
 if(locale.status==="active")return true;
 if(locale.status==="pilot")return (locale.pilotRoutes||[]).includes(route);
 return false;
}
function publishedLocalesFor(route,group){
 return [...activeLocales,...pilotLocales].filter(locale=>publishesRoute(locale,route)&&group.has(locale.id));
}
function xDefaultLocaleFor(route,group){
 // Prefer the English canonical page. A locale-only guide still needs
 // x-default, pointed at the published fallback rather than a missing URL.
 if(group.has(defaultLocale.id))return defaultLocale;
 return publishedLocalesFor(route,group)[0]||null;
}
function localePageExists(route,locale){
 const rel=fileForRoute(route,locale);
 const candidates=[rel];
 if(rel.endsWith("/"))candidates.push(`${rel}index.html`);
 else if(!rel.endsWith(".html"))candidates.push(`${rel}/index.html`);
 return candidates.some(item=>fs.existsSync(path.join(siteRoot,...item.split("/"))));
}
function linkedLocale(route,locale){
 // Follow a real same-language page whenever it is on disk. Pilot scope still
 // decides sitemap and hreflang; a missing home or directory must not be
 // invented, and it must not be addressed until that page exists.
 return localePageExists(route,locale)?locale:defaultLocale;
}
const activeTools=toolCatalog.filter(item=>item.status==="active");
const configuredRoutes=new Set(sitemapConfig.routes.map(item=>item.route));
const rootDirectoryRoutes=new Set(["about/","contact/","privacy/","terms/"]);
const sharedRuntimeAssets=[
 {sitePath:"data/locales.js",cachePath:"../../data/locales.js"},
 {sitePath:"data/site-config.js",cachePath:"../../data/site-config.js"},
 {sitePath:"assets/css/locale-menu.css",cachePath:"../../assets/css/locale-menu.css"},
 {sitePath:"assets/css/design-tokens.css",cachePath:"../../assets/css/design-tokens.css"},
 {sitePath:"assets/css/site-shell.css",cachePath:"../../assets/css/site-shell.css"},
 {sitePath:"assets/css/tool-design-system.css",cachePath:"../../assets/css/tool-design-system.css"},
 {sitePath:"assets/css/tool-workflow.css",cachePath:"../../assets/css/tool-workflow.css"},
 {sitePath:"assets/css/fb-v3.css",cachePath:"../../assets/css/fb-v3.css"},
 {sitePath:"assets/css/fb-v3-prod.css",cachePath:"../../assets/css/fb-v3-prod.css"},
 {sitePath:"assets/js/tool-v3-navigation.js",cachePath:"../../assets/js/tool-v3-navigation.js"},
 {sitePath:"assets/js/tool-detail-v3.js",cachePath:"../../assets/js/tool-detail-v3.js"},
 {sitePath:"assets/js/analytics.js",cachePath:"../../assets/js/analytics.js"},
 {sitePath:"assets/js/adsense.js",cachePath:"../../assets/js/adsense.js"},
 {sitePath:"assets/js/site.js",cachePath:"../../assets/js/site.js"},
 {sitePath:"assets/js/tool-integration.js",cachePath:"../../assets/js/tool-integration.js"},
 {sitePath:"assets/js/tool-shell-v1.9.9-04.js",cachePath:"../../assets/js/tool-shell-v1.9.9-04.js"},
 {sitePath:"assets/css/cookie-consent.css",cachePath:"../../assets/css/cookie-consent.css"},
 {sitePath:"assets/js/cookie-consent.js",cachePath:"../../assets/js/cookie-consent.js"},
 ...rulesRuntimeAssets(siteRoot)
];
const handoffTools=new Set([
 "pon-splitter-loss","onu-rx-power","optical-power-budget","fiber-loss","fiber-latency-calculator","pon-distance",
 "poe-power-budget-calculator","poe-voltage-drop-calculator","ups-capacity-battery-runtime-calculator",
 "data-center-cooling-load-calculator","network-rack-power-cooling-calculator",
 "ftth-cascade-splitter-topology-calculator","ip-camera-network-planner","pue-data-center-energy-efficiency",
 "raid-storage-capacity-calculator",
 "ram-capacity-calculator","memory-bandwidth-calculator","ram-latency-calculator",
 "server-hardware-planner",
 "48v-battery-runtime","telecom-rectifier-dc-power-sizing","telecom-ac-dc-breaker-sizing","dc-feeder-voltage-drop-calculator",
 "subnet-calculator","vlan-ip-capacity-planner","switch-uplink-oversubscription-calculator",
 "wifi-coverage-capacity-planner","chromatic-dispersion-calculator","pmd-budget-calculator"
]);
// Keep this aligned with CORE_TOOLS in website/assets/js/result-workspace.js.
// Hubs, workshops, and document generators stay off this list.
const fieldOpsTools=new Set([
 "48v-battery-runtime","all-reduce-traffic-estimator","bandwidth-calculator","chromatic-dispersion-calculator",
 "copper-propagation-delay-calculator","data-center-airflow-containment-planner","data-center-cooling-load-calculator",
 "data-center-network-convergence-fabric-capacity-planner","dc-feeder-voltage-drop-calculator","dc-plant-efficiency-load-sharing",
 "dns-ttl-propagation-calculator","edfa-ase-osnr-estimator","ethernet-line-coding-calculator","ethernet-serialization-delay-calculator",
 "fiber-latency-calculator","fiber-loss","ftth-cascade-splitter-topology-calculator","generator-fuel-runtime-calculator",
 "generator-ups-transfer-ride-through-planner","ip-camera-network-planner","ipv6-nat-planner","itu-dwdm-grid-calculator",
 "database-memory-planner","kubernetes-memory-planner","kubernetes-service-cidr-planner","memory-bandwidth-calculator","memory-cost-calculator","memory-rank-configuration","gpu-cluster-network-bandwidth","ai-training-fabric-capacity-planner","vpc-cidr-planner","multi-vpc-cidr-conflict-checker","kubernetes-pod-cidr-planner","memory-utilization-calculator","mm1-queue-delay-calculator","mtu-calculator","netconf-rpc-builder","network-capacity-forecast-planner",
 "network-rack-power-cooling-calculator","odf-odn-resource-planner","olt-dual-uplink-transport-mse-planner","onu-rx-power",
 "optical-power-budget","ospf-cost-calculator","otdr-event","path-availability-calculator","pathway-fill-calculator",
 "pmd-budget-calculator","poe-power-budget-calculator","poe-voltage-drop-calculator","pon-distance","pon-splitter-loss",
 "pue-data-center-energy-efficiency","raid-storage-capacity-calculator","ram-capacity-calculator","ram-latency-calculator",
 "restconf-request-builder","route-summarization-calculator","server-hardware-planner","server-memory-planner","sfp-qsfp-compatibility-calculator","shannon-capacity-calculator",
 "stp-path-cost-calculator","subnet-calculator","switch-uplink-oversubscription-calculator","tcp-mathis-throughput-estimator",
 "telecom-ac-dc-breaker-sizing","telecom-rectifier-dc-power-sizing","telecom-solar-battery-sizing-calculator",
 "transmission-ring-optimization-risk-analyzer","ups-capacity-battery-runtime-calculator","vlan-ip-capacity-planner","vm-memory-planner",
 "wifi-coverage-capacity-planner","wireless-link-budget-calculator",
 "server-vcpu-oversubscription-planner","dwdm-channel-capacity-planner","ethernet-ber-test-time-calculator","pon-port-user-bandwidth-calculator","ran-fronthaul-bandwidth-calculator",
 "server-nic-port-bandwidth-planner","interface-error-packet-loss-calculator","otn-link-capacity-planner","yang-path-explorer","olt-pon-port-capacity-planner",
 "isis-metric-calculator","satellite-propagation-delay-calculator","satellite-doppler-shift-calculator","qos-queue-bandwidth-allocator","erlang-b-blocking-calculator","voip-delay-budget-calculator","nyquist-symbol-rate-calculator",
 "itu-e-model-mos-calculator","rfc2697-srtcm-policer-calculator","roce-pfc-headroom-calculator",
 "ieee8023-poe-class-power-calculator","tia568-copper-channel-loss-calculator","clos-leaf-spine-radix-calculator","ieee8023-oma-power-calculator","ieee8023-pcs-lane-rate-calculator",
 "5g-nr-throughput-calculator","5g-nr-link-budget-coverage-calculator","rf-fresnel-zone-fspl-calculator","optical-dbm-mw-return-loss-calculator","pon-coexistence-wdm-budget-calculator",
 "5g-nr-arfcn-frequency-calculator","antenna-downtilt-coverage-calculator","microwave-rain-fade-availability-calculator","fiber-macrobend-loss-radius-calculator","optical-osnr-q-factor-ber-calculator",
 "firewall-throughput-sizing-calculator","cloud-nat-port-capacity-calculator","snmp-polling-capacity-calculator","dhcp-scope-capacity-calculator","wan-failover-capacity-planner",
 "server-storage-iops-planner","mimo-throughput-estimator","netflow-ipfix-storage-calculator","syslog-eps-storage-calculator","lacp-member-failure-planner"
]);
const assetVersionCache=new Map();
function isRootDirectoryRoute(route){return rootDirectoryRoutes.has(route)}

function posix(value){return value.split(path.sep).join("/")}
function writeFileWithRetry(file,data,encoding){
 const attempts=5;
 for(let attempt=0;attempt<attempts;attempt++){
  try{
   fs.writeFileSync(file,data,encoding);
   return;
  }catch(error){
   if(error.code!=="UNKNOWN"||attempt===attempts-1)throw error;
   Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,100*(attempt+1));
  }
 }
}
function autoAdsSnippet(){
 const config=JSON.parse(fs.readFileSync(path.join(dataDir,"site-config.json"),"utf8"));
 const client=config.adsense&&config.adsense.client;
 if(!config.adsense||config.adsense.enabled!==true||!/^ca-pub-\d{10,20}$/.test(client||""))return "";
 // Consent defaults match analytics.js and run before the async Auto ads script,
 // so personalized ads stay denied until the cookie banner grants them.
 return `<meta name="google-adsense-account" content="${client}"><script data-nel-ads-consent>window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});</script><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`;
}
function ensureAutoAds(html,snippet){
 if(!/<head[\s>]/i.test(html))return html;
 if(snippet&&html.includes(snippet))return html;
 html=html.replace(/<meta\b[^>]*\bname=["']google-adsense-account["'][^>]*>\s*/gi,"");
 html=html.replace(/<script\b[^>]*\bdata-nel-ads-consent\b[^>]*>[\s\S]*?<\/script>\s*/gi,"");
 html=html.replace(/<script\b[^>]*\bsrc=["']https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"']*["'][^>]*>\s*<\/script>\s*/gi,"");
 if(!snippet)return html;
 if(/<meta\b[^>]*\bcharset\b[^>]*>/i.test(html))return html.replace(/<meta\b[^>]*\bcharset\b[^>]*>/i,match=>`${match}${snippet}`);
 return html.replace(/<\/head(?![a-z])/i,`${snippet}</head>`);
}
function injectAutoAds(){
 const snippet=autoAdsSnippet();
 let updated=0;
 for(const file of walk(siteRoot)){
  if(!file.endsWith(".html"))continue;
  const rel=posix(path.relative(siteRoot,file));
  if(rel==="design"||rel.startsWith("design/"))continue;
  const before=fs.readFileSync(file,"utf8");
  const after=ensureAutoAds(before,snippet);
  if(after===before)continue;
  writeFileWithRetry(file,after,"utf8");
  updated++;
 }
 if(updated)console.log(`Auto ads head snippet updated ${updated} HTML files`);
}
function walk(dir){
 const output=[];
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const full=path.join(dir,entry.name);
  if(entry.isDirectory())output.push(...walk(full));
  else output.push(full);
 }
 return output;
}
function escapeHtml(value){
 return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function shellCopy(locale,pack){return pack[locale.id]??pack.en}
function decodeEntities(value){
 return String(value??"").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#x0*27;|&#0*39;|&apos;/gi,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim();
}
function metaContent(tag){
 const source=String(tag||"");
 const quoted=source.match(/\bcontent\s*=\s*"([^"]*)"/i)||source.match(/\bcontent\s*=\s*'([^']*)'/i);
 return quoted?quoted[1]:"";
}
function findMetaTag(html,attr,value){
 return [...String(html).matchAll(/<meta\b[^>]*>/gi)].map(match=>match[0]).find(tag=>new RegExp(`\\b${attr}\\s*=\\s*["']${value}["']`,"i").test(tag))||"";
}
function toolCopy(tool,locale){
 const translations=tool.translations||{};
 const fallback=localeMap.get(localeConfig.fallbackLocale)||defaultLocale;
 return translations[locale.catalogKey]
  ||translations[locale.id]
  ||translations[fallback.catalogKey]
  ||translations[fallback.id]
  ||translations.en
  ||{};
}
const homeQuickIds=["fiber-loss","subnet-calculator","poe-power-budget-calculator","wifi-coverage-capacity-planner","pue-data-center-energy-efficiency","data-center-network-convergence-fabric-capacity-planner"];
function localeToolPageFile(toolId,locale){
 return locale.folder
  ?path.join(siteRoot,"tools",toolId,locale.folder,"index.html")
  :path.join(siteRoot,"tools",toolId,"index.html");
}
function pageToolCopy(tool,locale){
 const file=localeToolPageFile(tool.id,locale);
 if(!fs.existsSync(file))return null;
 const html=fs.readFileSync(file,"utf8");
 const h1=decodeEntities(((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)||[])[1]||"").replace(/<[^>]+>/g,""));
 const title=decodeEntities(((html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)||[])[1]||"")).replace(/\s*[|｜]\s*NetEngineerLab\s*$/,"");
 const description=pageDescription(html);
 const name=h1||title;
 if(!name&&!description)return null;
 return{name,description};
}
function renderToolCards(currentInfo,locale,mode){
 const currentUrl=urlForRoute(currentInfo.route,locale);
 const fallback=localeMap.get(localeConfig.fallbackLocale)||defaultLocale;
 const ui=Object.assign({openTool:"Open tool",planned:"In development"},fallback.ui||{},locale.ui||{});
 const tools=(currentInfo.kind==="home"?homeQuickIds.map(id=>toolCatalog.find(tool=>tool.id===id)):toolCatalog)
  .slice()
  .sort((a,b)=>currentInfo.kind==="home"?homeQuickIds.indexOf(a.id)-homeQuickIds.indexOf(b.id):a.order-b.order)
  .filter(tool=>mode==="active"?tool.status==="active":mode==="planned"?tool.status==="planned":true)
  .filter(tool=>currentInfo.kind==="home"||locale.id===defaultLocale.id||Boolean(tool.translations?.[locale.catalogKey]||tool.translations?.[locale.id]));
 return tools.map(tool=>{
  const catalogCopy=toolCopy(tool,locale);
  const localized=pageToolCopy(tool,locale);
  const copy={
   ...catalogCopy,
   name:(localized&&localized.name)||catalogCopy.name,
   description:(localized&&localized.description)||catalogCopy.description
  };
  const active=tool.status==="active";
  const tags=(copy.tags||[]).map(tag=>`<span>${escapeHtml(tag)}</span>`).join("");
  const hasTranslation=Boolean(tool.translations?.[locale.catalogKey]||tool.translations?.[locale.id]);
  const href=relativeUrl(currentUrl,urlForRoute(`tools/${tool.id}/`,hasTranslation?locale:defaultLocale));
  return `<article class="${active?"tool-card":"tool-card planned"}" data-category="${escapeHtml(tool.category)}">
    <div class="tool-icon">${escapeHtml(tool.icon)}</div><h2>${escapeHtml(copy.name||tool.id)}${!hasTranslation&&locale.id!=="en"?" (English)":""}</h2><p>${escapeHtml(copy.description||"")}</p>
    <div class="tool-tags">${tags}</div>
    ${active?`<a class="open" href="${escapeHtml(href)}">${escapeHtml(ui.openTool)}</a>`:`<div class="status">${escapeHtml(ui.planned)}</div>`}
   </article>`;
 }).join("");
}
function localizedActiveTools(locale){
 return activeTools.filter(tool=>{
  if(locale.id===defaultLocale.id)return true;
  if(!tool.translations?.[locale.catalogKey]&&!tool.translations?.[locale.id])return false;
  if(locale.status==="pilot")return localePageExists(`tools/${tool.id}/`,locale);
  return true;
 });
}
function updateToolCountMarkers(html,locale){
 const count=localizedActiveTools(locale).length;
 return html.replace(/(<(?:strong|span|b)\b[^>]*\bdata-(?:tool-count|localized-tool-count)(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+))?[^>]*>)[\s\S]*?(<\/(?:strong|span|b)>)/gi,(whole,open,close)=>`${open}${count}${close}`);
}
function dedupeContinueWorkflow(html){
 if(!/id=["']nel-tool-graph["']/.test(html))return html;
 return html.replace(/<section\b(?![^>]*\bid=["']nel-tool-graph["'])[^>]*>[\s\S]*?<\/section>/gi,section=>{
  const heading=section.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
  const text=heading?heading[1].replace(/<[^>]+>/g,""):"";
  if(/Continue the .+ workflow/i.test(text)||/继续.+工作流/.test(text)||/Continuar el flujo/i.test(text)||/Lanjutkan alur/i.test(text)||/Continuar o fluxo/i.test(text))return "";
  return section;
 });
}
function ensureProgressRole(html){
 return html.replace(/(<strong>\s*([^<]*?(?:Paso|Step|步骤|Langkah|Etapa|Passo)\s+\d+\s+(?:de|of|\/|dari)\s+\d+[^<]*)\s*<\/strong>\s*)?<div\b([^>]*\bclass=["'][^"']*\bnel-workflow-progress\b[^"']*["'][^>]*)>/gi,(whole,strongBlock,labelText,attrs)=>{
  const label=(labelText||"").replace(/\s+/g," ").trim();
   const step=label.match(/(\d+)\s+(?:de|of|\/|dari)\s+(\d+)/i);
  let next=attrs;
  if(label&&step){
   next=next
    .replace(/\s(?:role|aria-valuemin|aria-valuemax|aria-valuenow|aria-valuetext|aria-label)\s*=\s*(["'])[\s\S]*?\1/gi,"");
   const escaped=label.replace(/"/g,"&quot;");
   next+=` role="progressbar" aria-valuemin="1" aria-valuemax="${step[2]}" aria-valuenow="${step[1]}" aria-valuetext="${escaped}" aria-label="${escaped}"`;
   return `${strongBlock||""}<div${next}>`;
  }
  if(!/\brole\s*=/.test(next)){
   const width=next.match(/width\s*:\s*(\d+(?:\.\d+)?)%/);
   const now=width?String(Math.round(Number(width[1]))):"0";
   next+=` role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${now}"`;
  }
  if(!/\baria-label\s*=/.test(next)){
   const text=next.match(/aria-valuetext\s*=\s*(["'])([\s\S]*?)\1/i)?.[2]||"";
   if(text)next+=` aria-label="${text.replace(/"/g,"&quot;")}"`;
  }
  return next===attrs?whole:`<div${next}>`;
 });
}
function prerenderToolGrid(html,currentInfo,locale){
 if(currentInfo.kind==="home"){
  // Category counts live outside the quick-tool grid, including on the
  // home pages that do not embed a data-tool-grid marker.
  if(locale.folder&&locale.id!=="zh")html=html.replace(/(<a\b[^>]*data-category-link="([^"]+)"[^>]*href=")[^"]+("[^>]*><strong>)([^<]+)(<\/strong>)/g,(whole,before,category,after,title,close)=>before+`../tools/${locale.folder}/?category=`+category+after+title.replace(/(?: \(English\))+/g,"")+close);
  const visible=toolCatalog.filter(tool=>!locale.folder||Boolean(tool.translations?.[locale.catalogKey]||tool.translations?.[locale.id]));
  const counts=visible.reduce((map,tool)=>{map[tool.category]=(map[tool.category]||0)+1;return map},{});
  html=html.replace(/<(b|span)\b([^>]*\bdata-category-count\s*=\s*["']([^"']+)["'][^>]*)>[\s\S]*?<\/\1>/gi,(whole,tag,attrs,category)=>`<${tag}${attrs}>${counts[category]||0}</${tag}>`);
 }
 const grid=html.match(/<div\b(?=[^>]*\bdata-(?:tool-grid|home-quick-grid)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)[^>]*>/i)
  ||(currentInfo.kind==="toolsDirectory"?html.match(/<div\b[^>]*\bclass=["'][^"']*\btool-grid\b[^"']*["'][^>]*>/i):null);
 if(!grid)return html;
 if(currentInfo.kind==="toolsDirectory"&&!/\bdata-tool-grid\b/i.test(grid[0])){
  const marked=grid[0].replace(/<div\b/i,'<div data-mode="all" data-tool-grid=""');
  html=html.slice(0,grid.index)+marked+html.slice(grid.index+grid[0].length);
  grid[0]=marked;
  grid.index=html.indexOf(marked);
 }
 const mode=grid[0].match(/\bdata-mode\s*=\s*["']([^"']+)["']/i)?.[1]||"all";
 const rendered=`<!-- NEL_TOOL_GRID_START -->${renderToolCards(currentInfo,locale,mode)}<!-- NEL_TOOL_GRID_END -->`;
 const marker=/<!-- NEL_TOOL_GRID_START -->[\s\S]*?<!-- NEL_TOOL_GRID_END -->/i;
 if(marker.test(html))html=html.replace(marker,rendered);
 else{
  const contentStart=grid.index+grid[0].length;
  const tail=html.slice(contentStart);
  const emptyClose=tail.match(/^(\s*)<\/div>/i);
  if(emptyClose)html=html.slice(0,contentStart)+rendered+tail.slice(emptyClose[1].length);
  else if(currentInfo.kind==="toolsDirectory"){
   const filledClose=tail.match(/<\/article>\s*<\/div>/i);
   if(!filledClose)throw new Error(`Tool grid must be empty or contain NEL tool-grid markers: ${currentInfo.route}`);
   html=html.slice(0,contentStart)+rendered+tail.slice(filledClose.index+filledClose[0].length-("</div>".length));
  }else throw new Error(`Tool grid must be empty or contain NEL tool-grid markers: ${currentInfo.route}`);
 }
 if(currentInfo.kind!=="toolsDirectory")return html;
 const localizedCatalog=toolCatalog.filter(tool=>locale.id===defaultLocale.id||Boolean(tool.translations?.[locale.catalogKey]||tool.translations?.[locale.id]));
 const counts=localizedCatalog.reduce((map,tool)=>{
  map[tool.category]=(map[tool.category]||0)+1;
  return map;
 },{});
 html=html.replace(/<span\b([^>]*\bdata-category-count\s*=\s*["']([^"']+)["'][^>]*)>[\s\S]*?<\/span>/gi,(whole,attrs,category)=>{
  const count=category==="all"?localizedCatalog.length:(counts[category]||0);
  return `<span${attrs}>${count}</span>`;
 });
 const allButton=html.match(/<button\b(?=[^>]*\bdata-filter\s*=\s*["']all["'])[^>]*>/i)?.[0]||"";
 const allLabel=allButton.match(/\bdata-filter-label\s*=\s*["']([^"']+)["']/i)?.[1]||"all";
 html=html.replace(/<p\b([^>]*\bdata-filter-status(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?[^>]*)>[\s\S]*?<\/p>/i,(whole,attrs)=>{
  const template=attrs.match(/\bdata-template\s*=\s*["']([^"']+)["']/i)?.[1]||"{count} tools · {category}";
  const status=template.replace("{count}",String(localizedCatalog.length)).replace("{category}",allLabel);
  return `<p${attrs}>${status}</p>`;
 });
 return html;
}
function ensureToolDirectoryItemList(html,locale){
 const tools=localizedActiveTools(locale).slice().sort((a,b)=>a.order-b.order);
 const schema={
  "@context":"https://schema.org",
  "@type":"ItemList",
  name:shellCopy(locale,{en:"NetEngineerLab tool directory",zh:"NetEngineerLab工具目录",es:"Directorio de herramientas de NetEngineerLab",id:"Direktori alat NetEngineerLab","pt-BR":"Diretório de ferramentas da NetEngineerLab"}),
  numberOfItems:tools.length,
  itemListElement:tools.map((tool,index)=>({
   "@type":"ListItem",
   position:index+1,
   name:toolCopy(tool,locale).name||tool.id,
   url:localeConfig.siteUrl+urlForRoute(`tools/${tool.id}/`,locale)
  }))
 };
 const script=`<script data-nel-launch-schema="itemlist" type="application/ld+json">${JSON.stringify(schema)}</script>`;
 const existing=/<script\b(?=[^>]*\bdata-nel-launch-schema=["']itemlist["'])[^>]*>[\s\S]*?<\/script>/i;
 return existing.test(html)?html.replace(existing,script):html.replace(/<\/head>/i,`${script}\n</head>`);
}
function identifyPage(rel){
 const clean=posix(rel).replace(/^\/+/,"");
 if(clean.endsWith("/offline.html")||clean==="offline.html")return null;
 // Search-engine ownership verification files are public artifacts, not pages.
 if(/^(?:google|bing|yandex|baidu)[-_a-z0-9]*\.html$/i.test(clean))return null;
 const parts=clean.split("/");
 if(parts[0]==="tools"){
  if(parts.length===2&&parts[1]==="index.html"){
   return{route:"tools/",localeId:defaultLocale.id,kind:"toolsDirectory"};
  }
  if(parts.length===3&&folderMap.has(parts[1])&&parts[2]==="index.html"){
   return{route:"tools/",localeId:folderMap.get(parts[1]).id,kind:"toolsDirectory"};
  }
  if(parts.length===3&&parts[2]==="index.html"){
   const route=`tools/${parts[1]}/`;
   const kind=sitemapConfig.routes.find(item=>item.route===route)?.pageType==="hub"?"hub":"tool";
   return{route,localeId:defaultLocale.id,kind,toolSlug:parts[1]};
  }
  if(parts.length===4&&folderMap.has(parts[2])&&parts[3]==="index.html"){
   const route=`tools/${parts[1]}/`;
   const kind=sitemapConfig.routes.find(item=>item.route===route)?.pageType==="hub"?"hub":"tool";
   return{route,localeId:folderMap.get(parts[2]).id,kind,toolSlug:parts[1]};
  }
  return null;
 }
 if(parts.length===1&&parts[0].endsWith(".html")){
  return{route:parts[0]==="index.html"?"":parts[0],localeId:defaultLocale.id,kind:parts[0]==="index.html"?"home":"rootPage"};
 }
 if(parts.length===2&&parts[1]==="index.html"&&rootDirectoryRoutes.has(`${parts[0]}/`)){
  return{route:`${parts[0]}/`,localeId:defaultLocale.id,kind:"rootPage"};
 }
 if(parts.length===2&&folderMap.has(parts[0])&&parts[1].endsWith(".html")){
  return{route:parts[1]==="index.html"?"":parts[1],localeId:folderMap.get(parts[0]).id,kind:parts[1]==="index.html"?"home":"rootPage"};
 }
 if(parts.length===3&&folderMap.has(parts[0])&&parts[2]==="index.html"&&rootDirectoryRoutes.has(`${parts[1]}/`)){
  return{route:`${parts[1]}/`,localeId:folderMap.get(parts[0]).id,kind:"rootPage"};
 }
 if(parts.at(-1)==="index.html"){
  const localized=folderMap.has(parts[0]);
  const locale=localized?folderMap.get(parts[0]):defaultLocale;
  const routeParts=parts.slice(localized?1:0,-1);
  const route=`${routeParts.join("/")}/`;
  if(route.startsWith("guides/")&&route!=="guides/")return{route,localeId:locale.id,kind:"guide",shellOnly:true};
  if(configuredRoutes.has(route))return{route,localeId:locale.id,kind:sitemapConfig.routes.find(item=>item.route===route)?.pageType||"rootPage"};
 }
 return null;
}
function fileForRoute(route,locale){
 if(route==="")return locale.folder?`${locale.folder}/index.html`:"index.html";
 if(route==="tools/")return locale.folder?`tools/${locale.folder}/index.html`:"tools/index.html";
 if(route.startsWith("tools/")){
  const slug=route.split("/")[1];
  return locale.folder?`tools/${slug}/${locale.folder}/index.html`:`tools/${slug}/index.html`;
 }
 if(isRootDirectoryRoute(route))return locale.folder?`${locale.folder}/${route}index.html`:`${route}index.html`;
 return locale.folder?`${locale.folder}/${route}`:route;
}
function urlForRoute(route,locale){
 if(route==="")return locale.folder?`/${locale.folder}/`:"/";
 if(route==="tools/")return locale.folder?`/tools/${locale.folder}/`:"/tools/";
 if(route.startsWith("tools/")){
  const slug=route.split("/")[1];
  return locale.folder?`/tools/${slug}/${locale.folder}/`:`/tools/${slug}/`;
 }
 if(isRootDirectoryRoute(route))return locale.folder?`/${locale.folder}/${route}`:`/${route}`;
 return locale.folder?`/${locale.folder}/${route}`:`/${route}`;
}
function relativeUrl(fromUrl,toUrl){
 const fromDir=fromUrl.endsWith("/")?fromUrl:path.posix.dirname(fromUrl);
 let rel=path.posix.relative(fromDir,toUrl);
 if(!rel)rel="./";
 if(toUrl.endsWith("/")&&!rel.endsWith("/"))rel+="/";
 return rel;
}
function relativeFile(fromRel,targetRel){
 let rel=path.posix.relative(path.posix.dirname(fromRel),targetRel);
 return rel||path.posix.basename(targetRel);
}
function assetVersion(targetRel){
 const clean=String(targetRel||"").split(/[?#]/)[0].replace(/^\/+/,"");
 if(assetVersionCache.has(clean))return assetVersionCache.get(clean);
 const file=path.join(siteRoot,...clean.split("/"));
 if(!fs.existsSync(file))throw new Error(`Versioned asset is missing: ${clean}`);
 const version=stableFileHash(file,12);
 assetVersionCache.set(clean,version);
 return version;
}
function versionedRelativeFile(currentRel,targetRel){
 return `${relativeFile(currentRel,targetRel)}?v=${assetVersion(targetRel)}`;
}
function versionExistingAsset(html,targetRel){
 const escaped=targetRel.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 const pattern=new RegExp(`((?:src|href)\\s*=\\s*["'][^"']*${escaped})(?:\\?[^"']*)?(["'])`,"gi");
 return html.replace(pattern,`$1?v=${assetVersion(targetRel)}$2`);
}
function versionRelativeAsset(html,currentRel,targetRel){
 const relative=relativeFile(currentRel,targetRel);
 const escaped=relative.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 const pattern=new RegExp(`((?:src|href)\\s*=\\s*["']${escaped})(?:\\?[^"']*)?(["'])`,"gi");
 return html.replace(pattern,`$1?v=${assetVersion(targetRel)}$2`);
}
function sharedRuntimeVersion(){
 return stableHash(sharedRuntimeAssets.map(item=>assetVersion(item.sitePath)).join(":"),12);
}
function toolCacheVersion(toolRoot,assets){
 return serviceWorkerCacheVersion(assets,toolRoot,siteRoot);
}
function removeInvalidVoidClosers(html){
 // HTML void elements never have end tags. Historical Spanish rollout files
 // contained stray </meta> / </link> closers that browsers recover from but
 // validators and crawlers correctly flag as malformed markup.
 return html.replace(/<\/(?:meta|link)>/gi,"");
}
function removeHeadLinks(html){
 return html.replace(/<link\b[^>]*>\s*/gi,tag=>{
  const isCanonical=/\brel\s*=\s*["'][^"']*\bcanonical\b[^"']*["']/i.test(tag);
  const isAlternate=/\brel\s*=\s*["'][^"']*\balternate\b[^"']*["']/i.test(tag)&&/\bhreflang\s*=/i.test(tag);
  return isCanonical||isAlternate?"":tag;
 });
}
function removeNelMeta(html){
 return html.replace(/<meta\b[^>]*\bname\s*=\s*["']nel-(?:locale|route|available-locales|framework)["'][^>]*>\s*/gi,"");
}
function setHtmlAttributes(html,locale,route){
 return html.replace(/<html\b([^>]*)>/i,(match,attrs)=>{
  let next=attrs.replace(/\s+lang\s*=\s*["'][^"']*["']/i,"").replace(/\s+dir\s*=\s*["'][^"']*["']/i,"").replace(/\s+data-nel-locale\s*=\s*["'][^"']*["']/i,"").replace(/\s+data-nel-route\s*=\s*["'][^"']*["']/i,"");
  return `<html${next} lang="${escapeHtml(locale.htmlLang)}" dir="${escapeHtml(locale.direction||"ltr")}" data-nel-locale="${escapeHtml(locale.id)}" data-nel-route="${escapeHtml(route)}">`;
 });
}
function setRobots(html,locale,route){
 const planned=!publishesRoute(locale,route);
 if(route==="404.html"){
  if(/<meta\b[^>]*\bname\s*=\s*["']robots["'][^>]*>/i.test(html))return html.replace(/<meta\b[^>]*\bname\s*=\s*["']robots["'][^>]*>/i,'<meta name="robots" content="noindex,follow">');
  return html.replace(/<\/head>/i,'<meta name="robots" content="noindex,follow">\n</head>');
 }
 if(planned){
  if(/<meta\b[^>]*\bname\s*=\s*["']robots["'][^>]*>/i.test(html)){
   return html.replace(/<meta\b[^>]*\bname\s*=\s*["']robots["'][^>]*>/i,'<meta name="robots" content="noindex,follow">');
  }
  return html.replace(/<\/head>/i,'<meta name="robots" content="noindex,follow">\n</head>');
 }
 return html.replace(/<meta\b([^>]*\bname\s*=\s*["']robots["'][^>]*)>/i,tag=>{
  return /\bnoindex\b/i.test(tag)?'<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">':tag;
 });
}
function routeFromSitePath(sitePath){
 let clean=String(sitePath||"/").replace(/^\/+|\/+$/g,"");
 let parts=clean?clean.split("/"):[];
 const knownFolders=new Set(localeConfig.locales.filter(item=>item.folder).map(item=>item.folder));
 if(parts[0]==="en")parts=parts.slice(1);
 else if(knownFolders.has(parts[0]))parts=parts.slice(1);
 if(parts[0]==="tools"){
  if(parts[1]==="en"||knownFolders.has(parts[1]))parts=["tools",...parts.slice(2)];
  else if(parts[2]==="en"||knownFolders.has(parts[2]))parts=[parts[0],parts[1],...parts.slice(3)];
 }
 if(!parts.length)return"";
 if(parts[0]==="tools"&&parts.length===1)return"tools/";
 if(parts[0]==="tools"&&parts.length>=2)return`tools/${parts[1]}/`;
 if(parts.length===1&&rootDirectoryRoutes.has(`${parts[0]}/`))return`${parts[0]}/`;
 const joined=parts.join("/");
 // Directory routes keep the trailing slash the canonical URL uses. A file
 // such as logo.svg must not gain one. Dropping the slash here used to make
 // localizeSiteUrl republish /zh/guides/... without a trailing slash.
 if(/\.[a-z0-9]+$/i.test(parts[parts.length-1]||""))return joined;
 return joined.endsWith("/")?joined:`${joined}/`;
}
function localePageExists(route,locale){
 const rel=fileForRoute(route,locale).replace(/\/+$/,"");
 const abs=path.join(siteRoot,...rel.split("/").filter(Boolean));
 if(fs.existsSync(path.join(abs,"index.html")))return true;
 return fs.existsSync(abs)&&fs.statSync(abs).isFile();
}
function localizeSiteUrl(value,locale){
 if(typeof value!=="string"||!value.startsWith(localeConfig.siteUrl))return value;
 try{
  const parsed=new URL(value);
  const route=routeFromSitePath(parsed.pathname);
  if(/\.[a-z0-9]+$/i.test(route))return value;
  const suffix=parsed.search+parsed.hash;
  let localizedPath=urlForRoute(route,locale);
  if(parsed.pathname.endsWith("/")&&!localizedPath.endsWith("/"))localizedPath+="/";
  const localized=localeConfig.siteUrl+localizedPath+suffix;
  const contentRoute=/^(?:guides|topics|tools|about|contact|privacy|terms)(?:\/|$)/.test(route);
  if(!contentRoute||locale.id===defaultLocale.id||localePageExists(route,locale))return localized;
  // Unpublished content routes, including id/pt-BR guides, stay on the real English URL.
  return localeConfig.siteUrl+urlForRoute(route,defaultLocale)+suffix;
 }catch{return value}
}
function updateJsonLd(html,locale,canonical){
 return html.replace(/<script\b([^>]*type\s*=\s*["']application\/ld\+json["'][^>]*)>([\s\S]*?)<\/script>/gi,(whole,attrs,body)=>{
  try{
   const data=JSON.parse(body.trim());
   const visit=node=>{
    if(Array.isArray(node)){node.forEach(visit);return}
    if(!node||typeof node!=="object")return;
    if(Object.prototype.hasOwnProperty.call(node,"inLanguage"))node.inLanguage=locale.htmlLang;
    for(const key of ["url","item","@id","mainEntityOfPage"]){
     if(typeof node[key]==="string"&&node[key].startsWith(localeConfig.siteUrl))node[key]=localizeSiteUrl(node[key],locale);
    }
    if(node["@type"]==="Organization"&&node.name==="NetEngineerLab")node.url=localeConfig.siteUrl+urlForRoute("",linkedLocale("",locale));
    Object.values(node).forEach(visit);
   };
   visit(data);
   if(data&&typeof data==="object"&&!Array.isArray(data)&&typeof data.url==="string")data.url=canonical;
   return `<script${attrs}>${JSON.stringify(data)}</script>`;
  }catch{return whole}
 });
}
function ensureOpenGraphMeta(html,canonical){
 const title=decodeEntities(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]||"NetEngineerLab");
 const description=decodeEntities(metaContent(findMetaTag(html,"name","description")));
 const ensure=(property,content)=>{
  const current=findMetaTag(html,"property",property);
  if(current){
   const next=/\bcontent\s*=\s*(["'])[\s\S]*?\1/i.test(current)
    ?current.replace(/\bcontent\s*=\s*(["'])[\s\S]*?\1/i,`content="${escapeHtml(content)}"`)
    :current.replace(/\s*\/?\s*>$/,` content="${escapeHtml(content)}">`);
   html=html.replace(current,next);
  }else{
   html=html.replace(/<\/head>/i,`<meta property="${property}" content="${escapeHtml(content)}">\n</head>`);
  }
 };
 ensure("og:url",canonical);
 ensure("og:title",title);
 if(description)ensure("og:description",description);
 if(!/<meta\b[^>]*\bproperty\s*=\s*["']og:image["'][^>]*>/i.test(html)){
  ensure("og:image",`${localeConfig.siteUrl}/assets/images/og-netengineerlab.png`);
 }
 return html;
}

function ensureWebPageSchema(html,canonical,locale){
 const title=decodeEntities(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]||"NetEngineerLab");
 const description=decodeEntities(metaContent(findMetaTag(html,"name","description")));
 const schema={
  "@context":"https://schema.org",
  "@type":"WebPage",
  name:title,
  url:canonical,
  description,
  inLanguage:locale.htmlLang,
  isPartOf:{"@type":"WebSite",name:"NetEngineerLab",url:localeConfig.siteUrl+urlForRoute("",linkedLocale("",locale))}
 };
 // The tagged WebPage schema is generated state. Always replace it from the
 // current title/description/canonical instead of accepting a stale primary
 // entity left by an earlier locale rollout.
 html=html.replace(/<script\b[^>]*\bdata-nel-schema\s*=\s*["']webpage["'][^>]*>[\s\S]*?<\/script>\s*/gi,"");
 return html.replace(/<\/head>/i,`<script type="application/ld+json" data-nel-schema="webpage">${JSON.stringify(schema)}</script>\n</head>`);
}
function replaceLanguageMenu(html,menuMarkup){
 const marker=/<!-- NEL_LANGUAGE_MENU_START -->[\s\S]*?<!-- NEL_LANGUAGE_MENU_END -->/i;
 const nestedWrapper=/<div\b[^>]*class\s*=\s*["'][^"']*\blanguage-menu\b[^"']*["'][^>]*>\s*<button\b[^>]*class\s*=\s*["'][^"']*\blanguage-trigger\b[^"']*["'][^>]*>[\s\S]*?<\/button>\s*<div\b[^>]*class\s*=\s*["'][^"']*\blanguage-options\b[^"']*["'][^>]*>\s*(<!-- NEL_LANGUAGE_MENU_START -->[\s\S]*?<!-- NEL_LANGUAGE_MENU_END -->)[\s\S]*?<\/div>\s*<\/div>/i;
 if(nestedWrapper.test(html))html=html.replace(nestedWrapper,"$1");
 if(marker.test(html))return html.replace(marker,menuMarkup);
 const anchor=/<a\b[^>]*class\s*=\s*["'][^"']*\blanguage\b[^"']*["'][^>]*>[\s\S]*?<\/a>/i;
 if(anchor.test(html))return html.replace(anchor,menuMarkup);
 const actions=/<div\b[^>]*class\s*=\s*["'][^"']*\bactions\b[^"']*["'][^>]*>/i;
 if(actions.test(html))return html.replace(actions,match=>match+menuMarkup);
 return html;
}
function normalizeBrandLogoAlt(html){
 return html.replace(/(<img\b[^>]*\balt\s*=\s*)(["'])NetEngineerLab\2/gi,'$1$2$2');
}
function markEnglishOnlyAnchors(html,currentRel,currentInfo,groups){
 const currentLocale=localeMap.get(currentInfo.localeId);
 // Only the id and pt-BR pages use the (English) marker. Spanish and Chinese
 // copy already names the language in the sentence, and this pass must not edit it.
 if(!currentLocale||(currentLocale.id!=="id"&&currentLocale.id!=="pt-BR"))return html;
 return html.replace(/<a\b([^>]*?)\bhref\s*=\s*(["'])(.*?)\2([^>]*)>([\s\S]*?)<\/a>/gi,(whole,before,quote,href,after,inner)=>{
  if(!href||/^(?:[a-z]+:|\/\/|#)/i.test(href))return whole;
  const pathPart=(href.match(/^([^?#]*)/)||[])[1]||"";
  if(!pathPart)return whole;
  let targetRel=pathPart.startsWith("/")?pathPart.replace(/^\/+/,""):path.posix.normalize(path.posix.join(path.posix.dirname(currentRel),pathPart));
  if(pathPart.endsWith("/"))targetRel=path.posix.join(targetRel,"index.html");
  const targetInfo=identifyPage(targetRel);
  if(!targetInfo||!String(targetInfo.route||"").startsWith("guides/"))return whole;
  const group=groups.get(targetInfo.route);
  const published=Boolean(group&&group.has(currentLocale.id));
  const text=inner.replace(/<[^>]+>/g,"");
  const marked=/\(English\)/.test(text);
  if(published&&marked)return `<a${before}href=${quote}${href}${quote}${after}>${inner.replace(/\s*\(English\)/g,"")}</a>`;
  if(!published&&!marked)return `<a${before}href=${quote}${href}${quote}${after}>${inner} (English)</a>`;
  return whole;
 });
}
function rewriteInternalAnchors(html,currentRel,currentInfo,groups){
 const currentLocale=localeMap.get(currentInfo.localeId);
 const currentUrl=urlForRoute(currentInfo.route,currentLocale);
 return html.replace(/<a\b([^>]*?)\bhref\s*=\s*(["'])(.*?)\2([^>]*)>/gi,(whole,before,quote,href,after)=>{
  if(!href||/^(?:[a-z]+:|\/\/|#)/i.test(href))return whole;
  const match=href.match(/^([^?#]*)([?#].*)?$/);
  const pathPart=match?match[1]:href;
  const suffix=match&&match[2]?match[2]:"";
  if(!pathPart)return whole;
  let targetRel;
  if(pathPart.startsWith("/")){
   targetRel=pathPart.replace(/^\/+/,"");
  }else{
   targetRel=path.posix.normalize(path.posix.join(path.posix.dirname(currentRel),pathPart));
  }
  if(pathPart.endsWith("/"))targetRel=path.posix.join(targetRel,"index.html");
  const targetInfo=identifyPage(targetRel);
  if(!targetInfo)return whole;
  const group=groups.get(targetInfo.route);
  const targetHas=localeId=>Boolean(group&&group.has(localeId));
  // A link that already resolves to another language's real page is intentional.
  // The id and pt-BR pages are the exception: their English hrefs are leftovers
  // and move to the same-language page when that page exists.
  const explicitOther=targetInfo.localeId!==currentLocale.id;
  const pilotEnglishRetarget=(currentLocale.id==="id"||currentLocale.id==="pt-BR")&&targetInfo.localeId===defaultLocale.id&&targetHas(currentLocale.id);
  if(explicitOther&&targetHas(targetInfo.localeId)&&!pilotEnglishRetarget)return whole;
  // An absolute or deeper href that already opens this locale's real file stays
  // as written. Shortening /zh/topics/... to ../../topics/... drops the locale
  // path the PON SEO check looks for.
  if(targetInfo.localeId===currentLocale.id&&targetHas(currentLocale.id)){
   const expected=fileForRoute(targetInfo.route,currentLocale).replace(/\/+$/,"").replace(/\/index\.html$/,"");
   const actual=targetRel.replace(/\/index\.html$/,"").replace(/\/+$/,"");
   if(actual===expected)return whole;
  }
  if(!targetHas(currentLocale.id)){
   if(currentLocale.id!==defaultLocale.id&&targetHas(defaultLocale.id)){
    const english=relativeUrl(currentUrl,urlForRoute(targetInfo.route,defaultLocale))+suffix;
    return `<a${before}href=${quote}${english}${quote}${after}>`;
   }
   return whole;
  }
  const localized=urlForRoute(targetInfo.route,currentLocale);
  const rewritten=relativeUrl(currentUrl,localized)+suffix;
  return `<a${before}href=${quote}${rewritten}${quote}${after}>`;
 });
}
function ensureBodyScript(html,currentRel,targetRel){
 const escaped=path.posix.basename(targetRel).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 if(new RegExp(escaped,"i").test(html))return html;
 const href=versionedRelativeFile(currentRel,targetRel);
 return html.replace(/<\/body>/i,`<script defer src="${href}"></script>\n</body>`);
}
function ensureAsset(html,currentRel,targetRel,type){
 const href=versionedRelativeFile(currentRel,targetRel);
 if(type==="css"){
  const escaped=path.posix.basename(targetRel).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  html=html.replace(new RegExp(`<link\\b[^>]*href\\s*=\\s*["'][^"']*${escaped}[^"']*["'][^>]*>\\s*`,"gi"),"");
  return html.replace(/<\/head>/i,`<link rel="stylesheet" href="${href}">\n</head>`);
 }
 const escaped=path.posix.basename(targetRel).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 html=html.replace(new RegExp(`<script\\b[^>]*src\\s*=\\s*["'][^"']*${escaped}[^"']*["'][^>]*><\\/script>\\s*`,"gi"),"");
 return html.replace(/<\/head>/i,`<script defer src="${href}"></script>\n</head>`);
}
function addBodyClass(html,className){
 const body=/<body\b([^>]*)>/i;
 return html.replace(body,(tag,attrs)=>{
  const existing=attrs.match(/\bclass\s*=\s*(["'])(.*?)\1/i);
  if(existing){
   if(existing[2].split(/\s+/).includes(className))return tag;
   return tag.replace(existing[0],`class=${existing[1]}${existing[2]} ${className}${existing[1]}`);
  }
  return `<body${attrs} class="${className}">`;
 });
}
function ensureTopicBreadcrumb(html,info,locale){
 const homeHref=escapeHtml(relativeUrl(urlForRoute(info.route,locale),urlForRoute("",locale)));
 const topicsHref=escapeHtml(relativeUrl(urlForRoute(info.route,locale),urlForRoute("topics/",locale)));
 const homeLabel=shellCopy(locale,{en:"Home",zh:"首页",es:"Inicio",id:"Beranda","pt-BR":"Início"});
 const topicsLabel=shellCopy(locale,{en:"Topics",zh:"专题",es:"Temas",id:"Topik","pt-BR":"Tópicos"});
 const title=decodeEntities(html.match(/<main\b[^>]*>[\s\S]*?<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g,""))||topicsLabel;
 const ariaLabel=shellCopy(locale,{en:"Breadcrumb",zh:"面包屑",es:"Migas de pan",id:"Jejak navigasi","pt-BR":"Trilha de navegação"});
 const nav=`<nav class="topic-hub-breadcrumb" aria-label="${ariaLabel}"><a href="${homeHref}">${homeLabel}</a><span aria-hidden="true">›</span><a href="${topicsHref}">${topicsLabel}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(title)}</span></nav>`;
 const existing=/<nav\b[^>]*class=["'][^"']*\b(?:guide-)?breadcrumb\b[^"']*["'][^>]*>[\s\S]*?<\/nav>/i;
 if(existing.test(html))return html.replace(existing,nav);
 if(/<!-- NEL_HEADER_END -->/i.test(html))return html.replace(/<!-- NEL_HEADER_END -->/i,`<!-- NEL_HEADER_END -->\n${nav}`);
 return html.replace(/<main\b/i,`${nav}\n<main`);
}
function menuMarkup(currentInfo,group){
 const currentLocale=localeMap.get(currentInfo.localeId);
 const available=publishedLocalesFor(currentInfo.route,group);
 const languageNames={
  en:{en:"English",zh:"Chinese",es:"Spanish",id:"Indonesian","pt-BR":"Brazilian Portuguese"},
  zh:{en:"英语",zh:"简体中文",es:"西班牙语",id:"印尼语","pt-BR":"巴西葡萄牙语"},
  es:{en:"Inglés",zh:"Chino simplificado",es:"Español",id:"Indonesio","pt-BR":"Portugués de Brasil"},
  id:{en:"Inggris",zh:"Tionghoa Sederhana",es:"Spanyol",id:"Bahasa Indonesia","pt-BR":"Portugis Brasil"},
  "pt-BR":{en:"Inglês",zh:"Chinês simplificado",es:"Espanhol",id:"Indonésio","pt-BR":"Português do Brasil"}
 };
 // Root-relative absolute paths: relative hrefs like ../zh/ were mis-resolved by
 // some crawlers into doubled locales (/tools/.../es/zh/, /zh/es/).
 const options=available.map(locale=>{
  const href=urlForRoute(currentInfo.route,locale);
  const current=locale.id===currentLocale.id;
  const secondary=languageNames[currentLocale.id]?.[locale.id]||locale.label;
  return `<a class="language-option" role="menuitem" href="${escapeHtml(href)}" lang="${escapeHtml(locale.htmlLang)}" hreflang="${escapeHtml(locale.hreflang)}"${current?' aria-current="page"':""}><span>${escapeHtml(locale.nativeLabel)}</span><small>${escapeHtml(secondary)}</small></a>`;
 }).join("");
 const label=currentLocale.ui?.language||"Language";
 const accessibleLabel=`${label}: ${currentLocale.nativeLabel}`;
 return `<!-- NEL_LANGUAGE_MENU_START --><div class="language-menu" data-language-menu data-open="false"><button class="language-trigger" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${escapeHtml(accessibleLabel)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3.1a15.7 15.7 0 0 0-1.4-3.4A8.1 8.1 0 0 1 18.9 8ZM12 4c.9 1.1 1.6 2.4 2 4h-4c.4-1.6 1.1-2.9 2-4ZM4.3 14a8.4 8.4 0 0 1 0-4h3.4a16 16 0 0 0 0 4H4.3Zm.8 2h3.1a15.7 15.7 0 0 0 1.4 3.4A8.1 8.1 0 0 1 5.1 16Zm3.1-8H5.1a8.1 8.1 0 0 1 4.5-3.4A15.7 15.7 0 0 0 8.2 8ZM12 20c-.9-1.1-1.6-2.4-2-4h4c-.4 1.6-1.1 2.9-2 4Zm2.4-.6a15.7 15.7 0 0 0 1.4-3.4h3.1a8.1 8.1 0 0 1-4.5 3.4ZM16.3 14a14 14 0 0 0 0-4h3.4a8.4 8.4 0 0 1 0 4h-3.4ZM9.7 10h4.6a12 12 0 0 1 0 4H9.7a12 12 0 0 1 0-4Z"/></svg><span class="language-current">${escapeHtml(currentLocale.nativeLabel)}</span><span class="language-caret" aria-hidden="true">▾</span></button><div class="language-options" role="menu" hidden>${options}</div></div><!-- NEL_LANGUAGE_MENU_END -->`;
}
function renderShellTemplate(kind,locale,tokens){
 const file=path.join(templateDir,`${kind}-${locale.id}.html`);
 if(!fs.existsSync(file))throw new Error(`Missing ${kind} template for active locale ${locale.id}: ${posix(path.relative(packageRoot,file))}`);
 let template=fs.readFileSync(file,"utf8").trim();
 for(const [name,value] of Object.entries(tokens))template=template.replaceAll(`{{${name}}}`,value);
 const unresolved=[...template.matchAll(/\{\{([A-Z0-9_]+)\}\}/g)].map(match=>match[1]);
 if(unresolved.length)throw new Error(`${posix(path.relative(packageRoot,file))}: unresolved tokens ${unresolved.join(", ")}`);
 return template;
}
function usesHomeBundle(html){
 return /home-bundle\.css/i.test(html);
}
function injectSiteShell(html,currentRel,currentInfo){
 if(!usesHomeBundle(html)){
 html=ensureAsset(html,currentRel,"assets/css/design-tokens.css","css");
 html=ensureAsset(html,currentRel,"assets/css/site-shell.css","css");
 }
 html=versionExistingAsset(html,"assets/css/design-tokens.css");
 html=versionExistingAsset(html,"assets/css/site-shell.css");
 const locale=localeMap.get(currentInfo.localeId);
 const currentUrl=urlForRoute(currentInfo.route,locale);
 const href=route=>escapeHtml(relativeUrl(currentUrl,urlForRoute(route,linkedLocale(route,locale))));
 const current=route=>currentInfo.route===route?' aria-current="page"':"";
 if(currentInfo.kind==="tool"&&!/<main\b[^>]*\bid=["'][^"']+["']/i.test(html))html=html.replace(/<main\b/i,'<main id="calculator"');
 const mainId=(html.match(/<main\b[^>]*\bid=["']([^"']+)["']/i)||[])[1]||"calculator";
 const contextAction=currentInfo.kind==="tool"
  ?`<a href="#${escapeHtml(mainId)}">${escapeHtml(shellCopy(locale,{en:"Start calculating",zh:"开始计算",es:"Empezar a calcular",id:"Mulai menghitung","pt-BR":"Começar a calcular"}))}</a>`
  :"";
 const tokens={
  HOME_HREF:href(""),
  TOOLS_HREF:href("tools/"),
  GUIDES_HREF:href("guides/"),
  TOPICS_HREF:href("topics/"),
  GUIDES_CURRENT:currentInfo.route.startsWith("guides/")?' aria-current="page"':"",
  TOPICS_CURRENT:currentInfo.route.startsWith("topics/")?' aria-current="page"':"",
  ABOUT_HREF:href("about/"),
  CONTACT_HREF:href("contact/"),
  PRIVACY_HREF:href("privacy/"),
  TERMS_HREF:href("terms/"),
  LOGO_HREF:escapeHtml(relativeFile(currentRel,"assets/images/logo.svg")),
  HOME_CURRENT:current(""),
  TOOLS_CURRENT:currentInfo.route==="tools/"||currentInfo.kind==="tool"||(currentInfo.kind==="hub"&&currentInfo.route.startsWith("tools/"))?' aria-current="page"':"",
  ABOUT_CURRENT:current("about/"),
  CONTACT_CURRENT:current("contact/"),
  CONTEXT_ACTION:contextAction
 };
 const header=`<!-- NEL_HEADER_START -->\n${renderShellTemplate("header",locale,tokens)}\n<!-- NEL_HEADER_END -->`;
 const footer=`<!-- NEL_FOOTER_START -->\n${renderShellTemplate("footer",locale,tokens)}\n<!-- NEL_FOOTER_END -->`;
 const headerMarkers=/<!-- NEL_HEADER_START -->[\s\S]*?<!-- NEL_HEADER_END -->/i;
 const footerMarkers=/<!-- NEL_FOOTER_START -->[\s\S]*?<!-- NEL_FOOTER_END -->/i;
 if(headerMarkers.test(html))html=html.replace(headerMarkers,header);
 else if(/<header\b[\s\S]*?<\/header>/i.test(html))html=html.replace(/<header\b[\s\S]*?<\/header>/i,header);
 else if(/<body\b[^>]*>/i.test(html))html=html.replace(/<body\b[^>]*>/i,match=>`${match}\n${header}`);
 else throw new Error(`${currentRel}: header missing and body insertion point unavailable`);
 if(footerMarkers.test(html))html=html.replace(footerMarkers,footer);
 else if(/<footer\b[\s\S]*?<\/footer>/i.test(html))html=html.replace(/<footer\b[\s\S]*?<\/footer>/i,footer);
 else if(/<\/body>/i.test(html))html=html.replace(/<\/body>/i,`${footer}\n</body>`);
 else throw new Error(`${currentRel}: footer missing and body insertion point unavailable`);
 return html;
}
function injectToolReturnNavigation(html,currentRel,currentInfo){
 if(currentInfo.kind!=="tool")return html;
 const locale=localeMap.get(currentInfo.localeId);
 const currentUrl=urlForRoute(currentInfo.route,locale);
 const toolsHref=escapeHtml(relativeUrl(currentUrl,urlForRoute("tools/",linkedLocale("tools/",locale))));
 const tool=toolCatalog.find(item=>item.id===currentInfo.toolSlug);
 const copy=tool?toolCopy(tool,locale):{};
 const toolName=escapeHtml(copy.name||currentInfo.toolSlug);
 if(/calculator-hub-breadcrumb/i.test(html))return html;
 const homeHref=escapeHtml(relativeUrl(currentUrl,urlForRoute("",linkedLocale("",locale))));
 const homeLabel=shellCopy(locale,{en:"Home",zh:"首页",es:"Inicio",id:"Beranda","pt-BR":"Início"});
 const toolsLabel=shellCopy(locale,{en:"Tools",zh:"工具",es:"Herramientas",id:"Alat","pt-BR":"Ferramentas"});
 // Keep a page's existing breadcrumb name. The default stays "Breadcrumb";
 // localized names (for example 面包屑 / Ruta de navegación) are authored in
 // the page and must survive every rebuild.
 const existingNav=html.match(/<!-- NEL_TOOL_RETURN_START -->[\s\S]*?<!-- NEL_TOOL_RETURN_END -->/i);
 const existingLabel=existingNav&&existingNav[0].match(/\baria-label\s*=\s*"([^"]*)"/i);
 const breadcrumbLabel=escapeHtml(existingLabel?existingLabel[1]:"Breadcrumb");
 const nav=`<!-- NEL_TOOL_RETURN_START -->\n<nav class="breadcrumbs tool-return-nav" aria-label="${breadcrumbLabel}">\n  <a href="${homeHref}">${homeLabel}</a>\n  <span aria-hidden="true">/</span>\n  <a class="tool-return-link" href="${toolsHref}">${toolsLabel}</a>\n  <span aria-hidden="true">/</span>\n  <span aria-current="page">${toolName}</span>\n</nav>\n<!-- NEL_TOOL_RETURN_END -->`;
 const markers=/<!-- NEL_TOOL_RETURN_START -->[\s\S]*?<!-- NEL_TOOL_RETURN_END -->/i;
 if(markers.test(html))return html.replace(markers,nav);
 const existing=/<nav\b[^>]*class\s*=\s*["'][^"']*\bbreadcrumbs\b[^"']*["'][^>]*>[\s\S]*?<\/nav>/i;
 if(existing.test(html))return html.replace(existing,nav);
 const headerEnd=/<!-- NEL_HEADER_END -->/i;
 if(headerEnd.test(html))return html.replace(headerEnd,match=>`${match}\n${nav}`);
 return html.replace(/<\/header>/i,match=>`${match}\n${nav}`);
}
function repairToolHeadCrumbs(html,currentInfo){
 // The in-page crumbs were copied from the English tool page, so a locale
 // directory resolves Home to /tools/ and Tools to the calculator itself.
 // Point them at the same destinations as the header return navigation.
 if(!currentInfo||currentInfo.kind!=="tool")return html;
 const locale=localeMap.get(currentInfo.localeId);
 const currentUrl=urlForRoute(currentInfo.route,locale);
 const homeHref=relativeUrl(currentUrl,urlForRoute("",linkedLocale("",locale)));
 const toolsHref=relativeUrl(currentUrl,urlForRoute("tools/",linkedLocale("tools/",locale)));
 return html.replace(/<nav\b[^>]*\bclass\s*=\s*["'][^"']*\bcrumbs\b[^"']*["'][^>]*>[\s\S]*?<\/nav>/gi,nav=>{
  const links=[...nav.matchAll(/<a\b/gi)];
  // A single Tools link is already the tools directory. Only the Home/Tools pair is repaired.
  if(links.length<2)return nav;
  let index=0;
  return nav.replace(/<a\b([^>]*?)\bhref\s*=\s*(["'])[^"']*\2/gi,(whole,before,quote)=>{
   const href=index===0?homeHref:index===1?toolsHref:null;
   index+=1;
   return href==null?whole:`<a${before}href=${quote}${href}${quote}`;
  });
 });
}
function supplementalLocaleManifestWillBeWritten(toolSlug,locale,groups){
 if(!supplementalSlugs.has(toolSlug)||locale.id===defaultLocale.id)return false;
 const route=`tools/${toolSlug}/`;
 if(!groups||!groups.get(route)?.has(locale.id))return false;
 if(!fs.existsSync(path.join(siteRoot,"tools",toolSlug,"manifest.webmanifest")))return false;
 return !fs.existsSync(path.join(siteRoot,"tools",toolSlug,`manifest-${locale.folder}.webmanifest`));
}
function updateManifestLink(html,currentRel,info,groups){
 if(info.kind!=="tool")return html;
 const locale=localeMap.get(info.localeId);
 const fileName=locale.id===defaultLocale.id?"manifest.webmanifest":`manifest-${locale.folder}.webmanifest`;
 const manifestRel=`tools/${info.toolSlug}/${fileName}`;
 const baseRel=`tools/${info.toolSlug}/manifest.webmanifest`;
 const exactExists=fs.existsSync(path.join(siteRoot,...manifestRel.split("/")));
 const baseExists=fs.existsSync(path.join(siteRoot,...baseRel.split("/")));
 const route=`tools/${info.toolSlug}/`;
 const localePage=Boolean(groups&&groups.get(route)?.has(locale.id));
 // Catalog tools still get a locale link when the English manifest exists;
 // generateManifests writes that file before the link check. Supplemental
 // tools are not in the catalog, so advertise a locale file only when this
 // build will actually create it or it is already on disk.
 const catalogWillWrite=activeTools.some(item=>item.id===info.toolSlug)&&baseExists&&localePage;
 html=html.replace(/<link\b[^>]*\brel\s*=\s*["'][^"']*\bmanifest\b[^"']*["'][^>]*>\s*/gi,"");
 if(!exactExists&&!catalogWillWrite&&!supplementalLocaleManifestWillBeWritten(info.toolSlug,locale,groups))return html;
 const href=relativeFile(currentRel,manifestRel);
 return html.replace(/<\/head>/i,`<link rel="manifest" href="${href}">\n</head>`);
}
function localesRuntimeSource(){
 // IP-camera pages reject the digit sequences 229 and 1247 anywhere in the HTML.
 // The cache-buster is the first 12 hex characters of this file, so a locales
 // edit can fail that gate without putting those metrics in the article.
 const body=`window.NEL_I18N=${JSON.stringify(localeConfig)};\nwindow.NEL_LOCALES=window.NEL_I18N.locales;\n`;
 const banned=["229","1247"];
 for(let n=0;n<64;n++){
  const source=n?`${body}/* ${n} */\n`:body;
  if(banned.every(token=>!stableHash(source,12).includes(token)))return source;
 }
 throw new Error("locales.js cache token collides with reserved IP-camera metric tokens");
}
function generateRuntimeFiles(){
 writeFileWithRetry(path.join(dataDir,"locales.js"),localesRuntimeSource(),"utf8");
 writeFileWithRetry(path.join(dataDir,"tools-catalog.js"),`window.NEL_TOOLS=${JSON.stringify(toolCatalog)};\nwindow.dispatchEvent(new Event("nel:tools-ready"));\n`,"utf8");
}
function generateManifests(groups){
 for(const tool of toolCatalog.filter(item=>item.status==="active")){
  const toolRoot=path.join(siteRoot,"tools",tool.id);
  const baseManifestPath=path.join(toolRoot,"manifest.webmanifest");
  if(!fs.existsSync(toolRoot)||!fs.existsSync(baseManifestPath))continue;
  let template={};
  try{template=JSON.parse(fs.readFileSync(baseManifestPath,"utf8"))}catch{}
  for(const locale of [...activeLocales,...pilotLocales]){
   const route=`tools/${tool.id}/`;
   if(!groups.get(route)?.has(locale.id))continue;
   const translation=tool.translations?.[locale.catalogKey]||tool.translations?.[locale.id]||tool.translations?.[localeConfig.fallbackLocale]||{};
   const manifest={
    ...template,
    id:urlForRoute(route,locale),
    scope:`/tools/${tool.id}/`,
    name:`NetEngineerLab ${translation.name||tool.id}`,
    short_name:translation.name||tool.id,
    description:translation.description||"",
    lang:locale.htmlLang,
    start_url:urlForRoute(route,locale)
   };
   const fileName=locale.id===defaultLocale.id?"manifest.webmanifest":`manifest-${locale.folder}.webmanifest`;
   writeFileWithRetry(path.join(toolRoot,fileName),JSON.stringify(manifest,null,2)+"\n","utf8");
  }
  const swPath=path.join(toolRoot,"sw.js");
  if(fs.existsSync(swPath)){
   let sw=fs.readFileSync(swPath,"utf8");
   const compactHead=/const C=(["'])(.*?)\1,A=(\[[\s\S]*?\]);/;
   const verboseHead=/const CACHE\s*=\s*(["'])(.*?)\1;\s*const CORE\s*=\s*(\[[\s\S]*?\]);/;
   const compactMatch=sw.match(compactHead);
   const verboseMatch=sw.match(verboseHead);
   const match=compactMatch||verboseMatch;
   if(match){
    let assets=parsePrecacheArrayLiteral(match[3]);
    if(!assets)throw new Error(`Invalid Service Worker asset array: ${path.relative(siteRoot,swPath)}`);
    const folders=localeConfig.locales.filter(item=>item.folder).map(item=>item.folder);
    assets=assets.filter(item=>!folders.some(folder=>item===`./${folder}/`||item===`./${folder}/index.html`)&&!/^\.\/manifest-[^/]+\.webmanifest$/.test(item));
    // Default-language navigation uses the directory key just like zh/es.
    if(!assets.includes("./"))assets.unshift("./");
    if(!assets.includes("./index.html"))assets.unshift("./index.html");
    if(!assets.includes("./manifest.webmanifest"))assets.push("./manifest.webmanifest");
    assets=assets.filter(item=>{
     const clean=item.split("?")[0];
     return !sharedRuntimeAssets.some(asset=>clean===asset.cachePath)&&!/^\.\.\/\.\.\/assets\/generated\/rules-engine\/rules-bundle\.[a-f0-9]{12}\.js$/.test(clean);
    });
    for(const sharedAsset of sharedRuntimeAssets){
     assets.push(`${sharedAsset.cachePath}?v=${assetVersion(sharedAsset.sitePath)}`);
    }
    for(const locale of [...activeLocales,...pilotLocales].filter(item=>item.id!==defaultLocale.id&&publishesRoute(item,`tools/${tool.id}/`))){
     if(groups.get(`tools/${tool.id}/`)?.has(locale.id)){
      // Navigation requests use the canonical directory URL. Cache that key
      // at install time as well as index.html; an initial offline reload must
      // not depend on a second online navigation warming the directory route.
      assets.push(`./${locale.folder}/`,`./${locale.folder}/index.html`,`./manifest-${locale.folder}.webmanifest`);
     }
    }
    assets=assets.map(item=>{
     const clean=item.split("?")[0];
     if(clean!=="./css/style.css"&&clean!=="./js/app.js")return item;
     const targetRel=`tools/${tool.id}/${clean.slice(2)}`;
     return fs.existsSync(path.join(siteRoot,...targetRel.split("/")))?`${clean}?v=${assetVersion(targetRel)}`:item;
    });
    // Append exact URLs only after the legacy CSS/app normalization above.
    // engine.js?v=1.9.7 and other HTML queries are distinct offline requests.
    const {toolPagePrecacheAssets}=require('./lib/tool-page-precache-assets');
    for(const locale of [...activeLocales,...pilotLocales].filter(item=>publishesRoute(item,`tools/${tool.id}/`))){
     if(!groups.get(`tools/${tool.id}/`)?.has(locale.id))continue;
     const pageFile=path.join(toolRoot,locale.id===defaultLocale.id?'':locale.folder,'index.html');
     assets.push(...toolPagePrecacheAssets(fs.readFileSync(pageFile,'utf8'),pageFile,toolRoot,siteRoot));
    }
    assets=assets.map(item=>{
     const match=item.match(/^(.*)\?v=([a-f0-9]{12})$/);
     if(!match)return item;
     const clean=match[1];
     const file=clean.startsWith("./")?path.join(toolRoot,...clean.slice(2).split("/")):path.resolve(toolRoot,...clean.split("/"));
     if(!fs.existsSync(file)||!fs.statSync(file).isFile())return item;
     return `${clean}?v=${assetVersion(posix(path.relative(siteRoot,file)))}`;
    });
    assets=[...new Set(assets)];
    const {isolateServiceWorkerCache,isolationVersion}=require('./lib/service-worker-cache-isolation');
    const cacheName=`nel-${tool.id}-locale-v${localeConfig.version}-${isolationVersion}-${sharedRuntimeVersion()}-${toolCacheVersion(toolRoot,assets)}`;
    const replacement=compactMatch
     ?`const C=${JSON.stringify(cacheName)},A=${JSON.stringify(assets)};`
     :`const CACHE = ${JSON.stringify(cacheName)};\nconst CORE = ${JSON.stringify(assets,null,2)};`;
    sw=sw.replace(compactMatch?compactHead:verboseHead,replacement);
    sw=isolateServiceWorkerCache(sw);
    writeFileWithRetry(swPath,sw,"utf8");
   }
  }
 }
 // Supplemental planners are published outside the tool catalog. Create a
 // missing locale manifest from the English file without overwriting a
 // manifest that was already authored for another locale.
 for(const slug of supplementalSlugs){
  const toolRoot=path.join(siteRoot,"tools",slug);
  const baseManifestPath=path.join(toolRoot,"manifest.webmanifest");
  if(!fs.existsSync(baseManifestPath))continue;
  let template={};
  try{template=JSON.parse(fs.readFileSync(baseManifestPath,"utf8"));}catch{continue;}
  const route=`tools/${slug}/`;
  for(const locale of activeLocales){
   if(!supplementalLocaleManifestWillBeWritten(slug,locale,groups))continue;
   const pageFile=path.join(toolRoot,locale.folder,"index.html");
   const pageHtml=fs.readFileSync(pageFile,"utf8");
   const title=(pageHtml.match(/<title>([^<]*)<\/title>/i)||["",""])[1];
   const name=title.split("|")[0].trim();
   const description=(pageHtml.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)||["",""])[1];
   const manifest={
    ...template,
    id:urlForRoute(route,locale),
    scope:`/tools/${slug}/`,
    ...(name?{name:`NetEngineerLab ${name}`,short_name:name}:{}),
    ...(description?{description}:{}),
    lang:locale.htmlLang,
    start_url:urlForRoute(route,locale)
   };
   writeFileWithRetry(path.join(toolRoot,`manifest-${locale.folder}.webmanifest`),JSON.stringify(manifest,null,2)+"\n","utf8");
  }
 }
}
function indexableSitemapRecords(){
 const toolRecords=activeTools.map(tool=>({route:`tools/${tool.id}/`,changefreq:"monthly",priority:"0.9"}));
 // Published tool pages that are not Tool Registry entries. Registry tools must
 // belong to a workflow, so these planners stay supplemental sitemap routes.
 const supplementalRecords=[...supplementalSlugs].map(slug=>({route:`tools/${slug}/`,changefreq:"monthly",priority:"0.8"}));
 return [...sitemapConfig.routes.filter(record=>record.indexable!==false),...toolRecords,...supplementalRecords];
}
function generateSitemap(groups){
 const lines=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
 const records=indexableSitemapRecords();
 const seen=new Set();
 for(const record of records){
  if(seen.has(record.route))throw new Error(`Duplicate sitemap route: ${record.route}`);
  seen.add(record.route);
  const group=groups.get(record.route);
  if(!group)continue;
  for(const locale of publishedLocalesFor(record.route,group)){
   let pageRel=fileForRoute(record.route,locale);
   if(pageRel.endsWith("/"))pageRel+=`index.html`;
   else if(!pageRel.endsWith(".html"))pageRel=`${pageRel}/index.html`;
   const pageFile=path.join(siteRoot,...pageRel.split("/"));
   lines.push("  <url>");
   lines.push(`    <loc>${localeConfig.siteUrl}${urlForRoute(record.route,locale)}</loc>`);
   lines.push(`    <lastmod>${gitLastmod(pageFile)}</lastmod>`);
   for(const alternate of publishedLocalesFor(record.route,group)){
    lines.push(`    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${localeConfig.siteUrl}${urlForRoute(record.route,alternate)}"/>`);
   }
   const xDefault=xDefaultLocaleFor(record.route,group);
   if(xDefault)lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${localeConfig.siteUrl}${urlForRoute(record.route,xDefault)}"/>`);
   lines.push(`    <changefreq>${record.changefreq}</changefreq>`);
   lines.push(`    <priority>${record.priority}</priority>`);
   lines.push("  </url>");
  }
 }
 lines.push("</urlset>","");
 writeFileWithRetry(path.join(siteRoot,"sitemap.xml"),lines.join("\n"),"utf8");
 if(lastmodCacheDirty)writeFileWithRetry(lastmodCachePath,JSON.stringify(lastmodCache,null,2)+"\n","utf8");
 const llms=renderLlmsTxt({siteUrl:localeConfig.siteUrl,toolCatalog,routes:sitemapConfig.routes,activeLocales});
 writeFileWithRetry(path.join(siteRoot,"llms.txt"),llms,"utf8");
}
function siteFileExists(urlPath){
 const clean=String(urlPath||"").split(/[?#]/)[0];
 if(clean===""||clean==="/")return fs.existsSync(path.join(siteRoot,"index.html"));
 const parts=clean.replace(/^\/+/,"").split("/").filter(Boolean);
 if(!parts.length)return fs.existsSync(path.join(siteRoot,"index.html"));
 const target=path.join(siteRoot,...parts);
 if(clean.endsWith("/"))return fs.existsSync(path.join(target,"index.html"));
 if(fs.existsSync(target)&&fs.statSync(target).isFile())return true;
 return fs.existsSync(path.join(target,"index.html"));
}
function englishSibling(rel){
 const parts=rel.split("/");
 if(folderMap.has(parts[0]))return parts.slice(1).join("/");
 const index=parts.findIndex(part=>folderMap.has(part));
 if(index<0)return "";
 return [...parts.slice(0,index),...parts.slice(index+1)].join("/");
}
function repairLocaleCopyUrls(html,currentRel,englishRel,locale){
 const currentDir=path.posix.dirname(currentRel);
 const defaultDir=path.posix.dirname(englishRel);
 if(currentDir===defaultDir)return html;
 const currentUrl=`/${path.posix.dirname(currentRel)}/`;
 return html.replace(/<[^>]+>/g,tag=>tag.replace(/(\b(?:href|src)\s*=\s*)(["'])([^"']+)\2/gi,(whole,prefix,quote,href)=>{
  if(!href||/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href)||href.startsWith("/"))return whole;
  const split=href.match(/^([^?#]*)([?#].*)?$/);
  const pathPart=split?split[1]:href;
  const suffix=split&&split[2]?split[2]:"";
  if(!pathPart)return whole;
  const currentTarget=path.posix.normalize(path.posix.join(currentDir,pathPart));
  if(siteFileExists(pathPart.endsWith("/")?`${currentTarget}/`:currentTarget))return whole;
  const fallbackTarget=path.posix.normalize(path.posix.join(defaultDir,pathPart));
  const fallbackPath=pathPart.endsWith("/")?`${fallbackTarget}/`:fallbackTarget;
  if(!siteFileExists(fallbackPath))return whole;
  const pageRel=pathPart.endsWith("/")||!path.posix.basename(fallbackTarget).includes(".")?path.posix.join(fallbackTarget,"index.html"):fallbackTarget;
  const targetInfo=identifyPage(pageRel);
  if(targetInfo){
   const localizedFile=fileForRoute(targetInfo.route,locale);
   const destLocale=fs.existsSync(path.join(siteRoot,...localizedFile.split("/")))?locale:defaultLocale;
   return `${prefix}${quote}${relativeUrl(currentUrl,urlForRoute(targetInfo.route,destLocale))}${suffix}${quote}`;
  }
  let rel=path.posix.relative(currentDir,fallbackTarget);
  if(!rel)rel=".";
  if(pathPart.endsWith("/")&&!rel.endsWith("/"))rel+="/";
  if(!rel.startsWith(".")&&!rel.startsWith("/"))rel=`./${rel}`;
  return `${prefix}${quote}${rel}${suffix}${quote}`;
 }));
}
function repairMisnestedRelativeUrls(html,currentRel,currentInfo){
 // Locale copies such as /tools/<slug>/es/ were rolled out from the English
 // page without adding a ../ for the extra directory. Repair only URLs that
 // miss from the locale page and hit a real file when resolved from the
 // default-locale page, so a second build leaves already-correct links alone.
 if(!currentInfo||currentInfo.localeId===defaultLocale.id)return html;
 const defaultRel=fileForRoute(currentInfo.route,defaultLocale);
 const currentDir=path.posix.dirname(currentRel);
 const defaultDir=defaultRel.endsWith("/")?defaultRel.slice(0,-1):path.posix.dirname(defaultRel);
 if(currentDir===defaultDir)return html;
 const locale=localeMap.get(currentInfo.localeId);
 const currentUrl=urlForRoute(currentInfo.route,locale);
 return html.replace(/<[^>]+>/g,tag=>tag.replace(/(\b(?:href|src)\s*=\s*)(["'])([^"']+)\2/gi,(whole,prefix,quote,href)=>{
  if(!href||/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href)||href.startsWith("/"))return whole;
  const split=href.match(/^([^?#]*)([?#].*)?$/);
  const pathPart=split?split[1]:href;
  const suffix=split&&split[2]?split[2]:"";
  if(!pathPart)return whole;
  const currentTarget=path.posix.normalize(path.posix.join(currentDir,pathPart));
  if(siteFileExists(pathPart.endsWith("/")?`${currentTarget}/`:currentTarget))return whole;
  const fallbackTarget=path.posix.normalize(path.posix.join(defaultDir,pathPart));
  const fallbackPath=pathPart.endsWith("/")?`${fallbackTarget}/`:fallbackTarget;
  if(!siteFileExists(fallbackPath))return whole;
  const pageRel=pathPart.endsWith("/")||!path.posix.basename(fallbackTarget).includes(".")
   ?path.posix.join(fallbackTarget,"index.html")
   :fallbackTarget;
  const targetInfo=identifyPage(pageRel);
  if(targetInfo){
   const localizedFile=fileForRoute(targetInfo.route,locale);
   const destLocale=fs.existsSync(path.join(siteRoot,...localizedFile.split("/")))?locale:defaultLocale;
   return `${prefix}${quote}${relativeUrl(currentUrl,urlForRoute(targetInfo.route,destLocale))}${suffix}${quote}`;
  }
  let rel=path.posix.relative(currentDir,fallbackTarget);
  if(!rel)rel=".";
  if(pathPart.endsWith("/")&&!rel.endsWith("/"))rel+="/";
  if(!rel.startsWith(".")&&!rel.startsWith("/"))rel=`./${rel}`;
  return `${prefix}${quote}${rel}${suffix}${quote}`;
 }));
}
function repairAppBase(html,currentInfo){
 if(!currentInfo||currentInfo.kind!=="tool"||currentInfo.localeId===defaultLocale.id)return html;
 const locale=localeMap.get(currentInfo.localeId);
 const base=relativeUrl(urlForRoute(currentInfo.route,locale),urlForRoute(currentInfo.route,defaultLocale));
 return html.replace(/<meta\b[^>]*\bname\s*=\s*["']app-base["'][^>]*>/i,tag=>{
  if(/\bcontent\s*=\s*["'][^"']*["']/i.test(tag))return tag.replace(/\bcontent\s*=\s*["'][^"']*["']/i,`content="${base}"`);
  return tag.replace(/\s*\/?>$/,` content="${base}">`);
 });
}
function ensureCanonicalLink(html,canonical){
 if(/<link\b[^>]*\brel\s*=\s*["'][^"']*\bcanonical\b[^"']*["'][^>]*>/i.test(html))return html;
 return html.replace(/<\/head>/i,`<link rel="canonical" href="${escapeHtml(canonical)}">\n</head>`);
}
const lastmodCachePath=path.join(dataDir,"content-lastmod.json");
let lastmodCache={};
try{lastmodCache=JSON.parse(fs.readFileSync(lastmodCachePath,"utf8"));}catch{lastmodCache={};}
let lastmodCacheDirty=false;
function contentIntroducedDate(rel,hash){
 // The file's latest commit can be a shell or script rewrite. lastmod is the
 // date of the oldest commit in the current run of identical visible content.
 let log="";
 try{log=execFileSync("git",["log","--format=%H%x09%cs","--",rel],{cwd:packageRoot,encoding:"utf8",stdio:["ignore","pipe","ignore"]});}catch{log="";}
 let date="";
 for(const line of log.split("\n")){
  const [commit,commitDate]=line.split("\t");
  if(!commit||!/^\d{4}-\d{2}-\d{2}$/.test(commitDate||""))continue;
  let historical="";
  try{historical=execFileSync("git",["show",`${commit}:${rel}`],{cwd:packageRoot,encoding:"utf8",stdio:["ignore","pipe","ignore"]});}catch{break;}
  if(stableHash(contentFingerprint(historical),20)!==hash)break;
  date=commitDate;
 }
 return date;
}
function gitLastmod(absPath){
 // lastmod follows visible title, description and body text. Header, footer
 // and JSON-LD/script rewrites do not move the date. A content change does.
 const rel=posix(path.relative(packageRoot,absPath));
 let html="";
 try{html=fs.readFileSync(absPath,"utf8");}catch{return new Date().toISOString().slice(0,10);}
 const hash=stableHash(contentFingerprint(html),20);
 let head="";
 try{head=execFileSync("git",["show",`HEAD:${rel}`],{cwd:packageRoot,encoding:"utf8",stdio:["ignore","pipe","ignore"]});}catch{head="";}
 const unchanged=Boolean(head)&&stableHash(contentFingerprint(head),20)===hash;
 if(unchanged){
  if(lastmodCache[rel]&&lastmodCache[rel].hash===hash&&lastmodCache[rel].source==="history"&&/^\d{4}-\d{2}-\d{2}$/.test(lastmodCache[rel].date))return lastmodCache[rel].date;
  const date=contentIntroducedDate(rel,hash)||new Date().toISOString().slice(0,10);
  if(!lastmodCache[rel]||lastmodCache[rel].hash!==hash||lastmodCache[rel].date!==date||lastmodCache[rel].source!=="history"){lastmodCache[rel]={hash,date,source:"history"};lastmodCacheDirty=true;}
  return date;
 }
 if(lastmodCache[rel]&&lastmodCache[rel].hash===hash&&/^\d{4}-\d{2}-\d{2}$/.test(lastmodCache[rel].date)){
  // Record history before the content commit. A later CI checkout then sees
  // the same hash and source, so it does not rewrite content-lastmod.json.
  if(lastmodCache[rel].source!=="history"){lastmodCache[rel]={hash,date:lastmodCache[rel].date,source:"history"};lastmodCacheDirty=true;}
  return lastmodCache[rel].date;
 }
 const date=new Date().toISOString().slice(0,10);
 lastmodCache[rel]={hash,date,source:"history"};
 lastmodCacheDirty=true;
 return date;
}
function enhanceGuideContent(html,info,locale){
 if(!/<main\b[^>]*class=["'][^"']*\bguide-content\b/i.test(html))return html;
 const home=relativeUrl(urlForRoute(info.route,locale),urlForRoute("",locale));
 const guideLabel=locale.id==="zh"?"指南":"Guides";
 const homeLabel=locale.id==="zh"?"首页":"Home";
 if(!/<nav\b[^>]*class=["'][^"']*\bguide-breadcrumb\b/i.test(html)){
  const title=decodeEntities(html.match(/<main\b[^>]*class=["'][^"']*\bguide-content\b[^>]*>[\s\S]*?<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g,""))||guideLabel;
  const nav=`<nav class="guide-breadcrumb" aria-label="${locale.id==="zh"?"面包屑":"Breadcrumb"}"><a href="${escapeHtml(home)}">${homeLabel}</a><span aria-hidden="true">›</span><a href="${escapeHtml(relativeUrl(urlForRoute(info.route,locale),urlForRoute("guides/",locale)))}">${guideLabel}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(title)}</span></nav>`;
  html=html.replace(/<main\b[^>]*class=["'][^"']*\bguide-content\b[^>]*>/i,`${nav}\n$&`);
 }
 return html;
}
function build(){
 // Generate the shared V3 CSS before any assetVersion() result is cached;
 // HTML queries and service-worker precache queries must use the same bytes.
 require('./lib/tool-v3-styles').generate();
 generateRuntimeFiles();
 const htmlFiles=walk(siteRoot).filter(file=>file.endsWith(".html"));
 const records=[];
 const groups=new Map();
 for(const file of htmlFiles){
  const rel=posix(path.relative(siteRoot,file));
  let info=identifyPage(rel);
  if(!info){
   const guide=rel.match(/^(?:(zh|es)\/)?guides\/([^/]+)\/index\.html$/);
   if(guide)info={route:`guides/${guide[2]}/`,localeId:guide[1]||defaultLocale.id,kind:"guide",shellOnly:true};
  }
  if(!info)continue;
  records.push({file,rel,info});
  if(!groups.has(info.route))groups.set(info.route,new Map());
  groups.get(info.route).set(info.localeId,rel);
 }
 const sitemapUrls=new Set();
 for(const record of indexableSitemapRecords()){
  const group=groups.get(record.route);
  if(!group)continue;
  for(const locale of publishedLocalesFor(record.route,group))sitemapUrls.add(localeConfig.siteUrl+urlForRoute(record.route,locale));
 }
 function pageExists(route,locale){return Boolean(groups.get(route)?.has(locale.id));}
 function finishSeo(html,record,locale){
  const canonical=localeConfig.siteUrl+urlForRoute(record.info.route,locale);
  const indexable=record.info.route!=="404.html"&&publishesRoute(locale,record.info.route);
  if(!indexable)return html;
  const publishedHome=localeConfig.siteUrl+urlForRoute("",linkedLocale("",locale));
  html=html.replace(/("isPartOf":\{"@type":"WebSite","name":"NetEngineerLab","url":")https:\/\/netengineerlab\.com\/(?:id|pt-br)\/("\})/g,`$1${publishedHome}$2`);
  html=ensureOpenGraphMeta(html,canonical);
  html=ensureTwitter(html,`${localeConfig.siteUrl}/assets/images/og-netengineerlab.png`);
  html=ensureRobots(html,{indexable:true});
  const h1=decodeEntities((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)||[])[1]?.replace(/<[^>]+>/g,"")||"");
  const name=h1||pageTitle(html).replace(/\s*\|\s*NetEngineerLab\s*$/,"");
  const description=pageDescription(html);
  const linkHelpers={locale,urlForRoute,relativeUrl,route:record.info.route,pageExists};
  html=normalizeBreadcrumbs(html,{canonical,siteUrl:localeConfig.siteUrl,sitemapPaths:sitemapUrls});
  if(record.info.kind==="tool"||/-calculators\/$/.test(record.info.route)){
   html=ensureToolSchemas(html,{
    canonical,
    localeId:locale.id,
    homeUrl:localeConfig.siteUrl+urlForRoute("",linkedLocale("",locale)),
    toolsUrl:localeConfig.siteUrl+urlForRoute("tools/",linkedLocale("tools/",locale)),
    name,
    description,
    calculatorHub:/-calculators\/$/.test(record.info.route),
    siteUrl:localeConfig.siteUrl
   });
  }
  if(record.info.kind==="hub"&&record.info.route.startsWith("topics/")){
   html=ensureToolSchemas(html,{
    canonical,
    localeId:locale.id,
    homeUrl:localeConfig.siteUrl+urlForRoute("",linkedLocale("",locale)),
    toolsUrl:localeConfig.siteUrl+urlForRoute("topics/",locale),
    middleLabel:shellCopy(locale,{en:"Topics",zh:"专题",es:"Temas",id:"Topik","pt-BR":"Tópicos"}),
    name,
    description,
    calculatorHub:true,
    siteUrl:localeConfig.siteUrl
   });
  }
  if(record.info.kind==="guide"||record.info.shellOnly){
   if(sitemapUrls.has(canonical)){
    html=ensureGuideSchemas(html,{canonical,localeId:locale.id,homeUrl:localeConfig.siteUrl+urlForRoute("",linkedLocale("",locale)),name,description,inLanguage:locale.htmlLang,siteUrl:localeConfig.siteUrl});
   }
   html=ensureWebPageSchema(html,canonical,locale);
  }
  html=alignFaqBlockSchema(syncVisibleFaq(html,locale.id));
  html=ensureClusterLinks(html,{...linkHelpers,fallbackLocale:defaultLocale});
  html=ensureEditorialLinks(html,linkHelpers);
  html=slashDirectorySchemaUrls(html);
  return html;
 }
 function slashDirectorySchemaUrls(html){
  return html.replace(/<script\b([^>]*type\s*=\s*["']application\/ld\+json["'][^>]*)>([\s\S]*?)<\/script>/gi,(whole,attrs,body)=>{
   let data;
   try{data=JSON.parse(body.trim());}catch{return whole;}
   let changed=false;
   const visit=node=>{
    if(Array.isArray(node)){node.forEach(visit);return;}
    if(!node||typeof node!=="object")return;
    for(const key of ["url","item","@id","mainEntityOfPage"]){
     if(typeof node[key]!=="string"||!node[key].startsWith(localeConfig.siteUrl))continue;
     let parsed;
     try{parsed=new URL(node[key]);}catch{continue;}
     const pathname=parsed.pathname||"/";
     if(pathname==="/"||pathname.endsWith("/"))continue;
     const last=pathname.split("/").filter(Boolean).pop()||"";
     if(/\.[a-z0-9]+$/i.test(last))continue;
     parsed.pathname=`${pathname}/`;
     const next=parsed.toString();
     if(next!==node[key]){node[key]=next;changed=true;}
    }
    Object.values(node).forEach(visit);
   };
   visit(data);
   if(!changed)return whole;
   return `<script${attrs}>${JSON.stringify(data)}</script>`;
  });
 }
 for(const record of records){
  const locale=localeMap.get(record.info.localeId);
  const group=groups.get(record.info.route);
  if(!locale||!group)continue;
  let html=repairJsonLdHtml(fs.readFileSync(record.file,"utf8"));
  const hadToolMain=record.info.kind==="tool"&&/<main\b/i.test(html);
  html=replaceMarkdownLinks(html,{locale,urlForRoute,relativeUrl,route:record.info.route});
  html=repairMisnestedRelativeUrls(html,record.rel,record.info);
  html=repairAppBase(html,record.info);
  html=rewriteInternalAnchors(html,record.rel,record.info,groups);
  html=markEnglishOnlyAnchors(html,record.rel,record.info,groups);
  if(record.info.shellOnly){
   html=ensureAsset(html,record.rel,"assets/css/locale-menu.css","css");
   html=ensureAsset(html,record.rel,"assets/css/design-tokens.css","css");
   html=ensureAsset(html,record.rel,"assets/css/site-shell.css","css");
   html=versionExistingAsset(html,"assets/css/guide.css");
   html=versionExistingAsset(html,"assets/css/design-tokens.css");
   html=versionExistingAsset(html,"assets/css/site-shell.css");
   html=enhanceGuideContent(html,record.info,locale);
   let shell=replaceLanguageMenu(injectSiteShell(html,record.rel,record.info),menuMarkup(record.info,group));
   const header=/<!-- NEL_HEADER_START -->[\s\S]*?<!-- NEL_HEADER_END -->/;
   const guideLabel=shellCopy(locale,{en:"Guides",zh:"指南",es:"Guías",id:"Panduan","pt-BR":"Guias"});
   const guideHref=relativeUrl(urlForRoute(record.info.route,locale),urlForRoute("guides/",locale));
   const breadcrumb=shell.match(/<nav\b[^>]*class=["'][^"']*\bguide-breadcrumb\b[^"']*["'][^>]*>[\s\S]*?<\/nav>/i);
   if(breadcrumb){
    const guideCrumb=new RegExp(`<span>\\s*${guideLabel}\\s*<\\/span>`);
    shell=shell.replace(breadcrumb[0],breadcrumb[0].replace(guideCrumb,`<a href="${escapeHtml(guideHref)}">${guideLabel}</a>`).replace(/href="[^"]*#guides"/g,`href="${escapeHtml(guideHref)}"`));
   }
   shell=finishSeo(shell,record,locale);
   shell=removeHeadLinks(shell);
   shell=removeNelMeta(shell);
   const canonical=localeConfig.siteUrl+urlForRoute(record.info.route,locale);
   const available=publishedLocalesFor(record.info.route,group);
   const seo=[
    `<meta name="nel-framework" content="NetEngineerLab Config-Driven Multilingual V${localeConfig.version}">`,
    `<meta name="nel-locale" content="${escapeHtml(locale.id)}">`,
    `<meta name="nel-route" content="${escapeHtml(record.info.route)}">`,
    `<meta name="nel-available-locales" content="${escapeHtml(available.map(item=>item.id).join(","))}">`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`
   ];
   seo.push(...available.map(item=>`<link rel="alternate" hreflang="${escapeHtml(item.hreflang)}" href="${escapeHtml(localeConfig.siteUrl+urlForRoute(record.info.route,item))}">`));
   const shellDefault=xDefaultLocaleFor(record.info.route,group);
   if(shellDefault)seo.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtml(localeConfig.siteUrl+urlForRoute(record.info.route,shellDefault))}">`);
   shell=shell.replace(/<\/head>/i,seo.join("\n")+"\n</head>");
   const htmlTag=shell.match(/<html\b[^>]*>/i)?.[0]||"";
   const langOk=new RegExp(`\\blang\\s*=\\s*["']${locale.htmlLang.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}["']`,"i").test(htmlTag);
   if(!langOk){
    shell=setHtmlAttributes(shell,locale,record.info.route);
    shell=updateJsonLd(shell,locale,canonical);
   }else if(locale.id!==defaultLocale.id){
    // Locale guides are authored with the right lang, so the attribute check
    // would otherwise skip URL localization. English shell pages stay as authored.
    shell=updateJsonLd(shell,locale,canonical);
   }
   shell=ensureAsset(shell,record.rel,"assets/css/locale-menu.css","css");
   shell=ensureAsset(shell,record.rel,"data/locales.js","js");
   shell=ensureAsset(shell,record.rel,"data/site-config.js","js");
   shell=ensureAsset(shell,record.rel,"assets/js/analytics.js","js");
   shell=ensureAsset(shell,record.rel,"assets/js/adsense.js","js");
   shell=ensureAsset(shell,record.rel,"assets/js/site.js","js");
   shell=shell.replace(/<head>([\s\S]*?)<\/head>/i,(whole,body)=>`<head>${body.replace(/(?:\r?\n[ \t]*){3,}/g,"\n\n")}</head>`);
   shell=repairJsonLdHtml(shell);
   writeFileWithRetry(record.file,shell);
   continue;
  }
  if(record.info.route.startsWith("topics/")){
   html=ensureAsset(html,record.rel,"assets/css/topic-hub.css","css");
   html=versionExistingAsset(html,"assets/css/topic-hub.css");
   html=addBodyClass(html,"topic-hub-page");
  }
  html=removeInvalidVoidClosers(html);
  html=rewriteInternalAnchors(html,record.rel,record.info,groups);
  html=markEnglishOnlyAnchors(html,record.rel,record.info,groups);
  html=injectSiteShell(html,record.rel,record.info);
  html=injectToolReturnNavigation(html,record.rel,record.info);
  html=repairToolHeadCrumbs(html,record.info);
  html=replaceLanguageMenu(html,menuMarkup(record.info,group));
  if(record.info.route.startsWith("topics/"))html=ensureTopicBreadcrumb(html,record.info,locale);
  if(record.info.kind==="home"||record.info.kind==="toolsDirectory")html=prerenderToolGrid(html,record.info,locale);
  html=updateToolCountMarkers(html,locale);
  html=dedupeContinueWorkflow(html);
  html=ensureProgressRole(html);
  if(/-calculators\/$/.test(record.info.route))html=ensureAsset(html,record.rel,"assets/css/site.css","css");
  if(record.info.kind==="toolsDirectory")html=ensureToolDirectoryItemList(html,locale);
  html=normalizeBrandLogoAlt(html);
  html=removeHeadLinks(removeNelMeta(html));
  html=setHtmlAttributes(html,locale,record.info.route);
  html=setRobots(html,locale,record.info.route);
  const canonical=localeConfig.siteUrl+urlForRoute(record.info.route,locale);
  const available=publishedLocalesFor(record.info.route,group);
  const seo=[
   `<meta name="nel-framework" content="NetEngineerLab Config-Driven Multilingual V${localeConfig.version}">`,
   `<meta name="nel-locale" content="${escapeHtml(locale.id)}">`,
   `<meta name="nel-route" content="${escapeHtml(record.info.route)}">`,
   `<meta name="nel-available-locales" content="${escapeHtml(available.map(item=>item.id).join(","))}">`
  ];
  if(record.info.route!=="404.html"){
   seo.push(`<link rel="canonical" href="${escapeHtml(canonical)}">`);
   seo.push(...available.map(item=>`<link rel="alternate" hreflang="${escapeHtml(item.hreflang)}" href="${escapeHtml(localeConfig.siteUrl+urlForRoute(record.info.route,item))}">`));
   const pageDefault=xDefaultLocaleFor(record.info.route,group);
   if(pageDefault)seo.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtml(localeConfig.siteUrl+urlForRoute(record.info.route,pageDefault))}">`);
  }
  if(record.info.route!=="404.html")html=ensureOpenGraphMeta(html,canonical);
  if(record.info.route!=="404.html")html=ensureWebPageSchema(html,canonical,locale);
  html=html.replace(/<\/head>/i,seo.join("\n")+"\n</head>");
  html=updateJsonLd(html,locale,canonical);
  html=finishSeo(html,record,locale);
  if(!usesHomeBundle(html)){
   html=ensureAsset(html,record.rel,"assets/css/locale-menu.css","css");
   html=ensureAsset(html,record.rel,"assets/css/design-tokens.css","css");
  }
  // Every Tool Detail page must use the shared tool design system. Place it
  // after tool-local CSS but before site-shell.css, so tool geometry is
  // normalized while the shared Header/Footer shell keeps final precedence.
  if(record.info.kind==="tool")html=ensureAsset(html,record.rel,"assets/css/tool-design-system.css","css");
  if(!usesHomeBundle(html))html=ensureAsset(html,record.rel,"assets/css/site-shell.css","css");
  html=ensureAsset(html,record.rel,"data/locales.js","js");
  html=ensureAsset(html,record.rel,"data/site-config.js","js");
  html=ensureAsset(html,record.rel,"assets/js/analytics.js","js");
  html=ensureAsset(html,record.rel,"assets/js/adsense.js","js");
  if(record.info.kind==="home"||record.info.kind==="toolsDirectory")html=ensureAsset(html,record.rel,"data/tools-catalog.js","js");
  html=ensureAsset(html,record.rel,"assets/js/site.js","js");
  // Shared calculator scripts render English copy on Spanish pages; the
  // Spanish runtime translates that copy, so every es tool page needs it.
  const launchRuntime={es:"assets/js/es-launch-runtime.js",id:"assets/js/id-launch-runtime.js","pt-BR":"assets/js/pt-br-launch-runtime.js"};
  if(record.info.kind==="tool"&&launchRuntime[record.info.localeId])html=ensureAsset(html,record.rel,launchRuntime[record.info.localeId],"js");
  html=versionExistingAsset(html,"assets/css/home-mobile-layout.css");
  html=versionExistingAsset(html,"assets/css/home-v2.css");
  html=versionExistingAsset(html,"assets/css/guide.css");
  html=versionExistingAsset(html,"assets/css/tool-design-system.css");
  html=versionExistingAsset(html,"assets/js/tool-integration.js");
  html=versionExistingAsset(html,"assets/js/tool-shell-v1.9.9-04.js");
  if(record.info.kind==="tool"){
   html=require('./lib/tool-engine-asset-version').versionToolEngineScripts(html,record.file,siteRoot);
   const toolBase=`tools/${record.info.toolSlug}`;
   for(const localAsset of [`${toolBase}/css/style.css`,`${toolBase}/js/app.js`]){
    if(fs.existsSync(path.join(siteRoot,...localAsset.split("/"))))html=versionRelativeAsset(html,record.rel,localAsset);
   }
   for(const asset of sharedRuntimeAssets)html=versionExistingAsset(html,asset.sitePath);
   html=versionExistingAsset(html,"assets/css/result-workspace.css");
   html=versionExistingAsset(html,"assets/js/result-workspace.js");
   if(handoffTools.has(record.info.toolSlug)){
    html=ensureAsset(html,record.rel,"assets/css/tool-handoff.css","css");
    html=ensureAsset(html,record.rel,"assets/js/tool-handoff.js","js");
   }
   html=versionExistingAsset(html,"assets/css/tool-handoff.css");
   html=versionExistingAsset(html,"assets/js/tool-handoff.js");
   // UI Design System V1.0: the compliance layer must load after every
   // tool-specific stylesheet so legacy width/mobile rules cannot win.
   html=ensureAsset(html,record.rel,"assets/css/tool-layout.css","css");
   if(fieldOpsTools.has(record.info.toolSlug)){
    if(!/result-workspace\.css/.test(html))html=ensureAsset(html,record.rel,"assets/css/result-workspace.css","css");
    if(!/result-workspace\.js/.test(html))html=ensureBodyScript(html,record.rel,"assets/js/result-workspace.js");
    html=ensureAsset(html,record.rel,"assets/css/mobile-field-ops.css","css");
   }
  }
  html=updateManifestLink(html,record.rel,record.info,groups);
  html=html.replace(/<head>([\s\S]*?)<\/head>/i,(whole,body)=>`<head>${body.replace(/(?:\r?\n[ \t]*){3,}/g,"\n\n")}</head>`);
  if(hadToolMain&&!/<main\b/i.test(html))throw new Error(`${record.rel}: build transform removed the tool main; source was not overwritten`);
  html=repairJsonLdHtml(html);
  writeFileWithRetry(record.file,html,"utf8");
 }
 generateSitemap(groups);
 const cookieCssHref=`/assets/css/cookie-consent.css?v=${assetVersion("assets/css/cookie-consent.css")}`;
 const cookieJsSrc=`/assets/js/cookie-consent.js?v=${assetVersion("assets/js/cookie-consent.js")}`;
 let layoutRepairs=0;
 for(const file of walk(siteRoot)){
  if(!file.endsWith(".html"))continue;
  const rel=posix(path.relative(siteRoot,file));
  if(rel==="design"||rel.startsWith("design/"))continue;
  const before=fs.readFileSync(file,"utf8");
  const sibling=englishSibling(rel);
  const localeFolder=rel.split("/").find(part=>folderMap.has(part));
  let after=before;
  if(!identifyPage(rel)&&sibling&&localeFolder&&fs.existsSync(path.join(siteRoot,sibling)))after=repairLocaleCopyUrls(after,rel,sibling,folderMap.get(localeFolder));
  after=repairPageLayout(after,rel,{cookieCssHref,cookieJsSrc});
  after=versionExistingAsset(after,"assets/css/cookie-consent.css");
  after=versionExistingAsset(after,"assets/js/cookie-consent.js");
  // seo-engine.js is served from /assets/* with a one-day edge cache, so give
  // it a content hash like every other shared asset.
  after=versionExistingAsset(after,"assets/js/seo-engine.js");
  // Legacy HTML is still public, so its shared-asset query hashes have to
  // follow the same content digest as the current pages.
  for(const asset of sharedRuntimeAssets)after=versionExistingAsset(after,asset.sitePath);
  after=versionExistingAsset(after,"assets/css/result-workspace.css");
  after=versionExistingAsset(after,"assets/js/result-workspace.js");
  after=versionExistingAsset(after,"assets/css/mobile-field-ops.css");
  after=versionExistingAsset(after,"assets/css/tool-handoff.css");
  after=versionExistingAsset(after,"assets/js/tool-handoff.js");
  after=versionExistingAsset(after,"data/tools-catalog.js");
  if(after!==before){
   writeFileWithRetry(file,after,"utf8");
   layoutRepairs++;
  }
 }
 if(layoutRepairs)console.log(`Page layout repairs updated ${layoutRepairs} HTML files`);
 // Precached HTML must be final before the cache hash is computed. Layout
 // repair runs above; tool navigation rewrites graph links afterwards and
 // refreshes these cache names once those bytes are stable.
 // V3 is a real source transform, not a client-side skin. Run after layout
 // repair and before service-worker cache fingerprints see the final HTML.
 require('./migrate-tool-detail-v3').run();
 // After the tool-page transform so the official Auto ads snippet survives it
 // and is present on every locale page the multilingual build writes.
 injectAutoAds();
 generateManifests(groups);
 const report={
  version:localeConfig.version,
  activeLocales:activeLocales.map(item=>item.id),
  plannedLocales:localeConfig.locales.filter(item=>item.status!=="active").map(item=>item.id),
  routeGroups:groups.size,
  localizedPages:records.length,
  sitemapUrls:(fs.readFileSync(path.join(siteRoot,"sitemap.xml"),"utf8").match(/<loc>/g)||[]).length
 };
 writeFileWithRetry(path.join(packageRoot,"docs","MULTILINGUAL_BUILD_REPORT.json"),JSON.stringify(report,null,2)+"\n","utf8");
 console.log(JSON.stringify(report,null,2));
}
build();
