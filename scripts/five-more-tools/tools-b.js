"use strict";

const slotFit = {
  en: { within: "Within the available ODU0 slots", exceeds: "Needs more ODU0 slots than the link has" },
  zh: { within: "未超过可用时隙", exceeds: "所需时隙超过可用时隙" },
  es: { within: "Dentro de los intervalos ODU0 disponibles", exceeds: "Hacen falta más intervalos ODU0 de los que tiene el enlace" },
  id: { within: "Masih di dalam slot ODU0 yang tersedia", exceeds: "Butuh lebih banyak slot ODU0 daripada yang dimiliki link" },
  "pt-br": { within: "Dentro dos slots ODU0 disponíveis", exceeds: "Precisa de mais slots ODU0 do que o enlace tem" }
};

module.exports = [
  {
    id: "otn-link-capacity-planner",
    order: 86,
    category: "transport",
    domain: "transport",
    icon: "OT",
    engine: "NEL_OtnCapacity",
    primary: "neededSlots",
    partner: "dwdm-channel-capacity-planner",
    related: ["dwdm-channel-capacity-planner", "itu-dwdm-grid-calculator", "olt-dual-uplink-transport-mse-planner"],
    workflow: "otn-slots-and-dwdm",
    hero: { en: "TRANSPORT NETWORK", zh: "传输网络", es: "RED DE TRANSPORTE", id: "JARINGAN TRANSPORT", "pt-br": "REDE DE TRANSPORTE" },
    name: {
      en: "OTN Link Capacity Planner",
      zh: "OTN 链路容量规划器",
      es: "Planificador de capacidad de un enlace OTN",
      id: "Perencana kapasitas link OTN",
      "pt-br": "Planejador de capacidade de um enlace OTN"
    },
    seo: {
      en: "OTN Link Capacity Planner: ODU0 Slots and Usable Capacity | NetEngineerLab",
      zh: "OTN 链路容量规划：ODU0 时隙与可用容量 | NetEngineerLab",
      es: "Planificador de enlace OTN: intervalos ODU0 y capacidad útil | NetEngineerLab",
      id: "Perencana link OTN: slot ODU0 dan kapasitas terpakai | NetEngineerLab",
      "pt-br": "Planejador de enlace OTN: slots ODU0 e capacidade útil | NetEngineerLab"
    },
    description: {
      en: "Turn an OTN link's ODU0 slots into total and usable capacity, and count the slots a demand occupies. This is a planning estimate.",
      zh: "按一条 OTN 链路的 ODU0 时隙算出总容量和可用容量，并看出业务要占多少个时隙。这是规划估算。",
      es: "Pase los intervalos ODU0 de un enlace OTN a capacidad total y útil, y cuente los intervalos que ocupa una demanda. Es una estimación de planificación.",
      id: "Ubah slot ODU0 sebuah link OTN menjadi kapasitas total dan terpakai, lalu hitung slot yang ditempati sebuah kebutuhan. Ini perkiraan perencanaan.",
      "pt-br": "Transforme os slots ODU0 de um enlace OTN em capacidade total e útil, e conte os slots que uma demanda ocupa. É uma estimativa de planejamento."
    },
    tags: {
      en: ["OTN", "ODU0", "Slots"],
      zh: ["OTN", "ODU0", "时隙"],
      es: ["OTN", "ODU0", "Intervalos"],
      id: ["OTN", "ODU0", "Slot"],
      "pt-br": ["OTN", "ODU0", "Slots"]
    },
    formula: {
      en: "Total capacity = ODU0 slots × planning rate per slot. Usable capacity = total × utilization cap. Slots required = demand ÷ (rate per slot × cap), rounded up. This is a planning estimate, not a G.709 frame measurement.",
      zh: "总容量 = ODU0 时隙数 × 每时隙规划速率。可用容量 = 总容量 × 利用率上限。所需时隙 = 需求 ÷（每时隙速率 × 利用率上限），向上取整。这是规划估算，不是 G.709 帧的实测。",
      es: "Capacidad total = intervalos ODU0 × tasa de planificación por intervalo. Capacidad útil = total × tope. Intervalos necesarios = demanda ÷ (tasa × tope), redondeo hacia arriba. Es una estimación de planificación, no una medida de trama G.709.",
      id: "Kapasitas total = slot ODU0 × laju perencanaan per slot. Kapasitas terpakai = total × batas. Slot yang diperlukan = kebutuhan ÷ (laju × batas), dibulatkan ke atas. Ini perkiraan perencanaan, bukan pengukuran frame G.709.",
      "pt-br": "Capacidade total = slots ODU0 × taxa de planejamento por slot. Capacidade útil = total × teto. Slots necessários = demanda ÷ (taxa × teto), arredondando para cima. É uma estimativa de planejamento, não uma medição de quadro G.709."
    },
    about: {
      en: "An OTU4 has 80 ODU0 tributary slots and an OTU2 has 8. Planning each slot at 1.25 Gbps makes the OTU4 example 100 Gbps. At an 80% cap the usable capacity is 80 Gbps. A 50 Gbps demand is 50 ÷ 1 = 50 slots and leaves 30 Gbps. G.709 defines the ODU0 bit rate as 1.244160 Gbit/s; 1.25 Gbps here is the planning figure you can replace.",
      zh: "OTU4 有 80 个 ODU0 时隙，OTU2 有 8 个。每个时隙按 1.25 Gbps 规划时，OTU4 的例子是 100 Gbps。利用率上限 80% 时可用 80 Gbps。50 Gbps 需求是 50 ÷ 1 = 50 个时隙，剩余 30 Gbps。G.709 把 ODU0 比特率定义为 1.244160 Gbit/s；这里的 1.25 Gbps 是可以改掉的规划值。",
      es: "Una OTU4 tiene 80 intervalos tributarios ODU0 y una OTU2 tiene 8. Planificar cada intervalo a 1,25 Gbps hace que el ejemplo OTU4 sea 100 Gbps. Al 80% lo útil son 80 Gbps. Una demanda de 50 Gbps es 50 ÷ 1 = 50 intervalos y deja 30 Gbps. G.709 define la tasa ODU0 como 1,244160 Gbit/s; 1,25 Gbps aquí es la cifra de planificación y se puede cambiar.",
      id: "OTU4 punya 80 slot tributary ODU0 dan OTU2 punya 8. Merencanakan tiap slot pada 1,25 Gbps membuat contoh OTU4 menjadi 100 Gbps. Pada batas 80% kapasitas terpakai 80 Gbps. Kebutuhan 50 Gbps adalah 50 ÷ 1 = 50 slot dan menyisakan 30 Gbps. G.709 menetapkan laju bit ODU0 sebesar 1,244160 Gbit/s; 1,25 Gbps di sini adalah angka perencanaan yang dapat diganti.",
      "pt-br": "Uma OTU4 tem 80 slots tributários ODU0 e uma OTU2 tem 8. Planejar cada slot a 1,25 Gbps faz o exemplo OTU4 ser 100 Gbps. A 80% o útil são 80 Gbps. Uma demanda de 50 Gbps é 50 ÷ 1 = 50 slots e deixa 30 Gbps. A G.709 define a taxa do ODU0 como 1,244160 Gbit/s; 1,25 Gbps aqui é o valor de planejamento e pode ser trocado."
    },
    method: {
      en: "The preset only fills the slot count: OTU2 writes 8 and OTU4 writes 80. Custom leaves the number you typed. The rate per slot stays an input so a plan can use 1.25 Gbps or the 1.244160 Gbit/s ODU0 rate. Usable capacity applies the cap before counting slots. This page does not place wavelengths; the DWDM planner counts waves on a line system.",
      zh: "预设只填时隙数：OTU2 写入 8，OTU4 写入 80。自定义保留你填的数字。每时隙速率仍是输入，规划可以用 1.25 Gbps，也可以改成 ODU0 的 1.244160 Gbit/s。可用容量先乘利用率上限，再数时隙。这一页不定波长；波道数量用 DWDM 波道容量规划。",
      es: "El preajuste solo rellena el número de intervalos: OTU2 escribe 8 y OTU4 escribe 80. Personalizado deja el número que escribió. La tasa por intervalo sigue siendo una entrada, así que el plan puede usar 1,25 Gbps o la tasa ODU0 de 1,244160 Gbit/s. La capacidad útil aplica el tope antes de contar intervalos. Esta página no asigna longitudes de onda; el planificador DWDM cuenta ondas.",
      id: "Preset hanya mengisi jumlah slot: OTU2 menulis 8 dan OTU4 menulis 80. Kustom membiarkan angka yang Anda ketik. Laju per slot tetap masukan, jadi rencana dapat memakai 1,25 Gbps atau laju ODU0 1,244160 Gbit/s. Kapasitas terpakai menerapkan batas sebelum menghitung slot. Halaman ini tidak menempatkan panjang gelombang; perencana DWDM menghitung gelombang.",
      "pt-br": "A predefinição só preenche a quantidade de slots: OTU2 escreve 8 e OTU4 escreve 80. Personalizado deixa o número que você digitou. A taxa por slot continua uma entrada, então o plano pode usar 1,25 Gbps ou a taxa ODU0 de 1,244160 Gbit/s. A capacidade útil aplica o teto antes de contar slots. Esta página não posiciona comprimentos de onda; o planejador DWDM conta ondas."
    },
    fields: [
      { id: "otuPreset", label: { en: "ODU0 slot preset", zh: "ODU0 时隙预设", es: "Preajuste de intervalos ODU0", id: "Preset slot ODU0", "pt-br": "Predefinição de slots ODU0" }, select: true, fills: true, fillTarget: "odu0Slots", value: "otu4", example: "otu4", options: [
        { value: "otu2", label: { en: "OTU2, 8 ODU0", zh: "OTU2，8 个 ODU0", es: "OTU2, 8 ODU0", id: "OTU2, 8 ODU0", "pt-br": "OTU2, 8 ODU0" }, fill: "8" },
        { value: "otu4", label: { en: "OTU4, 80 ODU0", zh: "OTU4，80 个 ODU0", es: "OTU4, 80 ODU0", id: "OTU4, 80 ODU0", "pt-br": "OTU4, 80 ODU0" }, fill: "80" },
        { value: "custom", label: { en: "Custom slot count", zh: "自定义时隙数", es: "Cantidad personalizada", id: "Jumlah slot kustom", "pt-br": "Quantidade personalizada" } }
      ] },
      { id: "odu0Slots", label: { en: "Available ODU0 slots", zh: "可用 ODU0 时隙数", es: "Intervalos ODU0 disponibles", id: "Slot ODU0 yang tersedia", "pt-br": "Slots ODU0 disponíveis" }, value: "80", example: "80", unit: { en: "slots", zh: "个", es: "intervalos", id: "slot", "pt-br": "slots" } },
      { id: "slotRateGbps", label: { en: "Planning rate per slot", zh: "每个时隙的规划速率", es: "Tasa de planificación por intervalo", id: "Laju perencanaan per slot", "pt-br": "Taxa de planejamento por slot" }, value: "1.25", example: "1.25", step: "0.000001", unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "utilizationPercent", label: { en: "Planning utilization cap", zh: "规划利用率上限", es: "Tope de utilización de planificación", id: "Batas utilisasi perencanaan", "pt-br": "Teto de utilização do planejamento" }, value: "80", example: "80", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "demandGbps", label: { en: "Traffic demand", zh: "业务需求", es: "Demanda de tráfico", id: "Kebutuhan trafik", "pt-br": "Demanda de tráfego" }, value: "50", example: "50", step: "0.001", unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } }
    ],
    outputs: [
      { id: "totalGbps", label: { en: "Link capacity", zh: "链路总容量", es: "Capacidad del enlace", id: "Kapasitas link", "pt-br": "Capacidade do enlace" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "usableGbps", label: { en: "Usable capacity at the cap", zh: "按利用率上限的可用容量", es: "Capacidad útil al tope", id: "Kapasitas terpakai pada batas", "pt-br": "Capacidade útil no teto" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "neededSlots", label: { en: "ODU0 slots required", zh: "所需时隙数", es: "Intervalos ODU0 necesarios", id: "Slot ODU0 yang diperlukan", "pt-br": "Slots ODU0 necessários" }, unit: { en: "slots", zh: "个", es: "intervalos", id: "slot", "pt-br": "slots" } },
      { id: "remainingGbps", label: { en: "Remaining usable capacity", zh: "剩余容量", es: "Capacidad útil restante", id: "Sisa kapasitas terpakai", "pt-br": "Capacidade útil restante" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "slotFit", label: { en: "Against the available slots", zh: "是否超过可用时隙", es: "Frente a los intervalos disponibles", id: "Terhadap slot yang tersedia", "pt-br": "Diante dos slots disponíveis" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } }
    ],
    status: slotFit,
    faq: {
      en: [["Why is the OTU4 total 100 Gbps?", "80 slots × 1.25 Gbps is the planning total. It is not the exact OTU4 line rate."], ["Why 50 slots?", "At 80%, each 1.25 Gbps slot contributes 1 Gbps. 50 ÷ 1 = 50 slots, with 30 Gbps left."], ["What does the preset change?", "OTU2 fills 8 slots and OTU4 fills 80. The rate per slot stays whatever you typed."], ["Is this the same as counting DWDM waves?", "No. These are ODU0 tributary slots on one OTN link. Wave count belongs on the DWDM capacity planner."]],
      zh: [["为什么 OTU4 的总容量是 100 Gbps？", "80 个时隙 × 1.25 Gbps 是规划总量，不是 OTU4 的精确线路速率。"], ["为什么是 50 个时隙？", "80% 时，每个 1.25 Gbps 时隙贡献 1 Gbps。50 ÷ 1 = 50 个时隙，剩余 30 Gbps。"], ["预设改的是什么？", "OTU2 填 8 个时隙，OTU4 填 80 个。每时隙速率仍是你填的数。"], ["这和数 DWDM 波道一样吗？", "不一样。这里是一条 OTN 链路上的 ODU0 时隙。波道数在 DWDM 波道容量规划里。"]],
      es: [["¿Por qué el total OTU4 es 100 Gbps?", "80 intervalos × 1,25 Gbps es el total de planificación. No es la tasa exacta de línea OTU4."], ["¿Por qué 50 intervalos?", "Al 80%, cada intervalo de 1,25 Gbps aporta 1 Gbps. 50 ÷ 1 = 50 intervalos, y quedan 30 Gbps."], ["¿Qué cambia el preajuste?", "OTU2 rellena 8 intervalos y OTU4 rellena 80. La tasa por intervalo sigue siendo la que escribió."], ["¿Es lo mismo que contar ondas DWDM?", "No. Estos son intervalos tributarios ODU0 de un enlace OTN. El número de ondas está en el planificador DWDM."]],
      id: [["Mengapa total OTU4 adalah 100 Gbps?", "80 slot × 1,25 Gbps adalah total perencanaan. Itu bukan laju saluran OTU4 yang persis."], ["Mengapa 50 slot?", "Pada 80%, tiap slot 1,25 Gbps menyumbang 1 Gbps. 50 ÷ 1 = 50 slot, dan tersisa 30 Gbps."], ["Apa yang diubah preset?", "OTU2 mengisi 8 slot dan OTU4 mengisi 80. Laju per slot tetap angka yang Anda ketik."], ["Apakah ini sama dengan menghitung gelombang DWDM?", "Tidak. Ini slot tributary ODU0 pada satu link OTN. Jumlah gelombang ada di perencana kapasitas DWDM."]],
      "pt-br": [["Por que o total OTU4 é 100 Gbps?", "80 slots × 1,25 Gbps é o total de planejamento. Não é a taxa exata de linha OTU4."], ["Por que 50 slots?", "A 80%, cada slot de 1,25 Gbps contribui 1 Gbps. 50 ÷ 1 = 50 slots, e sobram 30 Gbps."], ["O que a predefinição muda?", "OTU2 preenche 8 slots e OTU4 preenche 80. A taxa por slot continua o número que você digitou."], ["Isto é o mesmo que contar ondas DWDM?", "Não. Estes são slots tributários ODU0 de um enlace OTN. A contagem de ondas fica no planejador DWDM."]]
    },
    errors: {
      en: { "slot-range": "Enter 1 to 800 ODU0 slots.", "rate-range": "The planning rate per slot must be greater than 0 and at most 100 Gbps.", "util-range": "The utilization cap must be greater than 0 and at most 100%.", "demand-range": "Demand must be 0 or a positive rate up to 100000000 Gbps." },
      zh: { "slot-range": "ODU0 时隙数请填 1 到 800 的整数。", "rate-range": "每时隙规划速率要大于 0，并且不超过 100 Gbps。", "util-range": "利用率上限要大于 0，并且不超过 100%。", "demand-range": "业务需求从 0 起，不超过 100000000 Gbps。" },
      es: { "slot-range": "Indique de 1 a 800 intervalos ODU0.", "rate-range": "La tasa por intervalo debe ser mayor que 0 y como máximo 100 Gbps.", "util-range": "El tope debe ser mayor que 0 y como máximo 100%.", "demand-range": "La demanda es 0 o una tasa positiva de hasta 100000000 Gbps." },
      id: { "slot-range": "Isi 1 sampai 800 slot ODU0.", "rate-range": "Laju perencanaan per slot harus lebih dari 0 dan paling banyak 100 Gbps.", "util-range": "Batas utilisasi harus lebih dari 0 dan paling banyak 100%.", "demand-range": "Kebutuhan mulai dari 0 sampai 100000000 Gbps." },
      "pt-br": { "slot-range": "Informe de 1 a 800 slots ODU0.", "rate-range": "A taxa por slot deve ser maior que 0 e no máximo 100 Gbps.", "util-range": "O teto deve ser maior que 0 e no máximo 100%.", "demand-range": "A demanda é 0 ou uma taxa positiva de até 100000000 Gbps." }
    },
    sources: ["https://www.itu.int/rec/T-REC-G.709", "https://www.itu.int/rec/T-REC-G.798"],
    flowName: {
      en: "ODU0 slots first, then the DWDM line system",
      zh: "先排 ODU0 时隙，再看 DWDM 波道",
      es: "Primero los intervalos ODU0 y después el sistema DWDM",
      id: "Slot ODU0 dulu, lalu sistem DWDM",
      "pt-br": "Primeiro os slots ODU0 e depois o sistema DWDM"
    },
    flowDesc: {
      en: "Count the ODU0 slots on this OTN link, then open the DWDM planner when the question is how many waves the line system needs.",
      zh: "先算这条 OTN 链路要占多少个 ODU0 时隙。问题变成波分系统要开多少波时，再打开 DWDM 波道容量规划。",
      es: "Cuente los intervalos ODU0 de este enlace OTN y abra el planificador DWDM cuando la pregunta sea cuántas ondas pide el sistema.",
      id: "Hitung slot ODU0 pada link OTN ini, lalu buka perencana DWDM ketika pertanyaannya adalah berapa gelombang yang diminta sistem.",
      "pt-br": "Conte os slots ODU0 deste enlace OTN e abra o planejador DWDM quando a pergunta for quantas ondas o sistema pede."
    },
    stepAction: {
      en: "Read ODU0 capacity, usable capacity and the slots the demand needs",
      zh: "查看 ODU0 总容量、可用容量和所需时隙",
      es: "Lea la capacidad ODU0, la útil y los intervalos que pide la demanda",
      id: "Baca kapasitas ODU0, kapasitas terpakai, dan slot yang diminta",
      "pt-br": "Leia a capacidade ODU0, a útil e os slots que a demanda pede"
    },
    partnerAction: {
      en: "Count DWDM waves and usable line-system capacity",
      zh: "计算 DWDM 波道数和波分系统可用容量",
      es: "Cuente ondas DWDM y la capacidad útil del sistema",
      id: "Hitung gelombang DWDM dan kapasitas terpakai sistem",
      "pt-br": "Conte ondas DWDM e a capacidade útil do sistema"
    }
  },
  {
    id: "yang-path-explorer",
    order: 87,
    category: "operations",
    domain: "operations",
    icon: "YP",
    engine: "NEL_YangPath",
    primary: "yangPath",
    partner: "restconf-request-builder",
    related: ["restconf-request-builder", "netconf-rpc-builder", "network-change-planner-mop-generator"],
    workflow: "yang-path-and-restconf",
    hero: { en: "OPERATIONS", zh: "运维与报告", es: "OPERACIÓN", id: "OPERASI", "pt-br": "OPERAÇÃO" },
    name: {
      en: "YANG Path Explorer",
      zh: "YANG 路径查询",
      es: "Explorador de rutas YANG",
      id: "Penjelajah jalur YANG",
      "pt-br": "Explorador de caminhos YANG"
    },
    seo: {
      en: "YANG Path Explorer: YANG Path and RESTCONF Data Path | NetEngineerLab",
      zh: "YANG 路径查询：YANG 路径与 RESTCONF 数据路径 | NetEngineerLab",
      es: "Explorador de rutas YANG: ruta YANG y ruta de datos RESTCONF | NetEngineerLab",
      id: "Penjelajah jalur YANG: jalur YANG dan jalur data RESTCONF | NetEngineerLab",
      "pt-br": "Explorador de caminhos YANG: caminho YANG e caminho de dados RESTCONF | NetEngineerLab"
    },
    description: {
      en: "Arrange a module name and data nodes into a YANG path and the matching RESTCONF data resource path. The text stays in the browser.",
      zh: "把模块名和数据节点整理成 YANG 路径，以及对应的 RESTCONF 数据资源路径。文本留在浏览器里。",
      es: "Ordene un nombre de módulo y nodos de datos en una ruta YANG y la ruta de recurso de datos RESTCONF correspondiente. El texto se queda en el navegador.",
      id: "Susun nama modul dan simpul data menjadi jalur YANG dan jalur sumber data RESTCONF yang sesuai. Teks tetap di peramban.",
      "pt-br": "Organize um nome de módulo e nós de dados em um caminho YANG e no caminho de recurso de dados RESTCONF correspondente. O texto fica no navegador."
    },
    tags: {
      en: ["YANG", "RESTCONF", "Path"],
      zh: ["YANG", "RESTCONF", "路径"],
      es: ["YANG", "RESTCONF", "Ruta"],
      id: ["YANG", "RESTCONF", "Jalur"],
      "pt-br": ["YANG", "RESTCONF", "Caminho"]
    },
    formula: {
      en: "Qualifier = prefix, or the module name when the prefix is empty. YANG path = /qualifier:nodes, with [key='value'] on the list. RESTCONF path = /restconf/data/qualifier:nodes, with =key and reserved characters percent-encoded in the key.",
      zh: "限定名 = 前缀；前缀留空时用模块名。YANG 路径 = /限定名:节点，列表写成 [键='值']。RESTCONF 路径 = /restconf/data/限定名:节点，列表写成 =键值，键值里的斜杠等保留字符按百分号编码。",
      es: "Calificador = prefijo, o el nombre del módulo si el prefijo está vacío. Ruta YANG = /calificador:nodos, con [clave='valor'] en la lista. Ruta RESTCONF = /restconf/data/calificador:nodos, con =clave y los caracteres reservados de la clave en porcentaje.",
      id: "Kualifikator = prefiks, atau nama modul jika prefiks kosong. Jalur YANG = /kualifikator:simpul, dengan [kunci='nilai'] pada list. Jalur RESTCONF = /restconf/data/kualifikator:simpul, dengan =kunci dan karakter khusus pada kunci dienkode persen.",
      "pt-br": "Qualificador = prefixo, ou o nome do módulo quando o prefixo está vazio. Caminho YANG = /qualificador:nós, com [chave='valor'] na lista. Caminho RESTCONF = /restconf/data/qualificador:nós, com =chave e os caracteres reservados da chave em porcentagem."
    },
    about: {
      en: "Module ietf-interfaces, nodes interfaces/interface, key name = GigabitEthernet0/0, and child enabled, with the prefix left empty, becomes /ietf-interfaces:interfaces/interface[name='GigabitEthernet0/0']/enabled. The RESTCONF data path is /restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0%2F0/enabled. The slash in the key is percent-encoded. This page only builds the path. It does not write an rpc element or an HTTP request.",
      zh: "模块 ietf-interfaces，节点 interfaces/interface，键 name = GigabitEthernet0/0，再加子节点 enabled，前缀留空，得到 /ietf-interfaces:interfaces/interface[name='GigabitEthernet0/0']/enabled。RESTCONF 数据路径是 /restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0%2F0/enabled。键值里的斜杠按百分号编码。这一页只整理路径，不写 RPC 元素，也不写 HTTP 请求。",
      es: "El módulo ietf-interfaces, los nodos interfaces/interface, la clave name = GigabitEthernet0/0 y el hijo enabled, con el prefijo vacío, quedan como /ietf-interfaces:interfaces/interface[name='GigabitEthernet0/0']/enabled. La ruta de datos RESTCONF es /restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0%2F0/enabled. La barra de la clave va en porcentaje. Esta página solo arma la ruta. No escribe un elemento rpc ni una petición HTTP.",
      id: "Modul ietf-interfaces, simpul interfaces/interface, kunci name = GigabitEthernet0/0, dan anak enabled, dengan prefiks kosong, menjadi /ietf-interfaces:interfaces/interface[name='GigabitEthernet0/0']/enabled. Jalur data RESTCONF adalah /restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0%2F0/enabled. Garis miring pada kunci dienkode persen. Halaman ini hanya menyusun jalur. Ia tidak menulis elemen rpc atau permintaan HTTP.",
      "pt-br": "O módulo ietf-interfaces, os nós interfaces/interface, a chave name = GigabitEthernet0/0 e o filho enabled, com o prefixo vazio, ficam /ietf-interfaces:interfaces/interface[name='GigabitEthernet0/0']/enabled. O caminho de dados RESTCONF é /restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0%2F0/enabled. A barra na chave vai em porcentagem. Esta página só monta o caminho. Ela não escreve um elemento rpc nem um pedido HTTP."
    },
    method: {
      en: "Leave the prefix empty to use the module name in both paths. A prefix replaces that qualifier in both, which is useful when you are copying a prefixed instance identifier. RESTCONF normally wants the module name, so the empty prefix matches RFC 8040. Reserved characters in the key, including slash, comma, quote, colon and space, are percent-encoded. A double quote is left as itself, matching the RFC 8040 key example.",
      zh: "前缀留空时，两条路径都用模块名。填了前缀，两条路径的限定名都改成它，便于抄一份带前缀的实例标识。RESTCONF 通常要模块名，所以前缀留空才符合 RFC 8040。键值里的保留字符，包括斜杠、逗号、引号、冒号和空格，会做百分号编码。双引号按 RFC 8040 的键值例子保持原样。",
      es: "Deje el prefijo vacío para usar el nombre del módulo en las dos rutas. Un prefijo sustituye ese calificador en las dos, lo que sirve al copiar un identificador de instancia con prefijo. RESTCONF normalmente pide el nombre del módulo, así que el prefijo vacío sigue el RFC 8040. Los caracteres reservados de la clave, incluida la barra, la coma, la comilla, los dos puntos y el espacio, van en porcentaje. Las comillas dobles se quedan igual, como en el ejemplo de clave del RFC 8040.",
      id: "Biarkan prefiks kosong untuk memakai nama modul pada kedua jalur. Prefiks mengganti kualifikator itu pada keduanya, berguna saat menyalin identifier instance yang berprefiks. RESTCONF biasanya meminta nama modul, jadi prefiks kosong mengikuti RFC 8040. Karakter khusus pada kunci, termasuk garis miring, koma, kutip, titik dua, dan spasi, dienkode persen. Tanda kutip ganda dibiarkan apa adanya, sesuai contoh kunci RFC 8040.",
      "pt-br": "Deixe o prefixo vazio para usar o nome do módulo nos dois caminhos. Um prefixo substitui esse qualificador nos dois, o que serve ao copiar um identificador de instância com prefixo. RESTCONF normalmente pede o nome do módulo, então o prefixo vazio segue o RFC 8040. Os caracteres reservados da chave, incluindo barra, vírgula, aspas, dois-pontos e espaço, vão em porcentagem. As aspas duplas ficam como estão, como no exemplo de chave do RFC 8040."
    },
    fields: [
      { id: "moduleName", label: { en: "Module name", zh: "模块名", es: "Nombre del módulo", id: "Nama modul", "pt-br": "Nome do módulo" }, value: "ietf-interfaces", example: "ietf-interfaces", inputmode: "text" },
      { id: "prefix", label: { en: "Prefix, optional", zh: "前缀，可选", es: "Prefijo, opcional", id: "Prefiks, opsional", "pt-br": "Prefixo, opcional" }, value: "", example: "", inputmode: "text" },
      { id: "nodePath", label: { en: "Data node path", zh: "节点路径", es: "Ruta de nodos", id: "Jalur simpul", "pt-br": "Caminho dos nós" }, value: "interfaces/interface", example: "interfaces/interface", inputmode: "text" },
      { id: "keyName", label: { en: "List key name, optional", zh: "列表键名，可选", es: "Nombre de la clave, opcional", id: "Nama kunci list, opsional", "pt-br": "Nome da chave, opcional" }, value: "name", example: "name", inputmode: "text" },
      { id: "keyValue", label: { en: "List key value", zh: "列表键值", es: "Valor de la clave", id: "Nilai kunci list", "pt-br": "Valor da chave" }, value: "GigabitEthernet0/0", example: "GigabitEthernet0/0", inputmode: "text" },
      { id: "childPath", label: { en: "Child node after the list, optional", zh: "列表之后的子节点，可选", es: "Nodo hijo tras la lista, opcional", id: "Simpul anak setelah list, opsional", "pt-br": "Nó filho depois da lista, opcional" }, value: "enabled", example: "enabled", inputmode: "text" }
    ],
    outputs: [
      { id: "yangPath", label: { en: "YANG path", zh: "YANG 路径", es: "Ruta YANG", id: "Jalur YANG", "pt-br": "Caminho YANG" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } },
      { id: "restconfPath", label: { en: "RESTCONF data path", zh: "RESTCONF 数据路径", es: "Ruta de datos RESTCONF", id: "Jalur data RESTCONF", "pt-br": "Caminho de dados RESTCONF" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } }
    ],
    faq: {
      en: [["Why is the slash written as %2F?", "RFC 8040 percent-encodes reserved characters inside a RESTCONF key. The slash in GigabitEthernet0/0 is one of them. The YANG path keeps the slash inside quotes."], ["What if the prefix is if?", "Both paths use if: instead of ietf-interfaces:. Leave it empty when you want the module name required by RESTCONF."], ["Does this build the HTTP request?", "No. Copy the data path into a request builder when you need the method, headers and body."], ["What if the key is missing?", "A key value without a key name is rejected and the previous paths are cleared. A container path can leave both key fields empty."]],
      zh: [["为什么斜杠写成 %2F？", "RFC 8040 要求 RESTCONF 键值里的保留字符做百分号编码。GigabitEthernet0/0 里的斜杠就是其中之一。YANG 路径把斜杠留在引号里面。"], ["前缀填 if 会怎样？", "两条路径都改用 if:，不再用 ietf-interfaces:。要 RESTCONF 所需的模块名时，把前缀留空。"], ["这里会生成 HTTP 请求吗？", "不会。需要方法、首部和报文体时，把数据路径抄到请求生成器里。"], ["没有键怎么办？", "只填键值、不填键名会被拒绝，上一组路径也会清掉。容器路径可以把两个键字段都留空。"]],
      es: [["¿Por qué la barra se escribe %2F?", "El RFC 8040 codifica en porcentaje los caracteres reservados de una clave RESTCONF. La barra de GigabitEthernet0/0 es uno de ellos. La ruta YANG deja la barra dentro de las comillas."], ["¿Qué pasa si el prefijo es if?", "Las dos rutas usan if: en lugar de ietf-interfaces:. Déjelo vacío cuando quiera el nombre de módulo que pide RESTCONF."], ["¿Esto arma la petición HTTP?", "No. Copie la ruta de datos en un generador de peticiones cuando necesite el método, las cabeceras y el cuerpo."], ["¿Y si no hay clave?", "Un valor de clave sin nombre se rechaza y las rutas anteriores se borran. Una ruta de contenedor puede dejar los dos campos vacíos."]],
      id: [["Mengapa garis miring ditulis %2F?", "RFC 8040 mengenkode persen karakter khusus di dalam kunci RESTCONF. Garis miring pada GigabitEthernet0/0 adalah salah satunya. Jalur YANG membiarkan garis miring di dalam kutipan."], ["Apa yang terjadi jika prefiksnya if?", "Kedua jalur memakai if: sebagai ganti ietf-interfaces:. Biarkan kosong jika Anda ingin nama modul yang diminta RESTCONF."], ["Apakah ini menyusun permintaan HTTP?", "Tidak. Salin jalur data ke pembangun permintaan ketika Anda perlu metode, header, dan isi."], ["Bagaimana jika tidak ada kunci?", "Nilai kunci tanpa nama kunci ditolak dan jalur sebelumnya dihapus. Jalur container dapat membiarkan kedua bidang kunci kosong."]],
      "pt-br": [["Por que a barra vira %2F?", "O RFC 8040 codifica em porcentagem os caracteres reservados de uma chave RESTCONF. A barra de GigabitEthernet0/0 é um deles. O caminho YANG deixa a barra dentro das aspas."], ["O que acontece se o prefixo for if?", "Os dois caminhos usam if: em vez de ietf-interfaces:. Deixe vazio quando quiser o nome do módulo que o RESTCONF pede."], ["Isto monta o pedido HTTP?", "Não. Copie o caminho de dados para um gerador de pedidos quando precisar do método, dos cabeçalhos e do corpo."], ["E se não houver chave?", "Um valor de chave sem nome é recusado e os caminhos anteriores são apagados. Um caminho de contêiner pode deixar os dois campos vazios."]]
    },
    errors: {
      en: { "module-ident": "The module name must be a YANG identifier.", "prefix-ident": "The prefix must be a YANG identifier, or empty.", "path-empty": "Enter the data node path, with slashes between nodes.", "path-ident": "Each node in the path must be a YANG identifier.", "key-ident": "The key name must be a YANG identifier.", "key-pair": "A key value needs a key name. Clear the value or enter the name.", "child-ident": "Each child node must be a YANG identifier." },
      zh: { "module-ident": "模块名必须是 YANG 标识符。", "prefix-ident": "前缀必须是 YANG 标识符，或者留空。", "path-empty": "请填写节点路径，节点之间用斜杠分开。", "path-ident": "路径里的每个节点都必须是 YANG 标识符。", "key-ident": "键名必须是 YANG 标识符。", "key-pair": "填了键值就必须填键名。请清掉键值，或补上键名。", "child-ident": "每个子节点都必须是 YANG 标识符。" },
      es: { "module-ident": "El nombre del módulo debe ser un identificador YANG.", "prefix-ident": "El prefijo debe ser un identificador YANG, o quedar vacío.", "path-empty": "Indique la ruta de nodos, con barras entre nodos.", "path-ident": "Cada nodo de la ruta debe ser un identificador YANG.", "key-ident": "El nombre de la clave debe ser un identificador YANG.", "key-pair": "Un valor de clave necesita un nombre. Borre el valor o escriba el nombre.", "child-ident": "Cada nodo hijo debe ser un identificador YANG." },
      id: { "module-ident": "Nama modul harus identifier YANG.", "prefix-ident": "Prefiks harus identifier YANG, atau kosong.", "path-empty": "Isi jalur simpul, dengan garis miring di antara simpul.", "path-ident": "Setiap simpul pada jalur harus identifier YANG.", "key-ident": "Nama kunci harus identifier YANG.", "key-pair": "Nilai kunci membutuhkan nama kunci. Hapus nilainya atau isi namanya.", "child-ident": "Setiap simpul anak harus identifier YANG." },
      "pt-br": { "module-ident": "O nome do módulo deve ser um identificador YANG.", "prefix-ident": "O prefixo deve ser um identificador YANG, ou ficar vazio.", "path-empty": "Informe o caminho dos nós, com barras entre os nós.", "path-ident": "Cada nó do caminho deve ser um identificador YANG.", "key-ident": "O nome da chave deve ser um identificador YANG.", "key-pair": "Um valor de chave precisa de um nome. Apague o valor ou informe o nome.", "child-ident": "Cada nó filho deve ser um identificador YANG." }
    },
    sources: ["https://www.rfc-editor.org/rfc/rfc7950", "https://www.rfc-editor.org/rfc/rfc7951", "https://www.rfc-editor.org/rfc/rfc8040"],
    flowName: {
      en: "Build the path, then the RESTCONF request",
      zh: "先整理路径，再写 RESTCONF 请求",
      es: "Primero la ruta y después la petición RESTCONF",
      id: "Susun jalur, lalu permintaan RESTCONF",
      "pt-br": "Primeiro o caminho e depois o pedido RESTCONF"
    },
    flowDesc: {
      en: "Get the YANG path and the RESTCONF data path, then open the request builder when you need the HTTP message.",
      zh: "先得到 YANG 路径和 RESTCONF 数据路径。需要 HTTP 报文时，再打开请求生成器。",
      es: "Obtenga la ruta YANG y la ruta de datos RESTCONF, y abra el generador de peticiones cuando necesite el mensaje HTTP.",
      id: "Dapatkan jalur YANG dan jalur data RESTCONF, lalu buka pembangun permintaan ketika Anda perlu pesan HTTP.",
      "pt-br": "Obtenha o caminho YANG e o caminho de dados RESTCONF, e abra o gerador de pedidos quando precisar da mensagem HTTP."
    },
    stepAction: {
      en: "Read the YANG path and the RESTCONF data path",
      zh: "查看 YANG 路径和 RESTCONF 数据路径",
      es: "Lea la ruta YANG y la ruta de datos RESTCONF",
      id: "Baca jalur YANG dan jalur data RESTCONF",
      "pt-br": "Leia o caminho YANG e o caminho de dados RESTCONF"
    },
    partnerAction: {
      en: "Write the RESTCONF method, headers and body around that path",
      zh: "按这条路径写 RESTCONF 的方法、首部和报文体",
      es: "Escriba el método, las cabeceras y el cuerpo RESTCONF alrededor de esa ruta",
      id: "Tulis metode, header, dan isi RESTCONF di sekitar jalur itu",
      "pt-br": "Escreva o método, os cabeçalhos e o corpo RESTCONF em volta desse caminho"
    }
  },
  {
    id: "olt-pon-port-capacity-planner",
    order: 88,
    category: "pon",
    domain: "pon",
    icon: "OL",
    engine: "NEL_OltPonPorts",
    primary: "portsRequired",
    partner: "pon-port-user-bandwidth-calculator",
    related: ["pon-port-user-bandwidth-calculator", "pon-splitter-loss", "ftth-cascade-splitter-topology-calculator"],
    workflow: "olt-pon-ports-and-bandwidth",
    hero: { en: "PON PLANNING", zh: "PON规划", es: "PLANIFICACIÓN PON", id: "PERENCANAAN PON", "pt-br": "PLANEJAMENTO PON" },
    name: {
      en: "OLT PON Port Capacity Planner",
      zh: "OLT PON 口容量规划器",
      es: "Planificador de capacidad de puertos PON del OLT",
      id: "Perencana kapasitas port PON OLT",
      "pt-br": "Planejador de capacidade de portas PON da OLT"
    },
    seo: {
      en: "OLT PON Port Capacity Planner: Ports for the Planned Users | NetEngineerLab",
      zh: "OLT PON 口容量规划：规划用户所需 PON 口 | NetEngineerLab",
      es: "Planificador de puertos PON del OLT: puertos para los usuarios previstos | NetEngineerLab",
      id: "Perencana port PON OLT: port untuk pengguna yang direncanakan | NetEngineerLab",
      "pt-br": "Planejador de portas PON da OLT: portas para os usuários previstos | NetEngineerLab"
    },
    description: {
      en: "Count how many PON ports an OLT needs for a planned user count, from the split ratio, the take rate and a port reserve.",
      zh: "按规划用户数、每口分光比、实装率和预留口数，算一台 OLT 需要多少个 PON 口。",
      es: "Cuente cuántos puertos PON necesita un OLT para los usuarios previstos, a partir de la división, la ocupación y una reserva de puertos.",
      id: "Hitung berapa port PON yang dibutuhkan sebuah OLT untuk jumlah pengguna yang direncanakan, dari rasio split, tingkat pemasangan, dan cadangan port.",
      "pt-br": "Conte quantas portas PON uma OLT precisa para os usuários previstos, a partir da divisão, da ocupação e de uma reserva de portas."
    },
    tags: {
      en: ["OLT", "PON", "Ports"],
      zh: ["OLT", "PON", "端口"],
      es: ["OLT", "PON", "Puertos"],
      id: ["OLT", "PON", "Port"],
      "pt-br": ["OLT", "PON", "Portas"]
    },
    formula: {
      en: "Users per PON port = split ratio × take rate. PON ports required = planned users ÷ users per port, rounded up. Ports including reserve = required ports + reserved ports.",
      zh: "每口可接入用户 = 分光比 × 实装率。所需 PON 口 = 规划用户数 ÷ 每口可接入用户，向上取整。含预留 = 所需 PON 口 + 预留 PON 口数。",
      es: "Usuarios por puerto PON = relación de división × ocupación. Puertos necesarios = usuarios previstos ÷ usuarios por puerto, redondeo hacia arriba. Con reserva = puertos necesarios + puertos reservados.",
      id: "Pengguna per port PON = rasio split × tingkat pemasangan. Port PON yang diperlukan = pengguna yang direncanakan ÷ pengguna per port, dibulatkan ke atas. Termasuk cadangan = port yang diperlukan + port cadangan.",
      "pt-br": "Usuários por porta PON = razão de divisão × ocupação. Portas necessárias = usuários previstos ÷ usuários por porta, arredondando para cima. Com reserva = portas necessárias + portas reservadas."
    },
    about: {
      en: "Two thousand planned users on a 1:64 split at 70% take rate are 44.8 users per PON port. 2000 ÷ 44.8 = 44.643, which rounds up to 45 ports. Five reserved ports make 50 PON ports on the OLT. This counts ports. It does not share the downstream rate among the homes on one port.",
      zh: "规划 2000 户、分光比 64、实装率 70% 时，每个 PON 口可接入 44.8 户。2000 ÷ 44.8 = 44.643，向上取整为 45 个口。再预留 5 个口，合计 50 个 PON 口。这里数的是端口。它不把一个口的下行速率分到每户。",
      es: "Dos mil usuarios previstos en una división 1:64 al 70% de ocupación son 44,8 usuarios por puerto PON. 2000 ÷ 44,8 = 44,643, que sube a 45 puertos. Cinco puertos de reserva hacen 50 puertos PON en el OLT. Aquí se cuentan puertos. No se reparte la tasa descendente entre los hogares de un puerto.",
      id: "Dua ribu pengguna yang direncanakan pada split 1:64 dengan pemasangan 70% adalah 44,8 pengguna per port PON. 2000 ÷ 44,8 = 44,643, dibulatkan ke atas menjadi 45 port. Lima port cadangan membuat 50 port PON pada OLT. Di sini yang dihitung adalah port. Laju hilir tidak dibagi ke rumah pada satu port.",
      "pt-br": "Dois mil usuários previstos numa divisão 1:64 com 70% de ocupação são 44,8 usuários por porta PON. 2000 ÷ 44,8 = 44,643, que sobe para 45 portas. Cinco portas de reserva fazem 50 portas PON na OLT. Aqui contam-se portas. A taxa de descida não é repartida entre os lares de uma porta."
    },
    method: {
      en: "The split ratio is the number of drops the splitter can feed, such as 32 or 64. The take rate is the fraction of those drops you expect to connect, so the users per port can be fractional. A fractional last port still needs a whole PON port, so the count rounds up. The reserve is added after that round-up and is not multiplied by the take rate.",
      zh: "分光比是分光器能带的分支数，例如 32 或 64。实装率是这些分支里预计会开通的比例，所以每口用户数可以带小数。最后不满一口也要占一个 PON 口，因此向上取整。预留口加在取整之后，不再乘实装率。",
      es: "La relación de división es el número de ramas que alimenta el divisor, como 32 o 64. La ocupación es la fracción de esas ramas que espera conectar, así que los usuarios por puerto pueden ser fraccionarios. Una fracción de puerto ocupa un puerto PON entero, así que el recuento sube. La reserva se suma después de ese redondeo y no se multiplica por la ocupación.",
      id: "Rasio split adalah jumlah cabang yang dapat diumpankan splitter, misalnya 32 atau 64. Tingkat pemasangan adalah bagian dari cabang itu yang Anda harapkan tersambung, jadi pengguna per port boleh pecahan. Pecahan port terakhir tetap memakai satu port PON penuh, jadi jumlahnya naik. Cadangan ditambahkan setelah pembulatan itu dan tidak dikalikan tingkat pemasangan.",
      "pt-br": "A razão de divisão é o número de ramais que o divisor alimenta, como 32 ou 64. A ocupação é a fração desses ramais que você espera ligar, então os usuários por porta podem ser fracionários. Uma fração de porta ocupa uma porta PON inteira, então a contagem sobe. A reserva é somada depois desse arredondamento e não é multiplicada pela ocupação."
    },
    fields: [
      { id: "plannedUsers", label: { en: "Planned users", zh: "规划用户数", es: "Usuarios previstos", id: "Pengguna yang direncanakan", "pt-br": "Usuários previstos" }, value: "2000", example: "2000", unit: { en: "users", zh: "户", es: "usuarios", id: "pengguna", "pt-br": "usuários" } },
      { id: "splitRatio", label: { en: "Split ratio per PON port", zh: "每 PON 口分光比", es: "División por puerto PON", id: "Rasio split per port PON", "pt-br": "Divisão por porta PON" }, value: "64", example: "64", unit: { en: ": 1", zh: ": 1", es: ": 1", id: ": 1", "pt-br": ": 1" } },
      { id: "takeRatePercent", label: { en: "Take rate", zh: "实装率", es: "Tasa de ocupación", id: "Tingkat pemasangan", "pt-br": "Taxa de ocupação" }, value: "70", example: "70", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "reservePorts", label: { en: "Reserved PON ports", zh: "预留 PON 口数", es: "Puertos PON de reserva", id: "Port PON cadangan", "pt-br": "Portas PON de reserva" }, value: "5", example: "5", unit: { en: "ports", zh: "个", es: "puertos", id: "port", "pt-br": "portas" } }
    ],
    outputs: [
      { id: "usersPerPort", label: { en: "Users served by one PON port", zh: "每个 PON 口可接入用户数", es: "Usuarios por puerto PON", id: "Pengguna per port PON", "pt-br": "Usuários por porta PON" }, unit: { en: "users", zh: "户", es: "usuarios", id: "pengguna", "pt-br": "usuários" } },
      { id: "portsRequired", label: { en: "PON ports required", zh: "满足用户数所需 PON 口", es: "Puertos PON necesarios", id: "Port PON yang diperlukan", "pt-br": "Portas PON necessárias" }, unit: { en: "ports", zh: "个", es: "puertos", id: "port", "pt-br": "portas" } },
      { id: "portsWithReserve", label: { en: "PON ports including the reserve", zh: "加上预留后的 PON 口数", es: "Puertos PON con la reserva", id: "Port PON termasuk cadangan", "pt-br": "Portas PON com a reserva" }, unit: { en: "ports", zh: "个", es: "puertos", id: "port", "pt-br": "portas" } }
    ],
    faq: {
      en: [["Why 44.8 users per port?", "64 × 70% = 44.8. The take rate is a planning ratio, so the count can be fractional."], ["Why 45 ports and not 44?", "2000 ÷ 44.8 = 44.643. The fractional port still needs a whole PON port."], ["Why does the reserve make 50?", "45 required ports plus 5 reserved ports. The reserve is not run through the take rate again."], ["Does this give bandwidth per home?", "No. This counts PON ports. Per-home bandwidth on one port is a separate calculator."]],
      zh: [["为什么每口是 44.8 户？", "64 × 70% = 44.8。实装率是规划比例，户数可以带小数。"], ["为什么是 45 个口而不是 44 个？", "2000 ÷ 44.8 = 44.643。不满一口也要占一个完整的 PON 口。"], ["为什么预留之后是 50？", "所需 45 个口加上预留 5 个口。预留口不再乘一次实装率。"], ["这里会给出每户带宽吗？", "不会。这里数的是 PON 口。一个口上的每户带宽用另一个计算器。"]],
      es: [["¿Por qué 44,8 usuarios por puerto?", "64 × 70% = 44,8. La ocupación es una razón de planificación, así que el recuento puede ser fraccionario."], ["¿Por qué 45 puertos y no 44?", "2000 ÷ 44,8 = 44,643. La fracción ocupa un puerto PON entero."], ["¿Por qué la reserva da 50?", "45 puertos necesarios más 5 de reserva. La reserva no vuelve a pasar por la ocupación."], ["¿Esto da el ancho de banda por hogar?", "No. Aquí se cuentan puertos PON. El ancho de banda por hogar de un puerto está en otra calculadora."]],
      id: [["Mengapa 44,8 pengguna per port?", "64 × 70% = 44,8. Tingkat pemasangan adalah rasio perencanaan, jadi angkanya boleh pecahan."], ["Mengapa 45 port, bukan 44?", "2000 ÷ 44,8 = 44,643. Pecahan itu tetap memakai satu port PON penuh."], ["Mengapa cadangan membuatnya 50?", "45 port yang diperlukan ditambah 5 port cadangan. Cadangan tidak dikalikan lagi dengan tingkat pemasangan."], ["Apakah ini memberi bandwidth per rumah?", "Tidak. Di sini yang dihitung adalah port PON. Bandwidth per rumah pada satu port ada di kalkulator lain."]],
      "pt-br": [["Por que 44,8 usuários por porta?", "64 × 70% = 44,8. A ocupação é uma razão de planejamento, então a contagem pode ser fracionária."], ["Por que 45 portas e não 44?", "2000 ÷ 44,8 = 44,643. A fração ocupa uma porta PON inteira."], ["Por que a reserva dá 50?", "45 portas necessárias mais 5 de reserva. A reserva não passa de novo pela ocupação."], ["Isto dá a banda por lar?", "Não. Aqui contam-se portas PON. A banda por lar numa porta fica em outra calculadora."]]
    },
    errors: {
      en: { "user-range": "Enter a whole number of planned users from 0 to 10000000.", "split-range": "Enter a split ratio from 1 to 1024.", "take-range": "The take rate must be greater than 0 and at most 100%.", "reserve-range": "Enter 0 to 1000 reserved PON ports." },
      zh: { "user-range": "规划用户数请填 0 到 10000000 的整数。", "split-range": "分光比请填 1 到 1024 的整数。", "take-range": "实装率要大于 0，并且不超过 100%。", "reserve-range": "预留 PON 口请填 0 到 1000 的整数。" },
      es: { "user-range": "Indique un número entero de usuarios previstos de 0 a 10000000.", "split-range": "Indique una división de 1 a 1024.", "take-range": "La ocupación debe ser mayor que 0 y como máximo 100%.", "reserve-range": "Indique de 0 a 1000 puertos PON de reserva." },
      id: { "user-range": "Isi jumlah pengguna yang direncanakan dari 0 sampai 10000000.", "split-range": "Isi rasio split dari 1 sampai 1024.", "take-range": "Tingkat pemasangan harus lebih dari 0 dan paling banyak 100%.", "reserve-range": "Isi 0 sampai 1000 port PON cadangan." },
      "pt-br": { "user-range": "Informe um número inteiro de usuários previstos de 0 a 10000000.", "split-range": "Informe uma divisão de 1 a 1024.", "take-range": "A ocupação deve ser maior que 0 e no máximo 100%.", "reserve-range": "Informe de 0 a 1000 portas PON de reserva." }
    },
    sources: ["https://www.itu.int/rec/T-REC-G.984.1", "https://www.itu.int/rec/T-REC-G.984.2", "https://www.itu.int/rec/T-REC-G.9807.1"],
    flowName: {
      en: "Count the PON ports, then the bandwidth on one port",
      zh: "先数 PON 口，再看一个口上的每户带宽",
      es: "Primero los puertos PON y después el ancho de banda de un puerto",
      id: "Hitung port PON, lalu bandwidth pada satu port",
      "pt-br": "Primeiro as portas PON e depois a banda de uma porta"
    },
    flowDesc: {
      en: "Size the OLT by PON port count, then open the per-user bandwidth calculator for a single port.",
      zh: "先按 PON 口数量估算 OLT，再打开单口的每户带宽计算器。",
      es: "Dimensione el OLT por el número de puertos PON y abra la calculadora de ancho de banda por usuario de un puerto.",
      id: "Ukuran OLT dari jumlah port PON, lalu buka kalkulator bandwidth per pengguna untuk satu port.",
      "pt-br": "Dimensione a OLT pelo número de portas PON e abra a calculadora de banda por usuário de uma porta."
    },
    stepAction: {
      en: "Read users per port and the PON ports including reserve",
      zh: "查看每口用户数和含预留的 PON 口数",
      es: "Lea los usuarios por puerto y los puertos PON con reserva",
      id: "Baca pengguna per port dan port PON termasuk cadangan",
      "pt-br": "Leia os usuários por porta e as portas PON com reserva"
    },
    partnerAction: {
      en: "Share one PON port's downstream rate across the connected homes",
      zh: "把一个 PON 口的下行速率分到接入的用户",
      es: "Reparta la tasa descendente de un puerto PON entre los hogares conectados",
      id: "Bagi laju hilir satu port PON ke rumah yang terpasang",
      "pt-br": "Divida a taxa de descida de uma porta PON entre os lares ligados"
    }
  }
];
