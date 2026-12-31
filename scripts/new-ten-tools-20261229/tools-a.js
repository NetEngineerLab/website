"use strict";
const { L } = require("./locale");

const fit = {
  en: { within: "Within the IS-IS path-metric limit", exceeds: "Exceeds the IS-IS path-metric limit" },
  zh: { within: "未超过 IS-IS 路径度量上限", exceeds: "超过 IS-IS 路径度量上限" },
  es: { within: "Dentro del límite de métrica de camino IS-IS", exceeds: "Supera el límite de métrica de camino IS-IS" },
  id: { within: "Masih di dalam batas metrik jalur IS-IS", exceeds: "Melebihi batas metrik jalur IS-IS" },
  "pt-br": { within: "Dentro do limite de métrica de caminho IS-IS", exceeds: "Ultrapassa o limite de métrica de caminho IS-IS" }
};
const scopeFit = {
  en: { within: "Allocated leases fit the usable pool", exceeds: "Allocated leases exceed the usable pool" },
  zh: { within: "已分配租约未超过可用地址池", exceeds: "已分配租约超过可用地址池" },
  es: { within: "Los arrendamientos caben en el grupo útil", exceeds: "Los arrendamientos superan el grupo útil" },
  id: { within: "Sewa yang dialokasikan muat di kolam terpakai", exceeds: "Sewa yang dialokasikan melebihi kolam terpakai" },
  "pt-br": { within: "As concessões cabem no pool útil", exceeds: "As concessões ultrapassam o pool útil" }
};

module.exports = [
  {
    id: "isis-metric-calculator",
    order: 89,
    category: "network",
    domain: "routing",
    icon: "IS",
    engine: "NEL_IsisMetric",
    engineFile: "isis-metric-calculator.js",
    primary: "pathMetric",
    partner: "ospf-cost-calculator",
    related: ["ospf-cost-calculator", "route-summarization-calculator", "stp-path-cost-calculator"],
    workflow: "isis-metric-and-ospf-cost",
    intent: "calculation",
    hero: L("ROUTING METRIC", "路由度量", "MÉTRICA DE ENCAMINAMIENTO", "METRIK PERUTEAN", "MÉTRICA DE ROTEAMENTO"),
    name: L("IS-IS Metric Calculator", "IS-IS 度量计算器", "Calculadora de métrica IS-IS", "Kalkulator metrik IS-IS", "Calculadora de métrica IS-IS"),
    seo: L(
      "IS-IS Metric Calculator: Narrow and Wide Path Metric | NetEngineerLab",
      "IS-IS 度量计算器：窄度量与宽度量路径和 | NetEngineerLab",
      "Calculadora de métrica IS-IS: métrica estrecha y ancha | NetEngineerLab",
      "Kalkulator metrik IS-IS: metrik sempit dan lebar | NetEngineerLab",
      "Calculadora de métrica IS-IS: métrica estreita e larga | NetEngineerLab"
    ),
    description: L(
      "Add IS-IS hop metrics into a path metric and check the ISO 10589 narrow limit or the RFC 5305 wide limit.",
      "把各跳 IS-IS 度量加成路径度量，并核对 ISO 10589 窄度量上限或 RFC 5305 宽度量上限。",
      "Sume las métricas de salto IS-IS y compruebe el límite estrecho de ISO 10589 o el límite ancho de RFC 5305.",
      "Jumlahkan metrik hop IS-IS menjadi metrik jalur dan periksa batas sempit ISO 10589 atau batas lebar RFC 5305.",
      "Some as métricas de salto IS-IS e confira o limite estreito da ISO 10589 ou o limite largo da RFC 5305."
    ),
    tags: {
      en: ["IS-IS", "RFC 5305", "Path metric"],
      zh: ["IS-IS", "RFC 5305", "路径度量"],
      es: ["IS-IS", "RFC 5305", "Métrica de camino"],
      id: ["IS-IS", "RFC 5305", "Metrik jalur"],
      "pt-br": ["IS-IS", "RFC 5305", "Métrica de caminho"]
    },
    formula: L(
      "Path metric = sum of hop metrics. Narrow style: each hop 1 to 63, path at most 1023. Wide style: each hop 1 to 16777214. Remaining = path limit − path metric.",
      "路径度量 = 各跳度量之和。窄度量：每跳 1 到 63，路径不超过 1023。宽度量：每跳 1 到 16777214。剩余 = 路径上限 − 路径度量。",
      "Métrica de camino = suma de métricas de salto. Estrecha: cada salto de 1 a 63, camino como máximo 1023. Ancha: cada salto de 1 a 16777214. Resto = límite − métrica.",
      "Metrik jalur = jumlah metrik hop. Sempit: tiap hop 1 sampai 63, jalur paling banyak 1023. Lebar: tiap hop 1 sampai 16777214. Sisa = batas jalur − metrik jalur.",
      "Métrica de caminho = soma das métricas de salto. Estreita: cada salto de 1 a 63, caminho no máximo 1023. Larga: cada salto de 1 a 16777214. Sobra = limite − métrica."
    ),
    about: L(
      "IS-IS does not use the OSPF reference-bandwidth formula. ISO 10589 stores a 6-bit default metric, so a hop is 1 to 63 and a path is at most 1023. RFC 5305 widens the hop metric to 24 bits. Hops 10, 10 and 20 give path metric 40. This page adds the metrics you enter. It does not read a live LSDB.",
      "IS-IS 不用 OSPF 的参考带宽公式。ISO 10589 的默认度量是 6 比特，所以每跳 1 到 63，路径不超过 1023。RFC 5305 把跳度量扩到 24 比特。三跳 10、10、20 的路径度量是 40。本页只加总你填入的度量，不读取现网 LSDB。",
      "IS-IS no usa la fórmula de ancho de referencia de OSPF. ISO 10589 guarda una métrica de 6 bits: un salto va de 1 a 63 y un camino llega a 1023. RFC 5305 amplía el salto a 24 bits. Los saltos 10, 10 y 20 dan 40. Esta página suma las métricas introducidas y no lee una LSDB real.",
      "IS-IS tidak memakai rumus bandwidth acuan OSPF. ISO 10589 menyimpan metrik 6 bit, jadi satu hop 1 sampai 63 dan jalur paling banyak 1023. RFC 5305 melebarkan metrik hop menjadi 24 bit. Hop 10, 10, dan 20 memberi 40. Halaman ini menjumlahkan metrik yang Anda isi dan tidak membaca LSDB hidup.",
      "O IS-IS não usa a fórmula de largura de referência do OSPF. A ISO 10589 guarda uma métrica de 6 bits: um salto vai de 1 a 63 e um caminho chega a 1023. A RFC 5305 amplia o salto para 24 bits. Os saltos 10, 10 e 20 dão 40. Esta página soma as métricas informadas e não lê uma LSDB real."
    ),
    method: L(
      "Enter hop metrics separated by commas. Narrow style rejects a hop above 63. Wide style accepts a hop up to 16777214; 16777215 is reserved as unreachable in RFC 5305. The path sum is compared with 1023 in narrow style. Wide style uses the 32-bit path field limit 4261412864 from RFC 5305.",
      "各跳度量用逗号分隔。窄度量拒绝大于 63 的跳。宽度量每跳最多 16777214；RFC 5305 把 16777215 留作不可达。窄度量路径和与 1023 比较。宽度量使用 RFC 5305 的 32 比特路径字段上限 4261412864。",
      "Separe las métricas de salto con comas. El estilo estrecho rechaza un salto mayor que 63. El estilo ancho admite hasta 16777214; RFC 5305 reserva 16777215 como inalcanzable. La suma estrecha se compara con 1023. El estilo ancho usa el límite de 32 bits 4261412864 de RFC 5305.",
      "Pisahkan metrik hop dengan koma. Gaya sempit menolak hop di atas 63. Gaya lebar menerima hop sampai 16777214; RFC 5305 mencadangkan 16777215 sebagai tidak terjangkau. Jumlah sempit dibandingkan dengan 1023. Gaya lebar memakai batas medan 32 bit 4261412864 dari RFC 5305.",
      "Separe as métricas de salto por vírgulas. O estilo estreito recusa um salto acima de 63. O estilo largo aceita até 16777214; a RFC 5305 reserva 16777215 como inalcançável. A soma estreita é comparada com 1023. O estilo largo usa o limite de 32 bits 4261412864 da RFC 5305."
    ),
    fields: [
      { id: "metricStyle", select: true, label: L("Metric style", "度量类型", "Estilo de métrica", "Gaya metrik", "Estilo de métrica"), value: "narrow", example: "wide", options: [
        { value: "narrow", label: L("Narrow, ISO 10589", "窄度量，ISO 10589", "Estrecha, ISO 10589", "Sempit, ISO 10589", "Estreita, ISO 10589") },
        { value: "wide", label: L("Wide, RFC 5305", "宽度量，RFC 5305", "Ancha, RFC 5305", "Lebar, RFC 5305", "Larga, RFC 5305") }
      ] },
      { id: "hopMetrics", inputmode: "text", label: L("Hop metrics, comma separated", "各跳度量，逗号分隔", "Métricas de salto, separadas por comas", "Metrik hop, dipisah koma", "Métricas de salto, separadas por vírgulas"), value: "10, 10, 20", example: "10, 20, 30, 40" }
    ],
    outputs: [
      { id: "hopCount", label: L("Hop count", "跳数", "Número de saltos", "Jumlah hop", "Quantidade de saltos"), unit: L("hops", "跳", "saltos", "hop", "saltos") },
      { id: "pathMetric", label: L("Path metric", "路径度量", "Métrica de camino", "Metrik jalur", "Métrica de caminho"), unit: L("", "", "", "", "") },
      { id: "maxInterface", label: L("Maximum hop metric", "单跳度量上限", "Métrica máxima de salto", "Metrik hop maksimum", "Métrica máxima de salto"), unit: L("", "", "", "", "") },
      { id: "maxPath", label: L("Path-metric limit", "路径度量上限", "Límite de métrica de camino", "Batas metrik jalur", "Limite de métrica de caminho"), unit: L("", "", "", "", "") },
      { id: "remaining", label: L("Remaining to the path limit", "距路径上限的剩余", "Resto hasta el límite", "Sisa menuju batas jalur", "Sobra até o limite"), unit: L("", "", "", "", "") },
      { id: "pathFit", label: L("Against the path limit", "是否超过路径上限", "Frente al límite de camino", "Terhadap batas jalur", "Diante do limite de caminho"), unit: L("", "", "", "", "") }
    ],
    status: fit,
    faq: {
      en: [["Why is a narrow hop limited to 63?", "ISO 10589 stores the default metric in 6 bits, so the largest hop metric is 63."], ["Why is the narrow path limit 1023?", "ISO 10589 caps the path metric at 1023, which is 10 bits."], ["Does this compute OSPF cost?", "No. OSPF cost uses reference bandwidth divided by interface bandwidth. Use the OSPF cost calculator for that."], ["What does 16777215 mean in wide style?", "RFC 5305 reserves 16777215 as unreachable, so a usable hop stops at 16777214."]],
      zh: [["窄度量每跳为什么最多 63？", "ISO 10589 用 6 比特保存默认度量，所以单跳最大是 63。"], ["窄度量路径为什么上限是 1023？", "ISO 10589 把路径度量限制在 1023，也就是 10 比特。"], ["这里会算 OSPF 开销吗？", "不会。OSPF 开销用参考带宽除以接口带宽。那一项请用 OSPF 开销计算器。"], ["宽度量里的 16777215 是什么？", "RFC 5305 把 16777215 留作不可达，所以可用跳度量最大是 16777214。"]],
      es: [["¿Por qué un salto estrecho llega solo a 63?", "ISO 10589 guarda la métrica por defecto en 6 bits, así que el máximo es 63."], ["¿Por qué el camino estrecho llega a 1023?", "ISO 10589 limita la métrica de camino a 1023, es decir 10 bits."], ["¿Esto calcula el coste OSPF?", "No. El coste OSPF divide el ancho de referencia entre el ancho de la interfaz. Use la calculadora de coste OSPF."], ["¿Qué significa 16777215 en estilo ancho?", "RFC 5305 reserva 16777215 como inalcanzable, así que un salto útil llega a 16777214."]],
      id: [["Mengapa hop sempit paling banyak 63?", "ISO 10589 menyimpan metrik baku dalam 6 bit, jadi hop terbesar adalah 63."], ["Mengapa batas jalur sempit 1023?", "ISO 10589 membatasi metrik jalur pada 1023, yaitu 10 bit."], ["Apakah ini menghitung biaya OSPF?", "Tidak. Biaya OSPF membagi bandwidth acuan dengan bandwidth antarmuka. Gunakan kalkulator biaya OSPF."], ["Apa arti 16777215 pada gaya lebar?", "RFC 5305 mencadangkan 16777215 sebagai tidak terjangkau, jadi hop yang dapat dipakai berhenti di 16777214."]],
      "pt-br": [["Por que um salto estreito vai só até 63?", "A ISO 10589 guarda a métrica padrão em 6 bits, então o máximo é 63."], ["Por que o caminho estreito vai até 1023?", "A ISO 10589 limita a métrica de caminho a 1023, ou seja 10 bits."], ["Isto calcula o custo OSPF?", "Não. O custo OSPF divide a largura de referência pela largura da interface. Use a calculadora de custo OSPF."], ["O que significa 16777215 no estilo largo?", "A RFC 5305 reserva 16777215 como inalcançável, então um salto útil vai até 16777214."]]
    },
    errors: {
      en: { "bad-style": "Choose narrow or wide metric style.", "hop-count": "Enter 1 to 32 hop metrics.", "hop-metric": "Each hop metric must be a whole number inside the selected style limit." },
      zh: { "bad-style": "请选择窄度量或宽度量。", "hop-count": "请填写 1 到 32 个跳度量。", "hop-metric": "每个跳度量必须是所选类型上限内的整数。" },
      es: { "bad-style": "Elija métrica estrecha o ancha.", "hop-count": "Indique de 1 a 32 métricas de salto.", "hop-metric": "Cada métrica de salto debe ser un entero dentro del límite del estilo elegido." },
      id: { "bad-style": "Pilih gaya metrik sempit atau lebar.", "hop-count": "Isi 1 sampai 32 metrik hop.", "hop-metric": "Setiap metrik hop harus bilangan bulat di dalam batas gaya yang dipilih." },
      "pt-br": { "bad-style": "Escolha métrica estreita ou larga.", "hop-count": "Informe de 1 a 32 métricas de salto.", "hop-metric": "Cada métrica de salto deve ser um inteiro dentro do limite do estilo escolhido." }
    },
    sources: ["https://www.rfc-editor.org/rfc/rfc1195", "https://www.rfc-editor.org/rfc/rfc5305", "https://www.iso.org/standard/30932.html"],
    flowName: L("IS-IS path metric first, then OSPF cost if that protocol is in use", "先算 IS-IS 路径度量，若现网用 OSPF 再看开销", "Primero la métrica IS-IS y después el coste OSPF si ese protocolo está en uso", "Metrik jalur IS-IS dulu, lalu biaya OSPF jika protokol itu dipakai", "Primeiro a métrica IS-IS e depois o custo OSPF se esse protocolo estiver em uso"),
    flowDesc: L("Add the IS-IS hop metrics, then open the OSPF cost calculator when the same path is also planned with OSPF.", "先加总 IS-IS 各跳度量。同一条路径若还用 OSPF 规划，再打开 OSPF 开销计算器。", "Sume las métricas IS-IS y abra la calculadora de coste OSPF cuando el mismo camino también se planifique con OSPF.", "Jumlahkan metrik hop IS-IS, lalu buka kalkulator biaya OSPF jika jalur yang sama juga direncana dengan OSPF.", "Some as métricas IS-IS e abra a calculadora de custo OSPF quando o mesmo caminho também for planejado com OSPF."),
    stepAction: L("Add hop metrics and check the narrow or wide path limit", "加总各跳度量并核对窄度量或宽度量路径上限", "Sume las métricas de salto y compruebe el límite estrecho o ancho", "Jumlahkan metrik hop dan periksa batas jalur sempit atau lebar", "Some as métricas de salto e confira o limite estreito ou largo"),
    partnerAction: L("Compute OSPF interface cost from reference and interface bandwidth", "用参考带宽和接口带宽计算 OSPF 接口开销", "Calcule el coste OSPF a partir del ancho de referencia y de la interfaz", "Hitung biaya antarmuka OSPF dari bandwidth acuan dan antarmuka", "Calcule o custo OSPF a partir da largura de referência e da interface")
  },
  {
    id: "satellite-propagation-delay-calculator",
    order: 90,
    category: "wireless",
    domain: "wireless",
    icon: "SD",
    engine: "NEL_SatDelay",
    engineFile: "satellite-propagation-delay-calculator.js",
    primary: "oneWayMs",
    partner: "fiber-latency-calculator",
    related: ["fiber-latency-calculator", "copper-propagation-delay-calculator", "wireless-link-budget-calculator"],
    workflow: "satellite-delay-and-fiber-latency",
    intent: "calculation",
    hero: L("SATELLITE DELAY", "卫星时延", "RETARDO DE SATÉLITE", "TUNDA SATELIT", "ATRASO DE SATÉLITE"),
    name: L("Satellite Propagation Delay Calculator", "卫星传播时延计算器", "Calculadora de retardo de propagación por satélite", "Kalkulator tunda propagasi satelit", "Calculadora de atraso de propagação por satélite"),
    seo: L(
      "Satellite Propagation Delay: Slant Range and One-Way | NetEngineerLab",
      "卫星传播时延计算器：斜距与单程时延 | NetEngineerLab",
      "Retardo de satélite: distancia oblicua y retardo de ida | NetEngineerLab",
      "Tunda satelit: jarak miring dan tunda satu arah | NetEngineerLab",
      "Atraso de satélite: distância oblíqua e atraso de ida | NetEngineerLab"
    ),
    description: L(
      "Turn satellite altitude and elevation into slant range, one-way delay and round-trip delay.",
      "用卫星高度和仰角算出斜距、单程时延和往返时延。",
      "Pase la altitud y la elevación del satélite a distancia oblicua, retardo de ida y retardo de ida y vuelta.",
      "Ubah ketinggian dan elevasi satelit menjadi jarak miring, tunda satu arah, dan tunda pulang-pergi.",
      "Transforme a altitude e a elevação do satélite em distância oblíqua, atraso de ida e atraso de ida e volta."
    ),
    tags: {
      en: ["Satellite", "Slant range", "Delay"],
      zh: ["卫星", "斜距", "时延"],
      es: ["Satélite", "Distancia oblicua", "Retardo"],
      id: ["Satelit", "Jarak miring", "Tunda"],
      "pt-br": ["Satélite", "Distância oblíqua", "Atraso"]
    },
    formula: L(
      "Slant range d = sqrt(Re² sin²ε + 2 Re h + h²) − Re sinε. One-way delay = d / c. Round trip = 2 × one-way. Total RTT adds the processing delay you enter. Re = 6378.137 km, c = 299792.458 km/s.",
      "斜距 d = sqrt(Re² sin²ε + 2 Re h + h²) − Re sinε。单程时延 = d / c。往返 = 2 × 单程。总往返再加上你填的处理时延。Re = 6378.137 km，c = 299792.458 km/s。",
      "Distancia oblicua d = sqrt(Re² sen²ε + 2 Re h + h²) − Re senε. Retardo de ida = d / c. Ida y vuelta = 2 × ida. El RTT total suma el retardo de proceso. Re = 6378,137 km, c = 299792,458 km/s.",
      "Jarak miring d = sqrt(Re² sin²ε + 2 Re h + h²) − Re sinε. Tunda satu arah = d / c. Pulang-pergi = 2 × satu arah. RTT total menambah tunda proses. Re = 6378,137 km, c = 299792,458 km/s.",
      "Distância oblíqua d = sqrt(Re² sen²ε + 2 Re h + h²) − Re senε. Atraso de ida = d / c. Ida e volta = 2 × ida. O RTT total soma o atraso de processamento. Re = 6378,137 km, c = 299792,458 km/s."
    ),
    about: L(
      "A GEO satellite at 35786 km and 30° elevation has a slant range of about 38611 km and a one-way delay of about 128.8 ms. The round trip is twice that, before any modem processing. This is free-space geometry on a spherical Earth. It is not a fiber group-delay calculation.",
      "高度 35786 km、仰角 30° 的 GEO 卫星，斜距大约 38611 km，单程时延大约 128.8 ms。往返是它的两倍，尚未计入调制解调处理。这是球面地球上的自由空间几何，不是光纤群时延。",
      "Un satélite GEO a 35786 km y 30° de elevación tiene una distancia oblicua de unos 38611 km y un retardo de ida de unos 128,8 ms. La ida y vuelta es el doble, antes del proceso del módem. Es geometría en el vacío sobre una Tierra esférica, no un retardo de grupo de fibra.",
      "Satelit GEO pada 35786 km dan elevasi 30° punya jarak miring sekitar 38611 km dan tunda satu arah sekitar 128,8 ms. Pulang-pergi adalah dua kalinya, sebelum proses modem. Ini geometri ruang bebas pada Bumi sferis, bukan tunda kelompok serat.",
      "Um satélite GEO a 35786 km e 30° de elevação tem distância oblíqua de cerca de 38611 km e atraso de ida de cerca de 128,8 ms. A ida e volta é o dobro, antes do processamento do modem. É geometria no vácuo sobre uma Terra esférica, não um atraso de grupo de fibra."
    ),
    method: L(
      "The Earth radius is the WGS 84 equatorial radius. Elevation 90° puts the satellite overhead, so the slant range equals the altitude. Elevation 0° is the geometric horizon of this spherical model and is still accepted. Atmospheric refraction and a bent-pipe hop through a gateway are outside this formula.",
      "地球半径取 WGS 84 赤道半径。仰角 90° 时卫星在头顶，斜距等于高度。仰角 0° 是这个球面模型的几何地平，仍然接受。大气折射和经信关站的弯管跳不在这个公式里。",
      "El radio terrestre es el radio ecuatorial WGS 84. A 90° el satélite está en el cenit y la distancia oblicua es la altitud. 0° es el horizonte geométrico de este modelo y se acepta. La refracción y un salto por pasarela quedan fuera.",
      "Jari-jari Bumi adalah jari-jari khatulistiwa WGS 84. Elevasi 90° menempatkan satelit di atas kepala, jadi jarak miring sama dengan ketinggian. Elevasi 0° adalah horizon geometrik model ini dan tetap diterima. Refraksi atmosfer dan lompatan melalui gateway di luar rumus ini.",
      "O raio da Terra é o raio equatorial WGS 84. A 90° o satélite está no zênite e a distância oblíqua é a altitude. 0° é o horizonte geométrico deste modelo e é aceito. Refração atmosférica e um salto por gateway ficam fora desta fórmula."
    ),
    fields: [
      { id: "altitudeKm", label: L("Satellite altitude", "卫星高度", "Altitud del satélite", "Ketinggian satelit", "Altitude do satélite"), value: "35786", example: "550", step: "0.001", unit: L("km", "km", "km", "km", "km") },
      { id: "elevationDeg", label: L("Elevation angle", "仰角", "Ángulo de elevación", "Sudut elevasi", "Ângulo de elevação"), value: "30", example: "45", step: "0.01", unit: L("deg", "度", "°", "derajat", "°") },
      { id: "processingMs", label: L("Optional processing delay", "可选处理时延", "Retardo de proceso opcional", "Tunda proses opsional", "Atraso de processamento opcional"), value: "0", example: "20", step: "0.001", unit: L("ms", "ms", "ms", "ms", "ms") }
    ],
    outputs: [
      { id: "slantRangeKm", label: L("Slant range", "斜距", "Distancia oblicua", "Jarak miring", "Distância oblíqua"), unit: L("km", "km", "km", "km", "km") },
      { id: "oneWayMs", label: L("One-way propagation delay", "单程传播时延", "Retardo de propagación de ida", "Tunda propagasi satu arah", "Atraso de propagação de ida"), unit: L("ms", "ms", "ms", "ms", "ms") },
      { id: "roundTripMs", label: L("Propagation round trip", "传播往返时延", "Ida y vuelta de propagación", "Pulang-pergi propagasi", "Ida e volta de propagação"), unit: L("ms", "ms", "ms", "ms", "ms") },
      { id: "totalRttMs", label: L("Round trip plus processing", "往返加处理时延", "Ida y vuelta más proceso", "Pulang-pergi plus proses", "Ida e volta mais processamento"), unit: L("ms", "ms", "ms", "ms", "ms") }
    ],
    faq: {
      en: [["Why is GEO one-way delay near 120 ms?", "The slant range is tens of thousands of kilometres, and light needs about 3.3 µs per kilometre."], ["Does 90° elevation shorten the path?", "Yes. Overhead, the slant range equals the altitude, which is the shortest Earth-to-satellite path in this model."], ["Is this the same as fiber latency?", "No. Fiber uses a group index near 1.47. This path is free space at c."], ["Where does Doppler fit?", "Delay uses range. Doppler uses radial speed. Open the Doppler calculator after the delay budget."]],
      zh: [["GEO 单程时延为什么接近 120 ms？", "斜距有几万公里，光每公里大约需要 3.3 µs。"], ["仰角 90° 会缩短路径吗？", "会。卫星在头顶时斜距等于高度，这是本模型里最短的星地路径。"], ["这和光纤时延一样吗？", "不一样。光纤用大约 1.47 的群折射率。这里是真空中的光速。"], ["多普勒放在哪里？", "时延用距离。多普勒用径向速度。时延算完后再打开多普勒计算器。"]],
      es: [["¿Por qué el retardo GEO de ida ronda 120 ms?", "La distancia oblicua es de decenas de miles de kilómetros y la luz necesita unos 3,3 µs por kilómetro."], ["¿Una elevación de 90° acorta el camino?", "Sí. En el cenit la distancia oblicua es la altitud, el camino más corto de este modelo."], ["¿Es lo mismo que la latencia de fibra?", "No. La fibra usa un índice de grupo cercano a 1,47. Este camino es el vacío a c."], ["¿Dónde entra el Doppler?", "El retardo usa la distancia. El Doppler usa la velocidad radial. Abra esa calculadora después del retardo."]],
      id: [["Mengapa tunda satu arah GEO mendekati 120 ms?", "Jarak miring puluhan ribu kilometer, dan cahaya perlu sekitar 3,3 µs per kilometer."], ["Apakah elevasi 90° memperpendek jalur?", "Ya. Di atas kepala, jarak miring sama dengan ketinggian, jalur Bumi-satelit terpendek pada model ini."], ["Apakah ini sama dengan latensi serat?", "Tidak. Serat memakai indeks kelompok sekitar 1,47. Jalur ini ruang bebas pada c."], ["Di mana Doppler masuk?", "Tunda memakai jarak. Doppler memakai kecepatan radial. Buka kalkulator Doppler setelah anggaran tunda."]],
      "pt-br": [["Por que o atraso GEO de ida fica perto de 120 ms?", "A distância oblíqua tem dezenas de milhares de quilômetros e a luz precisa de cerca de 3,3 µs por quilômetro."], ["Elevação de 90° encurta o caminho?", "Sim. No zênite a distância oblíqua é a altitude, o caminho mais curto deste modelo."], ["Isto é o mesmo que a latência da fibra?", "Não. A fibra usa um índice de grupo perto de 1,47. Este caminho é o vácuo em c."], ["Onde entra o Doppler?", "O atraso usa a distância. O Doppler usa a velocidade radial. Abra essa calculadora depois do atraso."]]
    },
    errors: {
      en: { "altitude-range": "Altitude must be greater than 0 and at most 100000 km.", "elevation-range": "Elevation must be from 0 to 90 degrees.", "processing-range": "Processing delay must be 0 or a positive time up to 10000 ms." },
      zh: { "altitude-range": "高度要大于 0，并且不超过 100000 km。", "elevation-range": "仰角请填 0 到 90 度。", "processing-range": "处理时延从 0 起，不超过 10000 ms。" },
      es: { "altitude-range": "La altitud debe ser mayor que 0 y como máximo 100000 km.", "elevation-range": "La elevación debe estar entre 0 y 90 grados.", "processing-range": "El retardo de proceso es 0 o un tiempo positivo de hasta 10000 ms." },
      id: { "altitude-range": "Ketinggian harus lebih dari 0 dan paling banyak 100000 km.", "elevation-range": "Elevasi harus dari 0 sampai 90 derajat.", "processing-range": "Tunda proses mulai dari 0 sampai 10000 ms." },
      "pt-br": { "altitude-range": "A altitude deve ser maior que 0 e no máximo 100000 km.", "elevation-range": "A elevação deve ficar entre 0 e 90 graus.", "processing-range": "O atraso de processamento é 0 ou um tempo positivo de até 10000 ms." }
    },
    sources: ["https://www.itu.int/rec/R-REC-S.1528", "https://www.itu.int/rec/R-REC-P.618"],
    flowName: L("Satellite delay first, then a fiber hop if the path continues on fiber", "先算卫星时延，路径若继续走光纤再看光纤时延", "Primero el retardo de satélite y después el salto de fibra si el camino sigue por fibra", "Tunda satelit dulu, lalu lompatan serat jika jalur berlanjut di serat", "Primeiro o atraso de satélite e depois o salto de fibra se o caminho seguir na fibra"),
    flowDesc: L("Read the one-way and round-trip satellite delay, then open the fiber latency calculator when the gateway continues over fiber.", "先看卫星单程和往返时延。信关站之后若走光纤，再打开光纤时延计算器。", "Lea el retardo de satélite de ida y de ida y vuelta, y abra la calculadora de latencia de fibra cuando la pasarela continúe por fibra.", "Baca tunda satelit satu arah dan pulang-pergi, lalu buka kalkulator latensi serat ketika gateway berlanjut melalui serat.", "Leia o atraso de satélite de ida e de ida e volta e abra a calculadora de latência da fibra quando o gateway continuar pela fibra."),
    stepAction: L("Read slant range, one-way delay and round-trip delay", "查看斜距、单程时延和往返时延", "Lea la distancia oblicua, el retardo de ida y el de ida y vuelta", "Baca jarak miring, tunda satu arah, dan tunda pulang-pergi", "Leia a distância oblíqua, o atraso de ida e o de ida e volta"),
    partnerAction: L("Compute one-way and round-trip fiber propagation delay", "计算光纤单程和往返传播时延", "Calcule el retardo de propagación de fibra de ida y de ida y vuelta", "Hitung tunda propagasi serat satu arah dan pulang-pergi", "Calcule o atraso de propagação da fibra de ida e de ida e volta")
  }
];
