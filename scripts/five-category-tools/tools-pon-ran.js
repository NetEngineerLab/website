"use strict";

module.exports = [
  {
    id: "pon-port-user-bandwidth-calculator",
    order: 82,
    category: "pon",
    domain: "pon",
    icon: "PU",
    engine: "NEL_PonUserBandwidth",
    primary: "concurrentMbps",
    partner: "pon-splitter-loss",
    related: ["pon-splitter-loss", "ftth-cascade-splitter-topology-calculator", "pon-distance"],
    workflow: "pon-user-bandwidth-and-split",
    hero: { en: "PON ACCESS", zh: "PON 规划", es: "ACCESO PON", id: "AKSES PON", "pt-br": "ACESSO PON" },
    name: {
      en: "PON Port Per-User Bandwidth Calculator",
      zh: "PON 口用户带宽分配计算器",
      es: "Calculadora de ancho de banda por usuario en un puerto PON",
      id: "Kalkulator bandwidth per pengguna pada port PON",
      "pt-br": "Calculadora de banda por usuário em uma porta PON"
    },
    seo: {
      en: "PON Port Per-User Bandwidth Calculator: Average and Busy Hour | NetEngineerLab",
      zh: "PON 口用户带宽分配：平均带宽与忙时带宽 | NetEngineerLab",
      es: "Ancho de banda por usuario en PON: media y hora punta | NetEngineerLab",
      id: "Bandwidth per pengguna port PON: rata-rata dan jam sibuk | NetEngineerLab",
      "pt-br": "Banda por usuário na porta PON: média e hora de pico | NetEngineerLab"
    },
    description: {
      en: "Share one PON port's downstream rate across the homes that are actually connected, and again across the homes active in the busy hour.",
      zh: "把一个 PON 口的下行速率分给实际接入的用户，再按忙时并发用户看每户还能分到多少。",
      es: "Reparta la tasa descendente de un puerto PON entre los hogares realmente conectados y, otra vez, entre los activos en la hora punta.",
      id: "Bagi laju hilir satu port PON ke rumah yang benar-benar terpasang, lalu lagi ke rumah yang aktif pada jam sibuk.",
      "pt-br": "Divida a taxa de descida de uma porta PON entre os lares realmente ligados e, de novo, entre os ativos na hora de pico."
    },
    tags: {
      en: ["PON", "GPON", "Bandwidth"],
      zh: ["PON", "GPON", "带宽"],
      es: ["PON", "GPON", "Ancho de banda"],
      id: ["PON", "GPON", "Bandwidth"],
      "pt-br": ["PON", "GPON", "Banda"]
    },
    formula: {
      en: "Connected users = split ratio × take rate. Busy-hour users = connected users × concurrency. Average per user = downstream rate ÷ connected users. Busy-hour per user = downstream rate × payload efficiency ÷ busy-hour users.",
      zh: "接入用户数 = 分光比 × 实装率。忙时并发用户数 = 接入用户数 × 并发率。每户平均带宽 = 下行速率 ÷ 接入用户数。忙时每户带宽 = 下行速率 × 净荷效率 ÷ 并发用户数。",
      es: "Usuarios conectados = relación de división × tasa de ocupación. Usuarios en hora punta = usuarios conectados × concurrencia. Media por usuario = tasa descendente ÷ usuarios conectados. Hora punta por usuario = tasa descendente × eficiencia de carga útil ÷ usuarios en hora punta.",
      id: "Pengguna terpasang = rasio split × tingkat pemasangan. Pengguna jam sibuk = pengguna terpasang × konkurensi. Rata-rata per pengguna = laju hilir ÷ pengguna terpasang. Jam sibuk per pengguna = laju hilir × efisiensi muatan ÷ pengguna jam sibuk.",
      "pt-br": "Usuários ligados = razão de divisão × taxa de ocupação. Usuários na hora de pico = usuários ligados × concorrência. Média por usuário = taxa de descida ÷ usuários ligados. Hora de pico por usuário = taxa de descida × eficiência de carga ÷ usuários na hora de pico."
    },
    about: {
      en: "GPON downstream is 2.48832 Gbps. A 1:64 split at 60% take-up connects 38.4 homes. At 30% busy-hour concurrency that is 11.52 active homes. The average across every connected home is 64.8 Mbps. With 92% payload efficiency, each busy-hour home sees about 198.7 Mbps. The average line does not apply the payload factor; the busy-hour line does.",
      zh: "GPON 下行是 2.48832 Gbps。1:64、实装率 60% 时接入 38.4 户。忙时并发率 30% 时是 11.52 户。按全部接入用户平均，每户 64.8 Mbps。净荷效率 92% 时，忙时每户约 198.7 Mbps。按全部用户平均时不乘净荷效率，忙时那一行才乘。",
      es: "El descendente GPON es 2,48832 Gbps. Un divisor 1:64 al 60% de ocupación conecta 38,4 hogares. Con un 30% de concurrencia en hora punta hay 11,52 hogares activos. La media entre todos los conectados es 64,8 Mbps. Con un 92% de eficiencia de carga útil, cada hogar activo ve unos 198,7 Mbps. La media no aplica la eficiencia; la hora punta sí.",
      id: "Hilir GPON adalah 2,48832 Gbps. Split 1:64 pada pemasangan 60% menghubungkan 38,4 rumah. Konkurensi jam sibuk 30% berarti 11,52 rumah aktif. Rata-rata untuk setiap rumah terpasang adalah 64,8 Mbps. Dengan efisiensi muatan 92%, setiap rumah pada jam sibuk mendapat sekitar 198,7 Mbps. Rata-rata tidak memakai faktor muatan; baris jam sibuk memakainya.",
      "pt-br": "A descida GPON é 2,48832 Gbps. Uma divisão 1:64 com 60% de ocupação liga 38,4 lares. Com 30% de concorrência na hora de pico há 11,52 lares ativos. A média entre todos os ligados é 64,8 Mbps. Com 92% de eficiência de carga, cada lar ativo vê cerca de 198,7 Mbps. A média não aplica a eficiência; a hora de pico aplica."
    },
    method: {
      en: "GPON downstream in this planner is 2.48832 Gbps and XGS-PON is 9.95328 Gbps. A custom rate replaces either preset. Take rate and concurrency may leave a fractional home because they are planning ratios, not a rounded install count. Average bandwidth divides the line rate by every connected home. Busy-hour bandwidth divides the payload, line rate times efficiency, by the concurrent homes.",
      zh: "这里 GPON 下行用 2.48832 Gbps，XGS-PON 用 9.95328 Gbps。自定义速率会替换这两个预设。实装率和并发率是规划比例，用户数可以带小数，不是四舍五入后的开户数。每户平均带宽用线路速率除以全部接入用户。忙时带宽用线路速率乘净荷效率，再除以并发用户。",
      es: "El descendente GPON de este planificador es 2,48832 Gbps y el de XGS-PON es 9,95328 Gbps. Una tasa personalizada sustituye cualquiera de los dos. La ocupación y la concurrencia pueden dejar un hogar fraccionario porque son razones de planificación. La media divide la tasa de línea entre todos los conectados. La hora punta divide la carga útil, tasa por eficiencia, entre los hogares concurrentes.",
      id: "Hilir GPON pada perencana ini adalah 2,48832 Gbps dan XGS-PON adalah 9,95328 Gbps. Laju kustom menggantikan preset. Tingkat pemasangan dan konkurensi dapat menyisakan pecahan rumah karena keduanya rasio perencanaan. Bandwidth rata-rata membagi laju saluran dengan semua pengguna terpasang. Bandwidth jam sibuk membagi muatan, laju kali efisiensi, dengan pengguna bersamaan.",
      "pt-br": "A descida GPON neste planejador é 2,48832 Gbps e a XGS-PON é 9,95328 Gbps. Uma taxa personalizada substitui qualquer predefinição. A ocupação e a concorrência podem deixar um lar fracionário porque são razões de planejamento. A média divide a taxa de linha por todos os ligados. A hora de pico divide a carga útil, taxa vezes eficiência, pelos lares concorrentes."
    },
    fields: [
      { id: "ponPreset", label: { en: "PON downstream preset", zh: "PON 下行预设", es: "Preajuste descendente PON", id: "Preset hilir PON", "pt-br": "Predefinição de descida PON" }, select: true, fills: true, fillTarget: "downstreamGbps", value: "gpon", example: "gpon", options: [
        { value: "gpon", label: { en: "GPON 2.48832 Gbps", zh: "GPON 2.48832 Gbps", es: "GPON 2,48832 Gbps", id: "GPON 2,48832 Gbps", "pt-br": "GPON 2,48832 Gbps" }, fill: "2.48832" },
        { value: "xgs", label: { en: "XGS-PON 9.95328 Gbps", zh: "XGS-PON 9.95328 Gbps", es: "XGS-PON 9,95328 Gbps", id: "XGS-PON 9,95328 Gbps", "pt-br": "XGS-PON 9,95328 Gbps" }, fill: "9.95328" },
        { value: "custom", label: { en: "Custom rate", zh: "自定义速率", es: "Tasa personalizada", id: "Laju kustom", "pt-br": "Taxa personalizada" } }
      ] },
      { id: "downstreamGbps", label: { en: "Downstream line rate", zh: "下行线路速率", es: "Tasa descendente de línea", id: "Laju hilir saluran", "pt-br": "Taxa de descida da linha" }, value: "2.48832", example: "2.48832", step: "0.00001", unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "splitRatio", label: { en: "Split ratio", zh: "分光比", es: "Relación de división", id: "Rasio split", "pt-br": "Razão de divisão" }, value: "64", example: "64", unit: { en: "homes", zh: "户", es: "hogares", id: "rumah", "pt-br": "lares" } },
      { id: "takeRatePercent", label: { en: "Take rate", zh: "实装率", es: "Tasa de ocupación", id: "Tingkat pemasangan", "pt-br": "Taxa de ocupação" }, value: "60", example: "60", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "concurrencyPercent", label: { en: "Busy-hour concurrency", zh: "忙时并发率", es: "Concurrencia en hora punta", id: "Konkurensi jam sibuk", "pt-br": "Concorrência na hora de pico" }, value: "30", example: "30", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "payloadPercent", label: { en: "Downstream payload efficiency", zh: "下行净荷效率", es: "Eficiencia de carga útil descendente", id: "Efisiensi muatan hilir", "pt-br": "Eficiência de carga de descida" }, value: "92", example: "92", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } }
    ],
    outputs: [
      { id: "subscribed", label: { en: "Connected users", zh: "实际接入用户数", es: "Usuarios conectados", id: "Pengguna terpasang", "pt-br": "Usuários ligados" }, unit: { en: "homes", zh: "户", es: "hogares", id: "rumah", "pt-br": "lares" } },
      { id: "concurrent", label: { en: "Busy-hour users", zh: "忙时并发用户数", es: "Usuarios en hora punta", id: "Pengguna jam sibuk", "pt-br": "Usuários na hora de pico" }, unit: { en: "homes", zh: "户", es: "hogares", id: "rumah", "pt-br": "lares" } },
      { id: "averageMbps", label: { en: "Average bandwidth per connected user", zh: "按全部接入用户平均的每户带宽", es: "Ancho de banda medio por usuario conectado", id: "Bandwidth rata-rata per pengguna terpasang", "pt-br": "Banda média por usuário ligado" }, unit: { en: "Mbps", zh: "Mbps", es: "Mbps", id: "Mbps", "pt-br": "Mbps" } },
      { id: "concurrentMbps", label: { en: "Busy-hour bandwidth per active user", zh: "按并发用户平均的每户带宽", es: "Ancho de banda en hora punta por usuario activo", id: "Bandwidth jam sibuk per pengguna aktif", "pt-br": "Banda na hora de pico por usuário ativo" }, unit: { en: "Mbps", zh: "Mbps", es: "Mbps", id: "Mbps", "pt-br": "Mbps" } }
    ],
    faq: {
      en: [["Why is the user count 38.4?", "64 × 60% = 38.4. The take rate is a planning ratio, so the count can be fractional."], ["Why is the average 64.8 Mbps?", "2488.32 Mbps ÷ 38.4 homes = 64.8 Mbps. That line does not multiply by payload efficiency."], ["Why is the busy-hour figure about 198.7 Mbps?", "2488.32 Mbps × 92% ÷ 11.52 homes rounds to 198.7 Mbps."], ["Does this replace a splitter-loss check?", "No. This shares bandwidth. Splitter loss, distance and receive level stay on the optical tools."]],
      zh: [["为什么接入用户是 38.4？", "64×60% = 38.4。实装率是规划比例，户数可以带小数。"], ["为什么每户平均是 64.8 Mbps？", "2488.32 Mbps ÷ 38.4 户 = 64.8 Mbps。这一行不乘净荷效率。"], ["为什么忙时大约是 198.7 Mbps？", "2488.32 Mbps × 92% ÷ 11.52 户，四舍五入到 198.7 Mbps。"], ["这能代替分光损耗核算吗？", "不能。这里分的是带宽。分光损耗、距离和接收光功率仍用光层工具。"]],
      es: [["¿Por qué hay 38,4 usuarios?", "64 × 60% = 38,4. La ocupación es una razón de planificación, así que el recuento puede ser fraccionario."], ["¿Por qué la media es 64,8 Mbps?", "2488,32 Mbps ÷ 38,4 hogares = 64,8 Mbps. Esa línea no multiplica la eficiencia de carga útil."], ["¿Por qué la hora punta es unos 198,7 Mbps?", "2488,32 Mbps × 92% ÷ 11,52 hogares se redondea a 198,7 Mbps."], ["¿Sustituye el cálculo de pérdida del divisor?", "No. Aquí se reparte ancho de banda. La pérdida, la distancia y el nivel de recepción siguen en las herramientas ópticas."]],
      id: [["Mengapa jumlah pengguna 38,4?", "64 × 60% = 38,4. Tingkat pemasangan adalah rasio perencanaan, jadi angkanya boleh pecahan."], ["Mengapa rata-ratanya 64,8 Mbps?", "2488,32 Mbps ÷ 38,4 rumah = 64,8 Mbps. Baris itu tidak mengalikan efisiensi muatan."], ["Mengapa angka jam sibuk sekitar 198,7 Mbps?", "2488,32 Mbps × 92% ÷ 11,52 rumah dibulatkan menjadi 198,7 Mbps."], ["Apakah ini menggantikan cek rugi splitter?", "Tidak. Ini membagi bandwidth. Rugi splitter, jarak, dan level terima tetap di alat optik."]],
      "pt-br": [["Por que a contagem é 38,4?", "64 × 60% = 38,4. A ocupação é uma razão de planejamento, então a contagem pode ser fracionária."], ["Por que a média é 64,8 Mbps?", "2488,32 Mbps ÷ 38,4 lares = 64,8 Mbps. Essa linha não multiplica a eficiência de carga."], ["Por que a hora de pico fica em cerca de 198,7 Mbps?", "2488,32 Mbps × 92% ÷ 11,52 lares arredonda para 198,7 Mbps."], ["Isto substitui a perda do divisor?", "Não. Aqui a banda é repartida. Perda do divisor, distância e nível de recepção ficam nas ferramentas ópticas."]]
    },
    errors: {
      en: { "split-range": "Enter a whole split from 1 to 256.", "rate-range": "Downstream rate must be greater than 0 and at most 100 Gbps.", "take-range": "Take rate must be greater than 0 and at most 100%.", "concurrency-range": "Concurrency must be greater than 0 and at most 100%.", "payload-range": "Payload efficiency must be greater than 0 and at most 100%." },
      zh: { "split-range": "分光比请填 1 到 256 的整数。", "rate-range": "下行速率要大于 0，并且不超过 100 Gbps。", "take-range": "实装率要大于 0，并且不超过 100%。", "concurrency-range": "并发率要大于 0，并且不超过 100%。", "payload-range": "净荷效率要大于 0，并且不超过 100%。" },
      es: { "split-range": "Indique una división entera de 1 a 256.", "rate-range": "La tasa descendente debe ser mayor que 0 y como máximo 100 Gbps.", "take-range": "La ocupación debe ser mayor que 0 y como máximo 100%.", "concurrency-range": "La concurrencia debe ser mayor que 0 y como máximo 100%.", "payload-range": "La eficiencia debe ser mayor que 0 y como máximo 100%." },
      id: { "split-range": "Isi rasio split bulat dari 1 sampai 256.", "rate-range": "Laju hilir harus lebih dari 0 dan paling banyak 100 Gbps.", "take-range": "Tingkat pemasangan harus lebih dari 0 dan paling banyak 100%.", "concurrency-range": "Konkurensi harus lebih dari 0 dan paling banyak 100%.", "payload-range": "Efisiensi muatan harus lebih dari 0 dan paling banyak 100%." },
      "pt-br": { "split-range": "Informe uma divisão inteira de 1 a 256.", "rate-range": "A taxa de descida deve ser maior que 0 e no máximo 100 Gbps.", "take-range": "A ocupação deve ser maior que 0 e no máximo 100%.", "concurrency-range": "A concorrência deve ser maior que 0 e no máximo 100%.", "payload-range": "A eficiência deve ser maior que 0 e no máximo 100%." }
    },
    sources: ["https://www.itu.int/rec/T-REC-G.984.2", "https://www.itu.int/rec/T-REC-G.9807.1"],
    flowName: {
      en: "PON share, then splitter loss",
      zh: "先分每户带宽，再看分光损耗",
      es: "Primero el reparto PON y después la pérdida del divisor",
      id: "Bagi bandwidth PON, lalu rugi splitter",
      "pt-br": "Primeiro a partilha PON e depois a perda do divisor"
    },
    flowDesc: {
      en: "Share the PON downstream rate, then check the optical loss of that split.",
      zh: "先分 PON 下行带宽，再核算这一分光比的光损耗。",
      es: "Reparta la tasa descendente del PON y revise la pérdida óptica de esa división.",
      id: "Bagi laju hilir PON, lalu periksa rugi optik split itu.",
      "pt-br": "Divida a taxa de descida do PON e confira a perda óptica dessa divisão."
    },
    stepAction: {
      en: "Read connected homes, busy-hour homes and the two per-user rates",
      zh: "查看接入用户、忙时用户和两种每户带宽",
      es: "Lea los hogares conectados, los de hora punta y las dos tasas por usuario",
      id: "Baca rumah terpasang, rumah jam sibuk, dan dua laju per pengguna",
      "pt-br": "Leia os lares ligados, os da hora de pico e as duas taxas por usuário"
    },
    partnerAction: {
      en: "Check splitter loss for the same split ratio",
      zh: "核算同一分光比的分光损耗",
      es: "Revise la pérdida del divisor para la misma relación",
      id: "Periksa rugi splitter untuk rasio split yang sama",
      "pt-br": "Confira a perda do divisor para a mesma razão"
    }
  },
  {
    id: "ran-fronthaul-bandwidth-calculator",
    order: 83,
    category: "wireless",
    domain: "wireless",
    icon: "FH",
    engine: "NEL_RanFronthaul",
    primary: "lineGbps",
    partner: "wireless-link-budget-calculator",
    related: ["wireless-link-budget-calculator", "ethernet-line-coding-calculator", "shannon-capacity-calculator"],
    workflow: "ran-fronthaul-and-radio",
    hero: { en: "RADIO ACCESS", zh: "无线与 Wi-Fi", es: "ACCESO RADIO", id: "AKSES RADIO", "pt-br": "ACESSO RÁDIO" },
    name: {
      en: "RAN Fronthaul Bandwidth Calculator",
      zh: "RAN 前传带宽计算器",
      es: "Calculadora de ancho de banda de fronthaul RAN",
      id: "Kalkulator bandwidth fronthaul RAN",
      "pt-br": "Calculadora de banda de fronthaul RAN"
    },
    seo: {
      en: "RAN Fronthaul Bandwidth Calculator: I/Q Rate and Interface Fit | NetEngineerLab",
      zh: "RAN 前传带宽：I/Q 速率与接口是否够用 | NetEngineerLab",
      es: "Ancho de banda de fronthaul RAN: tasa I/Q y ajuste del interfaz | NetEngineerLab",
      id: "Bandwidth fronthaul RAN: laju I/Q dan kecukupan antarmuka | NetEngineerLab",
      "pt-br": "Banda de fronthaul RAN: taxa I/Q e ajuste da interface | NetEngineerLab"
    },
    description: {
      en: "Size the bandwidth between a BBU/DU and an RRU/RU from sample rate, I/Q bits, antenna streams, control-word overhead and line coding, then compare it with the fronthaul interface.",
      zh: "按采样率、I/Q 位宽、天线或流数、控制字开销和线路编码，算 BBU/DU 与 RRU/RU 之间的前传带宽，再和现有接口速率比较。",
      es: "Dimensione el ancho de banda entre una BBU/DU y una RRU/RU a partir de la tasa de muestreo, los bits I/Q, los flujos, la sobrecarga de la palabra de control y la codificación de línea, y compárelo con el interfaz de fronthaul.",
      id: "Ukuran bandwidth antara BBU/DU dan RRU/RU dari laju sampel, bit I/Q, aliran antena, overhead kata kontrol, dan pengodean saluran, lalu bandingkan dengan antarmuka fronthaul.",
      "pt-br": "Dimensione a banda entre uma BBU/DU e uma RRU/RU a partir da taxa de amostragem, dos bits I/Q, dos fluxos, da sobrecarga da palavra de controle e da codificação de linha, e compare com a interface de fronthaul."
    },
    tags: {
      en: ["CPRI", "Fronthaul", "I/Q"],
      zh: ["CPRI", "前传", "I/Q"],
      es: ["CPRI", "Fronthaul", "I/Q"],
      id: ["CPRI", "Fronthaul", "I/Q"],
      "pt-br": ["CPRI", "Fronthaul", "I/Q"]
    },
    formula: {
      en: "I/Q payload = sample rate × 2 × bits per sample × antennas. CPRI line rate = I/Q payload × 16/15 × 10/8. Interface use = line rate ÷ interface rate.",
      zh: "I/Q 净荷 = 采样率 × 2 × 每样本位数 × 天线数。CPRI 线路速率 = I/Q 净荷 × 16/15 × 10/8。接口利用率 = 线路速率 ÷ 接口速率。",
      es: "Carga I/Q = tasa de muestreo × 2 × bits por muestra × antenas. Tasa de línea CPRI = carga I/Q × 16/15 × 10/8. Uso del interfaz = tasa de línea ÷ tasa del interfaz.",
      id: "Muatan I/Q = laju sampel × 2 × bit per sampel × antena. Laju saluran CPRI = muatan I/Q × 16/15 × 10/8. Pemakaian antarmuka = laju saluran ÷ laju antarmuka.",
      "pt-br": "Carga I/Q = taxa de amostragem × 2 × bits por amostra × antenas. Taxa de linha CPRI = carga I/Q × 16/15 × 10/8. Uso da interface = taxa de linha ÷ taxa da interface."
    },
    about: {
      en: "LTE 20 MHz samples at 30.72 Msps. With 15-bit I/Q and 2 antennas the payload is 1.8432 Gbps. The CPRI control word is 1 of every 16 words and 8b/10b expands the line, so the line rate is 2.4576 Gbps. A CPRI option 3 interface at that same rate is fully used and still covers the flow.",
      zh: "LTE 20 MHz 的采样率是 30.72 Msps。15 位 I/Q、2 天线时，I/Q 净荷是 1.8432 Gbps。CPRI 每 16 个字里有 1 个控制字，再经 8b/10b，线路速率是 2.4576 Gbps。同样速率的 CPRI option 3 接口正好用满，并且仍然够用。",
      es: "LTE 20 MHz muestrea a 30,72 Msps. Con I/Q de 15 bits y 2 antenas la carga es 1,8432 Gbps. La palabra de control CPRI es 1 de cada 16 palabras y 8b/10b ensancha la línea, así que la tasa de línea es 2,4576 Gbps. Un interfaz CPRI opción 3 a esa misma tasa queda lleno y aun así cubre el flujo.",
      id: "LTE 20 MHz mengambil sampel pada 30,72 Msps. Dengan I/Q 15 bit dan 2 antena, muatannya 1,8432 Gbps. Kata kontrol CPRI adalah 1 dari setiap 16 kata dan 8b/10b melebarkan saluran, jadi laju salurannya 2,4576 Gbps. Antarmuka CPRI opsi 3 pada laju yang sama terpakai penuh dan masih menutupi aliran.",
      "pt-br": "LTE 20 MHz amostra a 30,72 Msps. Com I/Q de 15 bits e 2 antenas a carga é 1,8432 Gbps. A palavra de controle CPRI é 1 de cada 16 palavras e o 8b/10b alarga a linha, então a taxa de linha é 2,4576 Gbps. Uma interface CPRI opção 3 nessa mesma taxa fica cheia e ainda cobre o fluxo."
    },
    method: {
      en: "The factor of 2 counts I and Q. CPRI puts one control word beside 15 I/Q words, which is the 16/15 multiplier, and 8b/10b is the 10/8 multiplier. Choose no overhead and no line code when you only want the raw I/Q payload. The interface is enough when its rate is at least the line rate.",
      zh: "乘 2 是因为 I 和 Q 各有一份样本。CPRI 在 15 个 I/Q 字旁边放 1 个控制字，所以乘 16/15；8b/10b 再乘 10/8。如果只想看原始 I/Q 净荷，把控制字和线路编码都选成无开销。接口速率不低于线路速率时，判定为够用。",
      es: "El factor 2 cuenta I y Q. CPRI pone una palabra de control junto a 15 palabras I/Q, que es el multiplicador 16/15, y 8b/10b es el multiplicador 10/8. Elija sin sobrecarga y sin código de línea si solo quiere la carga I/Q en bruto. El interfaz alcanza cuando su tasa es al menos la tasa de línea.",
      id: "Faktor 2 menghitung I dan Q. CPRI menaruh satu kata kontrol di samping 15 kata I/Q, yaitu pengali 16/15, dan 8b/10b adalah pengali 10/8. Pilih tanpa overhead dan tanpa kode saluran jika Anda hanya ingin muatan I/Q mentah. Antarmuka cukup ketika lajunya sekurang-kurangnya laju saluran.",
      "pt-br": "O fator 2 conta I e Q. O CPRI põe uma palavra de controle ao lado de 15 palavras I/Q, que é o multiplicador 16/15, e o 8b/10b é o multiplicador 10/8. Escolha sem sobrecarga e sem código de linha se quiser só a carga I/Q bruta. A interface chega quando a taxa dela é pelo menos a taxa de linha."
    },
    fields: [
      { id: "samplePreset", label: { en: "Sample-rate preset", zh: "采样率预设", es: "Preajuste de muestreo", id: "Preset laju sampel", "pt-br": "Predefinição de amostragem" }, select: true, fills: true, fillTarget: "sampleRateMsps", value: "lte20", example: "lte20", options: [
        { value: "lte20", label: { en: "LTE 20 MHz, 30.72 Msps", zh: "LTE 20 MHz，30.72 Msps", es: "LTE 20 MHz, 30,72 Msps", id: "LTE 20 MHz, 30,72 Msps", "pt-br": "LTE 20 MHz, 30,72 Msps" }, fill: "30.72" },
        { value: "lte10", label: { en: "LTE 10 MHz, 15.36 Msps", zh: "LTE 10 MHz，15.36 Msps", es: "LTE 10 MHz, 15,36 Msps", id: "LTE 10 MHz, 15,36 Msps", "pt-br": "LTE 10 MHz, 15,36 Msps" }, fill: "15.36" },
        { value: "nr100", label: { en: "NR 100 MHz, 122.88 Msps", zh: "NR 100 MHz，122.88 Msps", es: "NR 100 MHz, 122,88 Msps", id: "NR 100 MHz, 122,88 Msps", "pt-br": "NR 100 MHz, 122,88 Msps" }, fill: "122.88" },
        { value: "custom", label: { en: "Custom sample rate", zh: "自定义采样率", es: "Tasa de muestreo personalizada", id: "Laju sampel kustom", "pt-br": "Taxa de amostragem personalizada" } }
      ] },
      { id: "sampleRateMsps", label: { en: "Sample rate", zh: "采样率", es: "Tasa de muestreo", id: "Laju sampel", "pt-br": "Taxa de amostragem" }, value: "30.72", example: "30.72", step: "0.01", unit: { en: "Msps", zh: "Msps", es: "Msps", id: "Msps", "pt-br": "Msps" } },
      { id: "bitsPerSample", label: { en: "I/Q bits per sample", zh: "I/Q 每样本位数", es: "Bits I/Q por muestra", id: "Bit I/Q per sampel", "pt-br": "Bits I/Q por amostra" }, value: "15", example: "15", unit: { en: "bits", zh: "位", es: "bits", id: "bit", "pt-br": "bits" } },
      { id: "antennas", label: { en: "Antennas or streams", zh: "天线或流数", es: "Antenas o flujos", id: "Antena atau aliran", "pt-br": "Antenas ou fluxos" }, value: "2", example: "2", unit: { en: "streams", zh: "路", es: "flujos", id: "aliran", "pt-br": "fluxos" } },
      { id: "controlWord", label: { en: "Control-word overhead", zh: "控制字开销", es: "Sobrecarga de la palabra de control", id: "Overhead kata kontrol", "pt-br": "Sobrecarga da palavra de controle" }, select: true, value: "cpri-1/16", example: "cpri-1/16", options: [
        { value: "cpri-1/16", label: { en: "CPRI, 1 word in 16 (×16/15)", zh: "CPRI，16 字中 1 个控制字（×16/15）", es: "CPRI, 1 palabra de 16 (×16/15)", id: "CPRI, 1 kata dari 16 (×16/15)", "pt-br": "CPRI, 1 palavra em 16 (×16/15)" } },
        { value: "none", label: { en: "No control-word overhead", zh: "无控制字开销", es: "Sin sobrecarga de control", id: "Tanpa overhead kata kontrol", "pt-br": "Sem sobrecarga de controle" } },
        { value: "custom", label: { en: "Custom fraction of the frame", zh: "自定义帧内比例", es: "Fracción personalizada de la trama", id: "Pecahan kustom dari bingkai", "pt-br": "Fração personalizada do quadro" } }
      ] },
      { id: "controlFraction", label: { en: "Custom control-word fraction", zh: "自定义控制字占比", es: "Fracción personalizada de control", id: "Pecahan kata kontrol kustom", "pt-br": "Fração personalizada de controle" }, value: "0.0625", example: "0.0625", step: "0.0001" },
      { id: "lineCoding", label: { en: "Line coding", zh: "线路编码", es: "Codificación de línea", id: "Pengodean saluran", "pt-br": "Codificação de linha" }, select: true, value: "8b10b", example: "8b10b", options: [
        { value: "8b10b", label: { en: "8b/10b (×10/8)", zh: "8b/10b（×10/8）", es: "8b/10b (×10/8)", id: "8b/10b (×10/8)", "pt-br": "8b/10b (×10/8)" } },
        { value: "64b66b", label: { en: "64b/66b (×66/64)", zh: "64b/66b（×66/64）", es: "64b/66b (×66/64)", id: "64b/66b (×66/64)", "pt-br": "64b/66b (×66/64)" } },
        { value: "none", label: { en: "No line coding", zh: "无线路编码", es: "Sin codificación de línea", id: "Tanpa pengodean saluran", "pt-br": "Sem codificação de linha" } }
      ] },
      { id: "interfacePreset", label: { en: "Fronthaul interface preset", zh: "前传接口预设", es: "Preajuste del interfaz de fronthaul", id: "Preset antarmuka fronthaul", "pt-br": "Predefinição da interface de fronthaul" }, select: true, fills: true, fillTarget: "interfaceGbps", value: "cpri3", example: "cpri3", options: [
        { value: "cpri3", label: { en: "CPRI option 3, 2.4576 Gbps", zh: "CPRI option 3，2.4576 Gbps", es: "CPRI opción 3, 2,4576 Gbps", id: "CPRI opsi 3, 2,4576 Gbps", "pt-br": "CPRI opção 3, 2,4576 Gbps" }, fill: "2.4576" },
        { value: "cpri5", label: { en: "CPRI option 5, 4.9152 Gbps", zh: "CPRI option 5，4.9152 Gbps", es: "CPRI opción 5, 4,9152 Gbps", id: "CPRI opsi 5, 4,9152 Gbps", "pt-br": "CPRI opção 5, 4,9152 Gbps" }, fill: "4.9152" },
        { value: "10g", label: { en: "10 GbE", zh: "10 GbE", es: "10 GbE", id: "10 GbE", "pt-br": "10 GbE" }, fill: "10" },
        { value: "25g", label: { en: "25 GbE", zh: "25 GbE", es: "25 GbE", id: "25 GbE", "pt-br": "25 GbE" }, fill: "25" },
        { value: "custom", label: { en: "Custom interface rate", zh: "自定义接口速率", es: "Tasa de interfaz personalizada", id: "Laju antarmuka kustom", "pt-br": "Taxa de interface personalizada" } }
      ] },
      { id: "interfaceGbps", label: { en: "Fronthaul interface rate", zh: "前传接口速率", es: "Tasa del interfaz de fronthaul", id: "Laju antarmuka fronthaul", "pt-br": "Taxa da interface de fronthaul" }, value: "2.4576", example: "2.4576", step: "0.0001", unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } }
    ],
    outputs: [
      { id: "iqGbps", label: { en: "I/Q payload rate", zh: "I/Q 净荷速率", es: "Tasa de carga I/Q", id: "Laju muatan I/Q", "pt-br": "Taxa de carga I/Q" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "lineGbps", label: { en: "Fronthaul line rate", zh: "计入开销后的前传线路速率", es: "Tasa de línea de fronthaul", id: "Laju saluran fronthaul", "pt-br": "Taxa de linha de fronthaul" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "utilizationPercent", label: { en: "Interface utilization", zh: "接口利用率", es: "Utilización del interfaz", id: "Utilisasi antarmuka", "pt-br": "Utilização da interface" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "interfaceFit", label: { en: "Does the interface cover the line rate", zh: "接口速率是否够用", es: "Si el interfaz cubre la tasa de línea", id: "Apakah antarmuka menutupi laju saluran", "pt-br": "Se a interface cobre a taxa de linha" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } }
    ],
    status: {
      en: { enough: "The interface rate covers the line rate", short: "The interface rate is below the line rate" },
      zh: { enough: "接口速率够用", short: "接口速率低于线路速率" },
      es: { enough: "La tasa del interfaz cubre la tasa de línea", short: "La tasa del interfaz queda por debajo de la tasa de línea" },
      id: { enough: "Laju antarmuka menutupi laju saluran", short: "Laju antarmuka di bawah laju saluran" },
      "pt-br": { enough: "A taxa da interface cobre a taxa de linha", short: "A taxa da interface fica abaixo da taxa de linha" }
    },
    faq: {
      en: [["Where does 1.8432 Gbps come from?", "30.72e6 × 2 × 15 × 2 = 1.8432 Gbps of I and Q samples."], ["Why does the line rate become 2.4576 Gbps?", "1.8432 × 16/15 × 10/8 = 2.4576. That is the CPRI control word and 8b/10b."], ["Is 100% utilization enough?", "Yes. Enough means the interface rate is at least the line rate. Option 3 matches this LTE example exactly."], ["Is this eCPRI packet bandwidth?", "No. This is the constant-bit-rate CPRI form. Packet fronthaul uses a different overhead."]],
      zh: [["1.8432 Gbps 从哪里来？", "30.72e6 × 2 × 15 × 2 = 1.8432 Gbps，这是 I 和 Q 两路样本。"], ["为什么线路速率变成 2.4576 Gbps？", "1.8432 × 16/15 × 10/8 = 2.4576。16/15 是 CPRI 控制字，10/8 是 8b/10b。"], ["利用率 100% 算够用吗？", "算。够用是指接口速率不低于线路速率。Option 3 和这个 LTE 例子正好相等。"], ["这是 eCPRI 的分组带宽吗？", "不是。这里是恒定比特率的 CPRI 形式。分组前传的开销不一样。"]],
      es: [["¿De dónde sale 1,8432 Gbps?", "30,72e6 × 2 × 15 × 2 = 1,8432 Gbps de muestras I y Q."], ["¿Por qué la tasa de línea pasa a 2,4576 Gbps?", "1,8432 × 16/15 × 10/8 = 2,4576. Son la palabra de control CPRI y 8b/10b."], ["¿Un 100% de utilización es suficiente?", "Sí. Suficiente significa que la tasa del interfaz es al menos la tasa de línea. La opción 3 coincide exactamente con este ejemplo LTE."], ["¿Es el ancho de banda de paquetes eCPRI?", "No. Esta es la forma CPRI de tasa constante. El fronthaul de paquetes usa otra sobrecarga."]],
      id: [["Dari mana 1,8432 Gbps?", "30,72e6 × 2 × 15 × 2 = 1,8432 Gbps sampel I dan Q."], ["Mengapa laju saluran menjadi 2,4576 Gbps?", "1,8432 × 16/15 × 10/8 = 2,4576. Itu kata kontrol CPRI dan 8b/10b."], ["Apakah utilisasi 100% sudah cukup?", "Ya. Cukup berarti laju antarmuka sekurang-kurangnya laju saluran. Opsi 3 tepat sama dengan contoh LTE ini."], ["Apakah ini bandwidth paket eCPRI?", "Bukan. Ini bentuk CPRI laju bit tetap. Fronthaul paket memakai overhead yang berbeda."]],
      "pt-br": [["De onde vem 1,8432 Gbps?", "30,72e6 × 2 × 15 × 2 = 1,8432 Gbps de amostras I e Q."], ["Por que a taxa de linha vira 2,4576 Gbps?", "1,8432 × 16/15 × 10/8 = 2,4576. São a palavra de controle CPRI e o 8b/10b."], ["100% de utilização é suficiente?", "Sim. Suficiente significa que a taxa da interface é pelo menos a taxa de linha. A opção 3 coincide exatamente com este exemplo LTE."], ["Isto é a banda de pacotes eCPRI?", "Não. Esta é a forma CPRI de taxa constante. O fronthaul de pacotes usa outra sobrecarga."]]
    },
    errors: {
      en: { "sample-range": "Sample rate must be greater than 0 and at most 1000 Msps.", "bit-range": "Enter 1 to 32 bits per sample.", "antenna-range": "Enter 1 to 128 antennas or streams.", "bad-coding": "Choose a line code.", "bad-control": "Choose a control-word overhead.", "control-range": "A custom control fraction must be from 0 up to, but not including, 1.", "interface-range": "Interface rate must be greater than 0 and at most 800 Gbps." },
      zh: { "sample-range": "采样率要大于 0，并且不超过 1000 Msps。", "bit-range": "每样本位数请填 1 到 32 的整数。", "antenna-range": "天线或流数请填 1 到 128 的整数。", "bad-coding": "请选择线路编码。", "bad-control": "请选择控制字开销。", "control-range": "自定义控制字占比要从 0 起，并且小于 1。", "interface-range": "接口速率要大于 0，并且不超过 800 Gbps。" },
      es: { "sample-range": "La tasa de muestreo debe ser mayor que 0 y como máximo 1000 Msps.", "bit-range": "Indique de 1 a 32 bits por muestra.", "antenna-range": "Indique de 1 a 128 antenas o flujos.", "bad-coding": "Elija un código de línea.", "bad-control": "Elija una sobrecarga de control.", "control-range": "La fracción personalizada va de 0 hasta, sin incluir, 1.", "interface-range": "La tasa del interfaz debe ser mayor que 0 y como máximo 800 Gbps." },
      id: { "sample-range": "Laju sampel harus lebih dari 0 dan paling banyak 1000 Msps.", "bit-range": "Isi 1 sampai 32 bit per sampel.", "antenna-range": "Isi 1 sampai 128 antena atau aliran.", "bad-coding": "Pilih kode saluran.", "bad-control": "Pilih overhead kata kontrol.", "control-range": "Pecahan kustom mulai dari 0 dan kurang dari 1.", "interface-range": "Laju antarmuka harus lebih dari 0 dan paling banyak 800 Gbps." },
      "pt-br": { "sample-range": "A taxa de amostragem deve ser maior que 0 e no máximo 1000 Msps.", "bit-range": "Informe de 1 a 32 bits por amostra.", "antenna-range": "Informe de 1 a 128 antenas ou fluxos.", "bad-coding": "Escolha um código de linha.", "bad-control": "Escolha a sobrecarga de controle.", "control-range": "A fração personalizada vai de 0 até, sem incluir, 1.", "interface-range": "A taxa da interface deve ser maior que 0 e no máximo 800 Gbps." }
    },
    sources: ["https://www.cpri.info/spec.html", "https://www.3gpp.org/specifications-technologies/releases"],
    flowName: {
      en: "Fronthaul rate, then the radio link",
      zh: "先前传速率，再看无线链路",
      es: "Primero la tasa de fronthaul y después el enlace radio",
      id: "Laju fronthaul, lalu tautan radio",
      "pt-br": "Primeiro a taxa de fronthaul e depois o enlace de rádio"
    },
    flowDesc: {
      en: "See whether the fronthaul interface covers the I/Q line rate, then check the radio link budget.",
      zh: "先看前传接口够不够 I/Q 线路速率，再核算无线链路预算。",
      es: "Vea si el interfaz de fronthaul cubre la tasa de línea I/Q y revise el presupuesto del enlace radio.",
      id: "Lihat apakah antarmuka fronthaul menutupi laju saluran I/Q, lalu periksa anggaran tautan radio.",
      "pt-br": "Veja se a interface de fronthaul cobre a taxa de linha I/Q e confira o orçamento do enlace de rádio."
    },
    stepAction: {
      en: "Read the I/Q rate, the line rate and whether the interface is enough",
      zh: "查看 I/Q 速率、线路速率，以及接口够不够",
      es: "Lea la tasa I/Q, la tasa de línea y si el interfaz alcanza",
      id: "Baca laju I/Q, laju saluran, dan apakah antarmuka cukup",
      "pt-br": "Leia a taxa I/Q, a taxa de linha e se a interface chega"
    },
    partnerAction: {
      en: "Check received level and fade margin on the radio hop",
      zh: "核算无线跳的接收电平和衰落余量",
      es: "Revise el nivel recibido y el margen de desvanecimiento del vano radio",
      id: "Periksa level terima dan margin fading pada hop radio",
      "pt-br": "Confira o nível recebido e a margem de desvanecimento do enlace de rádio"
    }
  }
];
