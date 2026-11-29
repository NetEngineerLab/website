const CONFIG = {
 "engineGlobal": "NELAllReduceEngine",
 "historyKey": "allReduceHistory",
 "track": "all_reduce_calculate",
 "hasStatus": false,
 "projectDefault": {
  "en": "7B data-parallel job",
  "zh": "7B 数据并行任务",
  "es": "Trabajo paralelo de datos 7B",
  "id": "Tugas data-paralel 7 miliar",
  "pt": "Trabalho paralelo em dados de 7 bilhões"
 },
 "inputs": [
  {
   "id": "ranks",
   "type": "int",
   "numeric": false,
   "default": 8
  },
  {
   "id": "paramsBillion",
   "type": "number",
   "numeric": false,
   "default": 7
  },
  {
   "id": "bytesPerParam",
   "type": "select",
   "numeric": true,
   "default": "2"
  },
  {
   "id": "linkGbps",
   "type": "number",
   "numeric": false,
   "default": 400
  },
  {
   "id": "efficiencyPct",
   "type": "number",
   "numeric": false,
   "default": 80
  },
  {
   "id": "latencyUs",
   "type": "number",
   "numeric": false,
   "default": 5
  }
 ],
 "presets": [],
 "modes": [],
 "outputs": [
  "perRank",
  "totalTime",
  "bufferSize",
  "busFactor",
  "fabricTraffic",
  "bwTime",
  "latTime",
  "algBw",
  "busBw"
 ],
 "text": {
  "en": {
   "validation": "Check the highlighted inputs: values must be numbers within the allowed range.",
   "validationField": "Check {fields}: enter a number within the allowed range.",
   "listSeparator": ", ",
   "fieldLabels": {
    "ranks": "GPUs in the ring (N)",
    "paramsBillion": "Gradient elements (billions)",
    "bytesPerParam": "Gradient data type",
    "linkGbps": "Per-GPU network bandwidth",
    "efficiencyPct": "Achievable link efficiency",
    "latencyUs": "Per-step latency α"
   },
   "notes": {},
   "copied": "Result copied",
   "saved": "Record saved",
   "noHistory": "No saved calculations yet. Calculate and click “Save record”.",
   "confirmClear": "Clear all saved history?",
   "project": "Project",
   "toolName": "All-Reduce Traffic Estimator",
   "status": {
    "healthy": "✓ Within limit",
    "warning": "! Near limit",
    "failed": "✕ Exceeds limit"
   },
   "outputLabels": [
    [
     "perRank",
     "Data sent per GPU"
    ],
    [
     "totalTime",
     "Estimated all-reduce time"
    ],
    [
     "bufferSize",
     "Gradient buffer S"
    ],
    [
     "busFactor",
     "Ring factor 2(N−1)/N"
    ],
    [
     "fabricTraffic",
     "Total fabric traffic"
    ],
    [
     "bwTime",
     "Bandwidth term"
    ],
    [
     "latTime",
     "Latency term"
    ],
    [
     "algBw",
     "Algorithm bandwidth S/t"
    ],
    [
     "busBw",
     "Bus bandwidth (NCCL)"
    ]
   ]
  },
  "zh": {
   "validation": "请检查标出的输入：数值必须在允许范围内。",
   "validationField": "请检查{fields}：需要填写允许范围内的数值。",
   "listSeparator": "、",
   "fieldLabels": {
    "ranks": "环中 GPU 数量 N",
    "paramsBillion": "梯度元素数（十亿）",
    "bytesPerParam": "梯度数据类型",
    "linkGbps": "每卡网络带宽",
    "efficiencyPct": "可达链路效率",
    "latencyUs": "每步时延 α"
   },
   "notes": {},
   "copied": "结果已复制",
   "saved": "记录已保存",
   "noHistory": "暂无计算记录。完成计算后点击“保存记录”。",
   "confirmClear": "确定清空全部历史记录吗？",
   "project": "工程",
   "toolName": "All-Reduce 流量估算器",
   "status": {
    "healthy": "✓ 满足要求",
    "warning": "! 接近上限",
    "failed": "✕ 超出上限"
   },
   "outputLabels": [
    [
     "perRank",
     "每卡发送数据量"
    ],
    [
     "totalTime",
     "估算 All-Reduce 耗时"
    ],
    [
     "bufferSize",
     "梯度缓冲区 S"
    ],
    [
     "busFactor",
     "环形系数 2(N−1)/N"
    ],
    [
     "fabricTraffic",
     "全网流量"
    ],
    [
     "bwTime",
     "带宽项耗时"
    ],
    [
     "latTime",
     "时延项耗时"
    ],
    [
     "algBw",
     "算法带宽 S/t"
    ],
    [
     "busBw",
     "总线带宽（NCCL）"
    ]
   ]
  },
  "es": {
   "validation": "Revise los datos marcados: deben ser números dentro del rango permitido.",
   "validationField": "Revise {fields}: introduzca un número dentro del rango permitido.",
   "listSeparator": ", ",
   "fieldLabels": {
    "ranks": "GPU en el anillo (N)",
    "paramsBillion": "Elementos de gradiente (miles de millones)",
    "bytesPerParam": "Tipo de dato del gradiente",
    "linkGbps": "Ancho de banda de red por GPU",
    "efficiencyPct": "Eficiencia alcanzable",
    "latencyUs": "Latencia por paso α"
   },
   "notes": {},
   "copied": "Resultado copiado",
   "saved": "Registro guardado",
   "noHistory": "Aún no hay cálculos guardados. Calcule y pulse “Guardar registro”.",
   "confirmClear": "¿Borrar todo el historial guardado?",
   "project": "Proyecto",
   "toolName": "Estimador de tráfico All-Reduce",
   "status": {
    "healthy": "✓ Dentro del límite",
    "warning": "! Cerca del límite",
    "failed": "✕ Supera el límite"
   },
   "outputLabels": [
    [
     "perRank",
     "Datos enviados por GPU"
    ],
    [
     "totalTime",
     "Tiempo estimado de all-reduce"
    ],
    [
     "bufferSize",
     "Búfer de gradientes S"
    ],
    [
     "busFactor",
     "Factor de anillo 2(N−1)/N"
    ],
    [
     "fabricTraffic",
     "Tráfico total de la red"
    ],
    [
     "bwTime",
     "Término de ancho de banda"
    ],
    [
     "latTime",
     "Término de latencia"
    ],
    [
     "algBw",
     "Ancho de banda de algoritmo S/t"
    ],
    [
     "busBw",
     "Ancho de banda de bus (NCCL)"
    ]
   ]
  },
  "id": {
   "validation": "Periksa data yang ditandai: nilainya harus angka dalam rentang yang diizinkan.",
   "validationField": "Periksa {fields}: masukkan angka dalam rentang yang diizinkan.",
   "listSeparator": ", ",
   "fieldLabels": {
    "ranks": "GPU dalam ring (N)",
    "paramsBillion": "Elemen gradien (miliar)",
    "bytesPerParam": "Tipe data gradien",
    "linkGbps": "Bandwidth jaringan per GPU",
    "efficiencyPct": "Efisiensi tautan yang dapat dicapai",
    "latencyUs": "Latensi per langkah α"
   },
   "notes": {},
   "copied": "Hasil disalin",
   "saved": "Catatan disimpan",
   "noHistory": "Belum ada perhitungan tersimpan. Hitung, lalu tekan “Simpan catatan”.",
   "confirmClear": "Hapus semua riwayat tersimpan?",
   "project": "Proyek",
   "toolName": "Estimator lalu lintas all-reduce",
   "status": {
    "healthy": "✓ Dalam batas",
    "warning": "! Mendekati batas",
    "failed": "✕ Melebihi batas"
   },
   "outputLabels": [
    ["perRank", "Data terkirim per GPU"],
    ["totalTime", "Perkiraan waktu all-reduce"],
    ["bufferSize", "Buffer gradien S"],
    ["busFactor", "Faktor ring 2(N−1)/N"],
    ["fabricTraffic", "Trafik fabric total"],
    ["bwTime", "Suku bandwidth"],
    ["latTime", "Suku latensi"],
    ["algBw", "Bandwidth algoritma S/t"],
    ["busBw", "Bus bandwidth (NCCL)"]
   ]
  },
  "pt": {
   "validation": "Verifique os dados destacados: devem ser números dentro da faixa permitida.",
   "validationField": "Verifique {fields}: informe um número dentro da faixa permitida.",
   "listSeparator": ", ",
   "fieldLabels": {
    "ranks": "GPUs no anel (N)",
    "paramsBillion": "Elementos do gradiente (bilhões)",
    "bytesPerParam": "Tipo de dado do gradiente",
    "linkGbps": "Largura de banda de rede por GPU",
    "efficiencyPct": "Eficiência alcançável do enlace",
    "latencyUs": "Latência por passo α"
   },
   "notes": {},
   "copied": "Resultado copiado",
   "saved": "Registro salvo",
   "noHistory": "Ainda não há cálculos salvos. Calcule e pressione “Salvar registro”.",
   "confirmClear": "Limpar todo o histórico salvo?",
   "project": "Projeto",
   "toolName": "Estimador de tráfego all-reduce",
   "status": {
    "healthy": "✓ Dentro do limite",
    "warning": "! Perto do limite",
    "failed": "✕ Acima do limite"
   },
   "outputLabels": [
    ["perRank", "Dados enviados por GPU"],
    ["totalTime", "Tempo estimado do all-reduce"],
    ["bufferSize", "Buffer de gradiente S"],
    ["busFactor", "Fator do anel 2(N−1)/N"],
    ["fabricTraffic", "Tráfego total da malha"],
    ["bwTime", "Termo de largura de banda"],
    ["latTime", "Termo de latência"],
    ["algBw", "Largura de banda do algoritmo S/t"],
    ["busBw", "Bus bandwidth (NCCL)"]
   ]
  }
 }
};
const $ = (id) => document.getElementById(id);
const locale = (document.documentElement.dataset.nelLocale || document.documentElement.lang || "en").toLowerCase();
const currentLang = locale.startsWith("zh") ? "zh" : locale.startsWith("es") ? "es" : locale.startsWith("id") ? "id" : locale.startsWith("pt") ? "pt" : "en";
const text = CONFIG.text[currentLang];
const engine = window[CONFIG.engineGlobal];
let lastResult = null;

function readInputs(){
  const values = {};
  for (const field of CONFIG.inputs){
    const node = $(field.id);
    if (!node) continue;
    if (field.type === "int") values[field.id] = /^\s*-?\d+\s*$/.test(node.value) ? Number.parseInt(node.value, 10) : Number.NaN;
    else if (field.type === "number") values[field.id] = node.value.trim() === "" ? Number.NaN : Number(node.value);
    else if (field.type === "select" && field.numeric) values[field.id] = Number(node.value);
    else values[field.id] = node.value;
  }
  return values;
}

function setText(id, value){
  const node = $(id);
  if (!node) return;
  const host = node.closest("strong") || node.parentElement || node;
  const raw = String(value);
  const m = raw.match(/^([\d.,]+)\s+(.+)$/);
  if (m) {
    node.textContent = m[1];
    // remove nested small injected by shell inside the number span
    node.querySelectorAll("small").forEach(s=>s.remove());
    let small = null;
    for (const child of Array.from(host.children)) {
      if (child.tagName === "SMALL") { small = child; break; }
    }
    if (!small) { small = document.createElement("small"); host.appendChild(small); }
    small.textContent = m[2];
  } else {
    node.textContent = raw;
    host.querySelectorAll(":scope > small").forEach(s=>s.remove());
  }
}

function setStatus(status){
  const card = $("summaryCard");
  if (card) card.className = `summary-card ${status || "healthy"}`;
  const badge = $("healthBadge");
  if (badge) {
    badge.textContent = status ? text.status[status] : "—";
    badge.className = "health-badge status " + ({healthy:"st-pass",warning:"st-marginal",failed:"st-fail"}[status] || "st-fail");
  }
}

function clearResults(){
  lastResult = null;
  ["copyBtn","saveBtn","printBtn"].forEach(id=>{if($(id))$(id).disabled=true;});
  for (const id of CONFIG.outputs) setText(id, "—");
  const badge = $("healthBadge");
  if (badge) badge.textContent = "—";
  const card = $("summaryCard");
  if (card) card.className = "summary-card";
}

function markInvalid(ids){
  for (const field of CONFIG.inputs){
    const node = $(field.id);
    if (!node || field.type === "select") continue;
    node.setAttribute("aria-invalid", ids.includes(field.id) ? "true" : "false");
  }
}

// Find which visible fields make the input invalid: a field is to blame when
// putting its default value back makes the engine accept the input.
function invalidFields(values){
  const ids = [];
  for (const field of CONFIG.inputs){
    if (field.type !== "number" && field.type !== "int" && field.type !== "text") continue;
    const node = $(field.id);
    if (!node) continue;
    const wrap = node.closest(".field");
    if (wrap && wrap.hidden) continue;
    const value = values[field.id];
    const blank = field.type === "text" ? String(value).trim() === "" : !Number.isFinite(value);
    const fallback = field.type === "text" ? field.default : Number(field.default);
    if (blank || engine.calculate({...values, [field.id]: fallback}).ok) ids.push(field.id);
  }
  return ids;
}

function validationText(ids){
  if (!ids.length) return text.validation;
  const names = ids.map((id) => `“${text.fieldLabels[id] || id}”`).join(text.listSeparator);
  return text.validationField.replace("{fields}", names);
}

function displayValue(value){
  if (typeof value === "string" && value.startsWith("@")) return (text.notes && text.notes[value.slice(1)]) || "—";
  return value;
}

function nativeRangeIds(){
  const ids = [];
  for (const field of CONFIG.inputs){
    const node = $(field.id);
    if (!node || field.type === "select") continue;
    const wrap = node.closest(".field");
    if (wrap && wrap.hidden) continue;
    const validity = node.validity;
    if (validity.badInput || validity.rangeUnderflow || validity.rangeOverflow) ids.push(field.id);
  }
  return ids;
}

function calculate(){
  try {

  const values = readInputs();
  const blocked = nativeRangeIds();
  if (blocked.length){
    clearResults();
    markInvalid(blocked);
    $("validationMessage").textContent = validationText(blocked);
    return;
  }
  const result = engine.calculate(values);
  if (!result.ok){
    clearResults();
    const custom = result.error && text.errors && text.errors[result.error];
    const ids = custom ? [] : invalidFields(values);
    markInvalid(ids);
    $("validationMessage").textContent = custom || validationText(ids);
    return;
  }
  ["copyBtn","saveBtn","printBtn"].forEach(id=>{if($(id))$(id).disabled=false;});
  markInvalid([]);
  $("validationMessage").textContent = "";
  const display = {};
  for (const [key, value] of Object.entries(result.display)) display[key] = displayValue(value);
  if (result.winner && text.winner) display.winnerText = text.winner[result.winner];
  lastResult = {projectName: ($("projectName").value || "").trim() || "Untitled", display, timestamp: new Date().toISOString()};
  for (const id of CONFIG.outputs) setText(id, display[id] ?? "—");
  if (CONFIG.hasStatus) setStatus(result.status);
  if (typeof window.nelTrack === "function") window.nelTrack(CONFIG.track, {status: result.status || "ok"});

  } finally { window.NELToolInputController?.sync?.(); }
}

// Picking a preset fills the field; the field stays editable.
function applyPresets(){
  for (const preset of CONFIG.presets){
    const select = $(preset.select), target = $(preset.target);
    if (!select || !target) continue;
    target.readOnly = false;
    if (select.value !== "custom") target.value = select.value;
  }
}

// Typing a value selects the matching preset, or Custom when none matches.
function syncPresetFromTarget(preset){
  const select = $(preset.select), target = $(preset.target);
  const typed = Number(target.value);
  const match = target.value.trim() !== "" && Number.isFinite(typed)
    ? [...select.options].find((option) => option.value !== "custom" && Number(option.value) === typed)
    : null;
  select.value = match ? match.value : "custom";
}

function applyModes(){
  for (const mode of CONFIG.modes){
    const select = $(mode.select);
    if (!select) continue;
    for (const [value, ids] of Object.entries(mode.fields)){
      for (const id of ids){
        const node = $(id);
        if (!node) continue;
        const wrap = node.closest(".field");
        if (wrap) wrap.hidden = select.value !== value;
      }
    }
  }
}

function resetForm(){
  $("projectName").value = CONFIG.projectDefault[currentLang];
  for (const field of CONFIG.inputs){
    const node = $(field.id);
    if (node) node.value = field.default;
  }
  applyPresets();
  applyModes();
  calculate();
}

function buildResultText(){
  if (!lastResult) calculate();
  if (!lastResult) return text.validation;
  const lines = [`NetEngineerLab - ${text.toolName}`, `${text.project}: ${lastResult.projectName}`];
  for (const [id, label] of text.outputLabels) lines.push(`${label}: ${lastResult.display[id] ?? "—"}`);
  return lines.join("\n");
}

function temporaryButtonMessage(button, message){
  const old = button.innerHTML;
  button.textContent = message;
  setTimeout(() => { button.innerHTML = old; }, 1400);
}

async function copyResult(){
  const value = buildResultText();
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  temporaryButtonMessage($("copyBtn"), text.copied);
}

function getHistory(){
  try { return JSON.parse(localStorage.getItem(CONFIG.historyKey) || "[]"); } catch { return []; }
}

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, (ch) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch]));
}

function renderHistory(){
  const history = getHistory();
  const container = $("historyList");
  if (!history.length){
    container.innerHTML = `<div class="history-empty">${text.noHistory}</div>`;
    return;
  }
  const localeName = currentLang === "zh" ? "zh-CN" : currentLang === "es" ? "es" : currentLang === "id" ? "id-ID" : currentLang === "pt" ? "pt-BR" : "en-US";
  const [firstId, firstLabel] = text.outputLabels[0];
  const [secondId, secondLabel] = text.outputLabels[1];
  container.innerHTML = history.slice(0, 6).map((item) => `<article class="history-item">
      <h3>${escapeHtml(item.projectName || "")}</h3>
      <p>${new Date(item.timestamp).toLocaleString(localeName)}</p>
      <p>${escapeHtml(firstLabel)}: <strong>${escapeHtml(item.display?.[firstId] ?? "")}</strong></p>
      <p>${escapeHtml(secondLabel)}: ${escapeHtml(item.display?.[secondId] ?? "")}</p>
    </article>`).join("");
}

function saveHistory(){
  if (!lastResult) calculate();
  if (!lastResult) return;
  const history = getHistory();
  history.unshift(lastResult);
  localStorage.setItem(CONFIG.historyKey, JSON.stringify(history.slice(0, 12)));
  renderHistory();
  temporaryButtonMessage($("saveBtn"), text.saved);
}

function clearHistory(){
  if (confirm(text.confirmClear)){
    localStorage.removeItem(CONFIG.historyKey);
    renderHistory();
  }
}

for (const preset of CONFIG.presets){
  $(preset.select).addEventListener("change", () => { applyPresets(); calculate(); });
  $(preset.target).addEventListener("input", () => syncPresetFromTarget(preset));
}
for (const mode of CONFIG.modes){
  $(mode.select).addEventListener("change", () => { applyModes(); calculate(); });
}
$("calculateBtn").addEventListener("click", calculate);
$("resetBtn").addEventListener("click", resetForm);
$("copyBtn").addEventListener("click", copyResult);
$("saveBtn").addEventListener("click", saveHistory);
$("printBtn").addEventListener("click", () => window.print());
$("clearHistoryBtn").addEventListener("click", clearHistory);
for (const field of CONFIG.inputs){
  const node = $(field.id);
  if (!node) continue;
  node.addEventListener("input", () => {
    clearTimeout(window.__nelToolTimer);
    window.__nelToolTimer = setTimeout(calculate, 180);
  });
  node.addEventListener("change", calculate);
}

applyPresets();
applyModes();
calculate();
renderHistory();

// The shared shell owns result-only DOM clearing and action gates.
window.NELToolInputController={calculate,managesValidation:true,isValid:()=>Boolean(lastResult),invalidate:()=>{lastResult=null;},allowStepMismatchInputs:"#linkGbps",resultActions:"#copyBtn,#saveBtn,#printBtn",resultValues:()=>CONFIG.outputs.map(id=>document.getElementById(id)).filter(Boolean),resultStatus:CONFIG.hasStatus?"#healthBadge":"",validation:"#validationMessage",inputControls:"#projectName,.fields input,.fields select,.fields textarea"};

(function(){const b=document.getElementById("calculateBtn");if(!b)return;const label=b.innerHTML;let timer;b.addEventListener("click",()=>{clearTimeout(timer);b.setAttribute("aria-live","polite");b.textContent=document.documentElement.lang.startsWith("zh")?"已重新计算":document.documentElement.lang.startsWith("es")?"Recalculado":document.documentElement.lang.startsWith("id")?"Dihitung ulang":document.documentElement.lang.startsWith("pt")?"Recalculado":"Recalculated";timer=setTimeout(()=>b.innerHTML=label,1100);});})();
