"use strict";
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const pages = {
  en: {
    lang: "en", folder: "",
    title: "FTTH Cascade Splitter Topology Calculator | NetEngineerLab",
    description: "Model a balanced two-stage FTTH cascade or an unbalanced tap cascade and read live optical power at the OLT, feeder, FAT and ONU.",
    h1: "FTTH Cascade Splitter Topology Calculator",
    lede: "Walk optical power through a balanced two-stage cascade or an unbalanced tap cascade. The diagram and the stage table update together.",
    eyebrow: "FTTH CASCADE TOPOLOGY",
    crumb: "Breadcrumb",
    inputs: "Cascade inputs",
    results: "Stage power",
    calc: "Update the cascade",
    reset: "Reset",
    note: "Planning insertion loss uses 3.7 / 7.2 / 10.5 / 13.8 / 17.0 dB for 1:2 through 1:32. Tap through and drop add 0.4 dB and 0.8 dB to the ideal split. This is a topology power walk, separate from the single-ratio splitter table.",
    labels: {
      preset: "PON class preset", topology: "Cascade type", txPower: "OLT transmit power", rxSensitivity: "ONU receive sensitivity",
      feederKm: "Feeder fiber", distributionKm: "Distribution fiber", wavelength: "Wavelength", attenuation: "Attenuation",
      spliceCount: "Splice count", spliceLoss: "Loss per splice", connectorCount: "Connector count", connectorLoss: "Loss per connector",
      stage1: "Stage 1 split", stage2: "Stage 2 split", hubs: "FAT / hub count", tapRatio: "Tap ratio", localSplit: "Local splitter", engineeringMargin: "Engineering margin"
    },
    units: { dbm: "dBm", km: "km", nm: "nm", dbkm: "dB/km", db: "dB" },
    presets: [["gpon-b-plus", "GPON Class B+"], ["gpon-c-plus", "GPON Class C+"], ["gpon-c-plus-plus", "GPON Class C++"], ["xgs-n1", "XGS-PON N1"], ["xgs-n2", "XGS-PON N2"]],
    topologies: [["balanced", "Balanced 2-stage cascade"], ["tap", "Unbalanced tap cascade"]],
    metrics: { onu: "Supported ONUs", power: "Worst ONU receive power", margin: "Margin after engineering reserve" },
    aboutTitle: "About this cascade walk",
    about: "Use this calculator to place a balanced stage-1 and stage-2 splitter, or two to four unbalanced taps that each feed a local splitter. It reports optical power at each drawn node and the worst ONU margin against the class sensitivity. It does not replace a splitter datasheet or an OTDR acceptance test.",
    methodTitle: "How the power walk is calculated",
    method: "Received power starts at the OLT launch value. Feeder loss is length times attenuation. A balanced cascade then subtracts the stage-1 planning loss, the distribution fiber, and the stage-2 planning loss. An unbalanced cascade subtracts tap through-loss and distribution fiber once per upstream hub, then the drop-port loss and the local splitter. Splices, connectors and the engineering margin are applied to that worst path. Margin equals received power minus ONU sensitivity minus the engineering margin. Three decibels or more is pass, zero to three is warn, and below zero is fail.",
    faqTitle: "FAQ",
    faqs: [
      ["How is a cascade different from a single splitter ratio?", "A single ratio only states insertion loss for one device. This walk places that device in a feeder and distribution topology and shows the power that remains at each FAT or ONU."],
      ["What does the unbalanced tap cascade represent?", "Each hub keeps most of the light on the through port and drops a fraction into a local 1:4 or 1:8 splitter. Later hubs see every upstream through-loss."],
      ["Do the class presets replace the PON standard tables?", "No. B+, C+, C++, N1 and N2 fill a planning launch power, sensitivity, wavelength and attenuation. Replace them with the module datasheet before approving a design."],
      ["Which power does the margin badge use?", "The badge uses the lowest ONU power on the drawn cascade, after splices and connectors, then subtracts the ONU sensitivity and the engineering margin."]
    ],
    crumbs: ["Home", "Tools"]
  },
  zh: {
    lang: "zh-CN", folder: "zh",
    title: "FTTH 级联分光拓扑计算器 | NetEngineerLab",
    description: "计算均衡二级级联或不均衡分路级联，并在 OLT、馈线、FAT 和 ONU 上读取实时光功率。",
    h1: "FTTH 级联分光拓扑计算器",
    lede: "把光功率走完一条均衡的两级级联，或一条不均衡分路级联。拓扑图和分段表同时更新。",
    eyebrow: "FTTH 级联拓扑",
    crumb: "面包屑",
    inputs: "级联输入",
    results: "分段光功率",
    calc: "更新级联",
    reset: "重置",
    note: "规划插入损耗对 1:2 到 1:32 使用 3.7 / 7.2 / 10.5 / 13.8 / 17.0 dB。分路器直通和下路分别在理想分光上加 0.4 dB 和 0.8 dB。这是拓扑功率演算，不同于单级分光比表格。",
    labels: {
      preset: "PON 等级预设", topology: "级联类型", txPower: "OLT 发送功率", rxSensitivity: "ONU 接收灵敏度",
      feederKm: "馈线光纤", distributionKm: "配线光纤", wavelength: "波长", attenuation: "衰减系数",
      spliceCount: "熔接点数量", spliceLoss: "每个熔接点损耗", connectorCount: "连接器数量", connectorLoss: "每个连接器损耗",
      stage1: "一级分光比", stage2: "二级分光比", hubs: "FAT / 分纤箱数量", tapRatio: "分路比", localSplit: "本地分光器", engineeringMargin: "工程余量"
    },
    units: { dbm: "dBm", km: "km", nm: "nm", dbkm: "dB/km", db: "dB" },
    presets: [["gpon-b-plus", "GPON B+ 类"], ["gpon-c-plus", "GPON C+ 类"], ["gpon-c-plus-plus", "GPON C++ 类"], ["xgs-n1", "XGS-PON N1"], ["xgs-n2", "XGS-PON N2"]],
    topologies: [["balanced", "均衡两级级联"], ["tap", "不均衡分路级联"]],
    metrics: { onu: "可支持 ONU 数", power: "最差 ONU 接收光功率", margin: "扣除工程余量后的余量" },
    aboutTitle: "关于这次级联演算",
    about: "用它布置一级和二级均衡分光器，或两到四个不均衡分路器，每个分路器再接一只本地分光器。图上每个节点都给出光功率，并给出相对等级灵敏度的最差 ONU 余量。它不能代替分光器数据手册或 OTDR 验收。",
    methodTitle: "功率如何沿拓扑往下走",
    method: "接收功率从 OLT 发送值开始。馈线损耗是长度乘以衰减系数。均衡级联再减去一级规划损耗、配线光纤和二级规划损耗。不均衡级联对每个上游分纤箱减去直通损耗和配线光纤，然后减去下路损耗和本地分光器。熔接、连接器和工程余量都加在这条最差路径上。余量等于接收功率减去 ONU 灵敏度再减去工程余量。大于等于 3 dB 为通过，0 到 3 dB 为预警，低于 0 为不足。",
    faqTitle: "问答",
    faqs: [
      ["级联拓扑和单个分光比有什么不同？", "单个分光比只给出一只器件的插入损耗。这次演算把器件放进馈线和配线拓扑，并显示每个 FAT 或 ONU 还剩下多少光功率。"],
      ["不均衡分路级联表示什么？", "每个分纤箱把大部分光留在直通口，分出一部分到本地 1:4 或 1:8 分光器。后面的分纤箱会叠加上游每一级直通损耗。"],
      ["等级预设能代替 PON 标准表格吗？", "不能。B+、C+、C++、N1 和 N2 只填入规划用的发送功率、灵敏度、波长和衰减。批准设计前应换成光模块数据手册。"],
      ["余量徽章用的是哪一个功率？", "徽章使用图上最低的 ONU 功率，已经计入熔接和连接器，再减去 ONU 灵敏度和工程余量。"]
    ],
    crumbs: ["首页", "工具"]
  },
  es: {
    lang: "es", folder: "es",
    title: "Calculadora de topología de divisores FTTH en cascada | NetEngineerLab",
    description: "Modele una cascada FTTH equilibrada de dos etapas o una cascada de taps desequilibrada y lea la potencia en la OLT, el feeder, la FAT y la ONU.",
    h1: "Calculadora de topología de divisores FTTH en cascada",
    lede: "Recorra la potencia óptica de una cascada equilibrada de dos etapas o de una cascada de taps desequilibrada. El diagrama y la tabla se actualizan juntos.",
    eyebrow: "TOPOLOGÍA DE CASCADA FTTH",
    crumb: "Ruta de navegación",
    inputs: "Datos de la cascada",
    results: "Potencia por etapa",
    calc: "Actualizar la cascada",
    reset: "Restablecer",
    note: "La inserción de planificación usa 3.7 / 7.2 / 10.5 / 13.8 / 17.0 dB para 1:2 hasta 1:32. El paso y la derivación del tap suman 0.4 dB y 0.8 dB a la división ideal. Este recorrido de potencia es distinto de la tabla de una sola relación.",
    labels: {
      preset: "Preajuste de clase PON", topology: "Tipo de cascada", txPower: "Potencia de transmisión de la OLT", rxSensitivity: "Sensibilidad de recepción de la ONU",
      feederKm: "Fibra de alimentación", distributionKm: "Fibra de distribución", wavelength: "Longitud de onda", attenuation: "Atenuación",
      spliceCount: "Cantidad de empalmes", spliceLoss: "Pérdida por empalme", connectorCount: "Cantidad de conectores", connectorLoss: "Pérdida por conector",
      stage1: "División de etapa 1", stage2: "División de etapa 2", hubs: "Cantidad de FAT / hubs", tapRatio: "Relación del tap", localSplit: "Divisor local", engineeringMargin: "Margen de ingeniería"
    },
    units: { dbm: "dBm", km: "km", nm: "nm", dbkm: "dB/km", db: "dB" },
    presets: [["gpon-b-plus", "GPON clase B+"], ["gpon-c-plus", "GPON clase C+"], ["gpon-c-plus-plus", "GPON clase C++"], ["xgs-n1", "XGS-PON N1"], ["xgs-n2", "XGS-PON N2"]],
    topologies: [["balanced", "Cascada equilibrada de 2 etapas"], ["tap", "Cascada de taps desequilibrada"]],
    metrics: { onu: "ONU admitidas", power: "Peor potencia de recepción de la ONU", margin: "Margen tras la reserva de ingeniería" },
    aboutTitle: "Acerca de este recorrido",
    about: "Úselo para colocar un divisor de etapa 1 y otro de etapa 2, o de dos a cuatro taps desequilibrados que alimentan un divisor local. Muestra la potencia en cada nodo dibujado y el peor margen de la ONU frente a la sensibilidad de la clase. No sustituye la hoja de datos del divisor ni una prueba de aceptación OTDR.",
    methodTitle: "Cómo se recorre la potencia",
    method: "La potencia recibida parte del valor de lanzamiento de la OLT. La pérdida del feeder es la longitud por la atenuación. Una cascada equilibrada resta después la pérdida de planificación de la etapa 1, la fibra de distribución y la pérdida de la etapa 2. Una cascada desequilibrada resta la pérdida de paso y la fibra de distribución por cada hub aguas arriba, y luego la pérdida del puerto de derivación y el divisor local. Empalmes, conectores y el margen de ingeniería se aplican a esa peor ruta. El margen es la potencia recibida menos la sensibilidad de la ONU menos el margen de ingeniería. Tres decibelios o más es pasa, de cero a tres es aviso, y por debajo de cero es falla.",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      ["¿En qué se diferencia una cascada de una sola relación de divisor?", "Una sola relación solo indica la inserción de un dispositivo. Este recorrido coloca ese dispositivo en una topología de feeder y distribución y muestra la potencia que queda en cada FAT u ONU."],
      ["¿Qué representa la cascada de taps desequilibrada?", "Cada hub deja la mayor parte de la luz en el puerto de paso y deriva una fracción a un divisor local 1:4 o 1:8. Los hubs posteriores acumulan cada pérdida de paso anterior."],
      ["¿Los preajustes de clase sustituyen las tablas de la norma PON?", "No. B+, C+, C++, N1 y N2 rellenan una potencia de lanzamiento, una sensibilidad, una longitud de onda y una atenuación de planificación. Cámbielos por la hoja del módulo antes de aprobar un diseño."],
      ["¿Qué potencia usa la insignia de margen?", "La insignia usa la potencia de ONU más baja de la cascada dibujada, después de empalmes y conectores, y resta la sensibilidad de la ONU y el margen de ingeniería."]
    ],
    crumbs: ["Inicio", "Herramientas"]
  },
  id: {
    lang: "id", folder: "id",
    title: "Kalkulator topologi splitter kaskade FTTH | NetEngineerLab",
    description: "Modelkan kaskade FTTH seimbang dua tahap atau kaskade tap tidak seimbang, lalu baca daya optik di OLT, feeder, FAT, dan ONU.",
    h1: "Kalkulator topologi splitter kaskade FTTH",
    lede: "Jalankan daya optik pada kaskade seimbang dua tahap atau kaskade tap tidak seimbang. Diagram dan tabel tahap diperbarui bersama.",
    eyebrow: "TOPOLOGI KASKADE FTTH",
    crumb: "Jejak navigasi",
    inputs: "Masukan kaskade",
    results: "Daya per tahap",
    calc: "Perbarui kaskade",
    reset: "Atur ulang",
    note: "Rugi sisipan perencanaan memakai 3.7 / 7.2 / 10.5 / 13.8 / 17.0 dB untuk 1:2 sampai 1:32. Jalur terus dan drop tap menambah 0.4 dB dan 0.8 dB pada split ideal. Ini adalah jejak daya topologi, terpisah dari tabel rasio tunggal.",
    labels: {
      preset: "Preset kelas PON", topology: "Jenis kaskade", txPower: "Daya pancar OLT", rxSensitivity: "Sensitivitas terima ONU",
      feederKm: "Serat feeder", distributionKm: "Serat distribusi", wavelength: "Panjang gelombang", attenuation: "Redaman",
      spliceCount: "Jumlah sambungan", spliceLoss: "Rugi per sambungan", connectorCount: "Jumlah konektor", connectorLoss: "Rugi per konektor",
      stage1: "Rasio tahap 1", stage2: "Rasio tahap 2", hubs: "Jumlah FAT / hub", tapRatio: "Rasio tap", localSplit: "Splitter lokal", engineeringMargin: "Margin rekayasa"
    },
    units: { dbm: "dBm", km: "km", nm: "nm", dbkm: "dB/km", db: "dB" },
    presets: [["gpon-b-plus", "GPON kelas B+"], ["gpon-c-plus", "GPON kelas C+"], ["gpon-c-plus-plus", "GPON kelas C++"], ["xgs-n1", "XGS-PON N1"], ["xgs-n2", "XGS-PON N2"]],
    topologies: [["balanced", "Kaskade seimbang 2 tahap"], ["tap", "Kaskade tap tidak seimbang"]],
    metrics: { onu: "ONU yang didukung", power: "Daya terima ONU terburuk", margin: "Margin setelah cadangan rekayasa" },
    aboutTitle: "Tentang jejak kaskade ini",
    about: "Gunakan kalkulator ini untuk menempatkan splitter tahap 1 dan tahap 2 yang seimbang, atau dua sampai empat tap tidak seimbang yang masing-masing mengumpan splitter lokal. Daya ditampilkan di setiap simpul dan margin ONU terburuk dibandingkan dengan sensitivitas kelas. Ini tidak menggantikan lembar data splitter atau uji penerimaan OTDR.",
    methodTitle: "Cara jejak daya dihitung",
    method: "Daya terima dimulai dari nilai pancar OLT. Rugi feeder adalah panjang kali redaman. Kaskade seimbang lalu mengurangi rugi perencanaan tahap 1, serat distribusi, dan rugi perencanaan tahap 2. Kaskade tidak seimbang mengurangi rugi terus dan serat distribusi untuk setiap hub di hulu, lalu rugi port drop dan splitter lokal. Sambungan, konektor, dan margin rekayasa diterapkan pada jalur terburuk itu. Margin sama dengan daya terima dikurangi sensitivitas ONU dikurangi margin rekayasa. Tiga desibel atau lebih berarti lolos, nol sampai tiga berarti waspada, dan di bawah nol berarti gagal.",
    faqTitle: "Tanya jawab",
    faqs: [
      ["Apa bedanya kaskade dengan satu rasio splitter?", "Satu rasio hanya menyatakan rugi sisipan satu perangkat. Jejak ini menempatkan perangkat itu dalam topologi feeder dan distribusi, lalu menunjukkan daya yang tersisa di setiap FAT atau ONU."],
      ["Apa yang digambarkan kaskade tap tidak seimbang?", "Setiap hub menyisakan sebagian besar cahaya di port terus dan menurunkan sebagian ke splitter lokal 1:4 atau 1:8. Hub berikutnya melihat setiap rugi terus di hulu."],
      ["Apakah preset kelas menggantikan tabel standar PON?", "Tidak. B+, C+, C++, N1, dan N2 mengisi daya pancar, sensitivitas, panjang gelombang, dan redaman perencanaan. Ganti dengan lembar data modul sebelum menyetujui desain."],
      ["Daya mana yang dipakai lencana margin?", "Lencana memakai daya ONU terendah pada kaskade yang digambar, setelah sambungan dan konektor, lalu mengurangi sensitivitas ONU dan margin rekayasa."]
    ],
    crumbs: ["Beranda", "Alat"]
  },
  "pt-br": {
    lang: "pt-BR", folder: "pt-br",
    title: "Calculadora de topologia de splitters FTTH em cascata | NetEngineerLab",
    description: "Modele uma cascata FTTH balanceada de dois estágios ou uma cascata de taps desbalanceada e leia a potência na OLT, no feeder, na FAT e na ONU.",
    h1: "Calculadora de topologia de splitters FTTH em cascata",
    lede: "Percorra a potência óptica de uma cascata balanceada de dois estágios ou de uma cascata de taps desbalanceada. O diagrama e a tabela mudam juntos.",
    eyebrow: "TOPOLOGIA DE CASCATA FTTH",
    crumb: "Trilha de navegação",
    inputs: "Entradas da cascata",
    results: "Potência por estágio",
    calc: "Atualizar a cascata",
    reset: "Redefinir",
    note: "A perda de inserção de planejamento usa 3.7 / 7.2 / 10.5 / 13.8 / 17.0 dB para 1:2 até 1:32. A passagem e a derivação do tap somam 0.4 dB e 0.8 dB à divisão ideal. Este percurso de potência é separado da tabela de uma única razão.",
    labels: {
      preset: "Predefinição de classe PON", topology: "Tipo de cascata", txPower: "Potência de transmissão da OLT", rxSensitivity: "Sensibilidade de recepção da ONU",
      feederKm: "Fibra alimentadora", distributionKm: "Fibra de distribuição", wavelength: "Comprimento de onda", attenuation: "Atenuação",
      spliceCount: "Quantidade de emendas", spliceLoss: "Perda por emenda", connectorCount: "Quantidade de conectores", connectorLoss: "Perda por conector",
      stage1: "Divisão do estágio 1", stage2: "Divisão do estágio 2", hubs: "Quantidade de FAT / hubs", tapRatio: "Razão do tap", localSplit: "Divisor local", engineeringMargin: "Margem de engenharia"
    },
    units: { dbm: "dBm", km: "km", nm: "nm", dbkm: "dB/km", db: "dB" },
    presets: [["gpon-b-plus", "GPON classe B+"], ["gpon-c-plus", "GPON classe C+"], ["gpon-c-plus-plus", "GPON classe C++"], ["xgs-n1", "XGS-PON N1"], ["xgs-n2", "XGS-PON N2"]],
    topologies: [["balanced", "Cascata balanceada de 2 estágios"], ["tap", "Cascata de taps desbalanceada"]],
    metrics: { onu: "ONUs suportadas", power: "Pior potência de recepção da ONU", margin: "Margem após a reserva de engenharia" },
    aboutTitle: "Sobre este percurso",
    about: "Use a calculadora para posicionar um divisor de estágio 1 e outro de estágio 2, ou de dois a quatro taps desbalanceados que alimentam um divisor local. Ela mostra a potência em cada nó desenhado e a pior margem da ONU diante da sensibilidade da classe. Ela não substitui a folha de dados do divisor nem um teste de aceitação OTDR.",
    methodTitle: "Como a potência é percorrida",
    method: "A potência recebida começa no valor de lançamento da OLT. A perda do feeder é o comprimento vezes a atenuação. Uma cascata balanceada subtrai em seguida a perda de planejamento do estágio 1, a fibra de distribuição e a perda do estágio 2. Uma cascata desbalanceada subtrai a perda de passagem e a fibra de distribuição para cada hub a montante e, depois, a perda da porta de derivação e o divisor local. Emendas, conectores e a margem de engenharia entram nesse pior percurso. A margem é a potência recebida menos a sensibilidade da ONU menos a margem de engenharia. Três decibéis ou mais é aprovado, de zero a três é alerta, e abaixo de zero é reprovado.",
    faqTitle: "Perguntas frequentes",
    faqs: [
      ["Qual é a diferença entre uma cascata e uma única razão de splitter?", "Uma única razão informa apenas a inserção de um dispositivo. Este percurso coloca o dispositivo em uma topologia de feeder e distribuição e mostra a potência que resta em cada FAT ou ONU."],
      ["O que a cascata de taps desbalanceada representa?", "Cada hub deixa a maior parte da luz na porta de passagem e deriva uma fração para um divisor local 1:4 ou 1:8. Os hubs seguintes acumulam cada perda de passagem anterior."],
      ["As predefinições de classe substituem as tabelas da norma PON?", "Não. B+, C+, C++, N1 e N2 preenchem uma potência de lançamento, uma sensibilidade, um comprimento de onda e uma atenuação de planejamento. Troque-os pela folha do módulo antes de aprovar um projeto."],
      ["Qual potência a etiqueta de margem usa?", "A etiqueta usa a menor potência de ONU da cascata desenhada, depois de emendas e conectores, e subtrai a sensibilidade da ONU e a margem de engenharia."]
    ],
    crumbs: ["Início", "Ferramentas"]
  }
};

function esc(value) {
  return String(value).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[ch]));
}
function options(list, selected) {
  return list.map(([value, label]) => `<option value="${value}"${value === selected ? " selected" : ""}>${esc(label)}</option>`).join("");
}
function field(id, label, control, unit, select) {
  const wrap = select ? `<div class="inp input-wrap sel">${control}</div>` : `<div class="inp input-wrap">${control}${unit ? `<span>${esc(unit)}</span>` : ""}</div>`;
  return `<div class="field f"><label for="${id}">${esc(label)}</label>${wrap}</div>`;
}
function num(id, value, unit, extra) {
  return field(id, extra.label, `<input id="${id}" type="number" value="${value}" ${extra.attrs || ""}>`, unit);
}

function render(key, page) {
  const prefix = page.folder ? "../" : "";
  const asset = page.folder ? "../../../" : "../../";
  const url = `https://netengineerlab.com/tools/ftth-cascade-splitter-topology-calculator/${page.folder ? page.folder + "/" : ""}`;
  const inLanguage = page.lang;
  const faq = page.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } }))
  };
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: page.crumbs[0], item: "https://netengineerlab.com/" + (page.folder ? page.folder + "/" : "") },
      { "@type": "ListItem", position: 2, name: page.crumbs[1], item: "https://netengineerlab.com/tools/" + (page.folder ? page.folder + "/" : "") },
      { "@type": "ListItem", position: 3, name: page.h1, item: url }
    ]
  };
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: page.h1,
    url,
    description: page.description,
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Network Engineering Calculator",
    operatingSystem: "Any",
    inLanguage,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: "NetEngineerLab", url: "https://netengineerlab.com/" }
  };
  const waves = [["1310", "1310 nm"], ["1490", "1490 nm"], ["1550", "1550 nm"], ["1577", "1577 nm"]];
  const html = `<!doctype html>
<html lang="${page.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="stylesheet" href="${prefix}css/style.css">
<link rel="stylesheet" href="/assets/css/design-tokens.css">
<link rel="stylesheet" href="/assets/css/site-shell.css">
<link rel="stylesheet" href="/assets/css/fb-v3.css">
<link rel="stylesheet" href="/assets/css/fb-v3-prod.css">
<link rel="stylesheet" href="/assets/css/tool-layout.css">
<link rel="stylesheet" href="/assets/css/tool-design-system.css">
<link rel="stylesheet" href="/assets/css/locale-menu.css">
<link rel="stylesheet" href="/assets/css/tool-workflow.css">
<link rel="stylesheet" href="/assets/css/cookie-consent.css">
<link rel="stylesheet" href="/assets/css/mobile-branding.css">
<link rel="stylesheet" href="/assets/css/result-workspace.css">
<script type="application/ld+json">${JSON.stringify(crumbsLd)}</script>
<script type="application/ld+json">${JSON.stringify(appLd)}</script>
<script type="application/ld+json">${JSON.stringify(faqLd)}</script>
</head>
<body>
<!-- NEL_HEADER_START --><!-- NEL_HEADER_END -->
<!-- NEL_TOOL_RETURN_START -->
<nav class="breadcrumbs tool-return-nav" aria-label="${esc(page.crumb)}">
  <a href="${page.folder ? "/" + page.folder + "/" : "/"}">${esc(page.crumbs[0])}</a>
  <span aria-hidden="true">/</span>
  <a class="tool-return-link" href="${page.folder ? "/tools/" + page.folder + "/" : "/tools/"}">${esc(page.crumbs[1])}</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">${esc(page.h1)}</span>
</nav>
<!-- NEL_TOOL_RETURN_END -->
<section class="hero nel-tool-hero" aria-hidden="true"><div class="hero-inner"><p class="eyebrow">${esc(page.eyebrow)}</p><h1>${esc(page.h1)}</h1><p>${esc(page.lede)}</p></div></section>
<main id="calculator" class="tool-shell nel-tool-main nel-tool-grid nel-tool-primary-grid">
  <div class="tool-head">
    <p aria-level="1" class="tool-page-label" role="heading">${esc(page.h1)}</p>
    <p class="tool-lede">${esc(page.lede)}</p>
    <p>${esc(page.eyebrow)}</p>
  </div>
  <div class="workspace">
    <section class="input-panel card">
      <h2>${esc(page.inputs)}</h2>
      <div class="grid fields">
        ${field("preset", page.labels.preset, `<select id="preset">${options(page.presets, "gpon-b-plus")}</select>`, "", true)}
        ${field("topology", page.labels.topology, `<select id="topology">${options(page.topologies, "balanced")}</select>`, "", true)}
        ${num("txPower", "1.5", page.units.dbm, { label: page.labels.txPower, attrs: 'step="0.1"' })}
        ${num("rxSensitivity", "-27", page.units.dbm, { label: page.labels.rxSensitivity, attrs: 'step="0.1"' })}
        ${num("feederKm", "5", page.units.km, { label: page.labels.feederKm, attrs: 'min="0" step="0.1"' })}
        ${num("distributionKm", "1", page.units.km, { label: page.labels.distributionKm, attrs: 'min="0" step="0.1"' })}
        ${field("wavelength", page.labels.wavelength, `<select id="wavelength">${options(waves, "1490")}</select>`, "", true)}
        ${num("attenuation", "0.25", page.units.dbkm, { label: page.labels.attenuation, attrs: 'min="0" step="0.01"' })}
        ${num("spliceCount", "4", "", { label: page.labels.spliceCount, attrs: 'min="0" step="1"' })}
        ${num("spliceLoss", "0.1", page.units.db, { label: page.labels.spliceLoss, attrs: 'min="0" step="0.01"' })}
        ${num("connectorCount", "4", "", { label: page.labels.connectorCount, attrs: 'min="0" step="1"' })}
        ${num("connectorLoss", "0.3", page.units.db, { label: page.labels.connectorLoss, attrs: 'min="0" step="0.01"' })}
        ${field("stage1", page.labels.stage1, `<select id="stage1">${options([["2", "1:2"], ["4", "1:4"], ["8", "1:8"]], "4")}</select>`, "", true).replace("<div class=\"field f\">", "<div class=\"field f\" data-topology=\"balanced\">")}
        ${field("stage2", page.labels.stage2, `<select id="stage2">${options([["4", "1:4"], ["8", "1:8"], ["16", "1:16"], ["32", "1:32"]], "8")}</select>`, "", true).replace("<div class=\"field f\">", "<div class=\"field f\" data-topology=\"balanced\">")}
        ${field("hubs", page.labels.hubs, `<select id="hubs">${options([["2", "2"], ["3", "3"], ["4", "4"]], "3")}</select>`, "", true).replace("<div class=\"field f\">", "<div class=\"field f\" data-topology=\"tap\" hidden>")}
        ${field("tapRatio", page.labels.tapRatio, `<select id="tapRatio">${options([["10/90", "10/90"], ["20/80", "20/80"], ["30/70", "30/70"]], "10/90")}</select>`, "", true).replace("<div class=\"field f\">", "<div class=\"field f\" data-topology=\"tap\" hidden>")}
        ${field("localSplit", page.labels.localSplit, `<select id="localSplit">${options([["4", "1:4"], ["8", "1:8"]], "8")}</select>`, "", true).replace("<div class=\"field f\">", "<div class=\"field f\" data-topology=\"tap\" hidden>")}
        ${num("engineeringMargin", "3", page.units.db, { label: page.labels.engineeringMargin, attrs: 'min="0" step="0.1"' })}
      </div>
      <p class="note">${esc(page.note)}</p>
      <div class="input-actions">
        <button class="btn btn-primary" id="calculate" type="button">${esc(page.calc)}</button>
        <button class="btn btn-ghost" id="resetBtn" type="button">${esc(page.reset)}</button>
      </div>
      <input class="nel-derived" id="distance" type="number" value="6" tabindex="-1" aria-hidden="true">
      <input class="nel-derived" id="otherLoss" type="number" value="17.7" tabindex="-1" aria-hidden="true">
    </section>
    <section class="result-panel card" aria-live="polite">
      <h2>${esc(page.results)}</h2>
      <p class="ftth-error" id="ftthError" hidden></p>
      <div id="cascadeResult">
        <div class="ftth-metrics">
          <article class="metric"><span>${esc(page.metrics.onu)}</span><strong id="onuCount">—</strong></article>
          <article class="metric"><span>${esc(page.metrics.power)}</span><strong id="worstPower">—</strong></article>
          <article class="metric"><span>${esc(page.metrics.margin)}</span><strong id="marginDb">—</strong><span class="ftth-badge" id="marginBadge"></span></article>
        </div>
        <div class="ftth-diagram" id="cascadeDiagram"></div>
        <table class="ftth-table" id="stageTable"></table>
      </div>
    </section>
  </div>
  <div class="below">
    <div class="prose">
      <section id="about-scope"><h2>${esc(page.aboutTitle)}</h2><p>${esc(page.about)}</p></section>
      <section id="methodology"><h2>${esc(page.methodTitle)}</h2><p>${esc(page.method)}</p></section>
      <section id="faq"><h2>${esc(page.faqTitle)}</h2>${faq}</section>
    </div>
  </div>
</main>
<!-- NEL_FOOTER_START --><!-- NEL_FOOTER_END -->
<script src="${prefix}js/engine.js"></script>
<script src="${prefix}js/app.js"></script>
<script src="${prefix}js/pwa.js"></script>
<script defer src="/assets/js/result-workspace.js"></script>
<script src="/assets/js/cookie-consent.js"></script>
</body>
</html>
`;
  const dir = path.join(root, page.folder);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log("wrote", key);
}

for (const [key, page] of Object.entries(pages)) render(key, page);
