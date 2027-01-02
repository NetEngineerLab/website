#!/usr/bin/env node
"use strict";

const fs=require("fs");
const path=require("path");
const {walkSchema}=require("./schema-walk");

const root=path.resolve(__dirname,"..");
const site=path.join(root,"website");
const origin="https://netengineerlab.com";
const owner="NetEngineerLab Editorial";

const intentByTool=Object.freeze({
  "odf-odn-resource-planner":"planning",
  "fiber-loss":"calculation",
  "fiber-latency-calculator":"calculation",
  "chromatic-dispersion-calculator":"validation",
  "pmd-budget-calculator":"validation",
  "ethernet-serialization-delay-calculator":"calculation",
  "stp-path-cost-calculator":"calculation",
  "all-reduce-traffic-estimator":"planning",
  "optical-power-budget":"validation",
  "pon-splitter-loss":"planning",
  "onu-rx-power":"diagnosis",
  "pon-distance":"planning",
  "otdr-event":"diagnosis",
  "mtu-calculator":"calculation",
  "subnet-calculator":"planning",
  "bandwidth-calculator":"calculation",
  "48v-battery-runtime":"sizing",
  "ipv6-nat-planner":"planning",
  "wifi-coverage-capacity-planner":"planning",
  "poe-power-budget-calculator":"sizing",
  "sfp-qsfp-compatibility-calculator":"validation",
  "wireless-link-budget-calculator":"validation",
  "poe-voltage-drop-calculator":"calculation",
  "network-rack-power-cooling-calculator":"sizing",
  "vlan-ip-capacity-planner":"planning",
  "switch-uplink-oversubscription-calculator":"sizing",
  "dns-ttl-propagation-calculator":"planning",
  "acl-generator-validator":"validation",
  "network-change-planner-mop-generator":"planning",
  "pue-data-center-energy-efficiency":"calculation",
  "telecom-solar-battery-sizing-calculator":"sizing",
  "generator-fuel-runtime-calculator":"planning",
  "telecom-rectifier-dc-power-sizing":"sizing",
  "telecom-ac-dc-breaker-sizing":"sizing",
  "ups-capacity-battery-runtime-calculator":"sizing",
  "data-center-cooling-load-calculator":"sizing",
  "dc-plant-efficiency-load-sharing":"diagnosis",
  "data-center-airflow-containment-planner":"planning",
  "generator-ups-transfer-ride-through-planner":"planning",
  "transmission-ring-optimization-risk-analyzer":"planning",
  "olt-dual-uplink-transport-mse-planner":"planning",
  "data-center-network-convergence-fabric-capacity-planner":"planning",
  "network-risk-hidden-hazard-assessment-generator":"planning",
  "ospf-cost-calculator":"calculation",
  "network-capacity-forecast-planner":"planning",
  "engineering-report-batch-export-center":"planning",
  "route-summarization-calculator":"calculation",
  "itu-dwdm-grid-calculator":"calculation",
  "edfa-ase-osnr-estimator":"calculation",
  "ethernet-line-coding-calculator":"calculation",
  "tcp-mathis-throughput-estimator":"calculation",
  "mm1-queue-delay-calculator":"calculation",
  "path-availability-calculator":"calculation",
  "dc-feeder-voltage-drop-calculator":"calculation",
  "pathway-fill-calculator":"calculation",
  "copper-propagation-delay-calculator":"calculation",
  "shannon-capacity-calculator":"calculation",
  "ram-capacity-calculator":"planning",
  "memory-bandwidth-calculator":"calculation",
  "ram-latency-calculator":"calculation",
  "mts-to-mhz-calculator":"calculation",
  "ftth-cascade-splitter-topology-calculator":"planning",
  "raid-storage-capacity-calculator":"calculation",
  "server-hardware-planner":"planning",
  "kubernetes-memory-planner":"planning",
  "vm-memory-planner":"planning",
  "server-memory-planner":"planning",
  "memory-utilization-calculator":"calculation",
  "memory-cost-calculator":"calculation",
  "database-memory-planner":"planning",
  "memory-rank-configuration":"planning",
  "gpu-cluster-network-bandwidth":"calculation",
  "ai-training-fabric-capacity-planner":"planning",
  "vpc-cidr-planner":"planning",
  "multi-vpc-cidr-conflict-checker":"validation",
  "kubernetes-pod-cidr-planner":"planning",
  "kubernetes-service-cidr-planner":"planning",
  "netconf-rpc-builder":"planning",
  "restconf-request-builder":"planning",
  "server-vcpu-oversubscription-planner":"planning",
  "dwdm-channel-capacity-planner":"planning",
  "ethernet-ber-test-time-calculator":"calculation",
  "pon-port-user-bandwidth-calculator":"calculation",
  "ran-fronthaul-bandwidth-calculator":"calculation",
  "server-nic-port-bandwidth-planner":"planning",
  "interface-error-packet-loss-calculator":"calculation",
  "otn-link-capacity-planner":"planning",
  "yang-path-explorer":"planning",
  "olt-pon-port-capacity-planner":"planning",
  "isis-metric-calculator":"calculation",
  "satellite-propagation-delay-calculator":"calculation",
  "satellite-doppler-shift-calculator":"calculation",
  "qos-queue-bandwidth-allocator":"planning",
  "erlang-b-blocking-calculator":"calculation",
  "voip-delay-budget-calculator":"calculation",
  "nyquist-symbol-rate-calculator":"calculation",
  "itu-e-model-mos-calculator":"calculation",
  "rfc2697-srtcm-policer-calculator":"calculation",
  "roce-pfc-headroom-calculator":"planning",
  "ieee8023-pcs-lane-rate-calculator":"calculation",
  "ieee8023-oma-power-calculator":"calculation",
  "clos-leaf-spine-radix-calculator":"planning",
  "tia568-copper-channel-loss-calculator":"validation",
  "ieee8023-poe-class-power-calculator":"sizing",
  "pon-coexistence-wdm-budget-calculator":"planning",
  "optical-dbm-mw-return-loss-calculator":"calculation",
  "rf-fresnel-zone-fspl-calculator":"calculation",
  "5g-nr-link-budget-coverage-calculator":"planning",
  "5g-nr-throughput-calculator":"calculation",
  "optical-osnr-q-factor-ber-calculator":"calculation",
  "fiber-macrobend-loss-radius-calculator":"calculation",
  "microwave-rain-fade-availability-calculator":"planning",
  "antenna-downtilt-coverage-calculator":"planning",
  "5g-nr-arfcn-frequency-calculator":"calculation",
  "firewall-throughput-sizing-calculator":"sizing",
  "cloud-nat-port-capacity-calculator":"planning",
  "snmp-polling-capacity-calculator":"planning",
  "dhcp-scope-capacity-calculator":"planning",
  "wan-failover-capacity-planner":"planning",
  "server-storage-iops-planner":"planning",
  "mimo-throughput-estimator":"calculation",
  "netflow-ipfix-storage-calculator":"planning",
  "syslog-eps-storage-calculator":"planning",
  "lacp-member-failure-planner":"planning"
});
const intentLabels=Object.freeze({
  calculation:{en:"calculation",zh:"计算",es:"cálculo"},
  validation:{en:"validation",zh:"验证",es:"validación"},
  planning:{en:"planning",zh:"规划",es:"planificación"},
  diagnosis:{en:"diagnosis",zh:"故障诊断",es:"diagnóstico"},
  sizing:{en:"sizing and selection",zh:"选型",es:"dimensionamiento y selección"}
});

const read=file=>fs.readFileSync(file,"utf8");
const decode=value=>String(value||"")
  .replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'")
  .replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim();
const textContent=html=>decode(String(html||"")
  .replace(/<script\b[\s\S]*?<\/script>/gi," ")
  .replace(/<style\b[\s\S]*?<\/style>/gi," ")
  .replace(/<[^>]+>/g," "));
const attr=(tag,name)=>decode(tag?.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`,"i"))?.[1]);
const tags=(html,name)=>[...String(html||"").matchAll(new RegExp(`<${name}\\b[^>]*>`,"gi"))].map(match=>match[0]);

const stripShell=html=>String(html||"")
  .replace(/<header\b[\s\S]*?<\/header>/gi," ")
  .replace(/<footer\b[\s\S]*?<\/footer>/gi," ")
  .replace(/<nav\b[\s\S]*?<\/nav>/gi," ")
  .replace(/<(div|ol|ul)\b(?=[^>]*\bclass=["'](?:breadcrumbs?|[^"']+\sbreadcrumbs?)(?:\s[^"']*)?["'])[^>]*>[\s\S]*?<\/\1>/gi," ");

function parseReviewDate(text){
  const iso=text.match(/(?:last\s+(?:updated|reviewed)|updated\s+on|content\s+reviewed)\s*[:：]?\s*(\d{4}-\d{2}-\d{2})/i)?.[1];
  if(iso)return iso;
  const zh=text.match(/(?:最后更新|更新时间|复核日期|内容复核)\s*[:：]?\s*(\d{4})[年/-](\d{1,2})[月/-](\d{1,2})日?/);
  if(!zh)return null;
  return `${zh[1]}-${zh[2].padStart(2,"0")}-${zh[3].padStart(2,"0")}`;
}

function pageSignals(html,pageUrl=`${origin}/`,{includeInternalLinks=false}={}){
  const rawBody=html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1]||"";
  const body=stripShell(rawBody);
  const questions=[...body.matchAll(/<details\b[^>]*>[\s\S]*?<summary\b[^>]*>([\s\S]*?)<\/summary>[\s\S]*?<p\b[^>]*>([\s\S]*?)<\/p>[\s\S]*?<\/details>/gi)]
    .map(match=>textContent(match[1])).filter(Boolean);
  const currentUrl=new URL(pageUrl);
  const resolvedLinks=tags(body,"a").map(tag=>attr(tag,"href")).map(href=>{
    try{return new URL(href,currentUrl)}catch{return null}
  }).filter(url=>url&&/^https?:$/.test(url.protocol));
  const externalReferences=[...new Set(resolvedLinks.filter(url=>url.origin!==currentUrl.origin).map(url=>url.href))];
  const internalLinks=[...new Set(resolvedLinks
    .filter(url=>url.origin===currentUrl.origin&&url.pathname!==currentUrl.pathname)
    .map(url=>`${url.pathname}${url.search}${url.hash}`))];
  const headings=[...body.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/gi)].map(match=>textContent(match[1]));
  let faqSchema=false;
  for(const block of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){
    try{walkSchema(JSON.parse(block[1].trim()),node=>{if(node["@type"]==="FAQPage")faqSchema=true})}catch{}
  }
  const lastReviewedAt=parseReviewDate(textContent(body));
  return {
    visibleCharacters:textContent(body).length,
    sectionHeadings:headings.length,
    longTailQuestions:questions,
    faqCount:questions.length,
    faqSchema,
    externalReferences,
    externalReferenceCount:externalReferences.length,
    ...(includeInternalLinks?{internalLinks}:{}),
    internalLinkCount:internalLinks.length,
    lastReviewedAt,
    reviewMarker:Boolean(lastReviewedAt)
  };
}

function toolPageFile(localeConfig,locale,toolSlug,siteRoot=site){
  const template=localeConfig.directoryStrategy?.toolPage;
  if(!template||!template.includes("{toolSlug}")||!template.includes("{localeFolder}")){
    throw new Error("locales.json directoryStrategy.toolPage must contain {toolSlug} and {localeFolder}");
  }
  const route=template.replaceAll("{toolSlug}",toolSlug).replaceAll("{localeFolder}",locale.folder||"").replace(/\/{2,}/g,"/");
  const relative=route.replace(/^\/+|\/+$/g,"");
  const file=path.resolve(siteRoot,...relative.split("/").filter(Boolean),"index.html");
  const safeRoot=`${path.resolve(siteRoot)}${path.sep}`;
  if(!file.startsWith(safeRoot))throw new Error(`Configured tool route escapes website root: ${route}`);
  return {file,route:`/${relative}/`.replace(/\/{2,}/g,"/")};
}

function scoreCoverage(locales){
  const values=Object.values(locales);
  const minFaq=Math.min(...values.map(value=>value.faqCount));
  const minRefs=Math.min(...values.map(value=>value.externalReferenceCount));
  const minHeadings=Math.min(...values.map(value=>value.sectionHeadings));
  const minInternal=Math.min(...values.map(value=>value.internalLinkCount));
  const minChars=Math.min(...values.map(value=>value.visibleCharacters));
  const missingSchema=values.some(value=>!value.faqSchema);
  const missingReview=values.some(value=>!value.reviewMarker);
  const gaps=[];
  let score=0;
  if(minFaq<5){score+=(5-minFaq)*8;gaps.push(`${5-minFaq} FAQ(s) below the five-question target`)}
  if(missingSchema){score+=20;gaps.push("FAQPage missing in at least one locale")}
  if(minRefs<3){score+=(3-minRefs)*6;gaps.push(`${3-minRefs} authoritative reference(s) below the three-source target`)}
  if(minHeadings<4){score+=(4-minHeadings)*3;gaps.push("limited visible method/result/limitation structure")}
  if(minInternal<2){score+=(2-minInternal)*3;gaps.push("fewer than two contextual internal links")}
  if(minChars<1200){score+=Math.ceil((1200-minChars)/200)*3;gaps.push("thin visible explanatory content in at least one locale")}
  if(missingReview){score+=4;gaps.push("visible review/update marker missing")}
  const priority=score>=30?"high":score>=15?"medium":"maintain";
  return {score,priority,gaps};
}

function buildReport({catalog,localeConfig,readPage,generatedAt=new Date().toISOString(),includeInternalLinks=false}){
  const activeLocales=localeConfig.locales.filter(locale=>locale.status==="active");
  const tools=catalog.filter(tool=>tool.status==="active").map(tool=>{
    if(!intentByTool[tool.id])throw new Error(`Missing search intent for active tool: ${tool.id}`);
    const availableLocales=activeLocales.filter(locale=>{
      if(locale.id===localeConfig.defaultLocale)return true;
      const key=locale.catalogKey||locale.id;
      return Boolean(tool.translations?.[key]?.name||tool.translations?.[locale.id]?.name);
    });
    const locales=Object.fromEntries(availableLocales.map(locale=>{
      const location=toolPageFile(localeConfig,locale,tool.id);
      return [locale.id,pageSignals(readPage(location.file),`${localeConfig.siteUrl||origin}${location.route}`,{includeInternalLinks})];
    }));
    const coverage=scoreCoverage(locales);
    return {
      id:tool.id,
      catalogOrder:tool.order,
      category:tool.category,
      searchIntent:{id:intentByTool[tool.id],...intentLabels[intentByTool[tool.id]]},
      targetTopic:Object.fromEntries(availableLocales.map(locale=>{
        const translation=tool.translations[locale.catalogKey||locale.id]||tool.translations[locale.id];
        if(!translation?.name)throw new Error(`Missing ${locale.id} target topic for active tool: ${tool.id}`);
        return [locale.id,translation.name];
      })),
      contentOwner:owner,
      lastReviewedAt:Object.fromEntries(availableLocales.map(locale=>[locale.id,locales[locale.id].lastReviewedAt])),
      locales,
      ...coverage
    };
  }).sort((a,b)=>b.score-a.score||a.catalogOrder-b.catalogOrder);
  const counts=tools.reduce((result,tool)=>{result[tool.priority]++;return result},{high:0,medium:0,maintain:0});
  return {
    generatedAt,
    methodology:{
      scope:"Active localized tool pages configured by locales.json and tools-catalog.json; partial locale rollouts are supported",
      meaning:"Rule-based content-gap priority; not a ranking, traffic, or conversion forecast",
      thresholds:{faqQuestions:5,externalReferences:3,sectionHeadings:4,contextualInternalLinks:2,visibleCharactersPerLocale:1200},
      limitations:["No Search Console, analytics, backlink, search-volume, or live ranking data is used.","Source authority is counted as unique external references; editorial quality still requires human review.","lastReviewedAt remains null until a formal content review is recorded."]
    },
    summary:{activeTools:tools.length,localePages:tools.reduce((sum,tool)=>sum+Object.keys(tool.locales).length,0),priorityCounts:counts},
    nextBatch:tools.slice(0,5).map(tool=>tool.id),
    tools
  };
}

function main(){
  const localeConfig=JSON.parse(read(path.join(site,"data","locales.json")));
  const catalog=JSON.parse(read(path.join(site,"data","tools-catalog.json")));
  const report=buildReport({catalog,localeConfig,readPage:read});
  const output=path.join(root,"docs","SEO_GEO_COVERAGE_REPORT.json");
  fs.writeFileSync(output,JSON.stringify(report,null,2)+"\n");
  console.log(JSON.stringify({output:path.relative(root,output),...report.summary,nextBatch:report.nextBatch},null,2));
}

if(require.main===module)main();
module.exports={buildReport,pageSignals,parseReviewDate,scoreCoverage,toolPageFile,intentByTool,intentLabels,owner};
