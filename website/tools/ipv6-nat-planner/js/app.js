(function(){
"use strict";
const E=window.NELIPv6NATEngine;
const P=window.NEL_IPV6_NAT_PRESETS;
const $=id=>document.getElementById(id);
const rawLang=(document.documentElement.lang||"en").toLowerCase(); const lang=rawLang.startsWith("zh")?"zh":(rawLang.startsWith("es")?"es":(rawLang.startsWith("id")?"id":(rawLang.startsWith("pt")?"pt":"en")));
const locale=lang==="zh"?"zh-CN":(lang==="es"?"es-ES":(lang==="id"?"id-ID":(lang==="pt"?"pt-BR":"en-US")));
const state={last:{},activeTab:"ipv6"};
const outputContracts={"ipv6":{"resultValues":"#v6Canonical,#v6Expanded,#v6Type,#v6TypeBadge,#v6ParentNetwork,#v6ParentLast,#v6ChildCount,#v6AddressesPerChild,#v6Containing,#v6ContainingIndex,#v6Previous,#v6Next","resultDetails":"#v6PreviewBody","resultMeters":"","resultStatus":"","validation":"#v6Error"},"nat44":{"resultValues":"#n44RawPorts,#n44UsablePorts,#n44Protocols,#n44MappingsPerIp,#n44TotalMappings,#n44RequiredMappings,#n44DemandLabel,#n44RequiredPublicIps,#n44MaxSubscribers,#n44SharingRatio,#n44MappingsPerSubscriber,#n44Usage,#n44NamespaceNote","resultDetails":"","resultMeters":"#n44Bar","resultStatus":"#n44Risk","validation":"#n44Error"},"cgn":{"resultValues":"#cgnUsablePorts,#cgnBlocksPerIp,#cgnSupportedSubscribers,#cgnRequiredPublicIps,#cgnSpareSubscribers,#cgnUnusedPorts,#cgnSharingRatio,#cgnCapacityPct,#cgnTcpPeak,#cgnUdpPeak,#cgnBlockUsage,#cgnActiveSubscribers,#cgnActiveMappings,#cgnDailyEvents,#cgnDailyLogs,#cgnRetentionLogs,#cgnDeterministicNote","resultDetails":"","resultMeters":"#cgnCapacityBar,#cgnPortBar","resultStatus":"#cgnSubscriberRisk,#cgnPortRisk","validation":"#cgnError"},"nat64":{"resultValues":"#n64PrefixResult,#n64Ipv4Result,#n64Ipv4Type,#n64Ipv6Result,#n64Expanded","resultDetails":"#n64Warnings","resultMeters":"","resultStatus":"","validation":"#n64Error"}};
function syncActiveContract(){Object.assign(window.NELToolInputController,outputContracts[state.activeTab]);window.NELToolInputController.sync?.();}
window.NELToolInputController={calculate:calculateAll,managesValidation:true,isValid:function(){return !!state.last[state.activeTab==='cgn'?'cgnat':state.activeTab]?.ok;},invalidate:function(){delete state.last[state.activeTab==='cgn'?'cgnat':state.activeTab];},resultActions:'#copyBtn,#csvBtn,#printBtn',inputControls:'[data-panel] input:not(#n64reverseIpv6),[data-panel] select'};


const T={
 en:{
  errors:{
   invalidIPv6:"Enter a valid IPv6 address or prefix.",
   invalidPrefix:"The child prefix must be equal to or longer than the parent prefix.",
   invalidIndex:"The preview start index is outside the parent prefix.",
   invalidIPv4:"Enter a valid IPv4 address.",
   invalidNAT:"Check the public IPv4, port range and session inputs.",
   invalidCGN:"Check the subscriber, public IPv4 and port-range inputs.",
   blockTooLarge:"The selected deterministic port block is larger than the usable port range.",
   unsupportedNAT64Prefix:"RFC 6052 mapping supports /32, /40, /48, /56, /64 or /96.",
   invalidUOctet:"For a /96 network-specific prefix, bits 64–71 (the u octet) must be zero.",
   prefixMismatch:"The IPv6 address does not belong to the selected translation prefix.",
   invalidNAT64:"Check the NAT64 prefix and address."
  },
  types:{
   "unspecified":"Unspecified","loopback":"Loopback","multicast":"Multicast",
   "link-local":"Link-local","unique-local":"Unique local","documentation":"Documentation",
   "ipv4-mapped":"IPv4-mapped","nat64-wkp":"NAT64 well-known prefix",
   "nat64-local-use":"NAT64 local-use prefix","global-unicast":"Global unicast","other":"Other",
   "global":"Global IPv4","private":"Private IPv4","shared-cgn":"Shared CGN space",
   "documentation":"Documentation","loopback":"Loopback","link-local":"Link-local",
   "multicast":"Multicast","reserved":"Reserved","benchmark":"Benchmark",
   "ietf-protocol":"IETF protocol assignment","this-network":"This network"
  },
  risk:{low:"Low",medium:"Medium",high:"High",critical:"Critical"},
  copied:"Result copied.",csv:"CSV exported.",saved:"Project saved.",cleared:"History cleared.",
  noHistory:"No saved planning projects.",load:"Load",delete:"Delete",
  confirmClear:"Clear all saved projects?",
  wkpWarning:"The RFC 6052 well-known prefix must not be used to represent non-global IPv4 addresses.",
  localUseNote:"64:ff9b:1::/48 is reserved for local-use IPv4/IPv6 translation within a domain.",
  portNamespace:"TCP and UDP have independent port namespaces; enabled protocols are counted separately.",
  deterministicNote:"A deterministic block normally reserves the same numeric block independently for each enabled transport protocol.",
  engineering:"Editable engineering estimate—not a vendor capacity guarantee or deployment approval."
 },
 zh:{
  errors:{
   invalidIPv6:"请输入有效的IPv6地址或前缀。",
   invalidPrefix:"子前缀长度必须大于或等于父前缀长度。",
   invalidIndex:"预览起始序号超出父前缀范围。",
   invalidIPv4:"请输入有效的IPv4地址。",
   invalidNAT:"请检查公网IPv4、端口范围及会话参数。",
   invalidCGN:"请检查用户数、公网IPv4及端口范围。",
   blockTooLarge:"确定性端口块大于可用端口范围。",
   unsupportedNAT64Prefix:"RFC 6052映射仅支持/32、/40、/48、/56、/64或/96。",
   invalidUOctet:"使用/96网络专用前缀时，第64—71位的u字节必须为零。",
   prefixMismatch:"IPv6地址不属于所选转换前缀。",
   invalidNAT64:"请检查NAT64前缀和地址。"
  },
  types:{
   "unspecified":"未指定地址","loopback":"环回地址","multicast":"组播地址",
   "link-local":"链路本地地址","unique-local":"唯一本地地址","documentation":"文档示例地址",
   "ipv4-mapped":"IPv4映射地址","nat64-wkp":"NAT64知名前缀",
   "nat64-local-use":"NAT64本地使用前缀","global-unicast":"全球单播地址","other":"其他地址",
   "global":"全球IPv4","private":"私网IPv4","shared-cgn":"CGN共享地址空间",
   "reserved":"保留地址","benchmark":"基准测试地址",
   "ietf-protocol":"IETF协议分配地址","this-network":"本网络地址"
  },
  risk:{low:"低",medium:"中",high:"高",critical:"严重"},
  copied:"结果已复制。",csv:"CSV已导出。",saved:"规划项目已保存。",cleared:"历史记录已清空。",
  noHistory:"暂无已保存的规划项目。",load:"载入",delete:"删除",
  confirmClear:"确认清空全部规划记录？",
  wkpWarning:"RFC 6052知名前缀不能用于表示非全球IPv4地址。",
  localUseNote:"64:ff9b:1::/48用于域内本地IPv4/IPv6转换。",
  portNamespace:"TCP和UDP拥有相互独立的端口命名空间，启用的协议分别计算容量。",
  deterministicNote:"确定性端口块通常在各传输协议中独立保留相同的数字端口块。",
  engineering:"结果为可编辑工程估算，不代表设备厂商容量承诺或正式部署审批。"
 }
};
T.es={...T.en,errors:{invalidIPv6:"Introduzca una dirección o prefijo IPv6 válido.",invalidPrefix:"El prefijo hijo debe ser igual o más largo que el prefijo padre.",invalidIndex:"El índice inicial está fuera del prefijo padre.",invalidIPv4:"Introduzca una dirección IPv4 válida.",invalidNAT:"Revise IPv4 pública, puertos y sesiones.",invalidCGN:"Revise suscriptores, IPv4 pública y puertos.",blockTooLarge:"El bloque de puertos supera el rango utilizable.",unsupportedNAT64Prefix:"RFC 6052 admite /32, /40, /48, /56, /64 o /96.",invalidUOctet:"Los bits 64–71 deben ser cero para este prefijo /96.",prefixMismatch:"La dirección IPv6 no pertenece al prefijo seleccionado.",invalidNAT64:"Revise el prefijo y la dirección NAT64."},types:{unspecified:"No especificada",loopback:"Bucle local",multicast:"Multidifusión","link-local":"Enlace local","unique-local":"Local única",documentation:"Documentación","ipv4-mapped":"IPv4 mapeada","nat64-wkp":"Prefijo conocido NAT64","nat64-local-use":"Prefijo NAT64 de uso local","global-unicast":"Unidifusión global",other:"Otra",global:"IPv4 global",private:"IPv4 privada","shared-cgn":"Espacio CGN compartido",reserved:"Reservada",benchmark:"Benchmark","ietf-protocol":"Asignación IETF","this-network":"Esta red"},risk:{low:"Bajo",medium:"Medio",high:"Alto",critical:"Crítico"},copied:"Resultado copiado.",csv:"CSV exportado.",saved:"Proyecto guardado.",cleared:"Historial borrado.",noHistory:"No hay proyectos guardados.",load:"Cargar",delete:"Eliminar",confirmClear:"¿Borrar todos los proyectos guardados?",wkpWarning:"El prefijo conocido RFC 6052 no debe representar IPv4 no global.",localUseNote:"Prefijo de uso local para traducción IPv4/IPv6 dentro del dominio.",portNamespace:"TCP y UDP tienen espacios de puertos independientes.",deterministicNote:"El bloque determinista se reserva por separado para cada protocolo.",engineering:"Estimación de ingeniería editable; no es garantía del proveedor."};
T.id={
 errors:{
  invalidIPv6:"Masukkan alamat IPv6 yang valid atau prefiksnya.",
  invalidPrefix:"Prefiks anak harus sama atau lebih panjang daripada prefiks induk.",
  invalidIndex:"Indeks awal pratinjau berada di luar prefiks induk.",
  invalidIPv4:"Masukkan alamat IPv4 yang valid.",
  invalidNAT:"Periksa IPv4 publik, rentang port, dan masukan sesi.",
  invalidCGN:"Periksa jumlah pelanggan, IPv4 publik, dan rentang port.",
  blockTooLarge:"Blok port deterministik yang dipilih lebih besar daripada rentang port yang dapat dipakai.",
  unsupportedNAT64Prefix:"Pemetaan RFC 6052 mendukung /32, /40, /48, /56, /64, atau /96.",
  invalidUOctet:"Untuk prefiks /96 khusus jaringan, bit 64–71 (oktet u) harus nol.",
  prefixMismatch:"Alamat IPv6 tidak termasuk dalam prefiks translasi yang dipilih.",
  invalidNAT64:"Periksa prefiks dan alamat NAT64."
 },
 types:{
  unspecified:"Tidak ditentukan",loopback:"Loopback",multicast:"Multicast",
  "link-local":"Tautan lokal","unique-local":"Lokal unik",documentation:"Dokumentasi",
  "ipv4-mapped":"IPv4 terpetakan","nat64-wkp":"Prefiks terkenal NAT64",
  "nat64-local-use":"Prefiks NAT64 pemakaian lokal","global-unicast":"Unicast global",other:"Lainnya",
  global:"IPv4 global",private:"IPv4 privat","shared-cgn":"Ruang CGN bersama",
  reserved:"Dicadangkan",benchmark:"Benchmark",
  "ietf-protocol":"Alokasi protokol IETF","this-network":"Jaringan ini"
 },
 risk:{low:"Rendah",medium:"Sedang",high:"Tinggi",critical:"Kritis"},
 copied:"Hasil disalin.",csv:"CSV diekspor.",saved:"Proyek disimpan.",cleared:"Riwayat dihapus.",
 noHistory:"Belum ada proyek perencanaan tersimpan.",load:"Muat",delete:"Hapus",
 confirmClear:"Hapus semua proyek tersimpan?",
 wkpWarning:"Prefiks terkenal RFC 6052 tidak boleh dipakai untuk mewakili alamat IPv4 non-global.",
 localUseNote:"64:ff9b:1::/48 dicadangkan untuk translasi IPv4/IPv6 pemakaian lokal di dalam domain.",
 portNamespace:"TCP dan UDP memiliki ruang nama port yang terpisah; protokol yang aktif dihitung sendiri-sendiri.",
 deterministicNote:"Blok deterministik biasanya mencadangkan blok angka yang sama secara terpisah untuk setiap protokol transpor yang aktif.",
 engineering:"Perkiraan rekayasa yang dapat diubah, bukan jaminan kapasitas pemasok atau persetujuan penerapan."
};
T.pt={
 errors:{
  invalidIPv6:"Informe um endereço IPv6 válido ou um prefixo.",
  invalidPrefix:"O prefixo filho deve ser igual ou mais longo que o prefixo pai.",
  invalidIndex:"O índice inicial da prévia está fora do prefixo pai.",
  invalidIPv4:"Informe um endereço IPv4 válido.",
  invalidNAT:"Confira o IPv4 público, a faixa de portas e as sessões.",
  invalidCGN:"Confira os assinantes, o IPv4 público e a faixa de portas.",
  blockTooLarge:"O bloco de portas determinístico selecionado é maior que a faixa de portas utilizável.",
  unsupportedNAT64Prefix:"O mapeamento do RFC 6052 aceita /32, /40, /48, /56, /64 ou /96.",
  invalidUOctet:"Em um prefixo /96 específico da rede, os bits 64–71 (o octeto u) devem ser zero.",
  prefixMismatch:"O endereço IPv6 não pertence ao prefixo de tradução selecionado.",
  invalidNAT64:"Confira o prefixo e o endereço NAT64."
 },
 types:{
  unspecified:"Não especificado",loopback:"Loopback",multicast:"Multicast",
  "link-local":"Link local","unique-local":"Local único",documentation:"Documentação",
  "ipv4-mapped":"IPv4 mapeado","nat64-wkp":"Prefixo conhecido NAT64",
  "nat64-local-use":"Prefixo NAT64 de uso local","global-unicast":"Unicast global",other:"Outro",
  global:"IPv4 global",private:"IPv4 privado","shared-cgn":"Espaço CGN compartilhado",
  reserved:"Reservado",benchmark:"Benchmark",
  "ietf-protocol":"Atribuição de protocolo IETF","this-network":"Esta rede"
 },
 risk:{low:"Baixo",medium:"Médio",high:"Alto",critical:"Crítico"},
 copied:"Resultado copiado.",csv:"CSV exportado.",saved:"Projeto salvo.",cleared:"Lista limpa.",
 noHistory:"Não há projetos de planejamento salvos.",load:"Carregar",delete:"Excluir",
 confirmClear:"Limpar todos os projetos salvos?",
 wkpWarning:"O prefixo conhecido do RFC 6052 não deve representar endereços IPv4 não globais.",
 localUseNote:"64:ff9b:1::/48 é reservado para tradução IPv4/IPv6 de uso local dentro de um domínio.",
 portNamespace:"TCP e UDP têm espaços de portas independentes; os protocolos ativos são contados separadamente.",
 deterministicNote:"Um bloco determinístico normalmente reserva o mesmo bloco numérico de forma independente para cada protocolo de transporte ativo.",
 engineering:"Estimativa de engenharia editável, não uma garantia de capacidade do fabricante nem uma aprovação de implantação."
};
Object.assign(T,T[lang]||T.en);
const defaultProject=lang==="id"?"Proyek perencanaan IPv6 dan NAT":(lang==="pt"?"Projeto de planejamento IPv6 e NAT":"IPv6 & NAT Planning Project");
const fallbackProject=lang==="id"?"Perencanaan IPv6 dan NAT":(lang==="pt"?"Planejamento IPv6 e NAT":"IPv6 & NAT Planning");
const RID={
 "Canonical IPv6":"IPv6 kanonis","Expanded IPv6":"IPv6 diperluas","Type":"Jenis","Parent network":"Jaringan induk","Parent last":"Akhir induk","Child prefix count":"Jumlah prefiks anak","Addresses per child":"Alamat per anak","Containing child":"Anak yang memuat","Containing index":"Indeks pemuat","Previous":"Sebelumnya","Next":"Berikutnya",
 "Public IPv4":"IPv4 publik","Subscribers":"Pelanggan","Raw ports/protocol":"Port mentah/protokol","Usable ports/protocol/IP":"Port yang dapat dipakai/protokol/IP","Enabled protocol pools":"Kumpulan protokol aktif","Mappings/public IPv4":"Pemetaan/IPv4 publik","Total mapping capacity":"Kapasitas pemetaan total","Required mappings":"Pemetaan yang diperlukan","Required public IPv4":"IPv4 publik yang diperlukan","Maximum subscribers":"Pelanggan maksimum","Sharing ratio":"Rasio berbagi","Capacity usage %":"Pemakaian kapasitas %","Risk":"Risiko",
 "Usable ports/IP":"Port yang dapat dipakai/IP","Port block size":"Blok port","Blocks/public IPv4":"Blok/IPv4 publik","Supported subscribers":"Pelanggan yang tertampung","Spare subscribers":"Cadangan pelanggan","Subscriber capacity %":"Kapasitas pelanggan %","TCP peak mappings/subscriber":"Pemetaan puncak TCP/pelanggan","UDP peak mappings/subscriber":"Pemetaan puncak UDP/pelanggan","Port block usage %":"Pemakaian blok port %","Active mappings":"Pemetaan aktif","Daily log events":"Peristiwa log harian","Daily log volume":"Volume log harian","Retention volume":"Volume simpan",
 "Translation prefix":"Prefiks translasi","Prefix length":"Panjang prefiks","IPv4":"IPv4","IPv4 type":"Jenis IPv4","Synthesized IPv6":"IPv6 hasil sintesis","WKP":"WKP","Local-use prefix":"Prefiks pemakaian lokal",
 "Field":"Bidang","Value":"Nilai"
};
const RPT={
 "Canonical IPv6":"IPv6 canônico","Expanded IPv6":"IPv6 expandido","Type":"Tipo","Parent network":"Rede pai","Parent last":"Fim do pai","Child prefix count":"Quantidade de prefixos filhos","Addresses per child":"Endereços por filho","Containing child":"Filho que contém","Containing index":"Índice que contém","Previous":"Anterior","Next":"Seguinte",
 "Public IPv4":"IPv4 público","Subscribers":"Assinantes","Raw ports/protocol":"Portas brutas/protocolo","Usable ports/protocol/IP":"Portas utilizáveis/protocolo/IP","Enabled protocol pools":"Pools de protocolos ativos","Mappings/public IPv4":"Mapeamentos/IPv4 público","Total mapping capacity":"Capacidade total de mapeamento","Required mappings":"Mapeamentos exigidos","Required public IPv4":"IPv4 público necessário","Maximum subscribers":"Máximo de assinantes","Sharing ratio":"Taxa de compartilhamento","Capacity usage %":"Uso da capacidade %","Risk":"Risco",
 "Usable ports/IP":"Portas utilizáveis/IP","Port block size":"Bloco de portas","Blocks/public IPv4":"Blocos/IPv4 público","Supported subscribers":"Assinantes atendidos","Spare subscribers":"Folga de assinantes","Subscriber capacity %":"Capacidade de assinantes %","TCP peak mappings/subscriber":"Mapeamentos de pico TCP/assinante","UDP peak mappings/subscriber":"Mapeamentos de pico UDP/assinante","Port block usage %":"Uso do bloco de portas %","Active mappings":"Mapeamentos ativos","Daily log events":"Eventos de log por dia","Daily log volume":"Volume diário de logs","Retention volume":"Volume da guarda",
 "Translation prefix":"Prefixo de tradução","Prefix length":"Comprimento do prefixo","IPv4":"IPv4","IPv4 type":"Tipo de IPv4","Synthesized IPv6":"IPv6 sintetizado","WKP":"WKP","Local-use prefix":"Prefixo de uso local",
 "Field":"Campo","Value":"Valor"
};
function field(en){if(lang==="id")return RID[en]||en;if(lang==="pt")return RPT[en]||en;return en}

function format(n,d=2){
 const v=Number(n);
 if(!Number.isFinite(v))return"—";
 return v.toLocaleString(locale,{maximumFractionDigits:d});
}
function formatInteger(n){return Number(n).toLocaleString(locale,{maximumFractionDigits:0})}
function exactCount(text,power){
 const s=String(text);
 if(s.length<=15)return Number(s).toLocaleString(locale);
 return `2^${power} (${s})`;
}
function toast(message){
 const el=$("toast");el.textContent=message;el.classList.add("show");
 setTimeout(()=>el.classList.remove("show"),1800);
}
function errorText(code){return T.errors[code]||code||"Error"}
function setText(id,value){const el=$(id);if(el)el.textContent=value}
function setRisk(id,risk){
 const el=$(id);if(!el)return;
 el.className=`risk-badge status ${risk} ${risk==="low"?"st-pass":risk==="medium"?"st-marginal":"st-fail"}`;
 el.textContent=T.risk[risk]||risk;
}
function showError(id,code){
 const el=$(id);el.hidden=false;el.textContent=errorText(code);
}
function clearError(id){const el=$(id);el.hidden=true;el.textContent=""}
function copyText(text){
 if(navigator.clipboard?.writeText)return navigator.clipboard.writeText(text);
 const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();
 return Promise.resolve();
}
function downloadCsv(rows,name){
 const csv=rows.map(row=>row.map(v=>`"${String(v??"").replaceAll('"','""')}"`).join(",")).join("\n");
 const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href);toast(T.csv);
}
function tabName(){
 return document.querySelector(`[data-tab="${state.activeTab}"]`)?.textContent.trim()||state.activeTab;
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
document.querySelectorAll("[data-tab]").forEach(btn=>btn.addEventListener("click",()=>activateTab(btn.dataset.tab)));
document.querySelectorAll('[data-tab]').forEach((button,index,list)=>button.addEventListener('keydown',event=>{let target;if(event.key==='ArrowRight')target=(index+1)%list.length;else if(event.key==='ArrowLeft')target=(index+list.length-1)%list.length;else if(event.key==='Home')target=0;else if(event.key==='End')target=list.length-1;else return;event.preventDefault();activateTab(list[target].dataset.tab);list[target].focus();}));


function fillFields(prefix,data){
 Object.entries(data).forEach(([key,value])=>{
  const el=$(`${prefix}${key}`);
  if(!el)return;
  if(el.type==="checkbox")el.checked=Boolean(value);
  else el.value=value;
 });
}

/* IPv6 planner */
function applyIPv6Preset(key){
 const p=P.ipv6[key];if(!p)return;
 fillFields("v6",p);calculateIPv6();
}


function formatIPv6Expanded(value){
 if(!value)return "";
 return String(value).replace(/:/g,":\u200b");
}

function calculateIPv6(){try{delete state.last.ipv6;
 clearError("v6Error");
 const result=E.planIPv6({
  address:$("v6address").value,
  parentPrefix:$("v6parentPrefix").value,
  childPrefix:$("v6childPrefix").value,
  startIndex:$("v6startIndex").value,
  previewCount:$("v6previewCount").value
 });
 if(!result.ok){showError("v6Error",result.error);return}
 state.last.ipv6=result;
 setText("v6Canonical",result.canonical||result.input);
 setText("v6Expanded",result.canonical||result.input);
 setText("v6Type",T.types[result.type]||result.type);setText("v6TypeBadge",T.types[result.type]||result.type);
 setText("v6ParentNetwork",result.parentNetwork);
 setText("v6ParentLast",`/${result.parentPrefix} → /${result.childPrefix}`);
 setText("v6ChildCount",exactCount(result.childCount,result.childCountPower));
 setText("v6AddressesPerChild",exactCount(result.addressesPerChild,result.addressesPower));
 setText("v6Containing",result.containingCidr);
 setText("v6ContainingIndex",result.containingIndex);
 setText("v6Previous",result.previous||"—");
 setText("v6Next",result.next||"—");
 $("v6PreviewBody").innerHTML=result.preview.map(row=>`<tr><td>${row.index}</td><td><code>${row.cidr}</code></td></tr>`).join("");
}finally{syncActiveContract();}}
function ipv6Report(r){
 return[
  [field("Canonical IPv6"),r.input],[field("Expanded IPv6"),r.expanded],[field("Type"),T.types[r.type]||r.type],
  [field("Parent network"),r.parentNetwork],[field("Parent last"),r.parentLast],
  [field("Child prefix count"),r.childCount],[field("Addresses per child"),r.addressesPerChild],
  [field("Containing child"),r.containingCidr],[field("Containing index"),r.containingIndex],
  [field("Previous"),r.previous||""],[field("Next"),r.next||""]
 ];
}

/* NAT44 */
function applyNat44Preset(key){
 const p=P.nat44[key];if(!p)return;
 fillFields("n44",p);calculateNat44();
}
function calculateNat44(){try{delete state.last.nat44;
 clearError("n44Error");
 const r=E.nat44Capacity({
  publicIps:$("n44publicIps").value,subscribers:$("n44subscribers").value,
  portStart:$("n44portStart").value,portEnd:$("n44portEnd").value,
  reservePct:$("n44reservePct").value,allocationPct:$("n44allocationPct").value,
  sessionsPerSubscriber:$("n44sessionsPerSubscriber").value,safetyPct:$("n44safetyPct").value,
  tcpEnabled:$("n44tcpEnabled").checked,udpEnabled:$("n44udpEnabled").checked
 });
 if(!r.ok){showError("n44Error",r.error);return}
 state.last.nat44=r;
 setText("n44RawPorts",formatInteger(r.rawPorts));
 setText("n44UsablePorts",formatInteger(r.usablePerProtocol));
 setText("n44Protocols",String(r.protocols));
 setText("n44MappingsPerIp",formatInteger(r.mappingsPerIp));
 setText("n44TotalMappings",formatInteger(r.totalMappings));
 setText("n44RequiredMappings",formatInteger(r.requiredMappings));setText("n44DemandLabel",formatInteger(r.requiredMappings));
 setText("n44RequiredPublicIps",formatInteger(r.requiredPublicIps));
 setText("n44MaxSubscribers",formatInteger(r.maxSubscribers));
 setText("n44SharingRatio",`${format(r.sharingRatio,1)} : 1`);
 setText("n44MappingsPerSubscriber",format(r.mappingsPerSubscriber,0));
 setText("n44Usage",`${format(r.usagePct,1)}%`);
 setRisk("n44Risk",r.risk);
 $("n44Bar").style.width=`${Math.min(100,Math.max(0,r.usagePct))}%`;
 $("n44Bar").className=`bar-fill ${r.risk}`;
 setText("n44NamespaceNote",T.portNamespace);
}finally{syncActiveContract();}}
function nat44Report(r){
 return[
  [field("Public IPv4"),r.publicIps],[field("Subscribers"),r.subscribers],[field("Raw ports/protocol"),r.rawPorts],
  [field("Usable ports/protocol/IP"),r.usablePerProtocol],[field("Enabled protocol pools"),r.protocols],
  [field("Mappings/public IPv4"),r.mappingsPerIp],[field("Total mapping capacity"),r.totalMappings],
  [field("Required mappings"),r.requiredMappings],[field("Required public IPv4"),r.requiredPublicIps],
  [field("Maximum subscribers"),r.maxSubscribers],[field("Sharing ratio"),r.sharingRatio],
  [field("Capacity usage %"),r.usagePct],[field("Risk"),T.risk[r.risk]]
 ];
}

/* CGNAT */
function applyCgnPreset(key){
 const p=P.cgnat[key];if(!p)return;
 fillFields("cgn",p);calculateCgn();
}
function calculateCgn(){try{delete state.last.cgnat;
 clearError("cgnError");
 const r=E.cgnatCapacity({
  subscribers:$("cgnsubscribers").value,publicIps:$("cgnpublicIps").value,
  portStart:$("cgnportStart").value,portEnd:$("cgnportEnd").value,
  reservePct:$("cgnreservePct").value,allocationPct:$("cgnallocationPct").value,
  blockSize:$("cgnblockSize").value,activePct:$("cgnactivePct").value,
  peakSessions:$("cgnpeakSessions").value,tcpPct:$("cgntcpPct").value,
  sessionsPerHour:$("cgnsessionsPerHour").value,eventsPerSession:$("cgneventsPerSession").value,
  bytesPerEvent:$("cgnbytesPerEvent").value,retentionDays:$("cgnretentionDays").value
 });
 if(!r.ok){showError("cgnError",r.error);return}
 state.last.cgnat=r;
 setText("cgnUsablePorts",formatInteger(r.usablePorts));
 setText("cgnBlocksPerIp",formatInteger(r.blocksPerIp));
 setText("cgnSupportedSubscribers",formatInteger(r.supportedSubscribers));
 setText("cgnRequiredPublicIps",formatInteger(r.requiredPublicIps));
 setText("cgnSpareSubscribers",formatInteger(r.spareSubscribers));
 setText("cgnUnusedPorts",formatInteger(r.unusedPortsPerIp));
 setText("cgnSharingRatio",`${format(r.sharingRatio,1)} : 1`);
 setText("cgnCapacityPct",`${format(r.capacityPct,1)}%`);
 setText("cgnTcpPeak",formatInteger(r.tcpPeak));
 setText("cgnUdpPeak",formatInteger(r.udpPeak));
 setText("cgnBlockUsage",`${format(r.blockUsagePct,1)}%`);
 setText("cgnActiveSubscribers",formatInteger(r.activeSubscribers));
 setText("cgnActiveMappings",formatInteger(r.activeMappings));
 setText("cgnDailyEvents",formatInteger(r.dailyEvents));
 setText("cgnDailyLogs",E.formatBytes(r.dailyLogBytes));
 setText("cgnRetentionLogs",E.formatBytes(r.retentionBytes));
 setRisk("cgnSubscriberRisk",r.subscriberRisk);
 setRisk("cgnPortRisk",r.portRisk);
 $("cgnCapacityBar").style.width=`${Math.min(100,Math.max(0,r.capacityPct))}%`;
 $("cgnCapacityBar").className=`bar-fill ${r.subscriberRisk}`;
 $("cgnPortBar").style.width=`${Math.min(100,Math.max(0,r.blockUsagePct))}%`;
 $("cgnPortBar").className=`bar-fill ${r.portRisk}`;
 setText("cgnDeterministicNote",T.deterministicNote);
}finally{syncActiveContract();}}
function cgnReport(r){
 return[
  [field("Subscribers"),r.subscribers],[field("Public IPv4"),r.publicIps],[field("Usable ports/IP"),r.usablePorts],
  [field("Port block size"),r.blockSize],[field("Blocks/public IPv4"),r.blocksPerIp],
  [field("Supported subscribers"),r.supportedSubscribers],[field("Required public IPv4"),r.requiredPublicIps],
  [field("Spare subscribers"),r.spareSubscribers],[field("Sharing ratio"),r.sharingRatio],
  [field("Subscriber capacity %"),r.capacityPct],[field("TCP peak mappings/subscriber"),r.tcpPeak],
  [field("UDP peak mappings/subscriber"),r.udpPeak],[field("Port block usage %"),r.blockUsagePct],
  [field("Active mappings"),r.activeMappings],[field("Daily log events"),r.dailyEvents],
  [field("Daily log volume"),E.formatBytes(r.dailyLogBytes)],[field("Retention volume"),E.formatBytes(r.retentionBytes)]
 ];
}

/* NAT64 */
function applyNat64Preset(key){
 const p=P.nat64[key];if(!p)return;
 fillFields("n64",p);calculateNat64();
}
function calculateNat64(){try{delete state.last.nat64;
 clearError("n64Error");
 const r=E.nat64Embed($("n64prefix").value,$("n64ipv4").value);
 if(!r.ok){showError("n64Error",r.error);return}
 state.last.nat64=r;
 setText("n64PrefixResult",r.prefix);
 setText("n64Ipv4Result",r.ipv4);
 setText("n64Ipv4Type",T.types[r.ipv4Type]||r.ipv4Type);
 setText("n64Ipv6Result",r.ipv6);
 setText("n64Expanded",r.expanded);
 $("n64reverseIpv6").value=r.ipv6;
 const notes=[];
 if(r.isLocalUse)notes.push(T.localUseNote);
 if(r.wkpNonGlobalWarning)notes.push(T.wkpWarning);
 notes.push(T.engineering);
 $("n64Warnings").innerHTML=notes.map(x=>`<li>${x}</li>`).join("");
 calculateNat64Reverse();
}finally{syncActiveContract();}}
function calculateNat64Reverse(){
 clearError("n64ReverseError");
 const r=E.nat64Extract($("n64prefix").value,$("n64reverseIpv6").value);
 if(!r.ok){showError("n64ReverseError",r.error);setText("n64ReverseIpv4","—");return}
 state.last.nat64Reverse=r;
 setText("n64ReverseIpv4",r.ipv4);
 setText("n64ReverseType",T.types[r.ipv4Type]||r.ipv4Type);
}
function nat64Report(r){
 return[
  [field("Translation prefix"),r.prefix],[field("Prefix length"),r.prefixLength],[field("IPv4"),r.ipv4],
  [field("IPv4 type"),T.types[r.ipv4Type]||r.ipv4Type],[field("Synthesized IPv6"),r.ipv6],
  [field("Expanded IPv6"),r.expanded],[field("WKP"),r.isWkp],[field("Local-use prefix"),r.isLocalUse]
 ];
}

/* Actions */
function activeReport(){
 const key=state.activeTab;
 const r=state.last[key==="cgn"?"cgnat":key];
 if(!r)return[];
 if(key==="ipv6")return ipv6Report(r);
 if(key==="nat44")return nat44Report(r);
 if(key==="cgn")return cgnReport(r);
 if(key==="nat64")return nat64Report(r);
 return[];
}
function copyActive(){
 const rows=activeReport();
 if(!rows.length)return;
 const text=[`NetEngineerLab ${tabName()}`,...rows.map(row=>`${row[0]}: ${row[1]}`),T.engineering].join("\n");
 copyText(text).then(()=>toast(T.copied));
}
function csvActive(){
 const rows=activeReport();
 if(!rows.length)return;
 downloadCsv([[field("Field"),field("Value")],...rows],"netengineerlab-ipv6-nat-planning.csv");
}
function collectInputs(){
 const values={};
 document.querySelectorAll("input[id],select[id]").forEach(el=>{
  if(el.closest("[data-panel]")){
   values[el.id]=el.type==="checkbox"?el.checked:el.value;
  }
 });
 return values;
}
function saveProject(){
 const history=JSON.parse(localStorage.getItem("nelIpv6NatHistory")||"[]");
 history.unshift({
  id:Date.now(),time:new Date().toISOString(),name:$("projectName").value.trim()||fallbackProject,
  activeTab:state.activeTab,inputs:collectInputs()
 });
 localStorage.setItem("nelIpv6NatHistory",JSON.stringify(history.slice(0,12)));
 renderHistory();toast(T.saved);
}
function loadProject(item){
 Object.entries(item.inputs||{}).forEach(([id,value])=>{
  const el=$(id);if(!el)return;
  if(el.type==="checkbox")el.checked=Boolean(value);else el.value=value;
 });
 $("projectName").value=item.name||fallbackProject;
 activateTab(item.activeTab||"ipv6");
 calculateAll();
 scrollTo({top:0,behavior:"smooth"});
}
function renderHistory(){
 const history=JSON.parse(localStorage.getItem("nelIpv6NatHistory")||"[]");
 const root=$("historyList");
 if(!history.length){root.innerHTML=`<div class="empty">${T.noHistory}</div>`;return}
 root.innerHTML=history.map((item,index)=>`<article class="history-item">
  <div><strong>${escapeHtml(item.name)}</strong><small>${new Date(item.time).toLocaleString(locale)}</small></div>
  <span>${escapeHtml(item.activeTab)}</span>
  <button type="button" data-load="${index}">${T.load}</button>
  <button type="button" class="danger-button" data-delete="${index}">${T.delete}</button>
 </article>`).join("");
 root.querySelectorAll("[data-load]").forEach(btn=>btn.addEventListener("click",()=>loadProject(history[Number(btn.dataset.load)])));
 root.querySelectorAll("[data-delete]").forEach(btn=>btn.addEventListener("click",()=>{
  history.splice(Number(btn.dataset.delete),1);localStorage.setItem("nelIpv6NatHistory",JSON.stringify(history));renderHistory();
 }));
}
function escapeHtml(text){return String(text).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function calculateAll(){calculateIPv6();calculateNat44();calculateCgn();calculateNat64()}
function resetAll(){
 $("projectName").value=defaultProject;
 $("v6Preset").value="enterprise";applyIPv6Preset("enterprise");
 $("n44Preset").value="smallEnterprise";applyNat44Preset("smallEnterprise");
 $("cgnPreset").value="deterministic1024";applyCgnPreset("deterministic1024");
 $("n64Preset").value="localUse";applyNat64Preset("localUse");
}

/* Bind */
$("v6Preset").addEventListener("change",e=>applyIPv6Preset(e.target.value));
$("n44Preset").addEventListener("change",e=>applyNat44Preset(e.target.value));
$("cgnPreset").addEventListener("change",e=>applyCgnPreset(e.target.value));
$("n64Preset").addEventListener("change",e=>applyNat64Preset(e.target.value));
$("v6Calculate").addEventListener("click",calculateIPv6);
$("n44Calculate").addEventListener("click",calculateNat44);
$("cgnCalculate").addEventListener("click",calculateCgn);
$("n64Calculate").addEventListener("click",calculateNat64);
$("n64ReverseCalculate").addEventListener("click",calculateNat64Reverse);
$("copyBtn").addEventListener("click",copyActive);
$("csvBtn").addEventListener("click",csvActive);
$("saveBtn").addEventListener("click",saveProject);
$("printBtn").addEventListener("click",()=>window.print());
$("resetBtn").addEventListener("click",resetAll);
$("clearHistoryBtn").addEventListener("click",()=>{if(confirm(T.confirmClear)){localStorage.removeItem("nelIpv6NatHistory");renderHistory();toast(T.cleared)}});

document.querySelectorAll("[data-panel] input,[data-panel] select").forEach(el=>{
 el.addEventListener("change",()=>{
  if(el.id.endsWith("Preset"))return;
  if(el.closest('[data-panel="ipv6"]'))calculateIPv6();
  if(el.closest('[data-panel="nat44"]'))calculateNat44();
  if(el.closest('[data-panel="cgn"]'))calculateCgn();
  if(el.closest('[data-panel="nat64"]')){
   if(el.id==="n64reverseIpv6")calculateNat64Reverse();else calculateNat64();
  }
 });
});

const initial=location.hash.replace("#","");
activateTab(["ipv6","nat44","cgn","nat64"].includes(initial)?initial:"ipv6");
resetAll();renderHistory();
})();





