"use strict";

function L(en, zh, es, id, pt) {
  return { en, zh, es, id, "pt-br": pt };
}

const STATUS = {
  en: { pass: "Pass", warn: "Warn", fail: "Fail", ul: "UL-limited", dl: "DL-limited", balanced: "Balanced", gpon: "GPON", xgs: "XGS-PON", na: "n/a" },
  zh: { pass: "通过", warn: "告警", fail: "失败", ul: "上行受限", dl: "下行受限", balanced: "上下行接近", gpon: "GPON", xgs: "XGS-PON", na: "不适用" },
  es: { pass: "Aprobado", warn: "Aviso", fail: "Fallo", ul: "Limitado en UL", dl: "Limitado en DL", balanced: "Equilibrado", gpon: "GPON", xgs: "XGS-PON", na: "n/d" },
  id: { pass: "Lulus", warn: "Peringatan", fail: "Gagal", ul: "Terbatas UL", dl: "Terbatas DL", balanced: "Seimbang", gpon: "GPON", xgs: "XGS-PON", na: "t/a" },
  "pt-br": { pass: "Aprovado", warn: "Alerta", fail: "Falha", ul: "Limitado no UL", dl: "Limitado no DL", balanced: "Equilibrado", gpon: "GPON", xgs: "XGS-PON", na: "n/d" }
};

function opt(value, en, zh, es, id, pt) {
  return { value, label: L(en, zh, es, id, pt) };
}

module.exports = {
  id: "pon-coexistence-wdm-budget-calculator",
  order: 108,
  category: "pon",
  domain: "pon",
  icon: "CX",
  engine: "NEL_PonCoexistence",
  primary: "gponMargin",
  partner: "pon-splitter-loss",
  related: ["pon-splitter-loss", "ftth-cascade-splitter-topology-calculator", "optical-power-budget"],
  workflow: "pon-coexistence-and-splitter",
  hero: L("PON COEXISTENCE", "PON 共存", "COEXISTENCIA PON", "KOEKSISTENSI PON", "COEXISTÊNCIA PON"),
  name: L("GPON XGS-PON Coexistence Budget Calculator", "GPON 与 XGS-PON 共存功率预算计算器", "Calculadora de presupuesto de coexistencia GPON y XGS-PON", "Kalkulator anggaran koeksistensi GPON dan XGS-PON", "Calculadora de orçamento de coexistência GPON e XGS-PON"),
  seo: L(
    "GPON XGS-PON Coexistence Budget Calculator | NetEngineerLab",
    "GPON 与 XGS-PON 共存功率预算计算器 | NetEngineerLab",
    "Calculadora de coexistencia GPON y XGS-PON | NetEngineerLab",
    "Kalkulator koeksistensi GPON dan XGS-PON | NetEngineerLab",
    "Calculadora de coexistência GPON e XGS-PON | NetEngineerLab"
  ),
  description: L(
    "Add ODN and WDM1r or CEx loss on GPON and XGS-PON wavelengths, then compare remaining margin for a smooth migration.",
    "把 GPON 与 XGS-PON 各波长上的 ODN 损耗和 WDM1r 或 CEx 插损加总，再比较剩余余量，判断能否平滑迁移。",
    "Sume la pérdida ODN y de WDM1r o CEx en las longitudes GPON y XGS-PON, y compare el margen restante para una migración suave.",
    "Jumlahkan rugi ODN dan WDM1r atau CEx pada panjang gelombang GPON dan XGS-PON, lalu bandingkan sisa margin untuk migrasi yang mulus.",
    "Some a perda ODN e de WDM1r ou CEx nos comprimentos GPON e XGS-PON e compare a margem restante para uma migração suave."
  ),
  tags: {
    en: ["GPON", "XGS-PON", "WDM1r", "CEx"],
    zh: ["GPON", "XGS-PON", "WDM1r", "CEx"],
    es: ["GPON", "XGS-PON", "WDM1r", "CEx"],
    id: ["GPON", "XGS-PON", "WDM1r", "CEx"],
    "pt-br": ["GPON", "XGS-PON", "WDM1r", "CEx"]
  },
  formula: L(
    "Path loss = fiber km × α(λ) + split loss + splices + connectors + coexistence IL + safety. Margin = class budget − worst wavelength loss.",
    "路径损耗 = 光纤公里 × α(λ) + 分光损耗 + 熔接 + 连接器 + 共存插损 + 安全余量。余量 = 等级预算 − 最差波长损耗。",
    "Pérdida = km de fibra × α(λ) + pérdida de split + empalmes + conectores + IL de coexistencia + seguridad. Margen = presupuesto de clase − peor pérdida.",
    "Rugi = km serat × α(λ) + rugi split + sambungan + konektor + IL koeksistensi + cadangan. Margin = anggaran kelas − rugi panjang gelombang terburuk.",
    "Perda = km de fibra × α(λ) + perda de split + emendas + conectores + IL de coexistência + segurança. Margem = orçamento da classe − pior perda."
  ),
  about: L(
    "A C+ GPON plant and an N2 XGS-PON plant on 10 km, 1:32 split and a WDM1r still keep several dB of margin in the default case. XGS-PON is often the tighter system because N2 is 31 dB and 1270 nm fiber loss is higher. After the coexistence check, open the PON splitter-loss or FTTH cascade pages for the ODN tree.",
    "默认工况下，C+ GPON 与 N2 XGS-PON 走 10 km、1:32 分光并加入 WDM1r 后，仍有数 dB 余量。XGS-PON 往往更紧，因为 N2 预算是 31 dB，且 1270 nm 光纤损耗更高。共存核对之后，ODN 树请打开 PON 分光损耗或 FTTH 级联分光页面。",
    "Una planta GPON C+ y una XGS-PON N2 en 10 km, split 1:32 y un WDM1r aún dejan varios dB de margen en el caso por defecto. XGS-PON suele ser el sistema más justo porque N2 son 31 dB y la fibra a 1270 nm pierde más. Después de la coexistencia, abra la pérdida del splitter PON o la cascada FTTH.",
    "Pabrik GPON C+ dan XGS-PON N2 pada 10 km, split 1:32, dan WDM1r masih menyisakan beberapa dB margin pada kasus bawaan. XGS-PON sering lebih ketat karena N2 adalah 31 dB dan rugi serat 1270 nm lebih tinggi. Setelah pemeriksaan koeksistensi, buka rugi splitter PON atau kaskade FTTH untuk pohon ODN.",
    "Uma planta GPON C+ e uma XGS-PON N2 em 10 km, split 1:32 e um WDM1r ainda deixam vários dB de margem no caso padrão. O XGS-PON costuma ser o sistema mais justo porque N2 são 31 dB e a fibra em 1270 nm perde mais. Depois da coexistência, abra a perda do splitter PON ou a cascata FTTH."
  ),
  method: L(
    "GPON budgets used here are B+ 28 dB, C+ 32 dB and C++ 35 dB. XGS-PON budgets are N1 29 dB, N2 31 dB, E1 33 dB and E2 35 dB, following ITU-T G.984, G.9807 and the coexistence view in G.9805. Default WDM1r insertion loss is 0.8 dB on the GPON bands and 1.0 dB on the XGS-PON bands. Default CEx loss is 1.2 dB. You may override those insertion losses. Fiber attenuation is 0.35 dB/km at 1310 nm, 0.25 at 1490 nm, 0.40 at 1270 nm and 0.22 at 1577 nm. Split loss uses a planning table from 1:8 to 1:128. The page reports 1490/1310 nm for GPON and 1577/1270 nm for XGS-PON, then the remaining margin of each system. Fail means either margin is negative. Warn means a margin is under 3 dB or the path is below the class minimum loss.",
    "这里采用的 GPON 预算为 B+ 28 dB、C+ 32 dB、C++ 35 dB。XGS-PON 预算为 N1 29 dB、N2 31 dB、E1 33 dB、E2 35 dB，依据 ITU-T G.984、G.9807 以及 G.9805 的共存视角。WDM1r 默认插损在 GPON 波段为 0.8 dB，在 XGS-PON 波段为 1.0 dB。CEx 默认 1.2 dB。这些插损可以改写。光纤衰减取 1310 nm 0.35 dB/km、1490 nm 0.25、1270 nm 0.40、1577 nm 0.22。分光损耗采用 1:8 到 1:128 的规划表。页面给出 GPON 的 1490/1310 nm 和 XGS-PON 的 1577/1270 nm，再给出两套系统的剩余余量。任一余量为负则失败；余量不足 3 dB 或路径低于等级最小损耗则告警。",
    "Los presupuestos GPON usados aquí son B+ 28 dB, C+ 32 dB y C++ 35 dB. Los de XGS-PON son N1 29 dB, N2 31 dB, E1 33 dB y E2 35 dB, según ITU-T G.984, G.9807 y la coexistencia de G.9805. La pérdida WDM1r por defecto es 0,8 dB en las bandas GPON y 1,0 dB en XGS-PON. CEx usa 1,2 dB. Esas pérdidas se pueden cambiar. La atenuación es 0,35 dB/km a 1310 nm, 0,25 a 1490 nm, 0,40 a 1270 nm y 0,22 a 1577 nm. El split usa una tabla de 1:8 a 1:128. La página informa 1490/1310 nm para GPON y 1577/1270 nm para XGS-PON, y el margen restante. Fallo significa margen negativo. Aviso significa margen bajo 3 dB o camino por debajo de la pérdida mínima de clase.",
    "Anggaran GPON di sini adalah B+ 28 dB, C+ 32 dB, dan C++ 35 dB. Anggaran XGS-PON adalah N1 29 dB, N2 31 dB, E1 33 dB, dan E2 35 dB, mengikuti ITU-T G.984, G.9807, dan pandangan koeksistensi G.9805. Rugi sisipan WDM1r bawaan 0,8 dB pada pita GPON dan 1,0 dB pada pita XGS-PON. CEx memakai 1,2 dB. Rugi itu bisa diubah. Redaman serat 0,35 dB/km pada 1310 nm, 0,25 pada 1490 nm, 0,40 pada 1270 nm, dan 0,22 pada 1577 nm. Rugi split memakai tabel 1:8 sampai 1:128. Halaman menampilkan 1490/1310 nm untuk GPON dan 1577/1270 nm untuk XGS-PON, lalu sisa margin. Gagal berarti margin negatif. Peringatan berarti margin di bawah 3 dB atau jalur di bawah rugi minimum kelas.",
    "Os orçamentos GPON usados aqui são B+ 28 dB, C+ 32 dB e C++ 35 dB. Os de XGS-PON são N1 29 dB, N2 31 dB, E1 33 dB e E2 35 dB, segundo ITU-T G.984, G.9807 e a coexistência da G.9805. A perda WDM1r padrão é 0,8 dB nas faixas GPON e 1,0 dB nas faixas XGS-PON. CEx usa 1,2 dB. Essas perdas podem ser alteradas. A atenuação é 0,35 dB/km em 1310 nm, 0,25 em 1490 nm, 0,40 em 1270 nm e 0,22 em 1577 nm. O split usa uma tabela de 1:8 a 1:128. A página informa 1490/1310 nm para GPON e 1577/1270 nm para XGS-PON e a margem restante. Falha significa margem negativa. Alerta significa margem abaixo de 3 dB ou caminho abaixo da perda mínima da classe."
  ),
  fields: [
    { id: "gponClass", select: true, label: L("GPON optics class", "GPON 光模块等级", "Clase óptica GPON", "Kelas optik GPON", "Classe óptica GPON"), value: "c+", example: "c+", options: [opt("b+", "B+", "B+", "B+", "B+", "B+"), opt("c+", "C+", "C+", "C+", "C+", "C+"), opt("c++", "C++", "C++", "C++", "C++", "C++")] },
    { id: "xgsClass", select: true, label: L("XGS-PON optics class", "XGS-PON 光模块等级", "Clase óptica XGS-PON", "Kelas optik XGS-PON", "Classe óptica XGS-PON"), value: "n2", example: "n2", options: [opt("n1", "N1", "N1", "N1", "N1", "N1"), opt("n2", "N2", "N2", "N2", "N2", "N2"), opt("e1", "E1", "E1", "E1", "E1", "E1"), opt("e2", "E2", "E2", "E2", "E2", "E2")] },
    { id: "element", select: true, label: L("Coexistence element", "共存器件", "Elemento de coexistencia", "Elemen koeksistensi", "Elemento de coexistência"), value: "wdm1r", example: "cex", options: [opt("wdm1r", "WDM1r", "WDM1r", "WDM1r", "WDM1r", "WDM1r"), opt("cex", "CEx", "CEx", "CEx", "CEx", "CEx")] },
    { id: "gponIlDb", label: L("GPON coexistence IL", "GPON 共存插损", "IL de coexistencia GPON", "IL koeksistensi GPON", "IL de coexistência GPON"), value: "", example: "0.8", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "xgsIlDb", label: L("XGS-PON coexistence IL", "XGS-PON 共存插损", "IL de coexistencia XGS-PON", "IL koeksistensi XGS-PON", "IL de coexistência XGS-PON"), value: "", example: "1.0", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "fiberKm", label: L("ODN fiber length", "ODN 光纤长度", "Longitud de fibra ODN", "Panjang serat ODN", "Comprimento da fibra ODN"), value: "10", example: "10", unit: L("km", "km", "km", "km", "km") },
    { id: "splitRatio", select: true, label: L("Split ratio", "分光比", "Relación de split", "Rasio split", "Razão de split"), value: "32", example: "64", options: [opt("8", "1:8", "1:8", "1:8", "1:8", "1:8"), opt("16", "1:16", "1:16", "1:16", "1:16", "1:16"), opt("32", "1:32", "1:32", "1:32", "1:32", "1:32"), opt("64", "1:64", "1:64", "1:64", "1:64", "1:64"), opt("128", "1:128", "1:128", "1:128", "1:128", "1:128")] },
    { id: "spliceCount", label: L("Splice count", "熔接点数量", "Número de empalmes", "Jumlah sambungan", "Quantidade de emendas"), value: "6", example: "6" },
    { id: "connectorCount", label: L("Connector count", "连接器数量", "Número de conectores", "Jumlah konektor", "Quantidade de conectores"), value: "4", example: "4" },
    { id: "spliceLossDb", label: L("Loss per splice", "每个熔接损耗", "Pérdida por empalme", "Rugi per sambungan", "Perda por emenda"), value: "0.1", example: "0.1", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "connectorLossDb", label: L("Loss per connector", "每个连接器损耗", "Pérdida por conector", "Rugi per konektor", "Perda por conector"), value: "0.3", example: "0.3", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "safetyMarginDb", label: L("Safety margin", "安全余量", "Margen de seguridad", "Margin cadangan", "Margem de segurança"), value: "3", example: "3", unit: L("dB", "dB", "dB", "dB", "dB") }
  ],
  outputs: [
    { id: "gpon1490", label: L("GPON 1490 nm loss", "GPON 1490 nm 损耗", "Pérdida GPON 1490 nm", "Rugi GPON 1490 nm", "Perda GPON 1490 nm"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "gpon1310", label: L("GPON 1310 nm loss", "GPON 1310 nm 损耗", "Pérdida GPON 1310 nm", "Rugi GPON 1310 nm", "Perda GPON 1310 nm"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "xgs1577", label: L("XGS-PON 1577 nm loss", "XGS-PON 1577 nm 损耗", "Pérdida XGS-PON 1577 nm", "Rugi XGS-PON 1577 nm", "Perda XGS-PON 1577 nm"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "xgs1270", label: L("XGS-PON 1270 nm loss", "XGS-PON 1270 nm 损耗", "Pérdida XGS-PON 1270 nm", "Rugi XGS-PON 1270 nm", "Perda XGS-PON 1270 nm"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "gponMargin", label: L("GPON remaining margin", "GPON 剩余余量", "Margen restante GPON", "Sisa margin GPON", "Margem restante GPON"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "xgsMargin", label: L("XGS-PON remaining margin", "XGS-PON 剩余余量", "Margen restante XGS-PON", "Sisa margin XGS-PON", "Margem restante XGS-PON"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "bottleneck", label: L("Bottleneck system", "瓶颈系统", "Sistema cuello de botella", "Sistem pembatas", "Sistema gargalo"), unit: L("", "", "", "", "") },
    { id: "verdict", label: L("Migration verdict", "迁移结论", "Veredicto de migración", "Putusan migrasi", "Veredito de migração"), unit: L("", "", "", "", "") }
  ],
  faq: {
    en: [["Why can XGS-PON be tighter than GPON?", "N2 is 31 dB while C+ is 32 dB, and 1270 nm fiber loss is higher than 1310 nm."], ["What is the difference between WDM1r and CEx?", "WDM1r is the wavelength multiplexer used for GPON and XGS-PON coexistence. CEx is the coexistence element named in later ITU-T texts. This page uses a higher default insertion loss for CEx."], ["Can I type the measured coexistence loss?", "Yes. Leave the insertion-loss fields empty to use the defaults, or enter the datasheet values."], ["Does a Pass mean the ODN tree is finished?", "No. After the wavelength margins, open the splitter-loss or cascade topology calculator for the split tree."]],
    zh: [["为什么 XGS-PON 可能比 GPON 更紧？", "N2 预算 31 dB，C+ 是 32 dB，而且 1270 nm 光纤损耗高于 1310 nm。"], ["WDM1r 和 CEx 有什么差别？", "WDM1r 是 GPON 与 XGS-PON 共存常用的波分复用器。CEx 是后续 ITU-T 文本中的共存器件。本页对 CEx 使用更高的默认插损。"], ["能否填入实测共存插损？", "可以。插损留空则用默认值，也可填入器件规格书数值。"], ["这里通过是否等于 ODN 树已经完成？", "不是。波长余量核对之后，分光树请打开分光损耗或级联拓扑计算器。"]],
    es: [["¿Por qué XGS-PON puede quedar más justo que GPON?", "N2 son 31 dB y C+ son 32 dB, y la fibra a 1270 nm pierde más que a 1310 nm."], ["¿Qué diferencia hay entre WDM1r y CEx?", "WDM1r es el multiplexor usado para coexistir GPON y XGS-PON. CEx es el elemento de coexistencia de textos ITU-T posteriores. Esta página usa una pérdida por defecto mayor para CEx."], ["¿Puedo escribir la pérdida medida?", "Sí. Deje los campos vacíos para usar los valores por defecto, o escriba los de la hoja de datos."], ["¿Un aprobado significa que el árbol ODN está cerrado?", "No. Después de los márgenes, abra la calculadora de pérdida del splitter o de topología en cascada."]],
    id: [["Mengapa XGS-PON bisa lebih ketat dari GPON?", "N2 adalah 31 dB sedangkan C+ 32 dB, dan rugi serat 1270 nm lebih tinggi dari 1310 nm."], ["Apa beda WDM1r dan CEx?", "WDM1r adalah multiplekser panjang gelombang untuk koeksistensi GPON dan XGS-PON. CEx adalah elemen koeksistensi pada teks ITU-T kemudian. Halaman ini memakai rugi sisipan bawaan yang lebih tinggi untuk CEx."], ["Bisakah saya mengisi rugi koeksistensi terukur?", "Bisa. Biarkan kolom rugi sisipan kosong untuk memakai nilai bawaan, atau isi nilai lembar data."], ["Apakah Lulus berarti pohon ODN sudah selesai?", "Tidak. Setelah margin panjang gelombang, buka kalkulator rugi splitter atau topologi kaskade."]],
    "pt-br": [["Por que o XGS-PON pode ficar mais justo que o GPON?", "N2 são 31 dB e C+ são 32 dB, e a fibra em 1270 nm perde mais do que em 1310 nm."], ["Qual a diferença entre WDM1r e CEx?", "WDM1r é o multiplexador usado para coexistir GPON e XGS-PON. CEx é o elemento de coexistência de textos ITU-T posteriores. Esta página usa uma perda padrão maior para CEx."], ["Posso informar a perda medida?", "Sim. Deixe os campos vazios para usar os padrões, ou informe os valores da folha de dados."], ["Um aprovado significa que a árvore ODN está fechada?", "Não. Depois das margens, abra a calculadora de perda do splitter ou de topologia em cascata."]]
  },
  errors: {
    en: { "bad-gpon": "Choose GPON class B+, C+ or C++.", "bad-xgs": "Choose XGS-PON class N1, N2, E1 or E2.", "bad-element": "Choose WDM1r or CEx.", "split-range": "Choose a split of 1:8, 1:16, 1:32, 1:64 or 1:128.", "fiber-range": "Fiber length must be from 0 km to 60 km.", "splice-range": "Splice count must be a whole number from 0 to 40.", "conn-range": "Connector count must be a whole number from 0 to 20.", "comp-range": "Splice or connector loss is outside the allowed range.", "safety-range": "Safety margin must be from 0 dB to 10 dB.", "il-range": "Coexistence insertion loss must be from 0 dB to 5 dB." },
    zh: { "bad-gpon": "请选择 GPON 等级 B+、C+ 或 C++。", "bad-xgs": "请选择 XGS-PON 等级 N1、N2、E1 或 E2。", "bad-element": "请选择 WDM1r 或 CEx。", "split-range": "分光比须为 1:8、1:16、1:32、1:64 或 1:128。", "fiber-range": "光纤长度须在 0 km 到 60 km。", "splice-range": "熔接点数须为 0 到 40 的整数。", "conn-range": "连接器数须为 0 到 20 的整数。", "comp-range": "熔接或连接器损耗超出允许范围。", "safety-range": "安全余量须在 0 dB 到 10 dB。", "il-range": "共存插损须在 0 dB 到 5 dB。" },
    es: { "bad-gpon": "Elija clase GPON B+, C+ o C++.", "bad-xgs": "Elija clase XGS-PON N1, N2, E1 o E2.", "bad-element": "Elija WDM1r o CEx.", "split-range": "Elija un split 1:8, 1:16, 1:32, 1:64 o 1:128.", "fiber-range": "La fibra debe estar entre 0 km y 60 km.", "splice-range": "Los empalmes deben ser un entero de 0 a 40.", "conn-range": "Los conectores deben ser un entero de 0 a 20.", "comp-range": "La pérdida de empalme o conector está fuera de rango.", "safety-range": "El margen de seguridad debe estar entre 0 dB y 10 dB.", "il-range": "La pérdida de coexistencia debe estar entre 0 dB y 5 dB." },
    id: { "bad-gpon": "Pilih kelas GPON B+, C+, atau C++.", "bad-xgs": "Pilih kelas XGS-PON N1, N2, E1, atau E2.", "bad-element": "Pilih WDM1r atau CEx.", "split-range": "Pilih split 1:8, 1:16, 1:32, 1:64, atau 1:128.", "fiber-range": "Panjang serat harus dari 0 km sampai 60 km.", "splice-range": "Jumlah sambungan harus bilangan bulat 0 sampai 40.", "conn-range": "Jumlah konektor harus bilangan bulat 0 sampai 20.", "comp-range": "Rugi sambungan atau konektor di luar rentang.", "safety-range": "Margin cadangan harus dari 0 dB sampai 10 dB.", "il-range": "Rugi sisipan koeksistensi harus dari 0 dB sampai 5 dB." },
    "pt-br": { "bad-gpon": "Escolha a classe GPON B+, C+ ou C++.", "bad-xgs": "Escolha a classe XGS-PON N1, N2, E1 ou E2.", "bad-element": "Escolha WDM1r ou CEx.", "split-range": "Escolha um split 1:8, 1:16, 1:32, 1:64 ou 1:128.", "fiber-range": "A fibra deve ficar entre 0 km e 60 km.", "splice-range": "As emendas devem ser um inteiro de 0 a 40.", "conn-range": "Os conectores devem ser um inteiro de 0 a 20.", "comp-range": "A perda de emenda ou conector está fora da faixa.", "safety-range": "A margem de segurança deve ficar entre 0 dB e 10 dB.", "il-range": "A perda de coexistência deve ficar entre 0 dB e 5 dB." }
  },
  sources: [
    "https://www.itu.int/rec/T-REC-G.9805/",
    "https://www.itu.int/rec/T-REC-G.9807.1/",
    "https://www.itu.int/rec/T-REC-G.984.2/"
  ],
  flowName: L("Check coexistence margin, then the splitter tree", "先核共存余量，再核分光树", "Revise el margen de coexistencia y después el árbol de split", "Periksa margin koeksistensi, lalu pohon splitter", "Confira a margem de coexistência e depois a árvore de split"),
  flowDesc: L("Keep GPON and XGS-PON inside budget, then size the ODN split.", "先让 GPON 和 XGS-PON 都落在预算内，再估算 ODN 分光。", "Mantenga GPON y XGS-PON dentro del presupuesto y dimensione el split ODN.", "Jaga GPON dan XGS-PON di dalam anggaran, lalu ukur split ODN.", "Mantenha GPON e XGS-PON dentro do orçamento e dimensione o split ODN."),
  stepAction: L("Read per-wavelength loss and remaining margin", "查看各波长损耗和剩余余量", "Lea la pérdida por longitud y el margen restante", "Baca rugi tiap panjang gelombang dan sisa margin", "Leia a perda por comprimento e a margem restante"),
  partnerAction: L("Add splitter loss for the chosen split ratio", "按所选分光比计入分光损耗", "Sume la pérdida del splitter para el split elegido", "Tambahkan rugi splitter untuk rasio split yang dipilih", "Some a perda do splitter para a razão escolhida"),
  status: STATUS,
  breakdown: L("Calculation breakdown", "计算明细", "Desglose del cálculo", "Rincian perhitungan", "Detalhamento do cálculo"),
  cross: [
    { id: "pon-splitter-loss", label: L("Open the PON splitter loss calculator", "打开 PON 分光损耗计算器", "Abrir la calculadora de pérdida del splitter PON", "Buka kalkulator rugi splitter PON", "Abrir a calculadora de perda do splitter PON") },
    { id: "ftth-cascade-splitter-topology-calculator", label: L("Open the FTTH cascade splitter calculator", "打开 FTTH 级联分光拓扑计算器", "Abrir la calculadora de cascada FTTH", "Buka kalkulator kaskade splitter FTTH", "Abrir a calculadora de cascata FTTH") }
  ]
};
