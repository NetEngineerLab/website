
;(function(){
  var __packs={"id":{"Normal":"Normal","Transport channels":"Kanal transport","MSE ports":"Port MSE","OLT count":"Jumlah OLT","PASS":"LULUS","FAIL":"GAGAL","Per-OLT traffic exceeds one uplink rate; review the uplink model.":"Trafik per OLT melebihi laju satu uplink; tinjau kembali model uplink.","The two uplinks are not fully separated by physical route, ring and transport system; common-mode failure risk remains.":"Kedua uplink belum sepenuhnya terpisah pada rute fisik, ring, dan sistem transport; risiko gagal bersama masih ada.","Failure-state channel utilization is tight; add channel headroom.":"Utilisasi kanal pada keadaan gagal sudah ketat; tambahkan cadangan kanal.","Failure-state MSE port utilization is tight; add port headroom.":"Utilisasi port MSE pada keadaan gagal sudah ketat; tambahkan cadangan port.","LOW RISK":"RISIKO RENDAH","CAUTION":"PERHATIAN","HIGH RISK":"RISIKO TINGGI","CRITICAL":"KRITIS","Check OLT count and capacity inputs: every value must be positive and planning limits must be 1–100%.":"Periksa jumlah OLT dan masukan kapasitas: setiap nilai harus positif dan batas perencanaan harus 1–100%.","Dual-uplink, channel and MSE failure-state capacity updated.":"Kapasitas uplink ganda, kanal, dan keadaan gagal MSE telah diperbarui.","Path diversity":"Keberagaman jalur","No major capacity or common-mode failure warning under the entered assumptions.":"Tidak ada peringatan kapasitas atau gagal bersama yang utama pada asumsi yang dimasukkan."," OLTs":" OLT","Plan":"Rencana","Utilization":"Utilisasi","Engine":"Mesin hitung","Tool":"Alat","Status":"Status","Action":"Tindakan","Added N result(s).":"N hasil ditambahkan."},"pt":{"Normal":"Normal","Transport channels":"Canais de transporte","MSE ports":"Portas MSE","OLT count":"Quantidade de OLT","PASS":"APROVADO","FAIL":"REPROVADO","Per-OLT traffic exceeds one uplink rate; review the uplink model.":"O tráfego por OLT excede a taxa de um uplink; revise o modelo de uplink.","The two uplinks are not fully separated by physical route, ring and transport system; common-mode failure risk remains.":"Os dois uplinks não estão totalmente separados por rota física, anel e sistema de transporte; o risco de falha comum permanece.","Failure-state channel utilization is tight; add channel headroom.":"A utilização do canal no estado de falha está apertada; acrescente folga de canal.","Failure-state MSE port utilization is tight; add port headroom.":"A utilização das portas MSE no estado de falha está apertada; acrescente folga de porta.","LOW RISK":"RISCO BAIXO","CAUTION":"ATENÇÃO","HIGH RISK":"RISCO ALTO","CRITICAL":"CRÍTICO","Check OLT count and capacity inputs: every value must be positive and planning limits must be 1–100%.":"Confira a quantidade de OLT e as entradas de capacidade: todo valor deve ser positivo e os limites de planejamento devem ficar entre 1 e 100%.","Dual-uplink, channel and MSE failure-state capacity updated.":"Capacidade de uplink duplo, canal e estado de falha da MSE atualizada.","Path diversity":"Diversidade de caminho","No major capacity or common-mode failure warning under the entered assumptions.":"Não há alerta relevante de capacidade ou de falha comum com as premissas informadas."," OLTs":" OLT","Plan":"Plano","Utilization":"Utilização","Engine":"Motor de cálculo","Tool":"Ferramenta","Status":"Estado","Action":"Ação","Added N result(s).":"N resultado(s) adicionado(s)."}};
  var __lang=(document.documentElement.lang||"").toLowerCase();
  var __map=__lang.indexOf("id")===0?__packs.id:__lang.indexOf("pt")===0?__packs.pt:null;
  if(!__map)return;
  window.__NEL_OLT_TR=__map;
  function __skip(node){
    var parent=node.parentNode, tag=parent&&parent.tagName;
    return tag==="SCRIPT"||tag==="STYLE"||tag==="CODE"||tag==="PRE"||tag==="TEXTAREA";
  }
  function __apply(node){
    if(!node)return;
    if(node.nodeType===3){
      if(__skip(node))return;
      var raw=node.nodeValue, t=raw.trim(), next=__map[t];
      if(next&&next!==t){var i=raw.indexOf(t);node.nodeValue=raw.slice(0,i)+next+raw.slice(i+t.length);}
      return;
    }
    if(node.nodeType!==1)return;
    var tag=node.tagName;
    if(tag==="SCRIPT"||tag==="STYLE"||tag==="CODE"||tag==="PRE")return;
    if(node.hasAttribute&&node.hasAttribute("data-nel-locale-value"))return;
    ["aria-label","title","placeholder"].forEach(function(attr){
      if(tag==="INPUT"&&attr==="title")return;
      var v=node.getAttribute&&node.getAttribute(attr);
      if(v&&__map[v]&&__map[v]!==v)node.setAttribute(attr,__map[v]);
    });
    if(tag==="INPUT"||tag==="TEXTAREA")return;
    for(var c=node.firstChild;c;c=c.nextSibling)__apply(c);
  }
  function __arm(){
    if(!document.body)return;
    __apply(document.body);
    new MutationObserver(function(list){
      list.forEach(function(rec){
        if(rec.type==="characterData")__apply(rec.target);
        if(rec.addedNodes)rec.addedNodes.forEach(__apply);
      });
    }).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["aria-label","title","placeholder"]});
  }
  if(document.body)__arm(); else document.addEventListener("DOMContentLoaded",__arm);
})();

/** NetEngineerLab OLT Dual-Uplink Planner V1.2 UI | Modified 2026-09-12 00:20:00 */
(function(){
'use strict';
var nelCurrentValid=false;window.NELToolInputController={calculate:run,managesValidation:true,isValid:function(){return nelCurrentValid;},invalidate:function(){nelCurrentValid=false;},resultActions:"",resultValues:"#oltPorts,#channelsSide,#channelsTotal,#msePortsSide,#boards,#failureChannel,#failureMse,#headroom",resultDetails:"#checks,#warnings",resultStatus:"#risk",resultMeters:"#channelUtilBar,#mseUtilBar",validation:"#inputState",inputControls:".input-panel input,.input-panel select"};

const $=id=>document.getElementById(id);
const n=id=>{const raw=String($(id).value).trim();return raw===''?NaN:Number(raw);};
const b=id=>$(id).checked;
const fmt=(v,d=1)=>Number(v).toLocaleString(undefined,{maximumFractionDigits:d});
const zh=document.documentElement.lang.toLowerCase().startsWith('zh');
const wm={
  perOltUplinkOversubscription:zh?'单台 OLT 业务带宽超过单上联口速率，需重新核验上联模型。':'Per-OLT traffic exceeds one uplink rate; review the uplink model.',
  falseDualUplinkRisk:zh?'双上联未同时满足物理路由、传输环和传输系统分离，存在“假双上联”共同失效风险。':'The two uplinks are not fully separated by physical route, ring and transport system; common-mode failure risk remains.',
  channelTight:zh?'单边故障态波道利用率较高，建议增加波道余量。':'Failure-state channel utilization is tight; add channel headroom.',
  mseTight:zh?'单边故障态 MSE 端口利用率较高，建议增加端口余量。':'Failure-state MSE port utilization is tight; add port headroom.'
};
const riskLabel=zh?
  {low:'低风险',medium:'需关注',high:'高风险',critical:'严重风险'}:
  {low:'LOW RISK',medium:'CAUTION',high:'HIGH RISK',critical:'CRITICAL'};

function setUtilization(barId,markerId,textId,value,limit){
  const bar=$(barId),marker=$(markerId),text=$(textId);
  const safeValue=Math.max(0,Math.min(100,Number(value)||0));
  const safeLimit=Math.max(0,Math.min(100,Number(limit)||0));
  bar.style.width=safeValue+'%';
  bar.classList.remove('warn','fail');
  if(value>limit)bar.classList.add('fail');
  else if(value>limit*.9)bar.classList.add('warn');
  marker.style.left=safeLimit+'%';
  text.textContent=zh?`规划上限 ${fmt(limit,0)}%`:`Planning limit ${fmt(limit,0)}%`;
}

function run(){try{
  const channelLimit=n('channelLimit');
  const mseLimit=n('mseLimit');
  const r=window.NELUplinkTransportMseEngine.calculate({
    oltCount:n('oltCount'),
    trafficPerOltGbps:n('traffic'),
    uplinkRateGbps:n('uplinkRate'),
    mode:$('mode').value,
    channelRateGbps:n('channelRate'),
    channelUtilLimitPct:channelLimit,
    msePortRateGbps:n('mseRate'),
    msePortUtilLimitPct:mseLimit,
    reservePct:n('reserve'),
    boardPorts:n('boardPorts'),
    mseCount:n('mseCount'),
    physicalDiversity:b('physical'),
    separateRing:b('ring'),
    separateSystem:b('system')
  });nelCurrentValid=r.ok===true;
  const blankInput=['boardPorts','channelLimit','channelRate','mseCount','mseLimit','mseRate','oltCount','reserve','traffic','uplinkRate'].some(id=>$(id)&&!Number.isFinite(n(id)));
  if(blankInput||!r.ok){nelCurrentValid=false;
    $('result').hidden=true;
    $('inputState').textContent=zh?'请检查 OLT 数量与容量输入：所有数值必须为正数，利用率上限须在 1–100% 之间。':'Check OLT count and capacity inputs: every value must be positive and planning limits must be 1–100%.';
    $('inputState').classList.add('is-error');
    $('inputState').setAttribute('role','alert');
    return;
  }
  $('result').hidden=false;
  $('inputState').classList.remove('is-error');
  $('inputState').removeAttribute('role');
  $('inputState').textContent=zh?'双上联、波道与 MSE 故障态容量已更新。':'Dual-uplink, channel and MSE failure-state capacity updated.';
  [
    ['oltPorts',r.oltPhysicalUplinkPorts,''],
    ['channelsSide',r.channelsRequiredPerSide,''],
    ['channelsTotal',r.totalProvisionedChannels,''],
    ['msePortsSide',r.msePortsRequiredPerSide,''],
    ['boards',r.boardsTotal,''],
    ['failureChannel',r.failureChannelUtilPct,'%'],
    ['failureMse',r.failureMseUtilPct,'%'],
    ['headroom',r.headroomOlts,zh?' 台':' OLTs']
  ].forEach(([id,v,u])=>$(id).textContent=fmt(v,1)+u);

  $('risk').textContent=riskLabel[r.risk]||String(r.risk).toUpperCase();
  $('risk').className='status '+r.risk+' '+(r.risk==='low'?'st-pass':r.risk==='medium'?'st-marginal':'st-fail');

  setUtilization('channelUtilBar','channelLimitMarker','channelLimitText',r.failureChannelUtilPct,channelLimit);
  setUtilization('mseUtilBar','mseLimitMarker','mseLimitText',r.failureMseUtilPct,mseLimit);

  const checks=zh?
    [['传输波道',r.channelPass],['MSE 端口',r.msePass],['双路由独立性',r.diversityPass]]:
    [['Transport channels',r.channelPass],['MSE ports',r.msePass],['Path diversity',r.diversityPass]];
  $('checks').innerHTML=checks.map(([label,pass])=>
    `<li class="${pass?'pass':'fail'}"><span>${label}</span><strong>${pass?(zh?'通过':'PASS'):(zh?'不通过':'FAIL')}</strong></li>`
  ).join('');

  if(r.warnings.length){
    $('warnings').innerHTML=r.warnings.map(x=>`<li>${wm[x]}</li>`).join('');
  }else{
    $('warnings').innerHTML=`<li class="no-warning">${zh?'当前输入下未发现主要容量或共同失效风险。':'No major capacity or common-mode failure warning under the entered assumptions.'}</li>`;
  }
}finally{window.NELToolInputController.sync?.();}}

document.querySelectorAll('input,select').forEach(el=>el.addEventListener('input',run));
$('calculate').addEventListener('click',run);
run();
})();
