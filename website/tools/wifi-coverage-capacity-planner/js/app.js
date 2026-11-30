(function(){
"use strict";

const E=window.NELWiFiPlannerEngine;
const P=window.NEL_WIFI_PRESETS;
const $=id=>document.getElementById(id);
const htmlLang=(document.documentElement.lang||"en").toLowerCase();
const lang=htmlLang.startsWith("zh")?"zh":htmlLang.startsWith("id")?"id":htmlLang.startsWith("pt")?"pt-BR":"en";
const locale=lang==="zh"?"zh-CN":lang==="id"?"id-ID":lang==="pt-BR"?"pt-BR":"en-US";
const state={activeTab:"coverage",coverage:null,capacity:null,combined:null,channel:null};
const outputContracts={"coverage":{"resultValues":"#coverageApCount,#designRadius,#rfRadius,#downlinkRadius,#uplinkRadius,#apEirp,#clientEirp,#downlinkBudget,#uplinkBudget,#obstacleLoss,#fspl1m,#effectiveArea,#apsPerFloor,#areaPerFloor","resultDetails":"#coverageWarnings","resultMeters":"","resultStatus":"","validation":"#coverageError"},"capacity":{"resultValues":"#capacityApCount,#phyRate,#autoPhyRate,#effectiveThroughput,#totalDemand,#activeUsers,#throughputApCount,#clientApCount,#associatedUsersPerAp,#activeUsersPerAp,#demandPerAp,#throughputHeadroom","resultDetails":"#capacityWarnings","resultMeters":"#capacityHeadroomBar","resultStatus":"","validation":"#capacityError"},"channel":{"resultValues":"#reusableChannels,#apsPerChannel,#channelReuseLoad,#channelWidthResult,#channelInventory","resultDetails":"#channelPlanBody,#channelWarnings","resultMeters":"#channelBar","resultStatus":"#channelRisk","validation":"#channelError"},"summary":{"resultValues":"#finalApCount,#summaryBottleneck,#summaryCoverageAps,#summaryCapacityAps,#summaryThroughputAps,#summaryClientAps,#summaryAssociatedPerAp,#summaryActivePerAp,#summaryDemandPerAp,#summaryThroughputUtilization,#summaryThroughputUtilizationBarLabel,#summaryFloorAllocation","resultDetails":"#summaryWarnings","resultMeters":"#summaryUtilBar","resultStatus":"","validation":"#coverageError,#capacityError"}};
function syncActiveContract(){Object.assign(window.NELToolInputController,outputContracts[state.activeTab]);window.NELToolInputController.sync?.();}
window.NELToolInputController={calculate:calculateAll,managesValidation:true,isValid:function(){return !!state[state.activeTab==='summary'?'combined':state.activeTab]?.ok;},invalidate:function(){state.coverage=null;state.capacity=null;state.combined=null;state.channel=null;},resultActions:'#copyBtn,#csvBtn,#printBtn',validationInputs:function(){return ['summary','channel'].includes(state.activeTab)?allInputIds.filter(id=>id!=='profilePreset'&&(id!=='customPhyRateMbps'||$('useCustomPhyRate').checked)&&(state.activeTab==='channel'||id!=='available20MHzChannels')).map(id=>'#'+id).join(','):'';},inputControls:"#profilePreset,#standard,#band,#channelWidth,#spatialStreams,#radiosPerAp,#freqMHz,#totalAreaM2,#floors,#apTxPowerDbm,#clientTxPowerDbm,#apAntennaGainDbi,#clientAntennaGainDbi,#apCableLossDb,#clientCableLossDb,#targetRssiClient,#targetRssiAp,#fadeMarginDb,#pathLossExponent,#maxDesignRadiusM,#layoutEfficiencyPct,#overlapPct,#lightWalls,#lightWallLossDb,#mediumWalls,#mediumWallLossDb,#heavyWalls,#heavyWallLossDb,#floorPenetrations,#floorLossDb,#totalUsers,#activePct,#perActiveUserMbps,#protocolEfficiencyPct,#usableAirtimePct,#clientMixPct,#maxAssociatedUsersPerAp,#minimumApCount,#useCustomPhyRate,#customPhyRateMbps,#available20MHzChannels"};


const T={
 en:{
  errors:{
   invalidCoverage:"Check the coverage area, RF parameters, path-loss exponent and design-radius cap.",
   invalidCapacity:"Check the user, throughput and PHY-rate inputs.",
   invalidStandardBand:"The selected Wi-Fi generation does not support this design band.",
   invalidChannelWidth:"The selected channel width is not available for this Wi-Fi generation.",
   invalid320MHz:"A 320 MHz planning channel requires Wi-Fi 7 in the 6 GHz band.",
   incompletePlan:"Coverage and capacity results are required before the combined plan."
  },
  warnings:{
   uplinkLimited:"The client-to-AP uplink is the coverage bottleneck. Client transmit power often limits the practical cell edge.",
   radiusCapped:"The RF-model radius exceeds the design-radius cap; the cap is controlling AP spacing.",
   highObstacleLoss:"The entered obstacle loss is high. Validate wall and floor assumptions with a site survey.",
   pathLossExponent:"The path-loss exponent is outside a common indoor planning range; verify the environment model.",
   smallCell:"The calculated cell radius is below 5 m. Check target RSSI, obstacles and transmit powers.",
   highActiveRatio:"The busy-hour active-user ratio is high; validate it with measured concurrency.",
   lowThroughputHeadroom:"Per-AP throughput headroom is below 15%. Add capacity or reduce the target channel utilization.",
   clientCountNearLimit:"Associated users per AP are close to the configured engineering limit.",
   wideChannelDense:"Very wide channels can reduce reuse options in dense deployments.",
   customPhy:"A custom PHY rate is being used instead of the built-in reference table.",
   highFinalUtilization:"The combined plan leaves high throughput utilization per AP.",
   coverageBottleneck:"Coverage requires more APs than capacity.",
   capacityBottleneck:"Capacity requires more APs than RF coverage.",
   highReusePressure:"Multiple APs must reuse each channel group; co-channel contention risk is high.",
   fewWideChannels:"The selected wide channel leaves fewer than three reusable channel groups.",
   regulatoryChannels:"Available channels are editable. Map channel groups to locally permitted channels, DFS rules, indoor/outdoor power class and AFC requirements."
  },
  risk:{low:"Low",medium:"Medium",high:"High",critical:"Critical"},
  bottleneck:{coverage:"Coverage",capacity:"Capacity",balanced:"Balanced"},
  copied:"Result copied.",csv:"CSV exported.",saved:"Project saved.",cleared:"History cleared.",
  noHistory:"No saved Wi-Fi planning projects.",load:"Load",delete:"Delete",
  confirmClear:"Clear all saved Wi-Fi planning projects?",
  engineering:"Results are engineering estimates. Final AP design requires a regulatory review, vendor data and an on-site predictive/active survey."
 },
 zh:{
  errors:{
   invalidCoverage:"请检查覆盖面积、射频参数、路径损耗指数和设计半径上限。",
   invalidCapacity:"请检查用户数、吞吐需求和PHY速率参数。",
   invalidStandardBand:"所选Wi-Fi代际不支持当前规划频段。",
   invalidChannelWidth:"所选Wi-Fi代际不支持当前信道宽度。",
   invalid320MHz:"320MHz规划信道需要Wi-Fi 7并使用6GHz频段。",
   incompletePlan:"必须先获得覆盖和容量结果，才能生成综合方案。"
  },
  warnings:{
   uplinkLimited:"客户端到AP的上行链路成为覆盖瓶颈，终端发射功率通常会限制实际小区边缘。",
   radiusCapped:"射频模型半径超过设计半径上限，当前AP间距由上限值控制。",
   highObstacleLoss:"输入的障碍物损耗较高，应通过现场勘察校核墙体和楼板参数。",
   pathLossExponent:"路径损耗指数超出常见室内规划范围，请复核环境模型。",
   smallCell:"计算覆盖半径低于5米，请检查目标RSSI、障碍损耗和发射功率。",
   highActiveRatio:"忙时活跃用户比例较高，应使用实际并发数据复核。",
   lowThroughputHeadroom:"单AP吞吐余量低于15%，应增加容量或降低目标信道利用率。",
   clientCountNearLimit:"每AP关联用户数接近设定的工程上限。",
   wideChannelDense:"高密环境使用超宽信道会减少可复用信道数量。",
   customPhy:"当前使用自定义PHY速率，而不是内置参考速率表。",
   highFinalUtilization:"综合方案中每AP吞吐利用率较高。",
   coverageBottleneck:"覆盖需求的AP数量高于容量需求。",
   capacityBottleneck:"容量需求的AP数量高于射频覆盖需求。",
   highReusePressure:"多个AP需要复用同一信道组，同频竞争风险较高。",
   fewWideChannels:"所选超宽信道可形成的复用信道组少于3个。",
   regulatoryChannels:"可用信道数为可编辑参数。实际信道组必须映射到当地允许的信道、DFS规则、室内外功率等级及AFC要求。"
  },
  risk:{low:"低",medium:"中",high:"高",critical:"严重"},
  bottleneck:{coverage:"覆盖",capacity:"容量",balanced:"均衡"},
  copied:"结果已复制。",csv:"CSV已导出。",saved:"规划项目已保存。",cleared:"历史记录已清空。",
  noHistory:"暂无已保存的Wi-Fi规划项目。",load:"载入",delete:"删除",
  confirmClear:"确认清空全部Wi-Fi规划记录？",
  engineering:"结果属于工程估算，最终AP方案需完成法规核对、厂家参数校核以及现场预测/主动勘测。"
 },
 id:{
  errors:{
   invalidCoverage:"Periksa luas cakupan, parameter RF, eksponen rugi lintasan, dan batas radius desain.",
   invalidCapacity:"Periksa masukan pengguna, throughput, dan laju PHY.",
   invalidStandardBand:"Generasi Wi-Fi yang dipilih tidak mendukung pita desain ini.",
   invalidChannelWidth:"Lebar kanal yang dipilih tidak tersedia untuk generasi Wi-Fi ini.",
   invalid320MHz:"Kanal perencanaan 320 MHz membutuhkan Wi-Fi 7 pada pita 6 GHz.",
   incompletePlan:"Hasil cakupan dan kapasitas diperlukan sebelum rencana gabungan."
  },
  warnings:{
   uplinkLimited:"Tautan naik dari klien ke AP menjadi batas cakupan. Daya pancar klien sering membatasi tepi sel yang praktis.",
   radiusCapped:"Radius model RF melebihi batas radius desain; batas itu yang mengatur jarak antar AP.",
   highObstacleLoss:"Rugi halangan yang diisi cukup tinggi. Periksa asumsi dinding dan lantai dengan survei lokasi.",
   pathLossExponent:"Eksponen rugi lintasan berada di luar rentang perencanaan dalam ruangan yang umum; periksa model lingkungan.",
   smallCell:"Radius sel yang dihitung di bawah 5 m. Periksa RSSI target, halangan, dan daya pancar.",
   highActiveRatio:"Rasio pengguna aktif pada jam sibuk tinggi; periksa dengan data konkurensi yang terukur.",
   lowThroughputHeadroom:"Cadangan throughput per AP di bawah 15%. Tambah kapasitas atau turunkan target pemakaian kanal.",
   clientCountNearLimit:"Pengguna terhubung per AP mendekati batas rekayasa yang diatur.",
   wideChannelDense:"Kanal yang sangat lebar dapat mengurangi pilihan pemakaian ulang di lokasi yang padat.",
   customPhy:"Laju PHY kustom dipakai sebagai pengganti tabel referensi bawaan.",
   highFinalUtilization:"Rencana gabungan menyisakan pemanfaatan throughput yang tinggi per AP.",
   coverageBottleneck:"Cakupan membutuhkan jumlah AP yang lebih besar daripada kapasitas.",
   capacityBottleneck:"Kapasitas membutuhkan lebih banyak AP daripada cakupan RF.",
   highReusePressure:"Beberapa AP harus memakai ulang setiap kelompok kanal; risiko persaingan pada kanal yang sama tinggi.",
   fewWideChannels:"Kanal lebar yang dipilih menyisakan kurang dari tiga kelompok kanal yang dapat digunakan ulang.",
   regulatoryChannels:"Kanal yang tersedia dapat diubah. Petakan kelompok kanal ke kanal yang diizinkan setempat, aturan DFS, kelas daya dalam atau luar ruang, dan persyaratan AFC."
  },
  risk:{low:"Rendah",medium:"Sedang",high:"Tinggi",critical:"Kritis"},
  bottleneck:{coverage:"Cakupan",capacity:"Kapasitas",balanced:"Seimbang"},
  copied:"Hasil disalin.",csv:"CSV diekspor.",saved:"Proyek disimpan.",cleared:"Riwayat dihapus.",
  noHistory:"Belum ada proyek perencanaan Wi-Fi yang disimpan.",load:"Muat",delete:"Hapus",
  confirmClear:"Hapus semua proyek perencanaan Wi-Fi yang disimpan?",
  engineering:"Hasil ini perkiraan rekayasa. Desain AP akhir membutuhkan tinjauan regulasi, data pabrikan, dan survei prediktif atau aktif di lokasi."
 },
 "pt-BR":{
  errors:{
   invalidCoverage:"Confira a área de cobertura, os parâmetros de RF, o expoente de perda de percurso e o limite do raio de projeto.",
   invalidCapacity:"Confira as entradas de usuários, throughput e taxa PHY.",
   invalidStandardBand:"A geração de Wi-Fi selecionada não oferece suporte a esta faixa de projeto.",
   invalidChannelWidth:"A largura de canal selecionada não está disponível para esta geração de Wi-Fi.",
   invalid320MHz:"Um canal de planejamento de 320 MHz exige Wi-Fi 7 na faixa de 6 GHz.",
   incompletePlan:"Os resultados de cobertura e capacidade são necessários antes do plano combinado."
  },
  warnings:{
   uplinkLimited:"O enlace de subida do cliente para o AP é o limite da cobertura. A potência de transmissão do cliente costuma limitar a borda prática da célula.",
   radiusCapped:"O raio do modelo de RF ultrapassa o limite do raio de projeto; esse limite controla o espaçamento dos APs.",
   highObstacleLoss:"A perda de obstáculos informada está alta. Confira as premissas de parede e laje com um levantamento no local.",
   pathLossExponent:"O expoente de perda de percurso está fora da faixa comum de planejamento interno; confira o modelo do ambiente.",
   smallCell:"O raio de célula calculado fica abaixo de 5 m. Confira o RSSI alvo, os obstáculos e as potências de transmissão.",
   highActiveRatio:"A proporção de usuários ativos no horário de pico está alta; confirme com a concorrência medida.",
   lowThroughputHeadroom:"A folga de throughput por AP está abaixo de 15%. Aumente a capacidade ou reduza a utilização alvo do canal.",
   clientCountNearLimit:"Os usuários associados por AP estão perto do limite de engenharia configurado.",
   wideChannelDense:"Canais muito largos podem reduzir as opções de reúso em implantações densas.",
   customPhy:"Uma taxa PHY personalizada está em uso no lugar da tabela de referência interna.",
   highFinalUtilization:"O plano combinado deixa uma utilização alta de throughput por AP.",
   coverageBottleneck:"A cobertura exige uma quantidade de APs maior do que a capacidade.",
   capacityBottleneck:"A capacidade exige mais APs do que a cobertura de RF.",
   highReusePressure:"Vários APs precisam reutilizar cada grupo de canais; o risco de contenção no mesmo canal é alto.",
   fewWideChannels:"O canal largo selecionado deixa menos de três grupos de canais reutilizáveis.",
   regulatoryChannels:"Os canais disponíveis são editáveis. Mapeie os grupos para canais permitidos no local, regras de DFS, classe de potência interna ou externa e requisitos de AFC."
  },
  risk:{low:"Baixo",medium:"Médio",high:"Alto",critical:"Crítico"},
  bottleneck:{coverage:"Cobertura",capacity:"Capacidade",balanced:"Equilibrado"},
  copied:"Resultado copiado.",csv:"CSV exportado.",saved:"Projeto salvo.",cleared:"Lista limpa.",
  noHistory:"Nenhum projeto de planejamento Wi-Fi salvo.",load:"Carregar",delete:"Excluir",
  confirmClear:"Limpar todos os projetos de planejamento Wi-Fi salvos?",
  engineering:"Os resultados são estimativas de engenharia. O projeto final de AP exige revisão regulatória, dados do fabricante e um levantamento preditivo ou ativo no local."
 }
}[lang];
function tx(en,idText,ptText){return lang==="id"?idText:lang==="pt-BR"?ptText:en}

const allInputIds=[
 "profilePreset","standard","band","channelWidth","spatialStreams","radiosPerAp",
 "freqMHz","totalAreaM2","floors","apTxPowerDbm","clientTxPowerDbm",
 "apAntennaGainDbi","clientAntennaGainDbi","apCableLossDb","clientCableLossDb",
 "targetRssiClient","targetRssiAp","fadeMarginDb","pathLossExponent","maxDesignRadiusM",
 "layoutEfficiencyPct","overlapPct","lightWalls","lightWallLossDb","mediumWalls",
 "mediumWallLossDb","heavyWalls","heavyWallLossDb","floorPenetrations","floorLossDb",
 "totalUsers","activePct","perActiveUserMbps","protocolEfficiencyPct","usableAirtimePct",
 "clientMixPct","maxAssociatedUsersPerAp","minimumApCount","useCustomPhyRate",
 "customPhyRateMbps","available20MHzChannels"
];

function val(id){return Number($(id).value)}
function format(value,digits=2){
 const n=Number(value);
 if(!Number.isFinite(n))return"—";
 return n.toLocaleString(locale,{maximumFractionDigits:digits});
}
function formatInt(value){return format(value,0)}
function setText(id,value){const el=$(id);if(el)el.textContent=value}
function showError(id,code){const el=$(id);el.hidden=false;el.textContent=T.errors[code]||code}
function clearError(id){const el=$(id);el.hidden=true;el.textContent=""}
function toast(message){
 const el=$("toast");el.textContent=message;el.classList.add("show");
 setTimeout(()=>el.classList.remove("show"),1800);
}
function setRisk(id,risk){
 const el=$(id);if(!el)return;
 el.className=`risk-badge status ${risk} ${risk==="low"?"st-pass":risk==="medium"?"st-marginal":"st-fail"}`;
 el.textContent=T.risk[risk]||risk;
}
function warningsHtml(items){
 return(items||[]).map(item=>`<li class="${item.severity}">${T.warnings[item.code]||item.code}</li>`).join("");
}
function escapeHtml(text){
 return String(text).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch]));
}
function copyText(text){
 if(navigator.clipboard?.writeText)return navigator.clipboard.writeText(text);
 const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);
 ta.select();document.execCommand("copy");ta.remove();return Promise.resolve();
}
function downloadCsv(rows,name){
 const csv=rows.map(row=>row.map(value=>`"${String(value??"").replaceAll('"','""')}"`).join(",")).join("\n");
 const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();
 URL.revokeObjectURL(a.href);toast(T.csv);
}

function activateTab(name){
 state.activeTab=name;
 document.querySelectorAll("[data-tab]").forEach(btn=>{
  const active=btn.dataset.tab===name;
  btn.classList.toggle("active",active);btn.setAttribute("aria-selected",String(active));btn.tabIndex=active?0:-1;
 });
 document.querySelectorAll("[data-panel]").forEach(panel=>panel.hidden=panel.dataset.panel!==name);
 history.replaceState(null,"",`#${name}`);
syncActiveContract();}

function updateBandAndWidthOptions(applyBandDefaults=false){
 const standard=$("standard").value;
 const validBands=E.STANDARD_BANDS[standard]||[];
 [...$("band").options].forEach(option=>option.disabled=!validBands.includes(option.value));
 if(!validBands.includes($("band").value))$("band").value=validBands[0];

 const band=$("band").value;
 const widths=Object.keys(E.PHY_PER_STREAM_MBPS[standard]||{}).map(Number);
 [...$("channelWidth").options].forEach(option=>{
  const width=Number(option.value);
  option.disabled=!widths.includes(width)||(width===320&&!(standard==="wifi7"&&band==="6"));
 });
 if($("channelWidth").selectedOptions[0]?.disabled){
  const first=[...$("channelWidth").options].find(option=>!option.disabled);
  if(first)$("channelWidth").value=first.value;
 }
 if(applyBandDefaults){
  const defaults=P.bandDefaults[band];
  if(defaults){
   $("freqMHz").value=defaults.freqMHz;
   $("available20MHzChannels").value=defaults.available20MHzChannels;
  }
 }
 updatePhyReference();
}

function updatePhyReference(){
 const standard=$("standard").value;
 const width=val("channelWidth");
 const streams=val("spatialStreams");
 const radios=val("radiosPerAp");
 const rate=E.referencePhyRate(standard,width,streams,radios);
 setText("referencePhyHint",Number.isFinite(rate)?`${format(rate,1)} Mbps`:"—");
 $("customPhyField").hidden=!$("useCustomPhyRate").checked;
}

function applyProfile(key){
 const profile=P.profiles[key];if(!profile)return;
 Object.entries(profile).forEach(([id,value])=>{
  const el=$(id);if(!el)return;
  if(el.type==="checkbox")el.checked=Boolean(value);else el.value=value;
 });
 updateBandAndWidthOptions(false);
 calculateAll();
}

function coverageInput(){
 return{
  freqMHz:val("freqMHz"),totalAreaM2:val("totalAreaM2"),floors:val("floors"),
  apTxPowerDbm:val("apTxPowerDbm"),clientTxPowerDbm:val("clientTxPowerDbm"),
  apAntennaGainDbi:val("apAntennaGainDbi"),clientAntennaGainDbi:val("clientAntennaGainDbi"),
  apCableLossDb:val("apCableLossDb"),clientCableLossDb:val("clientCableLossDb"),
  targetRssiClient:val("targetRssiClient"),targetRssiAp:val("targetRssiAp"),
  fadeMarginDb:val("fadeMarginDb"),pathLossExponent:val("pathLossExponent"),
  maxDesignRadiusM:val("maxDesignRadiusM"),layoutEfficiencyPct:val("layoutEfficiencyPct"),
  overlapPct:val("overlapPct"),lightWalls:val("lightWalls"),
  lightWallLossDb:val("lightWallLossDb"),mediumWalls:val("mediumWalls"),
  mediumWallLossDb:val("mediumWallLossDb"),heavyWalls:val("heavyWalls"),
  heavyWallLossDb:val("heavyWallLossDb"),floorPenetrations:val("floorPenetrations"),
  floorLossDb:val("floorLossDb")
 };
}

function capacityInput(){
 return{
  standard:$("standard").value,band:$("band").value,channelWidth:val("channelWidth"),
  spatialStreams:val("spatialStreams"),radiosPerAp:val("radiosPerAp"),
  totalUsers:val("totalUsers"),activePct:val("activePct"),
  perActiveUserMbps:val("perActiveUserMbps"),
  protocolEfficiencyPct:val("protocolEfficiencyPct"),
  usableAirtimePct:val("usableAirtimePct"),clientMixPct:val("clientMixPct"),
  maxAssociatedUsersPerAp:val("maxAssociatedUsersPerAp"),
  minimumApCount:val("minimumApCount"),
  useCustomPhyRate:$("useCustomPhyRate").checked,
  customPhyRateMbps:val("customPhyRateMbps")
 };
}

function renderCoverage(r){
 setText("coverageApCount",formatInt(r.coverageApCount));
 setText("designRadius",`${format(r.designRadiusM,1)} m`);
 setText("rfRadius",`${format(r.rfRadiusM,1)} m`);
 setText("downlinkRadius",`${format(r.downlinkRadiusM,1)} m`);
 setText("uplinkRadius",`${format(r.uplinkRadiusM,1)} m`);
 setText("apEirp",`${format(r.apEirpDbm,1)} dBm`);
 setText("clientEirp",`${format(r.clientEirpDbm,1)} dBm`);
 setText("downlinkBudget",`${format(r.downlinkBudgetDb,1)} dB`);
 setText("uplinkBudget",`${format(r.uplinkBudgetDb,1)} dB`);
 setText("obstacleLoss",`${format(r.obstacleLossDb,1)} dB`);
 setText("fspl1m",`${format(r.fspl1mDb,1)} dB`);
 setText("effectiveArea",`${format(r.effectiveAreaPerApM2,0)} m²`);
 setText("apsPerFloor",formatInt(r.apsPerFloor));
 setText("areaPerFloor",`${format(r.areaPerFloorM2,0)} m²`);
 $("coverageWarnings").innerHTML=warningsHtml(r.warnings);
}

function renderCapacity(r){
 setText("capacityApCount",formatInt(r.capacityApCount));
 setText("phyRate",`${format(r.phyRateMbps,1)} Mbps`);
 setText("autoPhyRate",`${format(r.autoPhyRateMbps,1)} Mbps`);
 setText("effectiveThroughput",`${format(r.effectiveThroughputMbps,1)} Mbps`);
 setText("totalDemand",`${format(r.totalDemandMbps,1)} Mbps`);
 setText("activeUsers",format(r.activeUsers,1));
 setText("throughputApCount",formatInt(r.throughputApCount));
 setText("clientApCount",formatInt(r.associatedUserApCount));
 setText("associatedUsersPerAp",format(r.associatedUsersPerAp,1));
 setText("activeUsersPerAp",format(r.activeUsersPerAp,1));
 setText("demandPerAp",`${format(r.demandPerApMbps,1)} Mbps`);
 setText("throughputHeadroom",`${format(r.throughputHeadroomPct,1)}%`);
 $("capacityHeadroomBar").style.width=`${Math.min(100,Math.max(0,r.throughputHeadroomPct))}%`;
 $("capacityHeadroomBar").className=`bar-fill ${r.throughputHeadroomPct<15?"critical":r.throughputHeadroomPct<30?"high":"low"}`;
 $("capacityWarnings").innerHTML=warningsHtml(r.warnings);
}

function renderCombined(r){
 setText("finalApCount",formatInt(r.finalApCount));
 setText("summaryBottleneck",T.bottleneck[r.bottleneck]||r.bottleneck);
 setText("summaryCoverageAps",formatInt(r.coverageApCount));
 setText("summaryCapacityAps",formatInt(r.capacityApCount));
 setText("summaryThroughputAps",formatInt(r.throughputApCount));
 setText("summaryClientAps",formatInt(r.associatedUserApCount));
 setText("summaryAssociatedPerAp",format(r.associatedUsersPerFinalAp,1));
 setText("summaryActivePerAp",format(r.activeUsersPerFinalAp,1));
 setText("summaryDemandPerAp",`${format(r.demandPerFinalApMbps,1)} Mbps`);
 setText("summaryThroughputUtilization",`${format(r.throughputUtilizationPct,1)}%`);setText("summaryThroughputUtilizationBarLabel",`${format(r.throughputUtilizationPct,1)}%`);
 setText("summaryFloorAllocation",r.apsByFloor.map((count,index)=>`F${index+1}: ${count}`).join(" · "));
 $("summaryUtilBar").style.width=`${Math.min(100,Math.max(0,r.throughputUtilizationPct))}%`;
 $("summaryUtilBar").className=`bar-fill ${r.throughputUtilizationPct>85?"critical":r.throughputUtilizationPct>70?"high":r.throughputUtilizationPct>50?"medium":"low"}`;
 $("summaryWarnings").innerHTML=warningsHtml(r.warnings);
}

function renderChannel(r){
 setText("reusableChannels",formatInt(r.reusableChannels));
 setText("apsPerChannel",format(r.apsPerChannel,2));
 setText("channelReuseLoad",`${format(r.reuseLoadPct,0)}%`);
 setText("channelWidthResult",`${formatInt(r.channelWidth)} MHz`);
 setText("channelInventory",`${formatInt(r.available20MHzChannels)} × 20 MHz`);
 setRisk("channelRisk",r.risk);
 $("channelBar").style.width=`${Math.min(100,Math.max(0,r.reuseLoadPct/3))}%`;
 $("channelBar").className=`bar-fill ${r.risk}`;
 $("channelPlanBody").innerHTML=r.rows.slice(0,64).map(row=>`<tr><td>AP-${row.ap}</td><td>${row.floor}</td><td>${row.channelGroup}</td></tr>`).join("");
 $("channelWarnings").innerHTML=warningsHtml(r.warnings);
}

function calculateAll(){try{state.coverage=null;state.capacity=null;state.combined=null;state.channel=null;
 clearError("coverageError");clearError("capacityError");clearError("channelError");

 const coverage=E.coveragePlan(coverageInput());
 state.coverage=coverage;
 if(!coverage.ok){
  showError("coverageError",coverage.error);
  return;
 }
 renderCoverage(coverage);

 const capacity=E.capacityPlan(capacityInput());
 state.capacity=capacity;
 if(!capacity.ok){
  showError("capacityError",capacity.error);
  return;
 }
 renderCapacity(capacity);

 const combined=E.combinedPlan({coverage,capacity});
 state.combined=combined;
 if(!combined.ok)return;
 renderCombined(combined);

 const channel=E.channelPlan({
  finalApCount:combined.finalApCount,
  floors:coverage.floors,
  available20MHzChannels:val("available20MHzChannels"),
  channelWidth:val("channelWidth")
 });
 state.channel=channel;
 if(!channel.ok){
  showError("channelError",channel.error);
  return;
 }
 renderChannel(channel);
}finally{syncActiveContract();}}

function activeRows(){
 const tab=state.activeTab;
 if(tab==="coverage"&&state.coverage?.ok){
  const r=state.coverage;
  return[
   [tx("Coverage AP count","Jumlah AP cakupan","Quantidade de APs de cobertura"),r.coverageApCount],[tx("Design radius m","Radius desain m","Raio de projeto m"),r.designRadiusM],
   [tx("RF radius m","Radius RF m","Raio de RF m"),r.rfRadiusM],[tx("Downlink radius m","Radius tautan turun m","Raio de descida m"),r.downlinkRadiusM],
   [tx("Uplink radius m","Radius tautan naik m","Raio de subida m"),r.uplinkRadiusM],[tx("AP EIRP dBm","EIRP AP dBm","EIRP do AP dBm"),r.apEirpDbm],
   [tx("Client EIRP dBm","EIRP klien dBm","EIRP do cliente dBm"),r.clientEirpDbm],[tx("Obstacle loss dB","Rugi halangan dB","Perda de obstáculos dB"),r.obstacleLossDb],
   [tx("Effective area/AP m2","Luas efektif/AP m2","Área efetiva/AP m2"),r.effectiveAreaPerApM2],[tx("APs/floor","AP/lantai","APs/andar"),r.apsPerFloor]
  ];
 }
 if(tab==="capacity"&&state.capacity?.ok){
  const r=state.capacity;
  return[
   [tx("Capacity AP count","Jumlah AP kapasitas","Quantidade de APs de capacidade"),r.capacityApCount],[tx("Reference PHY Mbps","PHY referensi Mbps","PHY de referência Mbps"),r.phyRateMbps],
   [tx("Effective throughput/AP Mbps","Throughput efektif/AP Mbps","Throughput efetivo/AP Mbps"),r.effectiveThroughputMbps],[tx("Total demand Mbps","Total permintaan Mbps","Demanda total Mbps"),r.totalDemandMbps],
   [tx("Throughput AP count","Jumlah AP throughput","Quantidade de APs por throughput"),r.throughputApCount],[tx("Client-count AP count","Jumlah AP menurut klien","Quantidade de APs pela contagem de clientes"),r.associatedUserApCount],
   [tx("Associated users/AP","Pengguna terhubung/AP","Usuários associados/AP"),r.associatedUsersPerAp],[tx("Active users/AP","Pengguna aktif/AP","Usuários ativos/AP"),r.activeUsersPerAp],
   [tx("Throughput headroom %","Cadangan throughput %","Folga de throughput %"),r.throughputHeadroomPct]
  ];
 }
 if(tab==="channel"&&state.channel?.ok){
  const r=state.channel;
  return[
   [tx("Final AP count","Jumlah AP akhir","Quantidade final de APs"),r.finalApCount],[tx("Available 20 MHz channels","Kanal 20 MHz tersedia","Canais de 20 MHz disponíveis"),r.available20MHzChannels],
   [tx("Channel width MHz","Lebar kanal MHz","Largura do canal MHz"),r.channelWidth],[tx("Reusable channel groups","Kelompok kanal yang dapat digunakan ulang","Grupos de canais reutilizáveis"),r.reusableChannels],
   [tx("APs/channel group","AP/kelompok kanal","APs/grupo de canais"),r.apsPerChannel],[tx("Reuse risk","Risiko pemakaian ulang","Risco de reúso"),T.risk[r.risk]]
  ];
 }
 if(tab==="summary"&&state.combined?.ok){
  const r=state.combined;
  return[
   [tx("Final AP count","Jumlah AP akhir","Quantidade final de APs"),r.finalApCount],[tx("Bottleneck","Batasan","Restrição"),T.bottleneck[r.bottleneck]],
   [tx("Coverage AP count","Jumlah AP cakupan","Quantidade de APs de cobertura"),r.coverageApCount],[tx("Capacity AP count","Jumlah AP kapasitas","Quantidade de APs de capacidade"),r.capacityApCount],
   [tx("Associated users/final AP","Pengguna terhubung/AP akhir","Usuários associados/AP final"),r.associatedUsersPerFinalAp],
   [tx("Active users/final AP","Pengguna aktif/AP akhir","Usuários ativos/AP final"),r.activeUsersPerFinalAp],
   [tx("Demand/final AP Mbps","Permintaan/AP akhir Mbps","Demanda/AP final Mbps"),r.demandPerFinalApMbps],
   [tx("Throughput utilization %","Pemanfaatan throughput %","Utilização de throughput %"),r.throughputUtilizationPct],
   [tx("Floor allocation","Alokasi lantai","Alocação por andar"),r.apsByFloor.map((count,index)=>`F${index+1}:${count}`).join(" ")]
  ];
 }
 return[];
}

function copyActive(){
 const rows=activeRows();if(!rows.length)return;
 const text=[
  tx("NetEngineerLab Wi-Fi Coverage & Capacity Planner","NetEngineerLab Perencana cakupan dan kapasitas Wi-Fi","NetEngineerLab Planejador de cobertura e capacidade Wi-Fi"),
  `${lang==="zh"?"工程名称":lang==="id"?"Nama proyek":lang==="pt-BR"?"Nome do projeto":"Project"}: ${$("projectName").value}`,
  ...rows.map(row=>`${row[0]}: ${row[1]}`),
  T.engineering
 ].join("\n");
 copyText(text).then(()=>toast(T.copied));
}
function csvActive(){
 const rows=activeRows();if(!rows.length)return;
 downloadCsv([[tx("Field","Bidang","Campo"),tx("Value","Nilai","Valor")],...rows],"netengineerlab-wifi-planning.csv");
}
function collectInputs(){
 const result={};
 allInputIds.forEach(id=>{
  const el=$(id);if(!el)return;
  result[id]=el.type==="checkbox"?el.checked:el.value;
 });
 return result;
}
function saveProject(){
 const list=JSON.parse(localStorage.getItem("nelWifiPlannerHistory")||"[]");
 list.unshift({
  time:new Date().toISOString(),
  name:$("projectName").value.trim()||(lang==="id"?"Proyek perencanaan Wi-Fi":lang==="pt-BR"?"Projeto de planejamento Wi-Fi":"Wi-Fi Planning Project"),
  activeTab:state.activeTab,
  inputs:collectInputs()
 });
 localStorage.setItem("nelWifiPlannerHistory",JSON.stringify(list.slice(0,12)));
 renderHistory();toast(T.saved);
}
function loadProject(item){
 Object.entries(item.inputs||{}).forEach(([id,value])=>{
  const el=$(id);if(!el)return;
  if(el.type==="checkbox")el.checked=Boolean(value);else el.value=value;
 });
 $("projectName").value=item.name||(lang==="id"?"Proyek perencanaan Wi-Fi":lang==="pt-BR"?"Projeto de planejamento Wi-Fi":"Wi-Fi Planning Project");
 updateBandAndWidthOptions(false);activateTab(item.activeTab||"coverage");calculateAll();
 scrollTo({top:0,behavior:"smooth"});
}
function renderHistory(){
 const list=JSON.parse(localStorage.getItem("nelWifiPlannerHistory")||"[]");
 const root=$("historyList");
 if(!list.length){root.innerHTML=`<div class="empty">${T.noHistory}</div>`;return}
 root.innerHTML=list.map((item,index)=>`<article class="history-item">
  <div><strong>${escapeHtml(item.name)}</strong><small>${new Date(item.time).toLocaleString(locale)}</small></div>
  <span>${escapeHtml(lang==="id"?({coverage:"Cakupan RF",capacity:"Kapasitas",channel:"Kanal",summary:"Gabungan"}[item.activeTab]||item.activeTab):lang==="pt-BR"?({coverage:"Cobertura RF",capacity:"Capacidade",channel:"Canais",summary:"Combinado"}[item.activeTab]||item.activeTab):item.activeTab)}</span>
  <button data-load="${index}">${T.load}</button>
  <button class="danger-button" data-delete="${index}">${T.delete}</button>
 </article>`).join("");
 root.querySelectorAll("[data-load]").forEach(btn=>btn.addEventListener("click",()=>loadProject(list[Number(btn.dataset.load)])));
 root.querySelectorAll("[data-delete]").forEach(btn=>btn.addEventListener("click",()=>{
  list.splice(Number(btn.dataset.delete),1);
  localStorage.setItem("nelWifiPlannerHistory",JSON.stringify(list));renderHistory();
 }));
}

const tabButtons=[...document.querySelectorAll("[data-tab]")];
tabButtons.forEach((btn,index)=>{
 btn.addEventListener("click",()=>activateTab(btn.dataset.tab));
 btn.addEventListener("keydown",event=>{
  let nextIndex;
  if(event.key==="ArrowRight")nextIndex=(index+1)%tabButtons.length;
  else if(event.key==="ArrowLeft")nextIndex=(index-1+tabButtons.length)%tabButtons.length;
  else if(event.key==="Home")nextIndex=0;
  else if(event.key==="End")nextIndex=tabButtons.length-1;
  else return;
  event.preventDefault();
  const next=tabButtons[nextIndex];activateTab(next.dataset.tab);next.focus();
 });
});
$("profilePreset").addEventListener("change",event=>applyProfile(event.target.value));
$("standard").addEventListener("change",()=>{updateBandAndWidthOptions(false);calculateAll()});
$("band").addEventListener("change",()=>{updateBandAndWidthOptions(true);calculateAll()});
$("channelWidth").addEventListener("change",()=>{updatePhyReference();calculateAll()});
$("spatialStreams").addEventListener("input",()=>{updatePhyReference();calculateAll()});
$("radiosPerAp").addEventListener("input",()=>{updatePhyReference();calculateAll()});
$("useCustomPhyRate").addEventListener("change",()=>{updatePhyReference();calculateAll()});
$("calculateBtn").addEventListener("click",calculateAll);
$("copyBtn").addEventListener("click",copyActive);
$("csvBtn").addEventListener("click",csvActive);
$("saveBtn").addEventListener("click",saveProject);
$("printBtn").addEventListener("click",()=>window.print());
$("resetBtn").addEventListener("click",()=>applyProfile("office5"));
$("clearHistoryBtn").addEventListener("click",()=>{
 if(confirm(T.confirmClear)){
  localStorage.removeItem("nelWifiPlannerHistory");renderHistory();toast(T.cleared);
 }
});

allInputIds.forEach(id=>{
 const el=$(id);
 if(!el||["profilePreset","standard","band","channelWidth","spatialStreams","radiosPerAp","useCustomPhyRate"].includes(id))return;
 el.addEventListener("change",calculateAll);
});

const initial=location.hash.replace("#","");
activateTab(["coverage","capacity","channel","summary"].includes(initial)?initial:"coverage");
applyProfile("office5");
renderHistory();
})();
