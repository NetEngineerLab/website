const $=id=>document.getElementById(id);
const LANG=(document.documentElement.lang||"en").toLowerCase().startsWith("zh")?"zh":((document.documentElement.lang||"en").toLowerCase().startsWith("id")?"id":((document.documentElement.lang||"en").toLowerCase().startsWith("pt")?"pt":"en"));
const T={
 zh:{
  healthy:"✓ 正常",warning:"⚠ 弱光预警",failed:"✕ 严重弱光",overload:"⚡ 光功率过高",nosignal:"○ 疑似无光",
  invalid:"请检查输入：数量必须为非负整数，衰减系数必须大于0，分光损耗必须来自支持列表，疑似无光门限必须低于灵敏度，灵敏度必须低于过载门限。",
  invalidBadge:"输入无效",
  copied:"结果已复制",saved:"记录已保存",csv:"CSV 已导出",empty:"暂无记录。完成诊断后点击“保存记录”。",confirm:"确定清空全部记录吗？",
  healthyText:"实测接收光功率位于设备工作窗口内，并保留了足够余量。若业务仍异常，应继续检查ONU注册、误码、光模块状态和上层业务配置。",
  warningText:"实测光功率仍高于接收灵敏度，但余量偏小，属于弱光预警。建议安排主动维护，优先检查活动连接器、尾纤弯曲、分光级联和熔接点。",
  failedText:"实测光功率低于接收灵敏度，链路可能出现频繁掉线、注册失败或误码。应尽快定位额外损耗或分光设计问题。",
  overloadText:"实测光功率高于接收机过载门限，存在接收饱和风险。应核对光模块等级、直连场景和是否需要合适的光衰减器。",
  nosignalText:"实测值达到疑似无光门限。优先检查光纤断裂、连接器脱落、错误端口、OLT发光异常、严重弯曲或分光器故障。",
  causesHealthy:["检查ONU在线状态和注册日志","检查误码、丢包及业务配置","核对实测值是否稳定波动"],
  causesWarning:["清洁SC/APC连接器和适配器","检查皮线光缆弯曲与受压","检查分光器级联及端口","复测熔接点与尾纤损耗"],
  causesFailed:["使用OTDR定位异常损耗或断点","检查主干、配线和入户段连接","核对分光比是否超设计","检查OLT发光功率和ONU门限"],
  causesOverload:["核对设备光模块等级是否匹配","避免高功率光模块短距离直连","按规范增加合适光衰减器","确认测量点和仪表量程"],
  causesNoSignal:["确认OLT端口是否正常发光","检查光纤跳接和端口对应关系","检查断纤、脱落和严重弯曲","使用红光笔/OTDR逐段定位"]
 },
 en:{
  healthy:"✓ Normal",warning:"⚠ Weak-light caution",failed:"✕ Critical weak light",overload:"⚡ Optical overload",nosignal:"○ Possible no signal",
  invalid:"Check inputs. Counts must be non-negative integers; attenuation must be positive; splitter loss must be supported; no-signal must be below sensitivity, and sensitivity below overload.",
  invalidBadge:"Invalid input",
  copied:"Result copied",saved:"Record saved",csv:"CSV exported",empty:"No saved records yet.",confirm:"Clear all saved records?",
  healthyText:"Measured receive power is inside the receiver window with adequate margin. If service is still abnormal, check ONU registration, errors, optics and service configuration.",
  warningText:"Measured power remains above sensitivity, but margin is limited. Schedule proactive maintenance and inspect connectors, bending, splitter cascade and splices.",
  failedText:"Measured power is below receiver sensitivity and may cause drops, registration failure or errors. Locate excess loss or splitter design problems promptly.",
  overloadText:"Measured power exceeds the receiver overload threshold and may saturate the receiver. Verify optical class, short-reach direct links and attenuation requirements.",
  nosignalText:"The measured value reaches the possible no-signal threshold. Check fiber breaks, disconnected connectors, wrong ports, OLT laser faults, severe bending or splitter failure.",
  causesHealthy:["Check ONU online and registration logs","Check errors, packet loss and service settings","Confirm that measured power is stable"],
  causesWarning:["Clean SC/APC connectors and adapters","Inspect drop cable bending or crushing","Review splitter cascade and ports","Retest splices and patch cords"],
  causesFailed:["Use OTDR to locate excess loss or breaks","Inspect feeder, distribution and drop sections","Verify split ratio against design","Check OLT transmit power and ONU threshold"],
  causesOverload:["Verify optical module class compatibility","Avoid high-power short direct connections","Add a suitable attenuator when required","Confirm measurement point and meter range"],
  causesNoSignal:["Confirm that the OLT port is transmitting","Verify patching and port mapping","Inspect breaks, disconnections and severe bends","Use a VFL or OTDR for sectional testing"]
 },
 id:{
  healthy:"✓ Kondisi normal",warning:"⚠ Peringatan cahaya lemah",failed:"✕ Cahaya lemah kritis",overload:"⚡ Kelebihan beban optik",nosignal:"○ Kemungkinan tanpa sinyal",
  invalid:"Periksa masukan. Jumlah harus bilangan bulat nonnegatif; redaman harus positif; rugi splitter harus didukung; ambang tanpa sinyal harus di bawah sensitivitas, dan sensitivitas di bawah kelebihan beban.",
  invalidBadge:"Masukan tidak valid",
  copied:"Hasil disalin",saved:"Catatan disimpan",csv:"CSV diekspor",empty:"Belum ada catatan tersimpan.",confirm:"Hapus semua catatan tersimpan?",
  healthyText:"Daya terima yang terukur berada di dalam jendela penerima dengan margin yang cukup. Jika layanan tetap tidak normal, periksa registrasi ONU, galat, optik, dan konfigurasi layanan.",
  warningText:"Daya yang terukur masih di atas sensitivitas, tetapi marginnya terbatas. Jadwalkan pemeliharaan dan periksa konektor, tekukan, kaskade splitter, serta sambungan.",
  failedText:"Daya yang terukur berada di bawah sensitivitas penerima dan dapat menyebabkan putus, gagal registrasi, atau galat. Temukan rugi berlebih atau masalah desain splitter segera.",
  overloadText:"Daya yang terukur melebihi ambang kelebihan beban penerima dan dapat menjenuhkan penerima. Periksa kelas optik, tautan langsung jarak pendek, dan kebutuhan redaman.",
  nosignalText:"Nilai yang terukur mencapai ambang kemungkinan tanpa sinyal. Periksa serat putus, konektor terlepas, port yang salah, gangguan laser OLT, tekukan parah, atau kegagalan splitter.",
  causesHealthy:["Periksa ONU yang beroperasi dan log registrasi","Periksa galat, kehilangan paket, dan pengaturan layanan","Pastikan daya yang terukur stabil"],
  causesWarning:["Bersihkan konektor dan adapter SC/APC","Periksa tekukan atau himpitan kabel drop","Tinjau kaskade dan port splitter","Uji ulang sambungan dan patch cord"],
  causesFailed:["Pakai OTDR untuk menemukan rugi berlebih atau putus","Periksa bagian feeder, distribusi, dan drop","Cocokkan rasio split dengan desain","Periksa daya pancar OLT dan ambang ONU"],
  causesOverload:["Periksa kesesuaian kelas modul optik","Hindari sambungan langsung pendek berdaya tinggi","Tambahkan attenuator yang sesuai bila perlu","Pastikan titik pembacaan dan rentang meter"],
  causesNoSignal:["Pastikan port OLT memancarkan","Periksa patching dan pemetaan port","Periksa putus, konektor terlepas, dan tekukan parah","Pakai VFL atau OTDR untuk uji per bagian"]
 },
 pt:{
  healthy:"✓ Condição normal",warning:"⚠ Alerta de luz fraca",failed:"✕ Luz fraca crítica",overload:"⚡ Sobrecarga óptica",nosignal:"○ Possível ausência de sinal",
  invalid:"Verifique as entradas. As quantidades devem ser inteiros não negativos; a atenuação deve ser positiva; a perda do splitter deve ser suportada; a ausência de sinal deve ficar abaixo da sensibilidade, e a sensibilidade abaixo da sobrecarga.",
  invalidBadge:"Entrada inválida",
  copied:"Resultado copiado",saved:"Registro salvo",csv:"CSV exportado",empty:"Ainda não há registros salvos.",confirm:"Limpar todos os registros salvos?",
  healthyText:"A potência de recepção medida está dentro da janela do receptor com margem adequada. Se o serviço continuar anormal, verifique o registro da ONU, erros, óptica e a configuração do serviço.",
  warningText:"A potência medida continua acima da sensibilidade, mas a margem é limitada. Programe manutenção e inspecione conectores, curvatura, cascata do splitter e emendas.",
  failedText:"A potência medida está abaixo da sensibilidade do receptor e pode causar quedas, falha de registro ou erros. Localize a perda excedente ou problemas de projeto do splitter sem demora.",
  overloadText:"A potência medida excede o limiar de sobrecarga do receptor e pode saturá-lo. Verifique a classe óptica, enlaces diretos curtos e a necessidade de atenuação.",
  nosignalText:"O valor medido atinge o limiar de possível ausência de sinal. Verifique fibra rompida, conectores soltos, portas erradas, falha do laser da OLT, curvatura severa ou falha do splitter.",
  causesHealthy:["Verifique a ONU em serviço e os registros de registro","Verifique erros, perda de pacotes e ajustes de serviço","Confirme que a potência medida está estável"],
  causesWarning:["Limpe conectores e adaptadores SC/APC","Inspecione curvatura ou esmagamento do cabo drop","Revise a cascata e as portas do splitter","Meça de novo emendas e cordões"],
  causesFailed:["Use OTDR para localizar perda excedente ou rompimento","Inspecione feeder, distribuição e drop","Confira a razão de divisão com o projeto","Verifique a potência de transmissão da OLT e o limiar da ONU"],
  causesOverload:["Verifique a compatibilidade da classe do módulo óptico","Evite ligações diretas curtas de alta potência","Adicione um atenuador adequado quando necessário","Confirme o ponto de medição e a faixa do medidor"],
  causesNoSignal:["Confirme que a porta da OLT está transmitindo","Verifique o patching e o mapeamento de portas","Inspecione rompimentos, desconexões e curvaturas severas","Use VFL ou OTDR para ensaio por trecho"]
 }
};
const attenuationMap={"1310":0.35,"1490":0.30,"1550":0.20};
const presets={
 custom:null,
 "gpon-b":{measured:-18,sens:-27,over:-8,noSignal:-40,warning:3,tx:1.5,wave:"1490",distance:10,s1:"10.5",s2:"10.5"},
 "gpon-c":{measured:-22,sens:-30,over:-8,noSignal:-40,warning:3,tx:3,wave:"1490",distance:15,s1:"17",s2:"0"},
 epon:{measured:-19,sens:-27,over:-3,noSignal:-40,warning:3,tx:2,wave:"1490",distance:10,s1:"13.8",s2:"0"},
 customWeak:{measured:-26,sens:-27,over:-8,noSignal:-40,warning:3,tx:1.5,wave:"1490",distance:10,s1:"13.8",s2:"0"}
};
let last=null;
function n(id){return Number.parseFloat($(id).value)}
function invalidate(){
 last=null;
 ["measuredResult","sensitivityMargin","overloadMargin","receiverWindow","expectedRx","deviation","inferredExtra","modeledLoss","fiberLoss","spliceTotal","connectorTotal","splitterLoss"].forEach(id=>$(id).textContent="—");
 $("splitRatio").textContent="—";$("gaugePower").textContent="—";$("gaugeMarker").style.left="0";
 $("healthBadge").textContent=T[LANG].invalidBadge;$("summaryCard").className="summary-card";$("diagnosis").className="diagnosis diagnosis-box";
 $("diagnosisText").textContent=T[LANG].invalid;$("causeList").innerHTML="";$("validation").textContent=T[LANG].invalid;
 ["copyBtn","saveBtn","csvBtn","printBtn"].forEach(id=>$(id).disabled=true);
}
function setAttenuation(){
 const wave=$("wavelength").value;
 if(attenuationMap[wave]!==undefined){$("attenuation").value=attenuationMap[wave].toFixed(2);$("attenuation").readOnly=true}else{$("attenuation").readOnly=false}
}
function applyPreset(){
 const p=presets[$("preset").value];if(!p)return;
 $("measuredRx").value=p.measured;$("rxSensitivity").value=p.sens;$("rxOverload").value=p.over;$("noSignalThreshold").value=p.noSignal;$("warningMargin").value=p.warning;
 $("txPower").value=p.tx;$("wavelength").value=p.wave;$("distance").value=p.distance;$("splitter1").value=p.s1;$("splitter2").value=p.s2;setAttenuation();calculate();
}
function setMode(mode){
 document.querySelectorAll(".mode-tab").forEach(b=>{const active=b.dataset.mode===mode;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active))});
 $("modelFields").hidden=mode==="measured";
 $("modelResults").hidden=mode==="measured";
 $("modelFields").classList.toggle("hidden",mode==="measured");
 $("modelResults").classList.toggle("hidden",mode==="measured");
 $("modeHint").textContent=mode==="measured"
  ?(LANG==="zh"?"仅依据实测光功率和接收机门限进行快速诊断。":"Quick diagnosis from measured power and receiver limits.")
  :(LANG==="zh"?"同时建立链路模型，比较理论接收功率与实测值。":"Build a link model and compare expected versus measured receive power.");
 calculate();
}
function currentMode(){return document.querySelector(".mode-tab.active")?.dataset.mode||"model"}
function calculate(){
 try {

 const v={
  project:$("projectName").value.trim()||"Untitled",mode:currentMode(),measured:n("measuredRx"),sens:n("rxSensitivity"),over:n("rxOverload"),noSignal:n("noSignalThreshold"),warning:n("warningMargin"),
  tx:n("txPower"),distance:n("distance"),attenuation:n("attenuation"),spliceCount:n("spliceCount"),spliceLoss:n("spliceLoss"),connectorCount:n("connectorCount"),connectorLoss:n("connectorLoss"),
  s1:n("splitter1"),s2:n("splitter2"),other:n("otherLoss"),wavelength:$("wavelength").value
 };
 const result=window.NELOnuRxPowerEngine.calculate(v);
 if(!result.ok){invalidate();return}$("validation").textContent="";
 const {sensitivityMargin,overloadMargin,receiverWindow,status,fiberLoss,spliceTotal,connectorTotal,splitterLoss,modeledLoss,expectedRx,deviation,inferredExtra,ratio}=result;
 last={...v,sensitivityMargin,overloadMargin,receiverWindow,status,fiberLoss,spliceTotal,connectorTotal,splitterLoss,modeledLoss,expectedRx,deviation,inferredExtra,ratio,timestamp:new Date().toISOString()};
 const set=(id,x)=>$(id).textContent=x.toFixed(2);
 set("measuredResult",v.measured);set("sensitivityMargin",sensitivityMargin);set("overloadMargin",overloadMargin);set("receiverWindow",receiverWindow);
 if(v.mode==="model"){
  set("expectedRx",expectedRx);set("deviation",deviation);set("inferredExtra",inferredExtra);set("modeledLoss",modeledLoss);set("fiberLoss",fiberLoss);set("spliceTotal",spliceTotal);set("connectorTotal",connectorTotal);set("splitterLoss",splitterLoss);$("splitRatio").textContent="1:"+ratio;
 }else{
  ["expectedRx","deviation","inferredExtra","modeledLoss","fiberLoss","spliceTotal","connectorTotal","splitterLoss","splitRatio"].forEach(id=>$(id).textContent="—");
 }
 const summary=$("summaryCard"),diag=$("diagnosis"),badge=$("healthBadge");summary.className="summary-card "+status;diag.className="diagnosis diagnosis-box "+status;badge.textContent=T[LANG][status];badge.className="health-badge status "+({healthy:"st-pass",warning:"st-marginal",failed:"st-fail"}[status]||"st-fail");
 $("diagnosisText").textContent=T[LANG][status+"Text"];
 const causeKey={healthy:"causesHealthy",warning:"causesWarning",failed:"causesFailed",overload:"causesOverload",nosignal:"causesNoSignal"}[status];
 const causes=T[LANG][causeKey]||[];
 $("causeList").innerHTML=causes.map((x,i)=>`<li><b>${i+1}.</b> ${x}</li>`).join("");
 const min=v.noSignal,max=v.over+5,clamped=Math.max(min,Math.min(max,v.measured)),pos=(clamped-min)/(max-min)*100;$("gaugeMarker").style.left=`calc(${pos}% - 2px)`;
 $("gaugePower").textContent=v.measured.toFixed(2)+" dBm";
 $("modelResults").classList.toggle("hidden",v.mode==="measured");
 ["copyBtn","saveBtn","csvBtn","printBtn"].forEach(id=>$(id).disabled=false);
 if(typeof nelTrack==="function")nelTrack("onu_rx_diagnosis",{status,mode:v.mode,measured_rx:Number(v.measured.toFixed(2)),split_ratio:ratio});

 } finally { window.NELToolInputController?.sync?.(); }
}
function reset(){
 $("preset").value="gpon-b";$("projectName").value="ONU Optical Power Check";$("measuredRx").value=-18;$("rxSensitivity").value=-27;$("rxOverload").value=-8;$("noSignalThreshold").value=-40;$("warningMargin").value=3;
 $("txPower").value=1.5;$("distance").value=10;$("wavelength").value="1490";setAttenuation();$("spliceCount").value=6;$("spliceLoss").value=.10;$("connectorCount").value=4;$("connectorLoss").value=.30;$("splitter1").value="10.5";$("splitter2").value="10.5";$("otherLoss").value=0;setMode("model");
}
function report(){
 if(!last)calculate();if(!last)return null;const r=last;
 const lines=["NetEngineerLab - ONU RX Power Diagnosis",`${LANG==="zh"?"工程":"Project"}: ${r.project}`,`${LANG==="zh"?"实测接收功率":"Measured RX"}: ${r.measured.toFixed(2)} dBm`,`${LANG==="zh"?"灵敏度余量":"Sensitivity margin"}: ${r.sensitivityMargin.toFixed(2)} dB`,`${LANG==="zh"?"过载余量":"Overload margin"}: ${r.overloadMargin.toFixed(2)} dB`];
 if(r.mode==="model")lines.push(`${LANG==="zh"?"理论接收功率":"Expected RX"}: ${r.expectedRx.toFixed(2)} dBm`,`${LANG==="zh"?"实测偏差":"Measured deviation"}: ${r.deviation.toFixed(2)} dB`,`${LANG==="zh"?"推算额外损耗":"Inferred excess loss"}: ${r.inferredExtra.toFixed(2)} dB`);
 lines.push(`${LANG==="zh"?"状态":"Status"}: ${T[LANG][r.status]}`);return lines.join("\n")
}
function temp(btn,msg){const old=btn.innerHTML;btn.textContent=msg;setTimeout(()=>btn.innerHTML=old,1400)}
async function copyResult(){const txt=report();if(!txt)return;try{await navigator.clipboard.writeText(txt)}catch{const a=document.createElement("textarea");a.value=txt;document.body.appendChild(a);a.select();document.execCommand("copy");a.remove()}temp($("copyBtn"),T[LANG].copied)}
function getHistory(){try{return JSON.parse(localStorage.getItem("onuRxDiagnosisHistory")||"[]")}catch{return[]}}
function save(){if(!last)calculate();if(!last)return;const h=getHistory();h.unshift(last);localStorage.setItem("onuRxDiagnosisHistory",JSON.stringify(h.slice(0,12)));renderHistory();temp($("saveBtn"),T[LANG].saved)}
function renderHistory(){const h=getHistory(),c=$("historyList");if(!h.length){c.innerHTML=`<div class="history-empty">${T[LANG].empty}</div>`;return}c.innerHTML=h.slice(0,6).map(r=>`<article class="history-item"><h3>${esc(r.project)}</h3><p>${new Date(r.timestamp).toLocaleString(LANG==="zh"?"zh-CN":"en-US")}</p><p>${LANG==="zh"?"实测功率":"Measured"}: <strong>${r.measured.toFixed(2)} dBm</strong></p><p>${LANG==="zh"?"灵敏度余量":"Sensitivity margin"}: ${r.sensitivityMargin.toFixed(2)} dB</p><p>${T[LANG][r.status]}</p></article>`).join("")}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function clearHistory(){if(confirm(T[LANG].confirm)){localStorage.removeItem("onuRxDiagnosisHistory");renderHistory()}}
function csv(){
 if(!last)calculate();if(!last)return;const r=last,rows=[["Project",r.project],["Measured RX dBm",r.measured.toFixed(2)],["Receiver sensitivity dBm",r.sens],["Overload threshold dBm",r.over],["Sensitivity margin dB",r.sensitivityMargin.toFixed(2)],["Overload margin dB",r.overloadMargin.toFixed(2)]];
 if(r.mode==="model")rows.push(["Expected RX dBm",r.expectedRx.toFixed(2)],["Deviation dB",r.deviation.toFixed(2)],["Inferred excess loss dB",r.inferredExtra.toFixed(2)]);rows.push(["Status",T[LANG][r.status]]);
 const text="\uFEFF"+rows.map(x=>x.map(v=>`"${String(v).replaceAll('"','""')}"`).join(",")).join("\n");const blob=new Blob([text],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="onu_rx_power_diagnosis.csv";a.click();URL.revokeObjectURL(a.href);temp($("csvBtn"),T[LANG].csv)
}
["projectName","measuredRx","rxSensitivity","rxOverload","noSignalThreshold","warningMargin","txPower","distance","attenuation","spliceCount","spliceLoss","connectorCount","connectorLoss","splitter1","splitter2","otherLoss"].forEach(id=>$(id).addEventListener("input",()=>{invalidate();clearTimeout(window.__onu);window.__onu=setTimeout(calculate,160)}));
$("wavelength").addEventListener("change",()=>{setAttenuation();calculate()});$("preset").addEventListener("change",applyPreset);document.querySelectorAll(".mode-tab").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.mode)));
window.NELOnuCalculate=calculate;window.NELOnuReset=reset;
$("calculateBtn").addEventListener("click",calculate);$("resetBtn").addEventListener("click",reset);$("copyBtn").addEventListener("click",copyResult);$("saveBtn").addEventListener("click",save);$("csvBtn").addEventListener("click",csv);$("printBtn").addEventListener("click",()=>print());$("clearHistoryBtn").addEventListener("click",clearHistory);
setAttenuation();calculate();renderHistory();

// Reuse the domain validation/history; the shell owns result-only DOM gates.
window.NELToolInputController={calculate:calculate,calculateSelector:"#calculateBtn",managesValidation:true,isValid:()=>Boolean(last),invalidate:()=>{invalidate();},resultActions:"#copyBtn,#saveBtn,#csvBtn,#exportBtn,#jsonBtn,#printBtn",resultValues:"#measuredResult,#sensitivityMargin,#overloadMargin,#receiverWindow,#expectedRx,#deviation,#inferredExtra,#modeledLoss,#fiberLoss,#spliceTotal,#connectorTotal,#splitterLoss,#splitRatio,#gaugePower",resultStatus:"#healthBadge",resultDetails:"",resultMeters:"",validation:"#validation",get validationInputs(){return currentMode()==="model"?"#modelFields input,#modelFields select,#modelFields textarea":"";},inputControls:".nel-tool-input input,.nel-tool-input select,.nel-tool-input textarea"};
/* 20261106-bw1-chrome */
(()=>{try{
  const $=id=>document.getElementById(id);
  const syncFill=()=>{
    [['fillMeasured','measuredResult'],['fillSens','sensitivityMargin'],['fillExpected','expectedRx']].forEach(([a,b])=>{
      const x=$(a),y=$(b); if(x&&y) x.textContent=(y.textContent||'—').trim();
    });
  };
  const doCalc=()=>{ try{ (window.NELOnuCalculate||window.NELToolInputController?.calculate)?.(); }catch(e){console.warn(e);} syncFill(); };
  const doReset=()=>{ try{ window.NELOnuReset?.(); }catch(e){console.warn(e);} syncFill(); };
  const obs=new MutationObserver(syncFill);
  ['measuredResult','sensitivityMargin','expectedRx'].forEach(id=>{const el=$(id); if(el) obs.observe(el,{childList:true,characterData:true,subtree:true});});
  syncFill();
  const bind=()=>{
    const c=$('calculateBtn'), r=$('resetBtn');
    if(c&&!c.dataset.bw1eBound){ c.dataset.bw1eBound='1'; c.style.pointerEvents='auto'; c.style.cursor='pointer'; c.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();doCalc();},true); }
    if(r&&!r.dataset.bw1eBound){ r.dataset.bw1eBound='1'; r.style.pointerEvents='auto'; r.style.cursor='pointer'; r.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();doReset();},true); }
  };
  bind(); document.addEventListener('DOMContentLoaded', bind); window.addEventListener('load', bind); setTimeout(doCalc,0);
}catch(e){console.warn('onu bw1',e)}})();
