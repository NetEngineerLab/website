function initNetEngineerLabSite(){
 const config=window.NEL_I18N||{locales:[{id:"en",folder:"",catalogKey:"en",htmlLang:"en",status:"active",ui:{openTool:"Open tool",planned:"In development"}}],defaultLocale:"en",fallbackLocale:"en"};
 const locales=config.locales||[];
 const metaLocale=document.querySelector('meta[name="nel-locale"]')?.content;
 const htmlLang=(document.documentElement.lang||"").toLowerCase();
 const locale=locales.find(item=>item.id===metaLocale)
  ||locales.find(item=>htmlLang===String(item.htmlLang||"").toLowerCase())
  ||locales.find(item=>htmlLang.startsWith(String(item.htmlLang||"").toLowerCase().split("-")[0]))
  ||locales.find(item=>item.id===config.defaultLocale)
  ||locales[0];
 const fallback=locales.find(item=>item.id===config.fallbackLocale)||locales[0]||locale;
 const ui=Object.assign({openTool:"Open tool",planned:"In development"},fallback?.ui||{},locale?.ui||{});
 const catalogKey=locale?.catalogKey||locale?.id||"en";
 const fallbackKey=fallback?.catalogKey||fallback?.id||"en";
 const tools=(window.NEL_TOOLS||[]).slice().sort((a,b)=>a.order-b.order);
 const activeCount=tools.filter(tool=>tool.status==="active").length;
 if(activeCount>0)document.querySelectorAll("[data-tool-count]").forEach(node=>{node.textContent=String(activeCount)});
 const normalizedPath=location.pathname.replace(/\/+$/,"/");
 const folderPattern=locales.filter(item=>item.folder).map(item=>item.folder.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|");
 const isToolsDirectory=new RegExp(`/tools/(?:${folderPattern?`(?:${folderPattern})/`:""})?$`).test(normalizedPath);
 const directoryTools=tools.filter(tool=>locale?.id===config.defaultLocale||Boolean(tool.translations?.[catalogKey]||tool.translations?.[locale?.id]));
 const localizedActive=directoryTools.filter(tool=>tool.status==="active").length;
 if(localizedActive>0)document.querySelectorAll("[data-localized-tool-count]").forEach(node=>{node.textContent=String(localizedActive)});
 if(isToolsDirectory)document.querySelectorAll("[data-tool-count]").forEach(node=>{node.textContent=String(directoryTools.filter(tool=>tool.status==="active").length)});
 function copyFor(tool){
  const translations=tool.translations||{};
  return translations[catalogKey]||translations[locale?.id]||translations[fallbackKey]||translations.en||tool[catalogKey]||tool.en||{};
 }
 function toolUrl(toolId){
  if(!locale?.folder)return isToolsDirectory?`${toolId}/`:`tools/${toolId}/`;
  return isToolsDirectory?`../${toolId}/${locale.folder}/`:`../tools/${toolId}/${locale.folder}/`;
 }
 document.querySelectorAll("[data-tool-grid]").forEach(grid=>{
  const mode=grid.dataset.mode||"all";
  const items=tools.filter(tool=>!isToolsDirectory||locale?.id===config.defaultLocale||Boolean(tool.translations?.[catalogKey]||tool.translations?.[locale?.id])).filter(tool=>mode==="active"?tool.status==="active":mode==="planned"?tool.status==="planned":true);
  grid.innerHTML=items.map(tool=>{
   const copy=copyFor(tool);
   const active=tool.status==="active";
   const tags=(copy.tags||[]).map(tag=>`<span>${String(tag)}</span>`).join("");
   return `<article class="tool-card ${active?"":"planned"}" data-category="${tool.category}">
    <div class="tool-icon">${tool.icon}</div><h3>${copy.name||tool.id}</h3><p>${copy.description||""}</p>
    <div class="tool-tags">${tags}</div>
    ${active?`<a class="open" href="${toolUrl(tool.id)}">${ui.openTool}</a>`:`<div class="status">${ui.planned}</div>`}
   </article>`;
  }).join("");
 });
 const filterButtons=[...document.querySelectorAll("[data-filter]")];
 const TOOLS_PAGE_SIZE=12;
 let toolsRevealLimit=TOOLS_PAGE_SIZE;
 const moreCopy=({
  en:{more:"Show more",remaining:"{shown} of {total} · {n} more"},
  zh:{more:"更多",remaining:"已显示 {shown}/{total} · 还有 {n} 个"},
  es:{more:"Ver más",remaining:"{shown} de {total} · {n} más"},
  id:{more:"Tampilkan lebih banyak",remaining:"{shown} dari {total} · {n} lagi"},
  "pt-BR":{more:"Mostrar mais",remaining:"{shown} de {total} · mais {n}"}
 })[locale?.id]||{more:"Show more",remaining:"{shown} of {total} · {n} more"};
 function ensureToolsShowMore(){
  if(!isToolsDirectory)return null;
  const grid=document.querySelector("[data-tool-grid], .tool-grid");
  if(!grid)return null;
  let wrap=document.querySelector("[data-tools-show-more-wrap]");
  if(!wrap){
   wrap=document.createElement("div");
   wrap.className="tools-show-more-wrap";
   wrap.setAttribute("data-tools-show-more-wrap","");
   const btn=document.createElement("button");
   btn.type="button";
   btn.className="tools-show-more";
   btn.setAttribute("data-tools-show-more","");
   btn.textContent=moreCopy.more;
   const meta=document.createElement("span");
   meta.className="tools-show-more-meta";
   meta.setAttribute("data-tools-show-more-meta","");
   wrap.appendChild(btn);
   wrap.appendChild(meta);
   grid.insertAdjacentElement("afterend",wrap);
   btn.addEventListener("click",()=>{
    toolsRevealLimit+=TOOLS_PAGE_SIZE;
    const selected=filterButtons.find(b=>b.classList.contains("active"))?.dataset.filter||"all";
    applyFilter(selected,{updateUrl:false,resetPage:false});
   });
  }
  return wrap;
 }
 function syncToolsShowMore(matchCount){
  if(!isToolsDirectory)return;
  const wrap=ensureToolsShowMore();
  if(!wrap)return;
  const btn=wrap.querySelector("[data-tools-show-more]");
  const meta=wrap.querySelector("[data-tools-show-more-meta]");
  const remaining=Math.max(0,matchCount-toolsRevealLimit);
  const shown=Math.min(matchCount,toolsRevealLimit);
  const needMore=remaining>0;
  wrap.hidden=!needMore;
  if(btn){
   btn.hidden=!needMore;
   btn.textContent=moreCopy.more;
   btn.disabled=!needMore;
  }
  if(meta){
   meta.hidden=!needMore;
   meta.textContent=needMore
    ? moreCopy.remaining.replace("{n}",String(remaining)).replace("{shown}",String(shown)).replace("{total}",String(matchCount))
    : "";
  }
 }
 const validFilters=new Set(["all",...tools.map(tool=>tool.category)]);
 function updateCategoryCounts(){
  const counts=(isToolsDirectory?directoryTools:tools).reduce((map,tool)=>{map[tool.category]=(map[tool.category]||0)+1;return map},{});
  document.querySelectorAll("[data-category-count]").forEach(node=>{
   const category=node.dataset.categoryCount;
   node.textContent=String(category==="all"?(isToolsDirectory?directoryTools.length:tools.length):(counts[category]||0));
  });
 }
 function applyFilter(category,{updateUrl=true,resetPage=true}={}){
  const selected=validFilters.has(category)?category:"all";
  if(isToolsDirectory&&resetPage)toolsRevealLimit=TOOLS_PAGE_SIZE;
  filterButtons.forEach(button=>{
   const active=button.dataset.filter===selected;
   button.classList.toggle("active",active);
   button.setAttribute("aria-pressed",String(active));
  });
  let matchCount=0;
  const revealCap=isToolsDirectory?toolsRevealLimit:Number.POSITIVE_INFINITY;
  document.querySelectorAll(".tool-card[data-category]").forEach(card=>{
   const match=selected==="all"||card.dataset.category===selected;
   if(!match){
    card.hidden=true;
    return;
   }
   matchCount++;
   card.hidden=matchCount>revealCap;
  });
  const status=document.querySelector("[data-filter-status]");
  if(status){
   const label=filterButtons.find(button=>button.dataset.filter===selected)?.dataset.filterLabel||selected;
   const template=(matchCount===1&&status.dataset.templateOne)||status.dataset.template;
   status.textContent=template?.replace("{count}",String(matchCount)).replace("{category}",label)||`${matchCount} tools`;
  }
  syncToolsShowMore(matchCount);
  if(updateUrl&&isToolsDirectory){
   const url=new URL(location.href);
   if(selected==="all")url.searchParams.delete("category");else url.searchParams.set("category",selected);
   history.replaceState(null,"",url.pathname+url.search+url.hash);
  }
 }
 filterButtons.forEach(button=>button.addEventListener("click",()=>applyFilter(button.dataset.filter)));
 document.querySelectorAll("[data-category-link]").forEach(link=>{
  const category=link.dataset.categoryLink;
  if(!validFilters.has(category))link.setAttribute("aria-disabled","true");
 });
 updateCategoryCounts();
 if(isToolsDirectory){
  const requested=new URLSearchParams(location.search).get("category")||location.hash.replace(/^#category-/,"");
  applyFilter(requested||"all",{updateUrl:false});
 }
 document.querySelectorAll("[data-language-menu]").forEach(menu=>{
  const trigger=menu.querySelector(".language-trigger");
  const options=menu.querySelector(".language-options");
  if(!trigger||!options)return;
  const close=()=>{menu.dataset.open="false";trigger.setAttribute("aria-expanded","false");options.hidden=true};
  const open=()=>{menu.dataset.open="true";trigger.setAttribute("aria-expanded","true");options.hidden=false};
  trigger.addEventListener("click",event=>{event.stopPropagation();menu.dataset.open==="true"?close():open()});
  options.addEventListener("click",event=>event.stopPropagation());
  document.addEventListener("click",close);
  document.addEventListener("keydown",event=>{if(event.key==="Escape"){close();trigger.focus()}});
 });
 document.querySelectorAll(".site-shell-header").forEach(header=>{
  const toggle=header.querySelector(".site-shell-menu-toggle");
  const nav=header.querySelector(".site-shell-nav");
  if(!toggle||!nav)return;
  const close=()=>{header.dataset.navOpen="false";toggle.setAttribute("aria-expanded","false")};
  const open=()=>{header.dataset.navOpen="true";toggle.setAttribute("aria-expanded","true")};
  toggle.addEventListener("click",event=>{event.stopPropagation();header.dataset.navOpen==="true"?close():open()});
  nav.addEventListener("click",event=>event.stopPropagation());
  document.addEventListener("click",close);
  document.addEventListener("keydown",event=>{if(event.key==="Escape"){close();toggle.focus()}});
  matchMedia("(min-width: 801px)").addEventListener?.("change",event=>{if(event.matches)close()});
 });
 let generatedControlId=0;
 function ensureControlLabels(scope=document){
  if(!scope||typeof scope.querySelectorAll!=="function")return;
  scope.querySelectorAll("input,select,textarea").forEach(control=>{
   if(control.labels?.length||control.hasAttribute("aria-label")||control.hasAttribute("aria-labelledby"))return;
   const label=control.closest(".field")?.querySelector("label");
   if(label){
    if(!control.id)control.id=`nel-control-${++generatedControlId}`;
    label.htmlFor=control.id;
    return;
   }
   const rawName=control.getAttribute("placeholder")||control.name||control.id||`${control.tagName.toLowerCase()} ${++generatedControlId}`;
   control.setAttribute("aria-label",rawName.replace(/[-_]+/g," ").replace(/([a-z])([A-Z])/g,"$1 $2").trim());
  });
 }
 ensureControlLabels();
 new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{
  if(node.nodeType===Node.ELEMENT_NODE){const target=node.matches?.("input,select,textarea")?node.parentElement:node;if(target)ensureControlLabels(target);}
 }))).observe(document.body,{childList:true,subtree:true});
 document.documentElement.dataset.nelLocale=locale?.id||"en";
 document.documentElement.dataset.nelI18nVersion=config.version||"";
 mountMobileResultJump();
}

function mountMobileResultJump(){
 const page=document.body;
 if(!page||!page.classList.contains("nel-tool-v3")||page.querySelector(".nel-result-jump"))return;
 const result=page.querySelector("#result, .result-panel, .nel-tool-result");
 const calculator=page.querySelector("#calculator");
 if(!result||!calculator)return;
 if(!result.id)result.id="nel-result";
 const lang=(document.documentElement.lang||page.dataset.nelLocale||"").toLowerCase();
 const copy=lang.startsWith("zh")?["去计算","查看结果"]:lang.startsWith("es")?["Ir al cálculo","Ver resultado"]:lang.startsWith("id")?["Kalkulator","Lihat hasil"]:lang.startsWith("pt")?["Calculadora","Ver resultado"]:["Calculator","See result"];
 const bar=document.createElement("nav");
 bar.className="nel-result-jump";
 bar.setAttribute("aria-label",copy[1]);
 const calcLink=document.createElement("a");
 calcLink.href="#"+calculator.id;
 calcLink.textContent=copy[0];
 const resultLink=document.createElement("a");
 resultLink.href="#"+result.id;
 resultLink.className="nel-result-jump-go";
 resultLink.textContent=copy[1];
 bar.append(calcLink,resultLink);
 page.append(bar);
 page.classList.add("has-result-jump");
 if("IntersectionObserver" in window){
  const watch=new IntersectionObserver(entries=>{
   bar.classList.toggle("is-hidden",entries.some(entry=>entry.isIntersecting));
  },{threshold:0});
  watch.observe(result);
 }
}

// The catalog is intentionally loaded after this shared script on directory
// pages. Start only when the catalog is actually available. This also recovers
// from browsers that previously cached an older site.js which initialized too
// early and replaced the server-rendered counts with zero.
let nelSiteStarted=false;
function startNetEngineerLabSite(){
 const catalog=[...document.scripts].find(script=>String(script.src||"").includes("/data/tools-catalog.js"));
 const start=()=>{
  if(nelSiteStarted)return;
  if(catalog&&(!Array.isArray(window.NEL_TOOLS)||window.NEL_TOOLS.length===0))return;
  nelSiteStarted=true;
  initNetEngineerLabSite();
 };
 if(Array.isArray(window.NEL_TOOLS)&&window.NEL_TOOLS.length>0){
  start();
  return;
 }
 if(catalog)catalog.addEventListener("load",start,{once:true});
 window.addEventListener("nel:tools-ready",start,{once:true});
 if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",start,{once:true});
 }else{
  start();
 }
 setTimeout(start,250);
}
startNetEngineerLabSite();
