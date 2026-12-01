/**
 * NetEngineerLab
 * Version: V2.1-Flagship-V1.1-Analytics
 * Modified: 2026-09-06 12:46:00
 * Purpose: Productized flagship UX plus privacy-safe product analytics funnel instrumentation for Network Change Planner & MOP Generator.
 */
(function(){
  "use strict";
  const E=window.NELNetworkChangePlanner;if(!E)return;
  const zh=window.NEL_LANG==="zh";
  const pageLang=document.documentElement.lang.toLowerCase();
  const es=pageLang.startsWith("es");
  const idLang=pageLang.startsWith("id");
  const ptLang=pageLang.startsWith("pt");
  const $=id=>document.getElementById(id);
  let current=null,lastEvaluation=null;
window.NELToolInputController={calculate:buildPlan,managesValidation:true,isValid:function(){return !!current;},invalidate:function(){current=null;lastEvaluation=null;$("verifyBtn").disabled=true;status.textContent=t("Inputs changed. Rebuild the plan.","输入已更改，请重新生成计划。");},resultActions:'#copyForward,#copyRollback,#copyMop,#downloadMop,#printMop',resultValues:'#forwardConfig,#rollbackConfig',resultDetails:'#semanticDiff,#runbookList,#riskCard,#resultDecision,#mopPreview,#resultExplanation',validation:'#plannerStatus',inputControls:'#deviceId,#aggregateId,#lagMode,#member1,#member2,#port1,#port2,#allowedVlans,#nativeVlan,#description,#runningConfig,#scenarioSelect'};

  const status=$("plannerStatus"),risk=$("riskCard"),diff=$("semanticDiff"),forward=$("forwardConfig"),rollback=$("rollbackConfig"),runbook=$("runbookList"),verify=$("verificationPanel");
  const IDM={
    "Inputs changed. Rebuild the plan.":"Masukan berubah. Buat ulang rencana.",
    "Creates a new logical aggregate. Confirm the ID is unused and both ends are coordinated.":"Membuat agregat logis baru. Pastikan ID belum digunakan dan kedua ujung sudah diselaraskan.",
    "Adds physical members to the bundle. A wrong member can affect an existing uplink.":"Menambah anggota fisik ke bundel. Anggota yang salah dapat memengaruhi uplink yang sudah ada.",
    "Removes existing members and reduces available bundle capacity during the change.":"Mengeluarkan anggota yang ada dan mengurangi kapasitas bundel yang tersedia selama perubahan.",
    "Removes VLAN reachability from the trunk and may interrupt dependent services.":"Menghapus jangkauan VLAN dari trunk dan dapat memutus layanan yang bergantung padanya.",
    "Extends Layer-2 reachability. Confirm the VLAN is intended and present end-to-end.":"Memperluas jangkauan Layer-2. Pastikan VLAN memang diinginkan dan ada dari ujung ke ujung.",
    "Changes untagged/PVID behavior. Mismatch across the link can create traffic leakage or loss.":"Mengubah perilaku untagged/PVID. Ketidakcocokan di kedua ujung tautan dapat membocorkan atau menghilangkan trafik.",
    "Documentation-only change with low forwarding impact.":"Hanya perubahan deskripsi, dengan dampak penerusan yang rendah.",
    "The snapshot contains unmanaged lines. Review nearby configuration before execution.":"Cuplikan berisi baris yang tidak dikelola. Tinjau konfigurasi di sekitarnya sebelum eksekusi.",
    "A blocking conflict was detected. Do not execute until it is resolved.":"Konflik yang menghambat terdeteksi. Jangan jalankan perubahan sebelum konflik itu selesai.",
    "Cisco stack uplink: add VLAN 100":"Uplink stack Cisco: tambah VLAN 100",
    "Two C9200L stack members each contribute one uplink to Port-channel10. VLAN 100 is added while preserving the existing native VLAN.":"Dua anggota stack C9200L masing-masing menyumbang satu uplink ke Port-channel10. VLAN 100 ditambahkan dan native VLAN yang ada tetap dipertahankan.",
    "Huawei campus uplink: expand trunk":"Uplink kampus Huawei: perluas trunk",
    "A dual-link S5735 uplink keeps Eth-Trunk10 and expands the allowed VLAN set with a minimal delta.":"Uplink ganda S5735 mempertahankan Eth-Trunk10 dan memperluas VLAN yang diizinkan dengan delta minimal.",
    "Juniper VC: ae10 trunk normalization":"Juniper VC: penyelarasan trunk ae10",
    "Two EX3400 Virtual Chassis members form ae10. The plan reconciles trunk membership and description without rebuilding correct state.":"Dua anggota Virtual Chassis EX3400 membentuk ae10. Rencana menyelaraskan keanggotaan trunk dan deskripsi tanpa membangun ulang keadaan yang sudah benar.",
    "Arista DC uplink: controlled VLAN expansion":"Uplink pusat data Arista: perluasan VLAN yang terkendali",
    "A 7050SX3 Port-Channel change demonstrates the same intent workflow on a data-center switching platform.":"Perubahan Port-Channel pada 7050SX3 memakai alur maksud yang sama di platform sakelar pusat data.",
    "Example loaded — review the highlighted inputs before building a plan.":"Contoh dimuat — tinjau masukan yang disorot sebelum membuat rencana.",
    "Running config pasted":"Konfigurasi berjalan sudah ditempel",
    "Two aggregate members selected":"Dua anggota agregat sudah dipilih",
    "Allowed VLAN set defined":"Himpunan VLAN yang diizinkan sudah ditentukan",
    "Native/PVID is included in allowed VLANs":"Native/PVID termasuk dalam VLAN yang diizinkan",
    "Risk score":"Skor risiko",
    "Expand the reasons below before approving the change.":"Buka alasan di bawah sebelum menyetujui perubahan.",
    "Current managed state already matches the desired intent.":"Keadaan terkelola saat ini sudah sesuai dengan maksud yang diinginkan.",
    "Review this risk factor before execution.":"Tinjau faktor risiko ini sebelum eksekusi.",
    "No incremental risk factors were added.":"Tidak ada faktor risiko tambahan.",
    "The managed running state already matches the requested intent. No configuration commands are required.":"Keadaan berjalan yang terkelola sudah sesuai dengan maksud yang diminta. Tidak perlu perintah konfigurasi.",
    "The plan is blocked by a conflict. Resolve the conflict before generating an execution window.":"Rencana terhambat oleh konflik. Selesaikan konflik sebelum membuka jendela eksekusi.",
    "Risk threshold requires peer review and a controlled maintenance window.":"Ambang risiko memerlukan tinjauan rekan dan jendela pemeliharaan yang terkendali.",
    "Risk is below the peer-review threshold, but normal change approval still applies.":"Risiko berada di bawah ambang tinjauan rekan, tetapi persetujuan perubahan yang biasa tetap berlaku.",
    "Network Change Method of Procedure":"Metode prosedur rencana perubahan",
    "Device":"Perangkat",
    "Vendor":"Vendor",
    "Logical aggregate":"Agregat logis",
    "Risk":"Risiko",
    "Plan status":"Status rencana",
    "Change scope":"Cakupan perubahan",
    "Members":"Anggota",
    "Allowed VLANs":"VLAN yang diizinkan",
    "Semantic delta":"Delta semantik",
    "Members added":"Anggota ditambah",
    "Members removed":"Anggota dikeluarkan",
    "VLANs added":"VLAN ditambah",
    "VLANs removed":"VLAN dikeluarkan",
    "Risk reasons":"Alasan risiko",
    "No incremental factors":"Tidak ada faktor tambahan",
    "Execution runbook":"Prosedur eksekusi",
    "Success criteria":"Kriteria berhasil",
    "Rollback triggers":"Pemicu rollback",
    "Minimal forward configuration":"Konfigurasi maju minimal",
    "No configuration changes required.":"Tidak perlu perubahan konfigurasi.",
    "Rollback configuration":"Konfigurasi rollback",
    "No rollback configuration required.":"Tidak perlu konfigurasi rollback.",
    "Post-change decision":"Keputusan setelah perubahan",
    "Decision":"Keputusan",
    "Passed":"Lulus",
    "Failed":"Gagal",
    "Inconclusive":"Tidak konklusif",
    "Generated locally by NetEngineerLab. Review against the applicable vendor guide and your organization's change process before production execution.":"Dibuat secara lokal oleh NetEngineerLab. Tinjau terhadap panduan vendor yang berlaku dan proses perubahan organisasi Anda sebelum eksekusi produksi.",
    "Success":"Berhasil",
    "Paste the real device output for this command":"Tempel keluaran perangkat yang nyata untuk perintah ini",
    "Stop:":"Berhenti:",
    "Resolve the blocking conflict before reviewing an execution runbook.":"Selesaikan konflik yang menghambat sebelum meninjau prosedur eksekusi.",
    "No change required:":"Tidak perlu perubahan:",
    "The managed state already matches the desired intent.":"Keadaan terkelola sudah sesuai dengan maksud yang diinginkan.",
    "Next:":"Berikutnya:",
    "Review risk, forward config and rollback first; then follow the runbook and paste post-check evidence.":"Tinjau risiko, konfigurasi maju, dan rollback lebih dulu; lalu ikuti prosedur dan tempel bukti setelah pemeriksaan.",
    "Fix the highlighted input or current-state conflict, then rebuild the plan.":"Perbaiki masukan yang disorot atau konflik keadaan saat ini, lalu buat ulang rencana.",
    "Verification decision:":"Keputusan verifikasi:",
    "Review rollback triggers before the next action.":"Tinjau pemicu rollback sebelum tindakan berikutnya.",
    "Vendor sample loaded. Adjust the desired intent, then build the plan.":"Sampel vendor dimuat. Sesuaikan maksud yang diinginkan, lalu buat rencana.",
    __none:"tidak ada",
    __planner:(n,m)=>`Perencana akan mengubah ${n} ikatan anggota dan ${m} item keanggotaan VLAN.`,
    __native:(a,b)=>`Native/PVID berubah dari ${a} ke ${b}; periksa kedua ujung tautan.`,
    __evidence:(n,m)=>`${n} dari ${m} pemeriksaan punya bukti.`
  };
  const PTM={
    "Inputs changed. Rebuild the plan.":"As entradas mudaram. Recrie o plano.",
    "Creates a new logical aggregate. Confirm the ID is unused and both ends are coordinated.":"Cria um agregado lógico novo. Confirme que o ID não está em uso e que as duas pontas estão alinhadas.",
    "Adds physical members to the bundle. A wrong member can affect an existing uplink.":"Adiciona membros físicos ao grupo. Um membro errado pode afetar um uplink existente.",
    "Removes existing members and reduces available bundle capacity during the change.":"Remove membros existentes e reduz a capacidade disponível do grupo durante a mudança.",
    "Removes VLAN reachability from the trunk and may interrupt dependent services.":"Remove o alcance da VLAN no trunk e pode interromper os serviços que dependem dela.",
    "Extends Layer-2 reachability. Confirm the VLAN is intended and present end-to-end.":"Amplia o alcance de Layer-2. Confirme que a VLAN é desejada e existe de ponta a ponta.",
    "Changes untagged/PVID behavior. Mismatch across the link can create traffic leakage or loss.":"Altera o comportamento untagged/PVID. Uma divergência entre as pontas do enlace pode vazar ou derrubar tráfego.",
    "Documentation-only change with low forwarding impact.":"Mudança só de descrição, com baixo impacto no encaminhamento.",
    "The snapshot contains unmanaged lines. Review nearby configuration before execution.":"O instantâneo contém linhas não gerenciadas. Revise a configuração ao redor antes da execução.",
    "A blocking conflict was detected. Do not execute until it is resolved.":"Um conflito bloqueante foi detectado. Não execute até que ele seja resolvido.",
    "Cisco stack uplink: add VLAN 100":"Uplink de stack Cisco: adicionar VLAN 100",
    "Two C9200L stack members each contribute one uplink to Port-channel10. VLAN 100 is added while preserving the existing native VLAN.":"Dois membros do stack C9200L contribuem, cada um, com um uplink para o Port-channel10. A VLAN 100 é adicionada e a native VLAN existente é preservada.",
    "Huawei campus uplink: expand trunk":"Uplink de campus Huawei: expandir o trunk",
    "A dual-link S5735 uplink keeps Eth-Trunk10 and expands the allowed VLAN set with a minimal delta.":"Um uplink duplo do S5735 mantém o Eth-Trunk10 e amplia as VLAN permitidas com um delta mínimo.",
    "Juniper VC: ae10 trunk normalization":"Juniper VC: normalização do trunk ae10",
    "Two EX3400 Virtual Chassis members form ae10. The plan reconciles trunk membership and description without rebuilding correct state.":"Dois membros do Virtual Chassis EX3400 formam o ae10. O plano reconcilia a participação no trunk e a descrição sem reconstruir o estado que já está correto.",
    "Arista DC uplink: controlled VLAN expansion":"Uplink de centro de dados Arista: expansão controlada de VLAN",
    "A 7050SX3 Port-Channel change demonstrates the same intent workflow on a data-center switching platform.":"Uma mudança de Port-Channel no 7050SX3 mostra o mesmo fluxo de intenção em uma plataforma de comutação de centro de dados.",
    "Example loaded — review the highlighted inputs before building a plan.":"Exemplo carregado — revise as entradas destacadas antes de criar o plano.",
    "Running config pasted":"Configuração em execução colada",
    "Two aggregate members selected":"Dois membros do agregado selecionados",
    "Allowed VLAN set defined":"Conjunto de VLAN permitidas definido",
    "Native/PVID is included in allowed VLANs":"Native/PVID está entre as VLAN permitidas",
    "Risk score":"Pontuação de risco",
    "Expand the reasons below before approving the change.":"Abra os motivos abaixo antes de aprovar a mudança.",
    "Current managed state already matches the desired intent.":"O estado gerenciado atual já corresponde à intenção desejada.",
    "Review this risk factor before execution.":"Revise este fator de risco antes da execução.",
    "No incremental risk factors were added.":"Nenhum fator de risco adicional foi incluído.",
    "The managed running state already matches the requested intent. No configuration commands are required.":"O estado em execução gerenciado já corresponde à intenção pedida. Nenhum comando de configuração é necessário.",
    "The plan is blocked by a conflict. Resolve the conflict before generating an execution window.":"O plano está bloqueado por um conflito. Resolva o conflito antes de abrir a janela de execução.",
    "Risk threshold requires peer review and a controlled maintenance window.":"O limiar de risco exige revisão de um par e uma janela de manutenção controlada.",
    "Risk is below the peer-review threshold, but normal change approval still applies.":"O risco fica abaixo do limiar de revisão por par, mas a aprovação normal da mudança continua valendo.",
    "Network Change Method of Procedure":"Método de procedimento do plano de mudança",
    "Device":"Equipamento",
    "Vendor":"Fabricante",
    "Logical aggregate":"Agregado lógico",
    "Risk":"Risco",
    "Plan status":"Status do plano",
    "Change scope":"Escopo da mudança",
    "Members":"Membros",
    "Allowed VLANs":"VLAN permitidas",
    "Semantic delta":"Delta semântico",
    "Members added":"Membros adicionados",
    "Members removed":"Membros removidos",
    "VLANs added":"VLAN adicionadas",
    "VLANs removed":"VLAN removidas",
    "Risk reasons":"Motivos de risco",
    "No incremental factors":"Nenhum fator adicional",
    "Execution runbook":"Roteiro de execução",
    "Success criteria":"Critérios de sucesso",
    "Rollback triggers":"Gatilhos de rollback",
    "Minimal forward configuration":"Configuração de ida mínima",
    "No configuration changes required.":"Nenhuma mudança de configuração é necessária.",
    "Rollback configuration":"Configuração de rollback",
    "No rollback configuration required.":"Nenhuma configuração de rollback é necessária.",
    "Post-change decision":"Decisão após a mudança",
    "Decision":"Decisão",
    "Passed":"Aprovados",
    "Failed":"Reprovados",
    "Inconclusive":"Inconclusivos",
    "Generated locally by NetEngineerLab. Review against the applicable vendor guide and your organization's change process before production execution.":"Gerado localmente pela NetEngineerLab. Revise com o guia do fabricante aplicável e o processo de mudança da sua organização antes da execução em produção.",
    "Success":"Sucesso",
    "Paste the real device output for this command":"Cole a saída real do equipamento para este comando",
    "Stop:":"Pare:",
    "Resolve the blocking conflict before reviewing an execution runbook.":"Resolva o conflito bloqueante antes de revisar o roteiro de execução.",
    "No change required:":"Nenhuma mudança necessária:",
    "The managed state already matches the desired intent.":"O estado gerenciado já corresponde à intenção desejada.",
    "Next:":"A seguir:",
    "Review risk, forward config and rollback first; then follow the runbook and paste post-check evidence.":"Revise primeiro o risco, a configuração de ida e o rollback; depois siga o roteiro e cole a evidência pós-checagem.",
    "Fix the highlighted input or current-state conflict, then rebuild the plan.":"Corrija a entrada destacada ou o conflito do estado atual e recrie o plano.",
    "Verification decision:":"Decisão da verificação:",
    "Review rollback triggers before the next action.":"Revise os gatilhos de rollback antes da próxima ação.",
    "Vendor sample loaded. Adjust the desired intent, then build the plan.":"Amostra do fabricante carregada. Ajuste a intenção desejada e crie o plano.",
    __none:"nenhum",
    __planner:(n,m)=>`O planejador vai alterar ${n} vínculo(s) de membro e ${m} item(ns) de associação de VLAN.`,
    __native:(a,b)=>`Native/PVID muda de ${a} para ${b}; confira as duas pontas do enlace.`,
    __evidence:(n,m)=>`${n} de ${m} verificações têm evidência.`
  };
  const IDZ={
    "Capture current aggregate/member state":"Catat keadaan agregat dan anggota saat ini",
    "Capture trunk state":"Catat keadaan trunk",
    "Confirm target VLAN inventory":"Pastikan inventaris VLAN target",
    "Target VLANs remain present":"VLAN target tetap ada",
    "Obtain peer review/change approval":"Dapatkan tinjauan rekan atau persetujuan perubahan",
    "Standard operator approval":"Persetujuan operator standar",
    "Current managed state already matches desired intent.":"Keadaan terkelola saat ini sudah sesuai dengan maksud yang diinginkan.",
    "Resolve blocking conflicts before execution.":"Selesaikan konflik yang menghambat sebelum eksekusi.",
    "Change authorization":"Otorisasi perubahan",
    "Change blocked":"Perubahan terhambat",
    "No change required":"Tidak perlu perubahan",
    "Rollback gate":"Gerbang rollback",
    "Apply minimal forward delta":"Terapkan delta maju yang minimal",
    "Rollback configuration":"Konfigurasi rollback",
    __up:(name,n)=>`${name} up dengan ${n} anggota yang dimaksud`,
    __op:name=>`${name} operasional/up tanpa kesalahan baru`,
    __cap:name=>`Catat keadaan ${name}`,
    __vlan:(vlans,native)=>`VLAN yang diizinkan ${vlans}${native!=null?`; native/PVID ${native}`:""}`
  };
  const PTZ={
    "Capture current aggregate/member state":"Registrar o estado atual do agregado e dos membros",
    "Capture trunk state":"Registrar o estado do trunk",
    "Confirm target VLAN inventory":"Confirmar o inventário de VLAN alvo",
    "Target VLANs remain present":"As VLAN alvo continuam presentes",
    "Obtain peer review/change approval":"Obter revisão de um par ou aprovação da mudança",
    "Standard operator approval":"Aprovação padrão do operador",
    "Current managed state already matches desired intent.":"O estado gerenciado atual já corresponde à intenção desejada.",
    "Resolve blocking conflicts before execution.":"Resolva os conflitos bloqueantes antes da execução.",
    "Change authorization":"Autorização da mudança",
    "Change blocked":"Mudança bloqueada",
    "No change required":"Nenhuma mudança necessária",
    "Rollback gate":"Portão de rollback",
    "Apply minimal forward delta":"Aplicar o delta de ida mínimo",
    "Rollback configuration":"Configuração de rollback",
    __up:(name,n)=>`${name} up com ${n} membros previstos`,
    __op:name=>`${name} operacional/up sem erros novos`,
    __cap:name=>`Registrar o estado de ${name}`,
    __vlan:(vlans,native)=>`VLAN permitidas ${vlans}${native!=null?`; native/PVID ${native}`:""}`
  };
  const IDERR={
    unknown_device:"Perangkat tidak dikenal",
    invalid_aggregate_id:"ID agregat tidak valid",
    allowed_vlans_required:"VLAN yang diizinkan wajib diisi",
    native_vlan_must_be_allowed:"VLAN native harus termasuk yang diizinkan",
    at_least_two_members_required:"Sedikitnya dua anggota diperlukan",
    duplicate_member_interface:"Antarmuka anggota duplikat",
    __member:n=>`Anggota ${n} di luar rentang`,
    __port:n=>`Port ${n} di luar rentang`
  };
  const PTERR={
    unknown_device:"Equipamento desconhecido",
    invalid_aggregate_id:"ID de agregado inválido",
    allowed_vlans_required:"As VLAN permitidas são obrigatórias",
    native_vlan_must_be_allowed:"A VLAN native precisa estar entre as permitidas",
    at_least_two_members_required:"São necessários pelo menos dois membros",
    duplicate_member_interface:"Interface de membro duplicada",
    __member:n=>`Membro ${n} fora da faixa`,
    __port:n=>`Porta ${n} fora da faixa`
  };
  function phrase(en,map){
    if(Object.prototype.hasOwnProperty.call(map,en))return map[en];
    let m;
    if((m=en.match(/^The planner will change (\d+) member binding\(s\) and (\d+) VLAN membership item\(s\)\.$/)))return map.__planner(m[1],m[2]);
    if((m=en.match(/^Native\/PVID changes from (.+) to (.+); verify both ends of the link\.$/)))return map.__native(m[1]==="none"?map.__none:m[1],m[2]==="none"?map.__none:m[2]);
    if((m=en.match(/^(\d+) of (\d+) checks have evidence\.$/)))return map.__evidence(m[1],m[2]);
    return null;
  }
  function ztPhrase(s,map){
    if(Object.prototype.hasOwnProperty.call(map,s))return map[s];
    let m;
    if((m=s.match(/^(.+) up with (\d+) intended members$/)))return map.__up(m[1],m[2]);
    if((m=s.match(/^(.+) operational\/up with no new errors$/)))return map.__op(m[1]);
    if((m=s.match(/^Capture (.+) state$/)))return map.__cap(m[1]);
    if((m=s.match(/^Allowed VLANs ([^;]*)(?:; native\/PVID (.+))?$/)))return map.__vlan(m[1],m[2]);
    return null;
  }
  function bandName(band){
    if(idLang)return {low:"rendah",medium:"sedang",high:"tinggi",critical:"kritis"}[band]||band;
    if(ptLang)return {low:"baixo",medium:"médio",high:"alto",critical:"crítico"}[band]||band;
    return band;
  }
  function shownError(message){
    if(!idLang&&!ptLang)return message;
    const map=idLang?IDERR:PTERR;
    if(Object.prototype.hasOwnProperty.call(map,message))return map[message];
    let m;
    if((m=/^member_(\d+)_out_of_range$/.exec(message)))return map.__member(m[1]);
    if((m=/^port_(\d+)_out_of_range$/.exec(message)))return map.__port(m[1]);
    return message;
  }
  const t=(en,cn)=>{if(zh)return cn;if(idLang){const v=phrase(en,IDM);if(v!=null)return v;}if(ptLang){const v=phrase(en,PTM);if(v!=null)return v;}return es&&window.NELToolLocale?.text?window.NELToolLocale.text(en):en;};
  const ZT={"Capture current aggregate/member state":"记录当前聚合与成员口状态","Capture trunk state":"记录当前Trunk状态","Confirm target VLAN inventory":"确认目标VLAN清单","Target VLANs remain present":"目标VLAN仍然存在","Obtain peer review/change approval":"取得同行评审/变更审批","Standard operator approval":"标准操作员审批","Current managed state already matches desired intent.":"当前受管状态已与目标意图一致。","Resolve blocking conflicts before execution.":"执行前先解决阻断性冲突。","Change authorization":"变更授权","Change blocked":"变更被阻断","No change required":"无需变更","Rollback gate":"回退判定点","Apply minimal forward delta":"下发最小正向差异","Rollback configuration":"回退配置"};
  const zt=s=>{if(typeof s!=="string")return s;if(idLang){const v=ztPhrase(s,IDZ);if(v!=null)return v;return s;}if(ptLang){const v=ztPhrase(s,PTZ);if(v!=null)return v;return s;}if(!zh)return es&&window.NELToolLocale?.text?window.NELToolLocale.text(s):s;if(ZT[s])return ZT[s];let m;
   if((m=s.match(/^(.+) up with (\d+) intended members$/)))return `${m[1]} 已up，且包含 ${m[2]} 个目标成员口`;
   if((m=s.match(/^(.+) operational\/up with no new errors$/)))return `${m[1]} 运行状态为up且无新增错误`;
   if((m=s.match(/^Capture (.+) state$/)))return `记录 ${m[1]} 状态`;
   if((m=s.match(/^Allowed VLANs ([^;]*)(?:; native\/PVID (.+))?$/)))return `允许VLAN ${m[1]}${m[2]!=null?`；Native/PVID ${m[2]}`:""}`;
   return s;};
  const analyticsSteps=new Set();
  const track=(name,params={})=>{
    if(typeof window.nelTrack!=="function")return;
    window.nelTrack(name,{
      tool:"network_change_planner",
      locale:zh?"zh":idLang?"id":ptLang?"pt-BR":"en",
      ...params
    });
  };
  const trackStep=(step,params={})=>{
    if(analyticsSteps.has(step))return;
    analyticsSteps.add(step);
    track("change_planner_funnel",{step,...params});
  };
  const vendorParam=()=>E.DEVICES[$("deviceId")?.value]?.vendor||"unknown";
  const riskText={
    NEW_AGGREGATE:t("Creates a new logical aggregate. Confirm the ID is unused and both ends are coordinated.","将创建新的逻辑聚合口。请确认聚合ID未占用，并协调链路两端配置。"),
    MEMBERS_ADDED:t("Adds physical members to the bundle. A wrong member can affect an existing uplink.","向聚合组新增物理成员。选错成员口可能影响现有上联。"),
    MEMBERS_REMOVED:t("Removes existing members and reduces available bundle capacity during the change.","从聚合组移除现有成员，变更期间可能降低可用带宽和冗余。"),
    VLANS_REMOVED:t("Removes VLAN reachability from the trunk and may interrupt dependent services.","从Trunk删除VLAN，可能中断依赖该VLAN的业务。"),
    VLANS_ADDED:t("Extends Layer-2 reachability. Confirm the VLAN is intended and present end-to-end.","扩展二层VLAN可达范围。请确认该VLAN确实需要，并已在端到端路径存在。"),
    NATIVE_VLAN_CHANGE:t("Changes untagged/PVID behavior. Mismatch across the link can create traffic leakage or loss.","修改Native VLAN/PVID行为。链路两端不一致可能导致流量错投或中断。"),
    DESCRIPTION_CHANGE:t("Documentation-only change with low forwarding impact.","仅修改接口描述，对转发影响较低。"),
    OPAQUE_CONTEXT:t("The snapshot contains unmanaged lines. Review nearby configuration before execution.","现网快照包含未受管配置。执行前应检查相关上下文。"),
    BLOCKED_CONFLICT:t("A blocking conflict was detected. Do not execute until it is resolved.","检测到阻断性冲突。在冲突解决前不要执行变更。")
  };
  const scenarios=[
    {id:"cisco-stack-vlan",name:t("Cisco stack uplink: add VLAN 100","Cisco 堆叠上联：新增 VLAN 100"),deviceId:"cisco-c9200l-24t-4g",aggregateId:10,lagMode:"lacp",members:[1,2],ports:[1,1],allowed:"10,20,30,99,100",native:99,description:"CORE-UPLINK-NEW",note:t("Two C9200L stack members each contribute one uplink to Port-channel10. VLAN 100 is added while preserving the existing native VLAN.","两台 C9200L 堆叠成员各提供一个上联口组成 Port-channel10，在保持 Native VLAN 99 的同时新增 VLAN 100。")},
    {id:"huawei-campus",name:t("Huawei campus uplink: expand trunk","华为园区上联：扩展 Trunk VLAN"),deviceId:"huawei-s5735-l24t4s-a1",aggregateId:10,lagMode:"lacp",members:[1,1],ports:[25,26],allowed:"10,20,30,99,100",native:99,description:"CORE-UPLINK-NEW",note:t("A dual-link S5735 uplink keeps Eth-Trunk10 and expands the allowed VLAN set with a minimal delta.","S5735 双链路上联保持 Eth-Trunk10，仅通过最小变更扩展允许通过的 VLAN。")},
    {id:"juniper-vc",name:t("Juniper VC: ae10 trunk normalization","Juniper VC：ae10 Trunk 对齐"),deviceId:"juniper-ex3400-24t",aggregateId:10,lagMode:"lacp",members:[0,1],ports:[0,0],allowed:"10,20,30,99,100",native:99,description:"CORE-UPLINK-NEW",note:t("Two EX3400 Virtual Chassis members form ae10. The plan reconciles trunk membership and description without rebuilding correct state.","两台 EX3400 Virtual Chassis 成员组成 ae10，规划器仅修正 Trunk VLAN 和描述，不重建已正确的状态。")},
    {id:"arista-dc",name:t("Arista DC uplink: controlled VLAN expansion","Arista 数据中心上联：受控扩展 VLAN"),deviceId:"arista-7050sx3-48yc8",aggregateId:10,lagMode:"lacp",members:[1,1],ports:[49,50],allowed:"10,20,30,99,100",native:99,description:"LEAF-UPLINK-NEW",note:t("A 7050SX3 Port-Channel change demonstrates the same intent workflow on a data-center switching platform.","在 7050SX3 Port-Channel 上应用同一套意图变更流程，验证数据中心交换平台的一致体验。")}
  ];
  const devices=Object.entries(E.DEVICES);for(const [id,d] of devices){const o=document.createElement("option");o.value=id;o.textContent=d.label;$("deviceId").appendChild(o)}
  scenarios.forEach(s=>{const o=document.createElement("option");o.value=s.id;o.textContent=s.name;$("scenarioSelect").appendChild(o)});
  function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]))}
  function syncDevice(loadSample=true){const d=E.DEVICES[$("deviceId").value];$("member1").value=d.memberDefault;$("member2").value=d.vendor==="cisco-ios"||d.vendor==="juniper-junos"?d.memberDefault+1:d.memberDefault;$("port1").value=d.portStart;$("port2").value=Math.min(d.portEnd,d.portStart+1);$("portHint").textContent=idLang?`${d.label}: anggota 0-${d.memberMax}, port ${d.portStart}-${d.portEnd}`:ptLang?`${d.label}: membro 0-${d.memberMax}, porta ${d.portStart}-${d.portEnd}`:`${d.label}: member 0-${d.memberMax}, port ${d.portStart}-${d.portEnd}`;if(loadSample)$("runningConfig").value=E.samples[d.vendor]||"";updateInputChecklist();}
  $("deviceId").addEventListener("change",()=>syncDevice(true));
  function applyScenario(id){const s=scenarios.find(x=>x.id===id);if(!s)return;$("deviceId").value=s.deviceId;syncDevice(true);$("aggregateId").value=s.aggregateId;$("lagMode").value=s.lagMode;$("member1").value=s.members[0];$("member2").value=s.members[1];$("port1").value=s.ports[0];$("port2").value=s.ports[1];$("allowedVlans").value=s.allowed;$("nativeVlan").value=s.native;$("description").value=s.description;$("scenarioNote").textContent=s.note;status.innerHTML=`${badge("ready")} ${t("Example loaded — review the highlighted inputs before building a plan.","已载入示例——生成计划前请先核对输入，并在真实变更时替换现网配置。")}`;track("change_planner_case_load",{scenario:s.id,vendor:E.DEVICES[s.deviceId]?.vendor||"unknown"});trackStep("case_loaded",{scenario:s.id});updateInputChecklist();}
  $("scenarioSelect").addEventListener("change",e=>applyScenario(e.target.value));
  function input(){return {deviceId:$("deviceId").value,aggregateId:$("aggregateId").value,lagMode:$("lagMode").value,members:[{member:$("member1").value,port:$("port1").value},{member:$("member2").value,port:$("port2").value}],allowedVlans:$("allowedVlans").value,nativeVlan:$("nativeVlan").value,description:$("description").value,runningConfig:$("runningConfig").value};}
  function badge(v){return `<span class="status-badge ${esc(v)}">${esc(String(v).toUpperCase())}</span>`}
  function updateInputChecklist(){const cfg=$("runningConfig").value.trim(),members=[$("port1").value,$("port2").value].every(Boolean),vlans=$("allowedVlans").value.trim(),native=$("nativeVlan").value,nativeOk=native===""||vlans.split(/[\s,]+/).includes(String(native));const rows=[[!!cfg,t("Running config pasted","已粘贴现网配置")],[members,t("Two aggregate members selected","已选择两个聚合成员")],[!!vlans,t("Allowed VLAN set defined","已定义允许 VLAN")],[nativeOk,t("Native/PVID is included in allowed VLANs","Native/PVID 已包含在允许 VLAN 中")]];$("inputChecklist").innerHTML=rows.map(([ok,label])=>`<li class="${ok?"ok":"pending"}"><span>${ok?"✓":"•"}</span>${esc(label)}</li>`).join("");$("step2")?.classList.toggle("complete",members&&!!vlans&&nativeOk);const step1=document.querySelector(".product-guide .guide-step:first-child");step1?.classList.toggle("complete",!!cfg);if(cfg&&members&&!!vlans&&nativeOk)trackStep("input_ready",{vendor:vendorParam()});}
  ["runningConfig","member1","member2","port1","port2","allowedVlans","nativeVlan","aggregateId"].forEach(id=>$(id)?.addEventListener("input",updateInputChecklist));
  function renderRisk(p){const factors=p.risk.factors||[];risk.innerHTML=`<div class="metric"><b>${p.risk.score}</b><span>${t("Risk score","风险评分")}</span></div><div><strong>${esc(p.risk.band.toUpperCase())}</strong><p>${factors.length?t("Expand the reasons below before approving the change.","执行前请展开并检查以下风险原因。") : t("Current managed state already matches the desired intent.","当前受管状态已经与目标意图一致。")}</p></div>`;$("riskReasons").innerHTML=factors.length?factors.map(x=>`<details><summary><span>${esc(x.code)}</span><b>+${x.points}</b></summary><p>${esc(riskText[x.code]||t("Review this risk factor before execution.","执行前请审查该风险因素。"))}</p></details>`).join(""):`<div class="empty-state">${t("No incremental risk factors were added.","没有新增风险因素。")}</div>`;}
  function explainPlan(p){const s=p.reconciliation.semantic,parts=[];if(p.status==="noop")parts.push(t("The managed running state already matches the requested intent. No configuration commands are required.","当前受管现网状态已经与目标意图一致，无需下发配置命令。"));else if(p.status==="blocked")parts.push(t("The plan is blocked by a conflict. Resolve the conflict before generating an execution window.","当前计划存在阻断性冲突，应先解决冲突再进入实施窗口。"));else{parts.push(t(`The planner will change ${s.members.added.length+s.members.removed.length} member binding(s) and ${s.vlans.added.length+s.vlans.removed.length} VLAN membership item(s).`,`规划器将调整 ${s.members.added.length+s.members.removed.length} 个成员绑定和 ${s.vlans.added.length+s.vlans.removed.length} 个 VLAN 成员项。`));if(s.native.changed)parts.push(t(`Native/PVID changes from ${s.native.before??"none"} to ${s.native.after??"none"}; verify both ends of the link.`,`Native/PVID 将从 ${s.native.before??"无"} 变为 ${s.native.after??"无"}，必须核对链路两端一致性。`));if(p.risk.requiresPeerReview)parts.push(t("Risk threshold requires peer review and a controlled maintenance window.","风险阈值要求进行同伴复核，并在受控维护窗口实施。"));else parts.push(t("Risk is below the peer-review threshold, but normal change approval still applies.","风险低于强制同伴复核阈值，但仍应执行正常变更审批。"));}
    $("resultExplanation").innerHTML=parts.map((x,i)=>`<p><span>${i+1}</span>${esc(x)}</p>`).join("");}
  function mopMarkdown(p,evaluation){const d=p.desired,r=p.risk;const sem=p.reconciliation.semantic;const lines=[`# ${t("Network Change Method of Procedure","网络变更 MOP / 实施方案")}`,"",`- ${t("Device","设备")}: ${E.DEVICES[d.deviceId].label}`,`- ${t("Vendor","厂商")}: ${d.vendor}`,`- ${t("Logical aggregate","逻辑聚合口")}: ${d.logical}`,`- ${t("Risk","风险")}: ${r.score}/100 (${bandName(r.band).toUpperCase()})`,`- ${t("Plan status","计划状态")}: ${p.status.toUpperCase()}`,"",`## ${t("Change scope","变更范围")}`,`- ${t("Members","成员口")}: ${d.members.join(", ")}`,`- ${t("Allowed VLANs","允许 VLAN")}: ${d.allowedVlans.join(", ")}`,`- Native/PVID: ${d.nativeVlan??"—"}`,`- ${idLang?"Deskripsi":ptLang?"Descrição":"Description"}: ${d.description||"—"}`,"",`## ${t("Semantic delta","语义差异")}`,`- ${t("Members added","新增成员")}: ${sem.members.added.join(", ")||"—"}`,`- ${t("Members removed","移除成员")}: ${sem.members.removed.join(", ")||"—"}`,`- ${t("VLANs added","新增 VLAN")}: ${sem.vlans.added.join(", ")||"—"}`,`- ${t("VLANs removed","移除 VLAN")}: ${sem.vlans.removed.join(", ")||"—"}`,"",`## ${t("Risk reasons","风险原因")}`];
    (r.factors.length?r.factors:[{code:t("No incremental factors","无新增风险因素"),points:0}]).forEach(x=>lines.push(`- ${x.code}: +${x.points}${riskText[x.code]?` — ${riskText[x.code]}`:""}`));
    lines.push("",`## ${t("Execution runbook","实施步骤")}`);p.runbook.forEach(x=>{lines.push(`### ${x.order}. ${zt(x.title)}`);if(x.instruction)lines.push(zt(x.instruction));if(x.command)lines.push("```text",x.command,"```");if(x.configuration)lines.push("```text",x.configuration,"```");if(x.successCriteria)lines.push(`${t("Success criteria","成功标准")}: ${zt(x.successCriteria)}`);if(x.triggers?.length)lines.push(`${t("Rollback triggers","回退触发条件")}: ${x.triggers.join(", ")}`);lines.push("");});
    lines.push(`## ${t("Minimal forward configuration","最小前向配置")}`,"```text",p.forward.configuration||t("No configuration changes required.","无需配置变更。"),"```","",`## ${t("Rollback configuration","回退配置")}`,"```text",p.rollback.configuration||t("No rollback configuration required.","无需回退配置。"),"```");
    if(evaluation){lines.push("",`## ${t("Post-change decision","变更后判定")}`,`- ${t("Decision","判定")}: ${evaluation.decision}`,`- ${t("Passed","通过")}: ${evaluation.passed}`,`- ${t("Failed","失败")}: ${evaluation.failed}`,`- ${t("Inconclusive","证据不足")}: ${evaluation.inconclusive}`);if(evaluation.rollbackTriggers.length)lines.push(`- ${t("Rollback triggers","回退触发器")}: ${evaluation.rollbackTriggers.join(", ")}`);}
    lines.push("",`> ${t("Generated locally by NetEngineerLab. Review against the applicable vendor guide and your organization's change process before production execution.","由 NetEngineerLab 在本地生成。生产实施前请结合适用厂商文档及本单位变更流程复核。")}`);const markdown=lines.join("\n");return es&&window.NELToolLocale?.report?window.NELToolLocale.report(markdown):markdown;}
  function renderMopDocument(p,evaluation){const md=mopMarkdown(p,evaluation);$("mopPreview").textContent=md;$("mopDocument").dataset.markdown=md;$("mopActions").hidden=false;}
  function updateVerificationProgress(){const boxes=[...verify.querySelectorAll("textarea[data-check]")],filled=boxes.filter(x=>x.value.trim()).length,total=boxes.length,el=$("verificationProgress");if(!el)return;el.classList.toggle("complete",total>0&&filled===total);el.classList.toggle("partial",filled>0&&filled<total);el.textContent=t(`${filled} of ${total} checks have evidence.`, `当前 ${filled} / ${total} 项检查已有证据。`);if(filled>0)trackStep("verification_started",{vendor:vendorParam(),evidence_total:total});if(total>0&&filled===total)trackStep("verification_evidence_complete",{vendor:vendorParam(),evidence_total:total});}

  function renderPlan(p){current=p;lastEvaluation=null;track("change_planner_plan",{result:"success",plan_status:p.status,risk_band:p.risk.band,risk_score_bucket:Math.min(100,Math.floor(p.risk.score/10)*10),vendor:p.desired.vendor,has_rollback:Boolean(p.rollback.configuration),forward_change:Boolean(p.forward.configuration)});trackStep("plan_built",{vendor:p.desired.vendor,plan_status:p.status,risk_band:p.risk.band});status.innerHTML=`${badge(p.status)} <strong>${esc(p.desired.logical)}</strong> · ${t("Risk","风险")} ${p.risk.score}/100 (${esc(bandName(p.risk.band))})`;renderRisk(p);explainPlan(p);const s=p.reconciliation.semantic;diff.innerHTML=`<div><b>${t("Members added","成员新增")}</b><code>${esc(s.members.added.join(", ")||"—")}</code></div><div><b>${t("Members removed","成员移除")}</b><code>${esc(s.members.removed.join(", ")||"—")}</code></div><div><b>${t("VLANs added","VLAN新增")}</b><code>${esc(s.vlans.added.join(", ")||"—")}</code></div><div><b>${t("VLANs removed","VLAN移除")}</b><code>${esc(s.vlans.removed.join(", ")||"—")}</code></div><div><b>Native/PVID</b><code>${esc(String(s.native.before))} → ${esc(String(s.native.after))}</code></div><div><b>${idLang?"Deskripsi":ptLang?"Descrição":"Description"}</b><code>${esc(s.description.before||"—")} → ${esc(s.description.after||"—")}</code></div>`;forward.textContent=p.forward.configuration||t("No configuration changes required.","无需配置变更。");rollback.textContent=p.rollback.configuration||t("No rollback configuration required.","无需回退配置。");runbook.innerHTML=p.runbook.map(x=>`<li><span>${x.order}</span><div><b>${esc(zt(x.title))}</b>${x.command?`<code>${esc(x.command)}</code>`:""}${x.configuration?`<pre>${esc(x.configuration)}</pre>`:""}${x.successCriteria?`<p><strong>${t("Success","成功标准")}:</strong> ${esc(zt(x.successCriteria))}</p>`:""}${x.instruction?`<p>${esc(zt(x.instruction))}</p>`:""}</div></li>`).join("");verify.innerHTML=p.verification.post.map(x=>`<label><span>${esc(x.command)}</span><small>${esc(zt(x.expectation))}</small><textarea data-check="${x.id}" rows="4" placeholder="${t("Paste the real device output for this command","粘贴该命令的真实设备输出")}"></textarea></label>`).join("");$("verifyBtn").disabled=p.status!=="ready";$("resultDecision").innerHTML="";verify.querySelectorAll("textarea[data-check]").forEach(box=>box.addEventListener("input",updateVerificationProgress));updateVerificationProgress();const next=$("nextAction");if(next){if(p.status==="blocked")next.innerHTML=`<b>${t("Stop:","停止：")}</b> ${t("Resolve the blocking conflict before reviewing an execution runbook.","先解决阻断性冲突，不要进入实施步骤。")}`;else if(p.status==="noop")next.innerHTML=`<b>${t("No change required:","无需变更：")}</b> ${t("The managed state already matches the desired intent.","当前受管状态已与目标意图一致。")}`;else next.innerHTML=`<b>${t("Next:","下一步：")}</b> ${t("Review risk, forward config and rollback first; then follow the runbook and paste post-check evidence.","先审查风险、前向配置和回退配置；确认后按 Runbook 执行，并粘贴 Post-check 证据。")}`;}renderMopDocument(p,null);document.body.classList.add("has-plan");$("step2")?.classList.add("complete");$("step3").classList.add("complete");if(window.matchMedia("(max-width: 920px)").matches)document.querySelector(".result-card")?.scrollIntoView({behavior:"smooth",block:"start"});}
  function buildPlan(){try{track("change_planner_plan",{result:"attempt",vendor:vendorParam(),scenario:$("scenarioSelect")?.value||"custom"});try{renderPlan(E.build(input()));$("plannerStatus").scrollIntoView({behavior:"smooth",block:"center"});}catch(e){current=null;track("change_planner_plan",{result:"blocked",vendor:vendorParam(),reason:"validation_or_state_conflict"});status.innerHTML=`${badge("blocked")} ${esc(shownError(e.message))}`;$("resultExplanation").innerHTML=`<p><span>!</span>${esc(t("Fix the highlighted input or current-state conflict, then rebuild the plan.","请修正输入或当前状态冲突后重新生成变更计划。"))}</p>`;}}finally{window.NELToolInputController.sync?.();}}
$("planBtn").addEventListener("click",buildPlan);
  $("verifyBtn").addEventListener("click",()=>{if(!current)return;const out={};verify.querySelectorAll("textarea[data-check]").forEach(t=>out[t.dataset.check]=t.value);const r=E.evaluate(current,out);lastEvaluation=r;track("change_planner_verify",{decision:r.decision,vendor:current.desired.vendor,passed:r.passed,failed:r.failed,inconclusive:r.inconclusive,rollback_triggered:r.rollbackTriggers.length>0});trackStep("verification_decided",{vendor:current.desired.vendor,decision:r.decision});$("resultDecision").innerHTML=`${badge(r.decision.toLowerCase())}<strong>${esc(r.decision)}</strong><span>${t("Passed","通过")} ${r.passed} · ${t("Failed","失败")} ${r.failed} · ${t("Inconclusive","不确定")} ${r.inconclusive}</span>${r.rollbackTriggers.length?`<p>${t("Rollback triggers","回退触发器")}: ${esc(r.rollbackTriggers.join(", "))}</p>`:""}`;renderMopDocument(current,r);$("step4").classList.add("complete");const next=$("nextAction");if(next)next.innerHTML=`<b>${t("Verification decision:","验证结论：")}</b> ${esc(r.decision)}${r.rollbackTriggers.length?` · ${t("Review rollback triggers before the next action.","执行下一步前请先检查回退触发条件。")}`:""}`;});
  $("sampleBtn").addEventListener("click",()=>{syncDevice(true);track("change_planner_sample_load",{vendor:vendorParam()});$("scenarioNote").textContent=t("Vendor sample loaded. Adjust the desired intent, then build the plan.","已载入厂商示例。请调整目标意图后生成变更计划。");});
  $("copyForward").addEventListener("click",()=>{track("change_planner_export",{action:"copy_forward",vendor:current?.desired?.vendor||vendorParam()});navigator.clipboard?.writeText(forward.textContent)});$("copyRollback").addEventListener("click",()=>{track("change_planner_export",{action:"copy_rollback",vendor:current?.desired?.vendor||vendorParam()});trackStep("rollback_viewed",{vendor:current?.desired?.vendor||vendorParam()});navigator.clipboard?.writeText(rollback.textContent)});
  $("copyMop").addEventListener("click",()=>{if(current){track("change_planner_export",{action:"copy_mop",vendor:current.desired.vendor});trackStep("mop_used",{vendor:current.desired.vendor});navigator.clipboard?.writeText(mopMarkdown(current,lastEvaluation));}});
  $("downloadMop").addEventListener("click",()=>{if(!current)return;track("change_planner_export",{action:"download_markdown",vendor:current.desired.vendor});trackStep("mop_used",{vendor:current.desired.vendor});const blob=new Blob([mopMarkdown(current,lastEvaluation)],{type:"text/markdown;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`NetEngineerLab-${current.desired.logical}-MOP.md`;document.body.appendChild(a);a.click();URL.revokeObjectURL(a.href);a.remove();});
  $("printMop").addEventListener("click",()=>{if(!current)return;track("change_planner_export",{action:"print_pdf",vendor:current.desired.vendor});trackStep("mop_used",{vendor:current.desired.vendor});document.body.classList.add("print-mop");window.print();setTimeout(()=>document.body.classList.remove("print-mop"),300);});
  document.querySelectorAll(".plan-nav a").forEach(a=>a.addEventListener("click",()=>{const section=(a.getAttribute("href")||"").replace(/^#/,"")||"unknown";track("change_planner_section",{section,vendor:current?.desired?.vendor||vendorParam()});if(section==="riskCard")trackStep("risk_reviewed",{vendor:current?.desired?.vendor||vendorParam()});if(section==="rollbackSection")trackStep("rollback_viewed",{vendor:current?.desired?.vendor||vendorParam()});if(section==="mopDocument")trackStep("mop_viewed",{vendor:current?.desired?.vendor||vendorParam()});}));
  track("change_planner_view",{version:"v1_1_analytics"});trackStep("tool_opened");syncDevice(true);applyScenario("cisco-stack-vlan");updateInputChecklist();
})();
