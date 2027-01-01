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
  id: "5g-nr-link-budget-coverage-calculator",
  order: 105,
  category: "wireless",
  domain: "wireless",
  icon: "LB",
  engine: "NEL_NrLinkBudget",
  primary: "radiusKm",
  partner: "wireless-link-budget-calculator",
  related: ["wireless-link-budget-calculator", "5g-nr-throughput-calculator", "rf-fresnel-zone-fspl-calculator"],
  workflow: "nr-coverage-and-link-budget",
  hero: L("5G NR COVERAGE", "5G NR 覆盖", "COBERTURA 5G NR", "CAKUPAN 5G NR", "COBERTURA 5G NR"),
  name: L("5G NR Link Budget Coverage Calculator", "5G NR 链路预算与覆盖半径计算器", "Calculadora de presupuesto y cobertura 5G NR", "Kalkulator anggaran tautan dan cakupan 5G NR", "Calculadora de orçamento e cobertura 5G NR"),
  seo: L(
    "5G NR Link Budget Coverage Calculator | NetEngineerLab",
    "5G NR 链路预算与覆盖半径计算器 | NetEngineerLab",
    "Calculadora de cobertura y MAPL 5G NR | NetEngineerLab",
    "Kalkulator cakupan 5G NR | NetEngineerLab",
    "Calculadora de cobertura e MAPL 5G NR | NetEngineerLab"
  ),
  description: L(
    "Compute downlink and uplink MAPL, the limiting direction, and a 3GPP TR 38.901 cell radius for UMa, UMi or RMa.",
    "计算上下行最大允许路径损耗 MAPL、受限方向，以及 3GPP TR 38.901 下 UMa、UMi 或 RMa 的小区半径。",
    "Calcule el MAPL de bajada y subida, el sentido limitante y un radio de celda 3GPP TR 38.901 para UMa, UMi o RMa.",
    "Hitung MAPL unduh dan unggah, arah pembatas, dan radius sel 3GPP TR 38.901 untuk UMa, UMi, atau RMa.",
    "Calcule o MAPL de descida e subida, o sentido limitante e um raio de célula 3GPP TR 38.901 para UMa, UMi ou RMa."
  ),
  tags: {
    en: ["5G NR", "MAPL", "TR 38.901", "Coverage"],
    zh: ["5G NR", "MAPL", "TR 38.901", "覆盖半径"],
    es: ["5G NR", "MAPL", "TR 38.901", "Cobertura"],
    id: ["5G NR", "MAPL", "TR 38.901", "Cakupan"],
    "pt-br": ["5G NR", "MAPL", "TR 38.901", "Cobertura"]
  },
  formula: L(
    "MAPL = TX power + TX gain + RX gain − cable loss − extra margins − (noise + NF + SINR). Radius is the distance where TR 38.901 path loss equals the smaller MAPL.",
    "MAPL = 发射功率 + 发射增益 + 接收增益 − 馈线损耗 − 附加余量 −（噪声 + 噪声系数 + SINR）。半径取 TR 38.901 路径损耗等于较小 MAPL 的距离。",
    "MAPL = potencia TX + ganancia TX + ganancia RX − pérdida de cable − márgenes extra − (ruido + NF + SINR). El radio es la distancia donde la pérdida TR 38.901 iguala el MAPL menor.",
    "MAPL = daya TX + penguatan TX + penguatan RX − rugi kabel − margin tambahan − (derau + NF + SINR). Radius adalah jarak saat rugi lintasan TR 38.901 sama dengan MAPL yang lebih kecil.",
    "MAPL = potência TX + ganho TX + ganho RX − perda de cabo − margens extras − (ruído + NF + SINR). O raio é a distância em que a perda TR 38.901 iguala o MAPL menor."
  ),
  about: L(
    "A 3.5 GHz UMa NLOS site with 46 dBm gNB power, 18 dBi array gain and 100 MHz is usually uplink-limited. The default numbers give a MAPL near 116.5 dB and a short NLOS radius because the 100 MHz noise floor is high. This is a planning inversion of TR 38.901. It is not a drive-test contour.",
    "3.5 GHz、UMa 非视距、基站 46 dBm、阵列增益 18 dBi、带宽 100 MHz 时，通常是上行受限。默认参数下 MAPL 约 116.5 dB，非视距半径偏短，因为 100 MHz 噪声底较高。本页是对 TR 38.901 的规划反推，不是路测覆盖图。",
    "Un emplazamiento UMa NLOS a 3,5 GHz con 46 dBm en el gNB, 18 dBi de array y 100 MHz suele quedar limitado en subida. Los valores por defecto dan un MAPL cercano a 116,5 dB y un radio NLOS corto porque el suelo de ruido a 100 MHz es alto. Es una inversión de planificación de TR 38.901, no un contorno de drive test.",
    "Situs UMa NLOS 3,5 GHz dengan daya gNB 46 dBm, penguatan array 18 dBi, dan 100 MHz biasanya terbatas unggah. Angka bawaan memberi MAPL sekitar 116,5 dB dan radius NLOS pendek karena lantai derau 100 MHz tinggi. Ini inversi perencanaan TR 38.901, bukan kontur uji jalan.",
    "Um sítio UMa NLOS a 3,5 GHz com 46 dBm no gNB, 18 dBi de arranjo e 100 MHz costuma ficar limitado na subida. Os valores padrão dão um MAPL perto de 116,5 dB e um raio NLOS curto porque o piso de ruído a 100 MHz é alto. É uma inversão de planejamento da TR 38.901, não um contorno de drive test."
  ),
  method: L(
    "Thermal noise is −174 dBm/Hz plus 10 log10 of the bandwidth in hertz. Downlink MAPL uses gNB TX power, gNB gain, UE gain, cable loss, body, penetration, foliage, shadow and implementation margins, UE noise figure and target SINR. Uplink MAPL uses UE TX power and gNB noise figure. The smaller MAPL sets the radius. Path loss uses TR 38.901 Table 7.4.1-1 for UMa, UMi or RMa, LOS or NLOS. The page searches the distance where that path loss equals the limiting MAPL. Area is π times radius squared. Warn appears when downlink and uplink MAPL differ by more than 8 dB. Fail appears when the radius is under 50 m.",
    "热噪声为 −174 dBm/Hz 加上带宽赫兹数的 10 log10。下行 MAPL 计入基站发射功率、基站增益、终端增益、馈线损耗、人体、穿透、植被、阴影和实现余量、终端噪声系数和目标 SINR。上行 MAPL 计入终端发射功率和基站噪声系数。较小的 MAPL 决定半径。路径损耗采用 TR 38.901 表 7.4.1-1 的 UMa、UMi 或 RMa，以及视距或非视距。页面搜索该路径损耗等于受限 MAPL 的距离。面积为 π 乘半径平方。上下行 MAPL 相差超过 8 dB 时告警，半径小于 50 m 时失败。",
    "El ruido térmico es −174 dBm/Hz más 10 log10 del ancho en hercios. El MAPL de bajada usa potencia y ganancia del gNB, ganancia del UE, pérdida de cable, cuerpo, penetración, follaje, sombra e implementación, figura de ruido del UE y SINR objetivo. El MAPL de subida usa la potencia del UE y la figura de ruido del gNB. El MAPL menor fija el radio. La pérdida usa la tabla 7.4.1-1 de TR 38.901 para UMa, UMi o RMa, LOS o NLOS. La página busca la distancia donde esa pérdida iguala el MAPL limitante. El área es π por el radio al cuadrado. Hay aviso si los MAPL difieren más de 8 dB. Hay fallo si el radio baja de 50 m.",
    "Derau termal adalah −174 dBm/Hz ditambah 10 log10 lebar pita dalam hertz. MAPL unduh memakai daya dan penguatan gNB, penguatan UE, rugi kabel, tubuh, penetrasi, daun, bayangan, dan implementasi, angka derau UE, serta SINR target. MAPL unggah memakai daya TX UE dan angka derau gNB. MAPL yang lebih kecil menentukan radius. Rugi lintasan memakai tabel 7.4.1-1 TR 38.901 untuk UMa, UMi, atau RMa, LOS atau NLOS. Halaman mencari jarak saat rugi itu sama dengan MAPL pembatas. Luas adalah π kali radius kuadrat. Peringatan muncul jika MAPL berbeda lebih dari 8 dB. Gagal jika radius di bawah 50 m.",
    "O ruído térmico é −174 dBm/Hz mais 10 log10 da largura em hertz. O MAPL de descida usa potência e ganho do gNB, ganho do UE, perda de cabo, corpo, penetração, folhagem, sombra e implementação, figura de ruído do UE e SINR alvo. O MAPL de subida usa a potência do UE e a figura de ruído do gNB. O MAPL menor define o raio. A perda usa a tabela 7.4.1-1 da TR 38.901 para UMa, UMi ou RMa, LOS ou NLOS. A página busca a distância em que essa perda iguala o MAPL limitante. A área é π vezes o raio ao quadrado. Há alerta se os MAPL diferem em mais de 8 dB. Há falha se o raio fica abaixo de 50 m."
  ),
  fields: [
    { id: "bandMhz", select: true, label: L("Frequency band", "频段", "Banda", "Pita frekuensi", "Faixa"), value: "3500", example: "3500", options: [opt("700", "700 MHz", "700 MHz", "700 MHz", "700 MHz", "700 MHz"), opt("2600", "2.6 GHz", "2.6 GHz", "2,6 GHz", "2,6 GHz", "2,6 GHz"), opt("3500", "3.5 GHz", "3.5 GHz", "3,5 GHz", "3,5 GHz", "3,5 GHz"), opt("28000", "28 GHz", "28 GHz", "28 GHz", "28 GHz", "28 GHz")] },
    { id: "environment", select: true, label: L("Propagation environment", "传播环境", "Entorno de propagación", "Lingkungan rambat", "Ambiente de propagação"), value: "uma", example: "uma", options: [opt("uma", "UMa", "UMa 城区宏站", "UMa", "UMa", "UMa"), opt("umi", "UMi", "UMi 城区微站", "UMi", "UMi", "UMi"), opt("rma", "RMa", "RMa 农村宏站", "RMa", "RMa", "RMa")] },
    { id: "los", select: true, label: L("LOS or NLOS", "视距或非视距", "LOS o NLOS", "LOS atau NLOS", "LOS ou NLOS"), value: "nlos", example: "los", options: [opt("nlos", "NLOS", "非视距 NLOS", "NLOS", "NLOS", "NLOS"), opt("los", "LOS", "视距 LOS", "LOS", "LOS", "LOS")] },
    { id: "gnbTxDbm", label: L("gNB TX power", "基站发射功率", "Potencia TX del gNB", "Daya TX gNB", "Potência TX do gNB"), value: "46", example: "49", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "gnbGainDbi", label: L("gNB antenna gain", "基站天线增益", "Ganancia de antena del gNB", "Penguatan antena gNB", "Ganho da antena do gNB"), value: "18", example: "24", unit: L("dBi", "dBi", "dBi", "dBi", "dBi") },
    { id: "ueTxDbm", label: L("UE TX power", "终端发射功率", "Potencia TX del UE", "Daya TX UE", "Potência TX do UE"), value: "23", example: "23", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "ueGainDbi", label: L("UE antenna gain", "终端天线增益", "Ganancia de antena del UE", "Penguatan antena UE", "Ganho da antena do UE"), value: "0", example: "0", unit: L("dBi", "dBi", "dBi", "dBi", "dBi") },
    { id: "cableLossDb", label: L("Cable or feeder loss", "馈线损耗", "Pérdida de cable", "Rugi kabel", "Perda de cabo"), value: "2", example: "1", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "bodyLossDb", label: L("Body loss", "人体损耗", "Pérdida corporal", "Rugi tubuh", "Perda corporal"), value: "3", example: "3", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "penLossDb", label: L("Penetration loss", "穿透损耗", "Pérdida de penetración", "Rugi penetrasi", "Perda de penetração"), value: "0", example: "20", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "foliageLossDb", label: L("Foliage loss", "植被损耗", "Pérdida por follaje", "Rugi daun", "Perda por folhagem"), value: "0", example: "0", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "shadowMarginDb", label: L("Shadow-fading margin", "阴影衰落余量", "Margen de sombra", "Margin fading bayangan", "Margem de sombreamento"), value: "8", example: "8", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "gnbNfDb", label: L("gNB noise figure", "基站噪声系数", "Figura de ruido del gNB", "Angka derau gNB", "Figura de ruído do gNB"), value: "3.5", example: "3.5", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "ueNfDb", label: L("UE noise figure", "终端噪声系数", "Figura de ruido del UE", "Angka derau UE", "Figura de ruído do UE"), value: "7", example: "7", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "bandwidthMhz", label: L("Channel bandwidth", "信道带宽", "Ancho de canal", "Lebar kanal", "Largura do canal"), value: "100", example: "100", unit: L("MHz", "MHz", "MHz", "MHz", "MHz") },
    { id: "sinrDb", label: L("Target SINR", "目标 SINR", "SINR objetivo", "SINR target", "SINR alvo"), value: "0", example: "5", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "implMarginDb", label: L("Implementation margin", "实现余量", "Margen de implementación", "Margin implementasi", "Margem de implementação"), value: "2", example: "2", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "hBsM", label: L("gNB antenna height", "基站天线高度", "Altura de antena del gNB", "Tinggi antena gNB", "Altura da antena do gNB"), value: "25", example: "25", unit: L("m", "m", "m", "m", "m") },
    { id: "hUtM", label: L("UE height", "终端高度", "Altura del UE", "Tinggi UE", "Altura do UE"), value: "1.5", example: "1.5", unit: L("m", "m", "m", "m", "m") }
  ],
  outputs: [
    { id: "maplDl", label: L("Downlink MAPL", "下行 MAPL", "MAPL de bajada", "MAPL unduh", "MAPL de descida"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "maplUl", label: L("Uplink MAPL", "上行 MAPL", "MAPL de subida", "MAPL unggah", "MAPL de subida"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "mapl", label: L("Limiting MAPL", "受限 MAPL", "MAPL limitante", "MAPL pembatas", "MAPL limitante"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "radiusKm", label: L("Cell radius", "小区半径", "Radio de celda", "Radius sel", "Raio da célula"), unit: L("km", "km", "km", "km", "km") },
    { id: "areaKm2", label: L("Site coverage area", "单站覆盖面积", "Área de cobertura", "Luas cakupan situs", "Área de cobertura"), unit: L("km²", "km²", "km²", "km²", "km²") },
    { id: "bottleneck", label: L("Limiting direction", "受限方向", "Sentido limitante", "Arah pembatas", "Sentido limitante"), unit: L("", "", "", "", "") },
    { id: "verdict", label: L("Sanity status", "核对状态", "Estado de revisión", "Status pemeriksaan", "Estado da conferência"), unit: L("", "", "", "", "") }
  ],
  faq: {
    en: [["Why is the default radius short?", "100 MHz raises the noise floor, and NLOS UMa path loss grows quickly. Narrow the bandwidth or raise the SINR target only after you know the edge service."], ["Does indoor penetration shrink the cell?", "Yes. Penetration loss is subtracted from MAPL, so the inverted radius gets smaller."], ["Is LOS always larger than NLOS?", "For the same MAPL, LOS path loss is lower, so the inverted radius is larger."], ["Does this replace a microwave link budget?", "No. After the cell radius, open the wireless link budget calculator for a point-to-point hop."]],
    zh: [["为什么默认半径偏短？", "100 MHz 会抬高噪声底，UMa 非视距路径损耗增长也快。先明确边缘业务，再决定是否收窄带宽或提高 SINR。"], ["室内穿透会缩小小区吗？", "会。穿透损耗从 MAPL 中扣除，反推半径随之变小。"], ["视距半径一定大于非视距吗？", "同一 MAPL 下，视距路径损耗更低，反推半径更大。"], ["这能替代微波链路预算吗？", "不能。得到小区半径后，点对点跳距请打开无线链路预算计算器。"]],
    es: [["¿Por qué el radio por defecto es corto?", "100 MHz sube el suelo de ruido y la pérdida UMa NLOS crece rápido. Estreche el ancho o suba el SINR solo cuando conozca el servicio de borde."], ["¿La penetración interior reduce la celda?", "Sí. La pérdida de penetración se resta del MAPL, así que el radio invertido baja."], ["¿LOS es siempre mayor que NLOS?", "Con el mismo MAPL, la pérdida LOS es menor, así que el radio invertido es mayor."], ["¿Esto sustituye un presupuesto de microondas?", "No. Después del radio de celda, abra la calculadora de presupuesto de enlace inalámbrico para un vano punto a punto."]],
    id: [["Mengapa radius bawaan pendek?", "100 MHz menaikkan lantai derau, dan rugi UMa NLOS naik cepat. Persempit lebar pita atau naikkan SINR hanya setelah layanan tepi diketahui."], ["Apakah penetrasi dalam ruang mengecilkan sel?", "Ya. Rugi penetrasi dikurangkan dari MAPL, jadi radius hasil inversi mengecil."], ["Apakah LOS selalu lebih besar dari NLOS?", "Pada MAPL yang sama, rugi LOS lebih rendah, jadi radius hasil inversi lebih besar."], ["Apakah ini mengganti anggaran tautan gelombang mikro?", "Tidak. Setelah radius sel, buka kalkulator anggaran tautan nirkabel untuk hop titik ke titik."]],
    "pt-br": [["Por que o raio padrão é curto?", "100 MHz eleva o piso de ruído e a perda UMa NLOS cresce rápido. Estreite a largura ou suba o SINR só depois de conhecer o serviço de borda."], ["A penetração interna reduz a célula?", "Sim. A perda de penetração é subtraída do MAPL, então o raio invertido diminui."], ["LOS é sempre maior que NLOS?", "Com o mesmo MAPL, a perda LOS é menor, então o raio invertido é maior."], ["Isto substitui um orçamento de micro-ondas?", "Não. Depois do raio da célula, abra a calculadora de orçamento de enlace sem fio para um salto ponto a ponto."]]
  },
  errors: {
    en: { "bad-band": "Choose 700 MHz, 2.6 GHz, 3.5 GHz or 28 GHz.", "bad-env": "Choose UMa, UMi or RMa.", "rma-freq": "RMa is defined up to 30 GHz.", "bad-los": "Choose LOS or NLOS.", "tx-range": "gNB TX power must be from -10 dBm to 60 dBm.", "gain-range": "Antenna gain is outside the allowed range.", "ue-tx-range": "UE TX power must be from 0 dBm to 33 dBm.", "loss-range": "A loss or margin is outside the allowed range.", "nf-range": "Noise figure must be from 1 dB to 15 dB.", "bw-range": "Bandwidth must be from 5 MHz to 400 MHz.", "sinr-range": "Target SINR must be from -10 dB to 40 dB.", "height-range": "Antenna height is outside the TR 38.901 range." },
    zh: { "bad-band": "请选择 700 MHz、2.6 GHz、3.5 GHz 或 28 GHz。", "bad-env": "请选择 UMa、UMi 或 RMa。", "rma-freq": "RMa 适用于最高 30 GHz。", "bad-los": "请选择视距或非视距。", "tx-range": "基站发射功率须在 -10 dBm 到 60 dBm。", "gain-range": "天线增益超出允许范围。", "ue-tx-range": "终端发射功率须在 0 dBm 到 33 dBm。", "loss-range": "某项损耗或余量超出允许范围。", "nf-range": "噪声系数须在 1 dB 到 15 dB。", "bw-range": "带宽须在 5 MHz 到 400 MHz。", "sinr-range": "目标 SINR 须在 -10 dB 到 40 dB。", "height-range": "天线高度超出 TR 38.901 范围。" },
    es: { "bad-band": "Elija 700 MHz, 2,6 GHz, 3,5 GHz o 28 GHz.", "bad-env": "Elija UMa, UMi o RMa.", "rma-freq": "RMa está definido hasta 30 GHz.", "bad-los": "Elija LOS o NLOS.", "tx-range": "La potencia TX del gNB debe estar entre -10 dBm y 60 dBm.", "gain-range": "La ganancia de antena está fuera de rango.", "ue-tx-range": "La potencia TX del UE debe estar entre 0 dBm y 33 dBm.", "loss-range": "Una pérdida o margen está fuera de rango.", "nf-range": "La figura de ruido debe estar entre 1 dB y 15 dB.", "bw-range": "El ancho debe estar entre 5 MHz y 400 MHz.", "sinr-range": "El SINR objetivo debe estar entre -10 dB y 40 dB.", "height-range": "La altura de antena está fuera del rango TR 38.901." },
    id: { "bad-band": "Pilih 700 MHz, 2,6 GHz, 3,5 GHz, atau 28 GHz.", "bad-env": "Pilih UMa, UMi, atau RMa.", "rma-freq": "RMa didefinisikan sampai 30 GHz.", "bad-los": "Pilih LOS atau NLOS.", "tx-range": "Daya TX gNB harus dari -10 dBm sampai 60 dBm.", "gain-range": "Penguatan antena di luar rentang.", "ue-tx-range": "Daya TX UE harus dari 0 dBm sampai 33 dBm.", "loss-range": "Suatu rugi atau margin di luar rentang.", "nf-range": "Angka derau harus dari 1 dB sampai 15 dB.", "bw-range": "Lebar pita harus dari 5 MHz sampai 400 MHz.", "sinr-range": "SINR target harus dari -10 dB sampai 40 dB.", "height-range": "Tinggi antena di luar rentang TR 38.901." },
    "pt-br": { "bad-band": "Escolha 700 MHz, 2,6 GHz, 3,5 GHz ou 28 GHz.", "bad-env": "Escolha UMa, UMi ou RMa.", "rma-freq": "RMa é definido até 30 GHz.", "bad-los": "Escolha LOS ou NLOS.", "tx-range": "A potência TX do gNB deve ficar entre -10 dBm e 60 dBm.", "gain-range": "O ganho da antena está fora da faixa.", "ue-tx-range": "A potência TX do UE deve ficar entre 0 dBm e 33 dBm.", "loss-range": "Uma perda ou margem está fora da faixa.", "nf-range": "A figura de ruído deve ficar entre 1 dB e 15 dB.", "bw-range": "A largura deve ficar entre 5 MHz e 400 MHz.", "sinr-range": "O SINR alvo deve ficar entre -10 dB e 40 dB.", "height-range": "A altura da antena está fora da faixa da TR 38.901." }
  },
  sources: [
    "https://www.3gpp.org/ftp/Specs/archive/38_series/38.901/",
    "https://www.3gpp.org/ftp/Specs/archive/38_series/38.101-1/",
    "https://www.itu.int/rec/R-REC-P.525/"
  ],
  flowName: L("Size the NR cell, then a point-to-point hop", "先估算 NR 小区，再核算点对点跳距", "Dimensione la celda NR y después un vano punto a punto", "Ukur sel NR, lalu hop titik ke titik", "Dimensione a célula NR e depois um salto ponto a ponto"),
  flowDesc: L("Invert MAPL into a cell radius, then check a microwave or wireless hop.", "把 MAPL 反推成小区半径，再核对微波或无线跳距。", "Invierta el MAPL en un radio de celda y revise un vano de microondas o radio.", "Balikkan MAPL menjadi radius sel, lalu periksa hop gelombang mikro atau nirkabel.", "Inverta o MAPL num raio de célula e confira um salto de micro-ondas ou rádio."),
  stepAction: L("Read MAPL, the limiting direction and the cell radius", "查看 MAPL、受限方向和小区半径", "Lea el MAPL, el sentido limitante y el radio", "Baca MAPL, arah pembatas, dan radius sel", "Leia o MAPL, o sentido limitante e o raio"),
  partnerAction: L("Check EIRP, FSPL and fade margin on a hop", "核对一跳的 EIRP、FSPL 和衰落余量", "Revise EIRP, FSPL y margen de desvanecimiento", "Periksa EIRP, FSPL, dan margin fading pada satu hop", "Confira EIRP, FSPL e margem de desvanecimento"),
  status: STATUS,
  breakdown: L("Calculation breakdown", "计算明细", "Desglose del cálculo", "Rincian perhitungan", "Detalhamento do cálculo"),
  cross: [
    { id: "wireless-link-budget-calculator", label: L("Open the wireless link budget calculator", "打开无线链路预算计算器", "Abrir la calculadora de presupuesto de enlace inalámbrico", "Buka kalkulator anggaran tautan nirkabel", "Abrir a calculadora de orçamento de enlace sem fio") },
    { id: "5g-nr-throughput-calculator", label: L("Open the 5G NR peak throughput calculator", "打开 5G NR 峰值吞吐计算器", "Abrir la calculadora de caudal pico 5G NR", "Buka kalkulator throughput puncak 5G NR", "Abrir a calculadora de vazão de pico 5G NR") }
  ]
};
