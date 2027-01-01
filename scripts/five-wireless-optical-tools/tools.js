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

module.exports = [
  {
    id: "5g-nr-throughput-calculator",
    order: 104,
    category: "wireless",
    domain: "wireless",
    icon: "NR",
    engine: "NEL_NrThroughput",
    primary: "peakDlMbps",
    partner: "ran-fronthaul-bandwidth-calculator",
    related: ["ran-fronthaul-bandwidth-calculator", "shannon-capacity-calculator", "wireless-link-budget-calculator"],
    workflow: "nr-throughput-and-fronthaul",
    hero: L("5G NR PEAK RATE", "5G NR 峰值速率", "TASA PICO 5G NR", "LAJU PUNCAK 5G NR", "TAXA DE PICO 5G NR"),
    name: L("5G NR Peak Throughput Calculator", "5G NR 峰值吞吐计算器", "Calculadora de caudal pico 5G NR", "Kalkulator throughput puncak 5G NR", "Calculadora de vazão de pico 5G NR"),
    seo: L(
      "5G NR Peak Throughput Calculator | NetEngineerLab",
      "5G NR 峰值吞吐计算器 | NetEngineerLab",
      "Calculadora de caudal pico 5G NR | NetEngineerLab",
      "Kalkulator throughput puncak 5G NR | NetEngineerLab",
      "Calculadora de vazão de pico 5G NR | NetEngineerLab"
    ),
    description: L(
      "Estimate 3GPP TS 38.306 peak downlink and uplink rates from bandwidth, SCS, MIMO layers, modulation and carrier aggregation.",
      "按带宽、子载波间隔 SCS、MIMO 层数、调制和载波聚合，估算 3GPP TS 38.306 的上下行峰值速率。",
      "Estime las tasas pico de bajada y subida de 3GPP TS 38.306 a partir del ancho de banda, SCS, capas MIMO, modulación y agregación de portadoras.",
      "Perkirakan laju puncak unduh dan unggah 3GPP TS 38.306 dari lebar pita, SCS, lapisan MIMO, modulasi, dan agregasi pembawa.",
      "Estime as taxas de pico de descida e subida da 3GPP TS 38.306 a partir da largura de banda, SCS, camadas MIMO, modulação e agregação de portadoras."
    ),
    tags: {
      en: ["5G NR", "TS 38.306", "Peak rate", "PRB"],
      zh: ["5G NR", "TS 38.306", "峰值速率", "PRB"],
      es: ["5G NR", "TS 38.306", "Tasa pico", "PRB"],
      id: ["5G NR", "TS 38.306", "Laju puncak", "PRB"],
      "pt-br": ["5G NR", "TS 38.306", "Taxa de pico", "PRB"]
    },
    formula: L(
      "Peak Mbps = 10^-6 × layers × Qm × f × Rmax × (NPRB × 12 / Ts) × (1 − OH) × CA. Rmax = 948/1024. Ts = 10^-3 / (14 × 2^μ).",
      "峰值 Mbps = 10^-6 × 层数 × Qm × f × Rmax × (NPRB × 12 / Ts) × (1 − OH) × 载波数。Rmax = 948/1024。Ts = 10^-3 / (14 × 2^μ)。",
      "Pico Mbps = 10^-6 × capas × Qm × f × Rmax × (NPRB × 12 / Ts) × (1 − OH) × CA. Rmax = 948/1024. Ts = 10^-3 / (14 × 2^μ).",
      "Puncak Mbps = 10^-6 × lapisan × Qm × f × Rmax × (NPRB × 12 / Ts) × (1 − OH) × CA. Rmax = 948/1024. Ts = 10^-3 / (14 × 2^μ).",
      "Pico Mbps = 10^-6 × camadas × Qm × f × Rmax × (NPRB × 12 / Ts) × (1 − OH) × CA. Rmax = 948/1024. Ts = 10^-3 / (14 × 2^μ)."
    ),
    about: L(
      "FR1, 100 MHz, 30 kHz SCS, 273 PRB, 4 layers and 256QAM give about 2337 Mbps of theoretical downlink peak before TDD sharing. The page follows 3GPP TS 38.306 clause 4.1.2. It does not measure a live cell or apply scheduler efficiency.",
      "FR1、100 MHz、30 kHz SCS、273 个 PRB、4 层、256QAM 时，理论下行峰值约 2337 Mbps，尚未按 TDD 时隙比例折算。本页按 3GPP TS 38.306 第 4.1.2 节计算，不测现网小区，也不计入调度效率。",
      "FR1, 100 MHz, SCS de 30 kHz, 273 PRB, 4 capas y 256QAM dan unos 2337 Mbps de pico teórico de bajada antes del reparto TDD. La página sigue 3GPP TS 38.306, cláusula 4.1.2. No mide una celda en servicio ni aplica eficiencia del planificador.",
      "FR1, 100 MHz, SCS 30 kHz, 273 PRB, 4 lapisan, dan 256QAM memberi sekitar 2337 Mbps puncak unduh teoretis sebelum pembagian TDD. Halaman ini mengikuti 3GPP TS 38.306 klausul 4.1.2. Ini tidak mengukur sel yang sedang berjalan dan tidak memakai efisiensi penjadwal.",
      "FR1, 100 MHz, SCS de 30 kHz, 273 PRB, 4 camadas e 256QAM dão cerca de 2337 Mbps de pico teórico de descida antes da partilha TDD. A página segue a 3GPP TS 38.306, cláusula 4.1.2. Não mede uma célula em serviço nem aplica eficiência do escalonador."
    ),
    method: L(
      "NPRB comes from the 3GPP TS 38.101 transmission-bandwidth tables for the chosen frequency range, SCS and channel bandwidth. Qm is 2, 4, 6 or 8 for QPSK, 16QAM, 64QAM or 256QAM. Default overhead is 0.14/0.08 on FR1 and 0.18/0.10 on FR2. TDD multiplies the peak by the downlink or uplink slot share. FDD keeps the full peak on each direction. A Warn appears for 8 layers with 256QAM at 100 MHz or wider, or for more than 8 aggregated carriers.",
      "NPRB 取自 3GPP TS 38.101 在所选频段范围、SCS 和信道带宽下的传输带宽表。QPSK、16QAM、64QAM、256QAM 对应的 Qm 分别是 2、4、6、8。默认开销 FR1 为 0.14/0.08，FR2 为 0.18/0.10。TDD 把峰值乘以下行或上行时隙占比，FDD 两个方向都保留完整峰值。8 层、256QAM 且带宽不低于 100 MHz，或聚合载波超过 8 个时给出告警。",
      "NPRB sale de las tablas de ancho de transmisión de 3GPP TS 38.101 para el rango, el SCS y el ancho de canal. Qm es 2, 4, 6 u 8 para QPSK, 16QAM, 64QAM o 256QAM. La sobrecarga por defecto es 0,14/0,08 en FR1 y 0,18/0,10 en FR2. TDD multiplica el pico por la parte de ranuras de bajada o subida. FDD conserva el pico completo en cada sentido. Aparece un aviso con 8 capas, 256QAM y 100 MHz o más, o con más de 8 portadoras agregadas.",
      "NPRB diambil dari tabel lebar pita transmisi 3GPP TS 38.101 untuk rentang frekuensi, SCS, dan lebar kanal. Qm adalah 2, 4, 6, atau 8 untuk QPSK, 16QAM, 64QAM, atau 256QAM. Overhead bawaan 0,14/0,08 di FR1 dan 0,18/0,10 di FR2. TDD mengalikan puncak dengan porsi slot unduh atau unggah. FDD menjaga puncak penuh di tiap arah. Peringatan muncul untuk 8 lapisan dengan 256QAM pada 100 MHz atau lebih, atau lebih dari 8 pembawa teragregasi.",
      "NPRB vem das tabelas de largura de transmissão da 3GPP TS 38.101 para a faixa, o SCS e a largura do canal. Qm é 2, 4, 6 ou 8 para QPSK, 16QAM, 64QAM ou 256QAM. A sobrecarga padrão é 0,14/0,08 em FR1 e 0,18/0,10 em FR2. O TDD multiplica o pico pela fatia de slots de descida ou subida. O FDD mantém o pico completo em cada sentido. Um alerta aparece com 8 camadas, 256QAM e 100 MHz ou mais, ou com mais de 8 portadoras agregadas."
    ),
    fields: [
      { id: "fr", select: true, label: L("Frequency range", "频率范围", "Rango de frecuencia", "Rentang frekuensi", "Faixa de frequência"), value: "FR1", example: "FR1", options: [opt("FR1", "FR1", "FR1", "FR1", "FR1", "FR1"), opt("FR2", "FR2", "FR2", "FR2", "FR2", "FR2")] },
      { id: "bandwidthMhz", label: L("Channel bandwidth", "信道带宽", "Ancho de canal", "Lebar kanal", "Largura do canal"), value: "100", example: "100", unit: L("MHz", "MHz", "MHz", "MHz", "MHz") },
      { id: "scsKhz", select: true, label: L("Subcarrier spacing", "子载波间隔 SCS", "Separación de subportadora", "Jarak subpembawa SCS", "Espaçamento de subportadora"), value: "30", example: "30", options: [opt("15", "15 kHz", "15 kHz", "15 kHz", "15 kHz", "15 kHz"), opt("30", "30 kHz", "30 kHz", "30 kHz", "30 kHz", "30 kHz"), opt("60", "60 kHz", "60 kHz", "60 kHz", "60 kHz", "60 kHz"), opt("120", "120 kHz", "120 kHz", "120 kHz", "120 kHz", "120 kHz")] },
      { id: "layers", label: L("MIMO layers", "MIMO 层数", "Capas MIMO", "Lapisan MIMO", "Camadas MIMO"), value: "4", example: "4" },
      { id: "modulation", select: true, label: L("Modulation", "调制方式", "Modulación", "Modulasi", "Modulação"), value: "256qam", example: "256qam", options: [opt("qpsk", "QPSK", "QPSK", "QPSK", "QPSK", "QPSK"), opt("16qam", "16QAM", "16QAM", "16QAM", "16QAM", "16QAM"), opt("64qam", "64QAM", "64QAM", "64QAM", "64QAM", "64QAM"), opt("256qam", "256QAM", "256QAM", "256QAM", "256QAM", "256QAM")] },
      { id: "scaling", select: true, label: L("Scaling factor", "缩放因子", "Factor de escala", "Faktor skala", "Fator de escala"), value: "1", example: "1", options: [opt("1", "1.0", "1.0", "1.0", "1.0", "1.0"), opt("0.8", "0.8", "0.8", "0.8", "0.8", "0.8"), opt("0.75", "0.75", "0.75", "0.75", "0.75", "0.75"), opt("0.4", "0.4", "0.4", "0.4", "0.4", "0.4")] },
      { id: "duplex", select: true, label: L("Duplex", "双工方式", "Dúplex", "Dupleks", "Duplex"), value: "tdd", example: "tdd", options: [opt("tdd", "TDD", "TDD", "TDD", "TDD", "TDD"), opt("fdd", "FDD", "FDD", "FDD", "FDD", "FDD")] },
      { id: "tddDlPercent", modes: "tdd", label: L("TDD downlink share", "TDD 下行占比", "Parte de bajada TDD", "Porsi unduh TDD", "Fatia de descida TDD"), value: "70", example: "80", unit: L("%", "%", "%", "%", "%") },
      { id: "caCount", label: L("Aggregated carriers", "聚合载波数", "Portadoras agregadas", "Pembawa teragregasi", "Portadoras agregadas"), value: "1", example: "2" },
      { id: "ohDl", label: L("Downlink overhead OH", "下行控制开销 OH", "Sobrecarga OH de bajada", "Overhead OH unduh", "Sobrecarga OH de descida"), value: "", example: "0.14" },
      { id: "ohUl", label: L("Uplink overhead OH", "上行控制开销 OH", "Sobrecarga OH de subida", "Overhead OH unggah", "Sobrecarga OH de subida"), value: "", example: "0.08" }
    ],
    outputs: [
      { id: "nPrb", label: L("PRB count NPRB", "PRB 数量 NPRB", "Número de PRB", "Jumlah PRB", "Quantidade de PRB"), unit: L("", "", "", "", "") },
      { id: "peakDlMbps", label: L("Peak downlink", "下行峰值", "Pico de bajada", "Puncak unduh", "Pico de descida"), unit: L("Mbps", "Mbps", "Mbps", "Mbps", "Mbps") },
      { id: "peakUlMbps", label: L("Peak uplink", "上行峰值", "Pico de subida", "Puncak unggah", "Pico de subida"), unit: L("Mbps", "Mbps", "Mbps", "Mbps", "Mbps") },
      { id: "peakDlGbps", label: L("Peak downlink", "下行峰值", "Pico de bajada", "Puncak unduh", "Pico de descida"), unit: L("Gbps", "Gbps", "Gbps", "Gbps", "Gbps") },
      { id: "netDlMbps", label: L("Net downlink", "下行净吞吐", "Bajada neta", "Unduh bersih", "Descida líquida"), unit: L("Mbps", "Mbps", "Mbps", "Mbps", "Mbps") },
      { id: "netUlMbps", label: L("Net uplink", "上行净吞吐", "Subida neta", "Unggah bersih", "Subida líquida"), unit: L("Mbps", "Mbps", "Mbps", "Mbps", "Mbps") },
      { id: "verdict", label: L("Sanity status", "核对状态", "Estado de revisión", "Status pemeriksaan", "Estado da conferência"), unit: L("", "", "", "", "") }
    ],
    faq: {
      en: [["Is this a measured cell throughput?", "No. It is the 3GPP TS 38.306 theoretical peak for the entered radio parameters."], ["Why is uplink peak higher than downlink?", "Default FR1 overhead is 0.08 on uplink and 0.14 on downlink, so the uplink formula is larger before TDD sharing."], ["Can FR1 use 120 kHz SCS?", "No. FR1 uses 15, 30 or 60 kHz. FR2 uses 60 or 120 kHz."], ["Does TDD change the theoretical peak?", "The peak stays the same. Net throughput multiplies that peak by the downlink or uplink slot share."]],
      zh: [["这是现网实测吞吐吗？", "不是。这是按所填无线参数算出的 3GPP TS 38.306 理论峰值。"], ["为什么上行峰值高于下行？", "FR1 默认开销上行 0.08、下行 0.14，所以在 TDD 折算前上行公式更大。"], ["FR1 能用 120 kHz SCS 吗？", "不能。FR1 用 15、30 或 60 kHz，FR2 用 60 或 120 kHz。"], ["TDD 会改理论峰值吗？", "峰值不变。净吞吐再乘以下行或上行时隙占比。"]],
      es: [["¿Es un caudal medido de celda?", "No. Es el pico teórico de 3GPP TS 38.306 con los parámetros de radio introducidos."], ["¿Por qué el pico de subida es mayor que el de bajada?", "La sobrecarga FR1 por defecto es 0,08 en subida y 0,14 en bajada, así que la fórmula de subida es mayor antes del reparto TDD."], ["¿FR1 puede usar SCS de 120 kHz?", "No. FR1 usa 15, 30 o 60 kHz. FR2 usa 60 o 120 kHz."], ["¿TDD cambia el pico teórico?", "El pico no cambia. El caudal neto multiplica ese pico por la parte de ranuras de bajada o subida."]],
      id: [["Apakah ini throughput sel terukur?", "Bukan. Ini puncak teoretis 3GPP TS 38.306 untuk parameter radio yang diisi."], ["Mengapa puncak unggah lebih tinggi dari unduh?", "Overhead FR1 bawaan 0,08 di unggah dan 0,14 di unduh, jadi rumus unggah lebih besar sebelum pembagian TDD."], ["Apakah FR1 bisa memakai SCS 120 kHz?", "Tidak. FR1 memakai 15, 30, atau 60 kHz. FR2 memakai 60 atau 120 kHz."], ["Apakah TDD mengubah puncak teoretis?", "Puncak tetap. Throughput bersih mengalikan puncak itu dengan porsi slot unduh atau unggah."]],
      "pt-br": [["Isto é uma vazão medida da célula?", "Não. É o pico teórico da 3GPP TS 38.306 para os parâmetros de rádio informados."], ["Por que o pico de subida é maior que o de descida?", "A sobrecarga FR1 padrão é 0,08 na subida e 0,14 na descida, então a fórmula de subida fica maior antes da partilha TDD."], ["O FR1 pode usar SCS de 120 kHz?", "Não. O FR1 usa 15, 30 ou 60 kHz. O FR2 usa 60 ou 120 kHz."], ["O TDD muda o pico teórico?", "O pico permanece. A vazão líquida multiplica esse pico pela fatia de slots de descida ou subida."]]
    },
    errors: {
      en: { "bad-fr": "Choose FR1 or FR2.", "bad-scs": "Choose 15, 30, 60 or 120 kHz SCS.", "fr-scs": "That SCS is not used in the selected frequency range.", "bad-bw": "That bandwidth is not in the NPRB table for this SCS.", "layer-range": "MIMO layers must be a whole number from 1 to 8.", "bad-mod": "Choose QPSK, 16QAM, 64QAM or 256QAM.", "bad-scale": "Choose a scaling factor of 1, 0.8, 0.75 or 0.4.", "ca-range": "Carrier count must be a whole number from 1 to 16.", "bad-duplex": "Choose TDD or FDD.", "tdd-range": "TDD downlink share must be greater than 0 and less than 100.", "oh-range": "Overhead must be at least 0 and less than 1." },
      zh: { "bad-fr": "请选择 FR1 或 FR2。", "bad-scs": "SCS 须为 15、30、60 或 120 kHz。", "fr-scs": "该 SCS 不用于当前频率范围。", "bad-bw": "该带宽不在当前 SCS 的 NPRB 表中。", "layer-range": "MIMO 层数须为 1 到 8 的整数。", "bad-mod": "请选择 QPSK、16QAM、64QAM 或 256QAM。", "bad-scale": "缩放因子须为 1、0.8、0.75 或 0.4。", "ca-range": "载波数须为 1 到 16 的整数。", "bad-duplex": "请选择 TDD 或 FDD。", "tdd-range": "TDD 下行占比须大于 0 且小于 100。", "oh-range": "开销须不小于 0 且小于 1。" },
      es: { "bad-fr": "Elija FR1 o FR2.", "bad-scs": "Elija SCS de 15, 30, 60 o 120 kHz.", "fr-scs": "Ese SCS no se usa en el rango elegido.", "bad-bw": "Ese ancho no está en la tabla NPRB de este SCS.", "layer-range": "Las capas MIMO deben ser un entero de 1 a 8.", "bad-mod": "Elija QPSK, 16QAM, 64QAM o 256QAM.", "bad-scale": "Elija un factor de 1, 0,8, 0,75 o 0,4.", "ca-range": "El número de portadoras debe ser un entero de 1 a 16.", "bad-duplex": "Elija TDD o FDD.", "tdd-range": "La parte de bajada TDD debe ser mayor que 0 y menor que 100.", "oh-range": "La sobrecarga debe ser al menos 0 y menor que 1." },
      id: { "bad-fr": "Pilih FR1 atau FR2.", "bad-scs": "Pilih SCS 15, 30, 60, atau 120 kHz.", "fr-scs": "SCS itu tidak dipakai pada rentang frekuensi yang dipilih.", "bad-bw": "Lebar pita itu tidak ada di tabel NPRB untuk SCS ini.", "layer-range": "Lapisan MIMO harus bilangan bulat 1 sampai 8.", "bad-mod": "Pilih QPSK, 16QAM, 64QAM, atau 256QAM.", "bad-scale": "Pilih faktor skala 1, 0,8, 0,75, atau 0,4.", "ca-range": "Jumlah pembawa harus bilangan bulat 1 sampai 16.", "bad-duplex": "Pilih TDD atau FDD.", "tdd-range": "Porsi unduh TDD harus lebih dari 0 dan kurang dari 100.", "oh-range": "Overhead harus paling sedikit 0 dan kurang dari 1." },
      "pt-br": { "bad-fr": "Escolha FR1 ou FR2.", "bad-scs": "Escolha SCS de 15, 30, 60 ou 120 kHz.", "fr-scs": "Esse SCS não é usado na faixa escolhida.", "bad-bw": "Essa largura não está na tabela NPRB deste SCS.", "layer-range": "As camadas MIMO devem ser um inteiro de 1 a 8.", "bad-mod": "Escolha QPSK, 16QAM, 64QAM ou 256QAM.", "bad-scale": "Escolha um fator de 1, 0,8, 0,75 ou 0,4.", "ca-range": "O número de portadoras deve ser um inteiro de 1 a 16.", "bad-duplex": "Escolha TDD ou FDD.", "tdd-range": "A fatia de descida TDD deve ser maior que 0 e menor que 100.", "oh-range": "A sobrecarga deve ser pelo menos 0 e menor que 1." }
    },
    sources: [
      "https://www.3gpp.org/ftp/Specs/archive/38_series/38.306/",
      "https://www.3gpp.org/ftp/Specs/archive/38_series/38.101-1/",
      "https://www.3gpp.org/ftp/Specs/archive/38_series/38.101-2/"
    ],
    flowName: L("Read the NR peak, then the fronthaul rate", "先看 NR 峰值，再看前传速率", "Lea el pico NR y después la tasa de fronthaul", "Baca puncak NR, lalu laju fronthaul", "Leia o pico NR e depois a taxa de fronthaul"),
    flowDesc: L("Estimate the air-interface peak, then size the DU-RU fronthaul.", "先估算空口峰值，再估算 DU-RU 前传带宽。", "Estime el pico de la interfaz aire y dimensione el fronthaul DU-RU.", "Perkirakan puncak antarmuka udara, lalu ukur fronthaul DU-RU.", "Estime o pico da interface aérea e dimensione o fronthaul DU-RU."),
    stepAction: L("Read NPRB, peak rate and net TDD throughput", "查看 NPRB、峰值速率和 TDD 净吞吐", "Lea NPRB, la tasa pico y el caudal neto TDD", "Baca NPRB, laju puncak, dan throughput bersih TDD", "Leia NPRB, a taxa de pico e a vazão líquida TDD"),
    partnerAction: L("Size the fronthaul from streams and I/Q bits", "按流数和 I/Q 位宽估算前传带宽", "Dimensione el fronthaul con flujos y bits I/Q", "Ukur fronthaul dari jumlah aliran dan bit I/Q", "Dimensione o fronthaul com fluxos e bits I/Q"),
    status: STATUS,
    breakdown: L("Calculation breakdown", "计算明细", "Desglose del cálculo", "Rincian perhitungan", "Detalhamento do cálculo"),
    cross: [
      { id: "ran-fronthaul-bandwidth-calculator", label: L("Open the RAN fronthaul bandwidth calculator", "打开 RAN 前传带宽计算器", "Abrir la calculadora de ancho de fronthaul RAN", "Buka kalkulator lebar pita fronthaul RAN", "Abrir a calculadora de largura de fronthaul RAN") },
      { id: "5g-nr-link-budget-coverage-calculator", label: L("Open the 5G NR coverage calculator", "打开 5G NR 覆盖计算器", "Abrir la calculadora de cobertura 5G NR", "Buka kalkulator cakupan 5G NR", "Abrir a calculadora de cobertura 5G NR") }
    ]
  },
  require("./tools-link"),
  require("./tools-fresnel"),
  require("./tools-optical"),
  require("./tools-pon")
];
