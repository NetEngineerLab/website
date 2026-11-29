const $=id=>document.getElementById(id);
const LANG=document.documentElement.lang.toLowerCase().startsWith("zh")?"zh":(document.documentElement.lang.toLowerCase().startsWith("es")?"es":(document.documentElement.lang.toLowerCase().startsWith("id")?"id":(document.documentElement.lang.toLowerCase().startsWith("pt")?"pt":"en")));
const LIB=window.NEL_MTU_LIBRARY;
const ENGINE=window.MTUEngine;
let layers=[];
let sequence=0;
let last=null;

const T={
 zh:{
  healthy:"✓ 配置可用",warning:"⚠ 需要复核",failed:"✕ 存在分片风险",
  layer:"封装层",bytes:"单层字节",count:"数量",total:"合计",remove:"删除",
  copied:"结果已复制",saved:"记录已保存",csv:"CSV已导出",empty:"暂无保存记录。",
  clearHistory:"确定清空全部历史记录吗？",
  warnings:{
   headers_exceed_mtu:"有效MTU无法容纳当前协议头。",
   desired_exceeds_effective:"目标内层MTU高于当前有效MTU，可能分片或丢包。",
   ipv6_below_1280:"有效IPv6 MTU低于1280字节，应核对链路和隧道设计。",
   ipv4_below_576:"有效IPv4 MTU低于576字节，兼容性风险较高。",
   low_headroom:"目标MTU距离有效上限不足40字节，建议预留余量。",
   plain_path:"当前未配置额外封装。"
  }
 },
 en:{
  healthy:"✓ Configuration passes",warning:"⚠ Review required",failed:"✕ Fragmentation risk",
  layer:"Encapsulation layer",bytes:"Bytes per layer",count:"Count",total:"Total",remove:"Remove",
  copied:"Result copied",saved:"Record saved",csv:"CSV exported",empty:"No saved records.",
  clearHistory:"Clear all saved history?",
  warnings:{
   headers_exceed_mtu:"The effective MTU cannot carry the configured protocol headers.",
   desired_exceeds_effective:"The target inner MTU exceeds the effective MTU and may fragment or drop.",
   ipv6_below_1280:"The effective IPv6 MTU is below 1280 bytes; review the tunnel and path design.",
   ipv4_below_576:"The effective IPv4 MTU is below 576 bytes and has elevated compatibility risk.",
   low_headroom:"The target MTU is within 40 bytes of the effective limit; retain more headroom.",
   plain_path:"No additional encapsulation is configured."
  }
 }
};
T.es={healthy:"✓ Configuración válida",warning:"⚠ Revisar",failed:"✕ Riesgo de fragmentación",layer:"Capa de encapsulación",bytes:"Bytes por capa",count:"Cantidad",total:"Total",remove:"Eliminar",copied:"Resultado copiado",saved:"Registro guardado",csv:"CSV exportado",empty:"No hay registros guardados.",clearHistory:"¿Borrar todo el historial guardado?",warnings:{headers_exceed_mtu:"La MTU efectiva no admite las cabeceras configuradas.",desired_exceeds_effective:"La MTU interna objetivo supera la MTU efectiva y puede fragmentarse o descartarse.",ipv6_below_1280:"La MTU IPv6 efectiva es inferior a 1280 bytes; revisa el diseño.",ipv4_below_576:"La MTU IPv4 efectiva es inferior a 576 bytes.",low_headroom:"La MTU objetivo está a menos de 40 bytes del límite efectivo.",plain_path:"No se ha configurado encapsulación adicional."}};
T.id={healthy:"✓ Konfigurasi lolos",warning:"⚠ Perlu ditinjau",failed:"✕ Risiko fragmentasi",layer:"Lapisan enkapsulasi",bytes:"Byte per lapisan",count:"Jumlah",total:"Total",remove:"Hapus",copied:"Hasil disalin",saved:"Catatan disimpan",csv:"CSV diekspor",empty:"Belum ada catatan tersimpan.",clearHistory:"Hapus semua riwayat tersimpan?",warnings:{headers_exceed_mtu:"MTU efektif tidak dapat memuat header protokol yang diatur.",desired_exceeds_effective:"MTU dalam yang dituju melebihi MTU efektif dan dapat terfragmentasi atau dibuang.",ipv6_below_1280:"MTU IPv6 efektif di bawah 1280 byte; tinjau desain terowongan dan jalur.",ipv4_below_576:"MTU IPv4 efektif di bawah 576 byte dan risiko kompatibilitasnya lebih tinggi.",low_headroom:"MTU target berada dalam 40 byte dari batas efektif; sisakan cadangan lebih besar.",plain_path:"Tidak ada enkapsulasi tambahan yang diatur."}};
T.pt={healthy:"✓ Configuração aceita",warning:"⚠ Revisão necessária",failed:"✕ Risco de fragmentação",layer:"Camada de encapsulamento",bytes:"Bytes por camada",count:"Quantidade",total:"Total",remove:"Remover",copied:"Resultado copiado",saved:"Registro salvo",csv:"CSV exportado",empty:"Não há registros salvos.",clearHistory:"Limpar todo o histórico salvo?",warnings:{headers_exceed_mtu:"A MTU efetiva não comporta os cabeçalhos de protocolo configurados.",desired_exceeds_effective:"A MTU interna alvo excede a MTU efetiva e pode fragmentar ou descartar.",ipv6_below_1280:"A MTU IPv6 efetiva está abaixo de 1280 bytes; revise o túnel e o caminho.",ipv4_below_576:"A MTU IPv4 efetiva está abaixo de 576 bytes e o risco de compatibilidade é maior.",low_headroom:"A MTU alvo está a menos de 40 bytes do limite efetivo; deixe mais folga.",plain_path:"Nenhum encapsulamento adicional está configurado."}};

const DEFAULT_PROJECT=LANG==="es"?"Sin título":LANG==="id"?"Tanpa judul":LANG==="pt"?"Sem título":"Untitled"; function esc(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function num(id){return Number.parseFloat($(id).value)}
const ES_LAYERS={pppoe:"Cabecera de sesión PPPoE + campo de protocolo PPP",mpls:"Etiqueta MPLS individual",ipip4:"Cabecera IPv4 exterior IP-in-IP",ipip6:"Cabecera IPv6 exterior IP-in-IP",gre4:"IPv4 exterior + GRE básico",gre4key:"IPv4 exterior + clave GRE",gre4keyseq:"IPv4 exterior + clave GRE + secuencia",gre6:"IPv6 exterior + GRE básico",vxlan4:"IPv4 exterior + UDP + VXLAN + Ethernet interior",vxlan6:"IPv6 exterior + UDP + VXLAN + Ethernet interior",esp4:"Estimación IPv4 ESP AES-GCM",esp4natt:"Estimación IPv4 ESP AES-GCM + NAT-T",esp6:"Estimación IPv6 ESP AES-GCM",esp6natt:"Estimación IPv6 ESP AES-GCM + NAT-T",wireguard4:"Sobrecarga de transporte IPv4 + UDP + WireGuard",wireguard6:"Sobrecarga de transporte IPv6 + UDP + WireGuard",custom:"Sobrecarga personalizada"};
function layerLabel(id){return LANG==="es"?(ES_LAYERS[id]||id):(LIB.layers[id]?.[LANG]||id)}
function temp(button,message){const old=button.innerHTML;button.textContent=message;setTimeout(()=>button.innerHTML=old,1300)}

function addLayer(type="custom",count=1,bytes=null){
 sequence+=1;
 const standard=LIB.layers[type]||LIB.layers.custom;
 layers.push({id:sequence,type,count,bytes:bytes===null?standard.bytes:bytes});
 renderLayers();calculate();
}
function removeLayer(id){
 layers=layers.filter(layer=>layer.id!==id);
 renderLayers();calculate();
}
function syncLayers(){
 layers=layers.map(layer=>({
  ...layer,
  type:$(`layer-type-${layer.id}`)?.value||layer.type,
  bytes:Number.parseFloat($(`layer-bytes-${layer.id}`)?.value)||0,
  count:Math.max(0,Math.floor(Number.parseFloat($(`layer-count-${layer.id}`)?.value)||0))
 }));
}
function typeOptions(selected){
 return Object.entries(LIB.layers).map(([id,item])=>`<option value="${id}" ${id===selected?"selected":""}>${esc(item[LANG])}</option>`).join("");
}
function renderLayers(){
 const body=$("layerBody");
 if(!layers.length){
  body.innerHTML=`<tr><td colspan="5" class="empty-row">${LANG==="zh"?"未添加额外封装层。":(LANG==="es"?"No hay capas de encapsulación adicionales.":(LANG==="id"?"Belum ada lapisan enkapsulasi tambahan.":(LANG==="pt"?"Não há camadas de encapsulamento adicionais.":"No additional encapsulation layers.")))}</td></tr>`;
  return;
 }
 body.innerHTML=layers.map(layer=>`<tr>
  <td><select id="layer-type-${layer.id}" aria-label="${T[LANG].layer}">${typeOptions(layer.type)}</select><small>${esc(LIB.layers[layer.type]?.source||"")}</small></td>
  <td><input id="layer-bytes-${layer.id}" type="number" min="0" step="1" value="${layer.bytes}" aria-label="${T[LANG].bytes}"></td>
  <td><input id="layer-count-${layer.id}" type="number" min="0" step="1" value="${layer.count}" aria-label="${T[LANG].count}"></td>
  <td><strong>${layer.bytes*layer.count}</strong> B</td>
  <td><button class="delete-layer btn btn-ghost btn-sm" data-delete="${layer.id}" aria-label="${T[LANG].remove}">×</button></td>
 </tr>`).join("");
 body.querySelectorAll("select").forEach(select=>select.addEventListener("change",()=>{
  const id=Number(select.id.split("-").at(-1));
  const layer=layers.find(item=>item.id===id);
  if(layer){
   layer.type=select.value;
   layer.bytes=LIB.layers[select.value]?.bytes||0;
  }
  renderLayers();calculate();
 }));
 body.querySelectorAll("input").forEach(input=>input.addEventListener("input",()=>{
  syncLayers();renderLayerTotalsOnly();clearTimeout(window.__mtu);window.__mtu=setTimeout(calculate,120);
 }));
 body.querySelectorAll("[data-delete]").forEach(button=>button.addEventListener("click",()=>removeLayer(Number(button.dataset.delete))));
}
function renderLayerTotalsOnly(){
 layers.forEach(layer=>{
  const row=$(`layer-type-${layer.id}`)?.closest("tr");
  if(row)row.children[3].innerHTML=`<strong>${layer.bytes*layer.count}</strong> B`;
 });
}
function loadPreset(){
 const preset=LIB.presets[$("preset").value];
 if(!preset)return;
 $("underlayMtu").value=preset.underlayMtu;
 $("desiredInnerMtu").value=preset.desiredInnerMtu;
 $("innerIp").value=preset.innerIp;
 layers=[];sequence=0;
 preset.layers.forEach(([type,count])=>{sequence+=1;layers.push({id:sequence,type,count,bytes:LIB.layers[type].bytes})});
 renderLayers();calculate();
}
function inputModel(){
 syncLayers();
 return {
  underlayMtu:num("underlayMtu"),
  desiredInnerMtu:num("desiredInnerMtu"),
  outerVlanTags:num("outerVlanTags"),
  strictVlan:$("vlanMode").value==="strict",
  innerIp:$("innerIp").value,
  ipExtraBytes:num("ipExtraBytes"),
  tcpOptionsBytes:num("tcpOptionsBytes"),
  layers:layers.map(layer=>({
   type:layer.type,label:layerLabel(layer.type),bytes:layer.bytes,count:layer.count
  }))
 };
}
function calculate(){
 try {

 last=ENGINE.calculate(inputModel());
 renderResult(last);
 if(typeof window.nelTrack==="function"){
  window.nelTrack("mtu_mss_calculate",{
   status:last.status,
   effective_mtu:last.effectiveInnerMtu,
   overhead:last.totalLayerOverhead,
   mss:last.advertisedMss
  });
 }

 } finally { window.NELToolInputController?.sync?.(); }
}
function setText(id,value){$(id).textContent=value}
function renderResult(r){
 setText("effectiveMtu",r.effectiveInnerMtu);
 setText("totalOverhead",r.totalLayerOverhead);
 setText("recommendedMss",r.advertisedMss);
 setText("actualTcpPayload",r.actualTcpData);
 setText("udpPayload",r.udpPayload);
 setText("icmpPayload",r.icmpPayload);
 setText("requiredUnderlay",r.requiredBaseMtu);
 setText("outerPacketLimit",r.outerPacketLimit);
 setText("headroom",r.headroomBytes);
 setText("fragmentationBytes",r.fragmentationBytes);
 setText("currentFrame",r.currentWireFrameBytes);
 setText("requiredFrame",r.requiredWireFrameBytes);
 setText("overheadPercent",r.overheadPercent.toFixed(2));
 setText("ipHeader",r.ipFixed+r.ipExtra);
 setText("tcpHeader",r.tcpFixed+r.tcpOptions);
 setText("windowsPing",r.commands.windows);
 setText("linuxPing",r.commands.linux);

 const card=$("summaryCard");
 card.className=`summary-card ${r.status}`;
 $("statusBadge").className=`status-badge status ${{healthy:"st-pass",warning:"st-marginal",failed:"st-fail",invalid:"st-fail"}[r.status]} ${r.status}`;
 $("statusBadge").textContent=T[LANG][r.status];

 const used=Math.max(0,Math.min(100,(r.totalLayerOverhead/Math.max(1,r.underlayMtu))*100));
 $("overheadBar").style.width=used+"%";
 $("mtuBar").style.width=Math.max(0,Math.min(100,r.effectiveInnerMtu/Math.max(1,r.underlayMtu)*100))+"%";

 $("warningList").innerHTML=r.warnings.map(code=>`<li>${esc(T[LANG].warnings[code]||code)}</li>`).join("");
 if(!r.warnings.length)$("warningList").innerHTML=`<li>${LANG==="zh"?"当前参数未发现明显风险。":(LANG==="es"?"No se detectó riesgo material con las entradas actuales.":(LANG==="id"?"Tidak ada risiko berarti pada masukan saat ini.":(LANG==="pt"?"Não há risco relevante nas entradas atuais.":"No material risk was found with the current inputs.")))}</li>`;

 $("breakdownBody").innerHTML=[
  [LANG==="zh"?"基础Underlay MTU":(LANG==="es"?"MTU base subyacente":(LANG==="id"?"MTU dasar underlay":(LANG==="pt"?"MTU base do underlay":"Base underlay MTU"))),r.underlayMtu],
  [LANG==="zh"?"严格VLAN扣减":(LANG==="es"?"Deducción VLAN estricta":(LANG==="id"?"Pengurangan VLAN ketat":(LANG==="pt"?"Dedução VLAN rígida":"Strict VLAN deduction"))),r.strictVlan?r.vlanBytes:0],
  ...r.layers.map(layer=>[`${esc(layer.label)} × ${layer.count}`,layer.bytes*layer.count]),
  [LANG==="zh"?"总封装开销":(LANG==="es"?"Sobrecarga total de encapsulación":(LANG==="id"?"Total overhead enkapsulasi":(LANG==="pt"?"Sobrecarga total de encapsulamento":"Total encapsulation overhead"))),r.totalLayerOverhead],
  [LANG==="zh"?"有效内层MTU":(LANG==="es"?"MTU interna efectiva":(LANG==="id"?"MTU dalam efektif":(LANG==="pt"?"MTU interna efetiva":"Effective inner MTU"))),r.effectiveInnerMtu]
 ].map(([name,bytes],index)=>`<tr class="${index>=r.layers.length+2?"total-row":""}"><td>${name}</td><td>${bytes} B</td></tr>`).join("");

 renderStack(r);
}
function renderStack(r){
 const items=[
  {name:LANG==="zh"?"物理链路":(LANG==="es"?"Enlace físico":(LANG==="id"?"Tautan fisik":(LANG==="pt"?"Link físico":"Physical link"))),bytes:r.underlayMtu},
  ...(r.strictVlan&&r.vlanBytes?[{name:`VLAN × ${r.outerVlanTags}`,bytes:r.vlanBytes}]:[]),
  ...r.layers.map(layer=>({name:layer.label,bytes:layer.bytes*layer.count})),
  {name:LANG==="zh"?"有效内层IP":(LANG==="es"?"IP interna efectiva":(LANG==="id"?"IP dalam efektif":(LANG==="pt"?"IP interno efetivo":"Effective inner IP"))),bytes:r.effectiveInnerMtu}
 ];
 $("stackDiagram").innerHTML=items.map((item,index)=>`<div class="stack-item ${index===items.length-1?"inner":""}"><strong>${esc(item.name)}</strong><span>${item.bytes} B</span></div>`).join('<span class="stack-arrow">→</span>');
}
function resetAll(){
 $("preset").value="plain";$("projectName").value=LANG==="id"?"Desain MTU dan MSS":(LANG==="pt"?"Projeto de MTU e MSS":"MTU and MSS Design");
 $("underlayMtu").value=1500;$("desiredInnerMtu").value=1500;$("outerVlanTags").value=0;$("vlanMode").value="expand";
 $("innerIp").value="ipv4";$("ipExtraBytes").value=0;$("tcpOptionsBytes").value=0;
 layers=[];sequence=0;renderLayers();calculate();
}
function reportText(){
 if(!last)calculate();
 return [
  "NetEngineerLab - MTU & MSS Calculator",
  `${LANG==="zh"?"工程":(LANG==="es"?"Proyecto":(LANG==="id"?"Proyek":(LANG==="pt"?"Projeto":"Project")))}: ${$("projectName").value.trim()||DEFAULT_PROJECT}`,
  `${LANG==="zh"?"基础Underlay MTU":(LANG==="es"?"MTU base subyacente":(LANG==="id"?"MTU dasar underlay":(LANG==="pt"?"MTU base do underlay":"Base underlay MTU")))}: ${last.underlayMtu} B`,
  `${LANG==="zh"?"总封装开销":(LANG==="es"?"Sobrecarga total":(LANG==="id"?"Total overhead":(LANG==="pt"?"Sobrecarga total":"Total overhead")))}: ${last.totalLayerOverhead} B`,
  `${LANG==="zh"?"有效内层MTU":(LANG==="es"?"MTU interna efectiva":(LANG==="id"?"MTU dalam efektif":(LANG==="pt"?"MTU interna efetiva":"Effective inner MTU")))}: ${last.effectiveInnerMtu} B`,
  `${LANG==="zh"?"推荐TCP MSS":(LANG==="es"?"MSS TCP recomendado":(LANG==="id"?"TCP MSS yang disarankan":(LANG==="pt"?"MSS de TCP recomendado":"Recommended TCP MSS")))}: ${last.advertisedMss} B`,
  `${LANG==="zh"?"实际TCP数据":(LANG==="es"?"Datos TCP reales":(LANG==="id"?"Data TCP aktual":(LANG==="pt"?"Dados TCP reais":"Actual TCP data")))}: ${last.actualTcpData} B`,
  `${LANG==="zh"?"ICMP测试载荷":(LANG==="es"?"Carga de prueba ICMP":(LANG==="id"?"Muatan uji ICMP":(LANG==="pt"?"Carga de teste ICMP":"ICMP test payload")))}: ${last.icmpPayload} B`,
  `${LANG==="zh"?"所需Underlay MTU":(LANG==="es"?"MTU subyacente requerida":(LANG==="id"?"MTU underlay yang diperlukan":(LANG==="pt"?"MTU de underlay necessária":"Required underlay MTU")))}: ${last.requiredBaseMtu} B`,
  `${LANG==="zh"?"状态":(LANG==="es"?"Estado":(LANG==="id"?"Status":(LANG==="pt"?"Estado":"Status")))}: ${T[LANG][last.status]}`
 ].join("\n");
}
async function copyResult(){
 const text=reportText();
 try{await navigator.clipboard.writeText(text)}
 catch{const area=document.createElement("textarea");area.value=text;document.body.appendChild(area);area.select();document.execCommand("copy");area.remove()}
 temp($("copyBtn"),T[LANG].copied);
}
function exportCsv(){
 if(!last)calculate();
 const rows=[
  [LANG==="es"?"Proyecto":"Project",$("projectName").value.trim()||DEFAULT_PROJECT],
  [LANG==="es"?"MTU base subyacente":"Base underlay MTU",last.underlayMtu],
  [LANG==="es"?"Sobrecarga total":"Total overhead",last.totalLayerOverhead],
  [LANG==="es"?"MTU interna efectiva":"Effective inner MTU",last.effectiveInnerMtu],
  [LANG==="es"?"MSS TCP recomendado":"Recommended TCP MSS",last.advertisedMss],
  [LANG==="es"?"Carga TCP real":"Actual TCP payload",last.actualTcpData],
  [LANG==="es"?"Carga UDP":"UDP payload",last.udpPayload],
  [LANG==="es"?"Carga ICMP":"ICMP payload",last.icmpPayload],
  [LANG==="es"?"MTU subyacente requerida":"Required underlay MTU",last.requiredBaseMtu],
  [LANG==="es"?"Estado":"Status",T[LANG][last.status]]
 ];
 const csv="\uFEFF"+rows.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(",")).join("\n");
 const blob=new Blob([csv],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");
 a.href=URL.createObjectURL(blob);a.download="mtu_mss_report.csv";a.click();URL.revokeObjectURL(a.href);temp($("csvBtn"),T[LANG].csv);
}
function getHistory(){try{return JSON.parse(localStorage.getItem("mtuMssHistory")||"[]")}catch{return[]}}
function saveHistory(){
 if(!last)calculate();
 const history=getHistory();
 history.unshift({
  project:$("projectName").value.trim()||DEFAULT_PROJECT,
  time:new Date().toISOString(),
  effective:last.effectiveInnerMtu,
  mss:last.advertisedMss,
  overhead:last.totalLayerOverhead,
  status:last.status
 });
 localStorage.setItem("mtuMssHistory",JSON.stringify(history.slice(0,12)));
 renderHistory();temp($("saveBtn"),T[LANG].saved);
}
function renderHistory(){
 const history=getHistory();
 $("historyList").innerHTML=history.length?history.slice(0,6).map(item=>`<article class="history-card"><strong>${esc(item.project)}</strong><span>${new Date(item.time).toLocaleString(LANG==="zh"?"zh-CN":(LANG==="es"?"es-ES":"en-US"))}</span><p>MTU ${item.effective} · MSS ${item.mss} · ${item.overhead} B</p><small>${T[LANG][item.status]}</small></article>`).join(""):`<div class="history-empty">${T[LANG].empty}</div>`;
}
function clearHistory(){
 if(!confirm(T[LANG].clearHistory))return;
 localStorage.removeItem("mtuMssHistory");renderHistory();
}
["underlayMtu","desiredInnerMtu","outerVlanTags","vlanMode","innerIp","ipExtraBytes","tcpOptionsBytes"].forEach(id=>$(id).addEventListener("input",()=>{clearTimeout(window.__mtuInput);window.__mtuInput=setTimeout(calculate,100)}));
$("preset").addEventListener("change",loadPreset);
$("addLayerBtn").addEventListener("click",()=>addLayer("custom",1,0));
window.NELMtuCalculate=calculate;window.NELMtuReset=resetAll;
$("calculateBtn").addEventListener("click",calculate);
$("resetBtn").addEventListener("click",resetAll);
$("copyBtn").addEventListener("click",copyResult);
$("saveBtn").addEventListener("click",saveHistory);
$("csvBtn").addEventListener("click",exportCsv);
$("printBtn").addEventListener("click",()=>window.print());
$("clearHistoryBtn").addEventListener("click",clearHistory);
resetAll();renderHistory();







// Keep the existing calculation/modes/history; share only result lifecycle.
window.NELToolInputController={calculate:calculate,calculateSelector:"#calculateBtn",managesValidation:true,isValid:()=>Boolean(last)&&last.errors.length===0,invalidate:()=>{last=null;},resultActions:"#copyBtn,#saveBtn,#csvBtn,#printBtn",resultValues:"#effectiveMtu,#totalOverhead,#recommendedMss,#actualTcpPayload,#udpPayload,#icmpPayload,#requiredUnderlay,#outerPacketLimit,#headroom,#fragmentationBytes,#currentFrame,#requiredFrame,#overheadPercent,#ipHeader,#tcpHeader,#windowsPing,#linuxPing",resultStatus:"#statusBadge",resultDetails:"#warningList,#breakdownBody,#stackDiagram",resultMeters:"#overheadBar,#mtuBar",validation:"",requiredInputs:"#underlayMtu,#desiredInnerMtu",inputControls:".nel-tool-input input,.nel-tool-input select,.nel-tool-input textarea"};
/* 20261106-bw1-chrome */
(()=>{try{
  const $=id=>document.getElementById(id);
  const syncFill=()=>{
    [['fillMtu','effectiveMtu'],['fillOverhead','totalOverhead'],['fillMss','recommendedMss']].forEach(([fid,sid])=>{
      const f=$(fid),s=$(sid); if(f&&s){ f.textContent=(s.textContent||'—').trim(); }
    });
  };
  const doCalc=()=>{
    try{
      if(typeof window.NELMtuCalculate==='function') window.NELMtuCalculate();
      else if(window.NELToolInputController&&typeof window.NELToolInputController.calculate==='function') window.NELToolInputController.calculate();
    }catch(e){console.warn('mtu calc',e)}
    syncFill();
  };
  const doReset=()=>{
    try{ if(typeof window.NELMtuReset==='function') window.NELMtuReset(); }catch(e){console.warn('mtu reset',e)}
    syncFill();
  };
  const obs=new MutationObserver(syncFill);
  ['effectiveMtu','totalOverhead','recommendedMss'].forEach(id=>{const el=$(id); if(el) obs.observe(el,{childList:true,characterData:true,subtree:true});});
  syncFill();
  const bind=()=>{
    const calc=$('calculateBtn'); const resetBtn=$('resetBtn');
    if(calc && !calc.dataset.bw1eBound){
      calc.dataset.bw1eBound='1'; calc.style.pointerEvents='auto'; calc.style.cursor='pointer'; calc.disabled=false;
      calc.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); doCalc(); }, true);
    }
    if(resetBtn && !resetBtn.dataset.bw1eBound){
      resetBtn.dataset.bw1eBound='1'; resetBtn.style.pointerEvents='auto'; resetBtn.style.cursor='pointer'; resetBtn.disabled=false;
      resetBtn.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); doReset(); }, true);
    }
  };
  bind(); document.addEventListener('DOMContentLoaded', bind); window.addEventListener('load', bind);
  setTimeout(doCalc, 0);
}catch(e){console.warn('mtu bw1',e)}})();
