(function(){"use strict";
var nelCurrentValid=false;
window.NELToolInputController={calculate:function(){calc();},managesValidation:true,isValid:function(){return nelCurrentValid;},invalidate:function(){nelCurrentValid=false;window.lastResult=null;},resultStatus:"#status",resultActions:"",resultValues:"#pue,#itShare,#nonIT,#overhead,#annualTotal,#annualIT,#annualNonIT,#annualCost,#saveEnergy,#saveCost,#annualMWh,#targetMWh,#targetCost,#savingsMWh,#co2Tonnes,#payback,#whatIf,#gap,#wue,#cue",resultDetails:"#bars,#trend,#warnings",validation:"#error",inputControls:".input-panel input,.input-panel select,.input-panel textarea"};



const $=id=>document.getElementById(id), num=id=>Number($(id)?.value||0), htmlLang=(document.documentElement.lang||"en").toLowerCase(), lang=htmlLang.startsWith("zh")?"zh":htmlLang.startsWith("es")?"es":htmlLang==="id"||htmlLang.startsWith("id-")?"id":htmlLang==="pt-br"||htmlLang.startsWith("pt")?"pt":"en";
const fmt=(v,d=2)=>Number(v).toLocaleString(lang==="zh"?"zh-CN":lang==="es"?"es-ES":lang==="id"?"id-ID":lang==="pt"?"pt-BR":"en-US",{maximumFractionDigits:d});
const text={en:{invalid:"Check the inputs: total must be at least the IT load, the period must be at least 1 day, and costs and loads cannot be negative.",healthy:"At / below target",caution:"Near target",poor:"Above target",unitPower:"kW",unitEnergy:"kWh",years:"years",months:"months",paybackNone:"—",costNow:"Current annual cost",costTarget:"Target annual cost",costSaved:"Annual saving",saved:"Potential annual saving",fixed:"PUE if IT grows and facility overhead stays fixed",gap:"Unallocated non-IT overhead",breakWarn:"Breakdown exceeds calculated non-IT overhead; review component inputs.",trend:"Enter monthly PUE values to show trend",parts:{cooling:"Cooling",ups:"UPS",lighting:"Lighting",distribution:"Distribution",other:"Other"}},zh:{invalid:"请检查输入：数据中心总量必须不小于 IT 负载，统计周期至少 1 天，电价与各项负载不能为负数。",healthy:"达到/优于目标",caution:"接近目标",poor:"高于目标",unitPower:"kW",unitEnergy:"kWh",years:"年",months:"个月",paybackNone:"—",costNow:"当前年电费",costTarget:"目标年电费",costSaved:"年节省",saved:"目标 PUE 下的年节能潜力",fixed:"IT 增长且设施开销不变时的 PUE",gap:"未分配的非 IT 开销",breakWarn:"分项合计超过计算得到的非 IT 开销，请检查分项输入。",trend:"输入月度 PUE 后显示趋势",parts:{cooling:"制冷",ups:"UPS",lighting:"照明",distribution:"配电",other:"其他"}},es:{invalid:"Compruebe las entradas: el total debe ser al menos la carga IT, el periodo debe ser de al menos 1 día y los costes y cargas no pueden ser negativos.",healthy:"En el objetivo o por debajo",caution:"Cerca del objetivo",poor:"Por encima del objetivo",unitPower:"kW",unitEnergy:"kWh",years:"años",months:"meses",paybackNone:"—",costNow:"Coste anual actual",costTarget:"Coste anual objetivo",costSaved:"Ahorro anual",saved:"Ahorro anual potencial",fixed:"PUE si crece la carga IT y la sobrecarga de instalaciones permanece fija",gap:"Sobrecarga no IT sin asignar",breakWarn:"El desglose supera la sobrecarga no IT calculada; revise las partidas.",trend:"Introduzca los valores mensuales de PUE para mostrar la tendencia",parts:{cooling:"Refrigeración",ups:"UPS",lighting:"Iluminación",distribution:"Distribución",other:"Otros"}},id:{invalid:"Periksa masukan: total harus sekurang-kurangnya beban IT, periode sekurang-kurangnya 1 hari, dan biaya serta beban tidak boleh negatif.",healthy:"Sesuai atau di bawah target",caution:"Mendekati target",poor:"Di atas target",unitPower:"kW",unitEnergy:"kWh",years:"tahun",months:"bulan",paybackNone:"—",costNow:"Biaya tahunan saat ini",costTarget:"Biaya tahunan target",costSaved:"Hemat per tahun",saved:"Potensi penghematan tahunan",fixed:"PUE jika beban IT naik dan overhead fasilitas tetap",gap:"Overhead non-IT yang belum dialokasikan",breakWarn:"Jumlah rincian melebihi overhead non-IT yang dihitung; periksa masukan komponen.",trend:"Isi PUE bulanan untuk menampilkan tren",parts:{cooling:"Pendinginan",ups:"UPS",lighting:"Pencahayaan",distribution:"Distribusi",other:"Lainnya"}},pt:{invalid:"Confira as entradas: o total deve ser pelo menos a carga de TI, o período deve ter pelo menos 1 dia, e custos e cargas não podem ser negativos.",healthy:"Na meta ou abaixo",caution:"Perto da meta",poor:"Acima da meta",unitPower:"kW",unitEnergy:"kWh",years:"anos",months:"meses",paybackNone:"—",costNow:"Custo anual atual",costTarget:"Custo anual alvo",costSaved:"Economia anual",saved:"Economia anual potencial",fixed:"PUE se a carga de TI cresce e a sobrecarga da instalação fica fixa",gap:"Sobrecarga fora de TI ainda não alocada",breakWarn:"O detalhamento passa da sobrecarga fora de TI calculada; confira os componentes.",trend:"Informe o PUE mensal para mostrar a tendência",parts:{cooling:"Resfriamento",ups:"UPS",lighting:"Iluminação",distribution:"Distribuição",other:"Outros"}}}[lang];
function collect(){return{mode:$("mode").value,total:num("total"),it:num("it"),periodDays:num("periodDays"),tariff:num("tariff"),targetPUE:num("targetPUE"),retrofitCapex:num("retrofitCapex"),gridKgPerKwh:num("gridKgPerKwh"),itGrowthPct:num("itGrowthPct"),cooling:num("cooling"),ups:num("ups"),lighting:num("lighting"),distribution:num("distribution"),other:num("other"),annualWaterL:num("annualWaterL"),annualCO2kg:num("annualCO2kg"),monthlyPUE:$("monthlyPUE").value};}
function set(id,v){const el=$(id);if(!el)return;const raw=String(v);const m=raw.match(/^([+\-]?\d+(?:[.,]\d+)?)\s+(.+)$/);if(m&&String(m[2]).length<=18){el.innerHTML="<span>"+m[1]+"</span><small>"+m[2]+"</small>";}else el.textContent=raw;}
function paintCompare(r){const el=$("pueCompare");if(!el)return;el.replaceChildren();if(!r||r.annualCost==null||r.targetAnnualCost==null){el.hidden=true;return;}el.hidden=false;const now=Math.max(0,Number(r.annualCost)||0),target=Math.max(0,Number(r.targetAnnualCost)||0),max=Math.max(now,target,1);const bars=document.createElement("div");bars.className="pue-bars";[["is-now",text.costNow,now],["is-target",text.costTarget,target]].forEach(function(item){const col=document.createElement("div");col.className="pue-col "+item[0];const i=document.createElement("i");i.style.width=Math.max(8,Math.round(item[2]/max*100))+"%";const strong=document.createElement("strong");strong.textContent=fmt(item[2],0);const span=document.createElement("span");span.textContent=item[1];col.append(i,strong,span);bars.appendChild(col);});const badge=document.createElement("p");badge.className="pue-save-badge"+((Number(r.savingsCost)||0)>0?"":" is-flat");badge.textContent=text.costSaved+" "+fmt(Math.max(0,Number(r.savingsCost)||0),0);el.append(bars,badge);}
function calc(){try{const r=window.NELPUEEngine.calculate(collect());nelCurrentValid=r.ok!==false; if(!r.ok){$("result").hidden=true;paintCompare(null);$("error").textContent=text.invalid;$("error").hidden=false;return} $("error").hidden=true;$("result").hidden=false;
 const unit=r.mode==="power"?text.unitPower:text.unitEnergy; set("pue",fmt(r.pue,3)); set("status",text[r.status]); $("status").className=`badge status ${r.status} ${r.status==="healthy"?"st-pass":r.status==="caution"?"st-marginal":"st-fail"}`; set("itShare",fmt(r.itShare,1)+"%"); set("nonIT",fmt(r.nonIT,2)+" "+unit); set("overhead",fmt(r.overheadPct,1)+"%");
 set("annualTotal",fmt(r.annualTotal,0)+" kWh");set("annualIT",fmt(r.annualIT,0)+" kWh");set("annualNonIT",fmt(r.annualNonIT,0)+" kWh");set("annualCost",fmt(r.annualCost,0));set("saveEnergy",fmt(r.savingsKWh,0)+" kWh");set("saveCost",fmt(r.savingsCost,0));set("whatIf",fmt(r.fixedOverheadPUE,3));set("gap",fmt(r.breakdownGap,2)+" "+unit);
 set("annualMWh",fmt(r.annualFacilityMWh,2)+" MWh");set("targetMWh",fmt(r.targetAnnualMWh,2)+" MWh");set("targetCost",fmt(r.targetAnnualCost,0));set("savingsMWh",fmt(r.savingsMWh,2)+" MWh");set("co2Tonnes",fmt(r.co2ReductionTonnes,2)+" t");set("payback",r.paybackYears==null?text.paybackNone:fmt(r.paybackYears,2)+" "+text.years+" ("+fmt(r.paybackMonths,1)+" "+text.months+")");paintCompare(r);
 set("wue",r.wue==null?"—":fmt(r.wue,3)+" L/kWh IT");set("cue",r.cue==null?"—":fmt(r.cue,4)+" kgCO₂/kWh IT");
 const max=Math.max(r.nonIT,1); const parts=[['cooling',r.parts.cooling],['ups',r.parts.ups],['lighting',r.parts.lighting],['distribution',r.parts.distribution],['other',r.parts.other]]; $("bars").innerHTML=parts.map(([k,v])=>`<div class="barrow"><span>${text.parts[k]}</span><div><i style="width:${Math.min(100,Math.max(0,v/max*100))}%"></i></div><b>${fmt(v,2)} ${unit}</b></div>`).join("");
 $("trend").innerHTML=r.trend.length?r.trend.map((v,i)=>`<span style="height:${Math.max(8,Math.min(100,(v-1)*90))}%" title="M${i+1}: ${v}"></span>`).join(""):`<em>${text.trend}</em>`;
 const warnText={breakdown_exceeds_overhead:text.breakWarn,invalid_pue:lang==="zh"?"PUE 低于 1。":lang==="es"?"El PUE es inferior a 1.":lang==="id"?"PUE di bawah 1.":lang==="pt"?"O PUE está abaixo de 1.":"PUE is below 1.",period:lang==="zh"?"能源统计周期至少为 1 天。":lang==="es"?"El periodo energético debe ser de al menos 1 día.":lang==="id"?"Periode energi sekurang-kurangnya 1 hari.":lang==="pt"?"O período de energia deve ter pelo menos 1 dia.":"Energy period must be at least 1 day."};
 $("warnings").innerHTML=r.warnings.map(w=>`<li>${warnText[w]||w}</li>`).join("");
 }finally{window.NELToolInputController.sync?.();}}
function mode(){const energy=$("mode").value==='energy';$("periodField").hidden=!energy;document.querySelectorAll('[data-unit]').forEach(x=>x.textContent=energy?'kWh':'kW');calc();}
function flashRefresh(){
  const btn=$("calculate"); const panel=$("result");
  [btn,panel].forEach(el=>{ if(!el) return; el.classList.remove("nel-just-refreshed"); void el.offsetWidth; el.classList.add("nel-just-refreshed"); });
  setTimeout(()=>{ [btn,panel].forEach(el=>el&&el.classList.remove("nel-just-refreshed")); }, 700);
  try{ panel&&panel.setAttribute("aria-busy","true"); setTimeout(()=>panel&&panel.setAttribute("aria-busy","false"), 200); }catch(e){}
}
function onCalculateClick(ev){ if(ev){ ev.preventDefault(); ev.stopPropagation(); } calc(); flashRefresh(); }
function resetAll(ev){
  if(ev){ ev.preventDefault(); ev.stopPropagation(); }
  document.querySelectorAll(".input-panel input, .input-panel select, .input-panel textarea").forEach(el=>{
    if(el.tagName==="SELECT"){ [...el.options].forEach(o=>{ o.selected=o.defaultSelected; }); }
    else { el.value = el.defaultValue; }
  });
  // sync energy/power unit labels then recalc from restored defaults
  const energy=$("mode").value==="energy"; $("periodField").hidden=!energy;
  document.querySelectorAll("[data-unit]").forEach(x=>x.textContent=energy?"kWh":"kW");
  calc(); flashRefresh();
}
// Live input already recalculates (same pattern as bandwidth debounce-less). Calculate still force-refreshes with visible feedback so the button is never a no-op.
document.querySelectorAll("input,select,textarea").forEach(x=>x.addEventListener("input",calc));
$("mode").addEventListener("change",mode);
$("calculate").addEventListener("click", onCalculateClick);
$("reset").addEventListener("click", resetAll);
mode();

document.getElementById("clearHistoryBtn")?.addEventListener("click",()=>{const list=document.getElementById("historyList"); if(list) list.innerHTML="";});
document.getElementById("copy")?.addEventListener("click",()=>{
  if(lang!=="id"&&lang!=="pt") return;
  const lines=[];
  document.querySelectorAll("#result .metric, #result .summary div, #result .readout > div").forEach(node=>{
    const name=node.querySelector("span, small");
    const value=node.querySelector("strong, b");
    if(name&&value) lines.push(name.textContent.trim()+": "+value.textContent.replace(/\s+/g," ").trim());
  });
  const status=$("status");
  if(status&&status.textContent.trim()) lines.unshift("Status: "+status.textContent.trim());
  if(navigator.clipboard) navigator.clipboard.writeText(lines.join("\n"));
});
})();