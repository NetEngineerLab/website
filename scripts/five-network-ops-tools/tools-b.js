"use strict";

const passWarnFail = {
  en: { pass: "Pass", warning: "Warning", fail: "Fail" },
  zh: { pass: "通过", warning: "警告", fail: "失败" },
  es: { pass: "Apto", warning: "Aviso", fail: "Fallo" },
  id: { pass: "Lulus", warning: "Peringatan", fail: "Gagal" },
  "pt-br": { pass: "Aprovado", warning: "Alerta", fail: "Falha" }
};

const wanStatus = {
  en: { pass: "Pass: all traffic fits the backup", warning: "Warning: only critical traffic fits the backup", fail: "Fail: critical traffic exceeds the backup" },
  zh: { pass: "通过：全部流量都能走备份链路", warning: "警告：只有关键流量能走备份链路", fail: "失败：关键流量也超过备份链路" },
  es: { pass: "Apto: todo el tráfico cabe en el respaldo", warning: "Aviso: solo el tráfico crítico cabe en el respaldo", fail: "Fallo: el tráfico crítico supera el respaldo" },
  id: { pass: "Lulus: semua trafik muat di cadangan", warning: "Peringatan: hanya trafik kritis yang muat di cadangan", fail: "Gagal: trafik kritis melebihi cadangan" },
  "pt-br": { pass: "Aprovado: todo o tráfego cabe no backup", warning: "Alerta: só o tráfego crítico cabe no backup", fail: "Falha: o tráfego crítico ultrapassa o backup" }
};

module.exports = [
  {
    id: "snmp-polling-capacity-calculator",
    order: 91,
    category: "operations",
    domain: "operations",
    icon: "SN",
    engine: "NEL_SnmpPolling",
    primary: "totalOids",
    partner: "network-capacity-forecast-planner",
    related: ["network-capacity-forecast-planner", "dns-ttl-propagation-calculator", "yang-path-explorer"],
    workflow: "snmp-polling-and-capacity-forecast",
    hero: { en: "SNMP POLLING", zh: "SNMP 轮询", es: "SONDEO SNMP", id: "POLLING SNMP", "pt-br": "POLLING SNMP" },
    name: {
      en: "SNMP Polling Capacity Calculator",
      zh: "SNMP 轮询容量计算器",
      es: "Calculadora de capacidad de sondeo SNMP",
      id: "Kalkulator kapasitas polling SNMP",
      "pt-br": "Calculadora de capacidade de polling SNMP"
    },
    seo: {
      en: "SNMP Polling Capacity: OIDs per Cycle, Rate, Bandwidth, Daily Volume | NetEngineerLab",
      zh: "SNMP 轮询容量：每周期 OID、速率、带宽与日流量 | NetEngineerLab",
      es: "Capacidad de sondeo SNMP: OID por ciclo, tasa, ancho de banda y volumen diario | NetEngineerLab",
      id: "Kapasitas polling SNMP: OID per siklus, laju, bandwidth, volume harian | NetEngineerLab",
      "pt-br": "Capacidade de polling SNMP: OIDs por ciclo, taxa, banda e volume diário | NetEngineerLab"
    },
    description: {
      en: "Turn device count, items, OIDs, polling interval and bytes per OID into polling rate, bandwidth and daily SNMP volume.",
      zh: "按设备数、每设备项目、每项目 OID、轮询间隔和每 OID 字节数，算出轮询速率、带宽和每日 SNMP 流量。",
      es: "Pase el número de equipos, elementos, OID, intervalo y bytes por OID a tasa de sondeo, ancho de banda y volumen diario.",
      id: "Ubah jumlah perangkat, item, OID, interval polling, dan byte per OID menjadi laju polling, bandwidth, dan volume SNMP harian.",
      "pt-br": "Transforme a quantidade de equipamentos, itens, OIDs, intervalo e bytes por OID em taxa de polling, banda e volume diário."
    },
    tags: {
      en: ["SNMP", "Polling", "OIDs"],
      zh: ["SNMP", "轮询", "OID"],
      es: ["SNMP", "Sondeo", "OID"],
      id: ["SNMP", "Polling", "OID"],
      "pt-br": ["SNMP", "Polling", "OID"]
    },
    formula: {
      en: "OIDs per cycle = devices × items × OIDs per item. Average OIDs/s = OIDs per cycle ÷ interval. Required OIDs/s = average ÷ target window. Bandwidth = OIDs per cycle × bytes × 8 ÷ interval. Daily volume uses 86,400 seconds and SI gigabytes of 10^9 bytes.",
      zh: "每周期 OID = 设备数 × 每设备项目 × 每项目 OID。平均 OID/秒 = 每周期 OID ÷ 间隔。窗口内所需 OID/秒 = 平均值 ÷ 目标窗口占用。带宽 = 每周期 OID × 字节 × 8 ÷ 间隔。日流量按 86400 秒和 10^9 字节的 SI 吉字节计算。",
      es: "OID por ciclo = equipos × elementos × OID por elemento. OID/s medios = OID por ciclo ÷ intervalo. OID/s requeridos = media ÷ ventana objetivo. Ancho de banda = OID por ciclo × bytes × 8 ÷ intervalo. El volumen diario usa 86.400 segundos y gigabytes SI de 10^9 bytes.",
      id: "OID per siklus = perangkat × item × OID per item. OID/d rata-rata = OID per siklus ÷ interval. OID/d yang diperlukan = rata-rata ÷ jendela target. Bandwidth = OID per siklus × byte × 8 ÷ interval. Volume harian memakai 86.400 detik dan gigabyte SI 10^9 byte.",
      "pt-br": "OIDs por ciclo = equipamentos × itens × OIDs por item. OIDs/s médios = OIDs por ciclo ÷ intervalo. OIDs/s necessários = média ÷ janela alvo. Banda = OIDs por ciclo × bytes × 8 ÷ intervalo. O volume diário usa 86.400 segundos e gigabytes SI de 10^9 bytes."
    },
    about: {
      en: "Five hundred devices, 24 items each, 8 OIDs per item and a 60-second interval produce 96,000 OIDs per cycle and 1,600 OIDs per second. Finishing inside a 70% window needs 2,285.7143 OIDs per second. At 80 bytes per OID the poll uses 1,024 kbps, or 1.024 Mbps, and 11.0592 GB per day. The 80-byte figure is a planning input you type, not a measured PDU size.",
      zh: "500 台设备、每台 24 个项目、每项目 8 个 OID、间隔 60 秒时，每周期 96000 个 OID，平均每秒 1600 个。要在 70% 窗口内完成，需要每秒 2285.7143 个 OID。每 OID 80 字节时，轮询占用 1024 kbps，即 1.024 Mbps，每天 11.0592 GB。80 字节是你填写的规划输入，不是测到的 PDU 大小。",
      es: "Quinientos equipos, 24 elementos, 8 OID por elemento y un intervalo de 60 segundos dan 96.000 OID por ciclo y 1.600 OID por segundo. Terminar dentro de una ventana del 70% pide 2.285,7143 OID por segundo. A 80 bytes por OID el sondeo usa 1.024 kbps, o 1,024 Mbps, y 11,0592 GB al día. Los 80 bytes son un dato de planificación, no un tamaño de PDU medido.",
      id: "Lima ratus perangkat, 24 item, 8 OID per item, dan interval 60 detik menghasilkan 96.000 OID per siklus dan 1.600 OID per detik. Menyelesaikan dalam jendela 70% membutuhkan 2.285,7143 OID per detik. Pada 80 byte per OID, polling memakai 1.024 kbps, atau 1,024 Mbps, dan 11,0592 GB per hari. Angka 80 byte adalah masukan perencanaan, bukan ukuran PDU yang diukur.",
      "pt-br": "Quinhentos equipamentos, 24 itens, 8 OIDs por item e intervalo de 60 segundos dão 96.000 OIDs por ciclo e 1.600 OIDs por segundo. Terminar numa janela de 70% pede 2.285,7143 OIDs por segundo. Com 80 bytes por OID o polling usa 1.024 kbps, ou 1,024 Mbps, e 11,0592 GB por dia. Os 80 bytes são uma entrada de planejamento, não um tamanho de PDU medido."
    },
    method: {
      en: "Each OID is counted as one request and one response whose combined size you supply. GetBulk packing, timeouts and retries are not modelled. The target window is the fraction of the polling interval you allow the collector to occupy. Daily volume assumes the same cycle repeats for 86,400 seconds. Gigabytes are SI units of 10^9 bytes.",
      zh: "每个 OID 按一次请求加一次响应计算，合计字节数由你填写。本页不模拟 GetBulk 打包、超时和重试。目标窗口是你允许采集器占用轮询间隔的比例。日流量假定同样的周期在 86400 秒里重复。吉字节使用 10^9 字节的 SI 单位。",
      es: "Cada OID cuenta como una petición y una respuesta cuyo tamaño conjunto usted indica. No se modelan GetBulk, tiempos de espera ni reintentos. La ventana objetivo es la fracción del intervalo que puede ocupar el colector. El volumen diario supone el mismo ciclo durante 86.400 segundos. Los gigabytes son unidades SI de 10^9 bytes.",
      id: "Setiap OID dihitung sebagai satu permintaan dan satu jawaban yang ukuran gabungannya Anda isi. GetBulk, batas waktu, dan percobaan ulang tidak dimodelkan. Jendela target adalah bagian interval yang boleh dipakai kolektor. Volume harian menganggap siklus yang sama berulang selama 86.400 detik. Gigabyte memakai satuan SI 10^9 byte.",
      "pt-br": "Cada OID conta como um pedido e uma resposta cujo tamanho conjunto você informa. GetBulk, tempos limite e novas tentativas não são modelados. A janela alvo é a fração do intervalo que o coletor pode ocupar. O volume diário assume o mesmo ciclo durante 86.400 segundos. Gigabytes são unidades SI de 10^9 bytes."
    },
    fields: [
      { id: "deviceCount", label: { en: "Monitored devices", zh: "监控设备数", es: "Equipos monitorizados", id: "Perangkat yang dipantau", "pt-br": "Equipamentos monitorados" }, value: "500", example: "500", unit: { en: "devices", zh: "台", es: "equipos", id: "perangkat", "pt-br": "equipamentos" } },
      { id: "itemsPerDevice", label: { en: "Interfaces or items per device", zh: "每台设备的接口或项目数", es: "Interfaces o elementos por equipo", id: "Antarmuka atau item per perangkat", "pt-br": "Interfaces ou itens por equipamento" }, value: "24", example: "24", unit: { en: "items", zh: "个", es: "elementos", id: "item", "pt-br": "itens" } },
      { id: "oidsPerItem", label: { en: "OIDs per interface or item", zh: "每个接口或项目的 OID 数", es: "OID por interfaz o elemento", id: "OID per antarmuka atau item", "pt-br": "OIDs por interface ou item" }, value: "8", example: "8", unit: { en: "OIDs", zh: "个", es: "OID", id: "OID", "pt-br": "OIDs" } },
      { id: "intervalPreset", label: { en: "Polling-interval preset", zh: "轮询间隔预设", es: "Preajuste de intervalo de sondeo", id: "Preset interval polling", "pt-br": "Predefinição de intervalo de polling" }, select: true, fills: true, fillTarget: "pollingIntervalSec", value: "60", example: "60", options: [
        { value: "60", fill: "60", label: { en: "60 seconds", zh: "60 秒", es: "60 segundos", id: "60 detik", "pt-br": "60 segundos" } },
        { value: "300", fill: "300", label: { en: "300 seconds", zh: "300 秒", es: "300 segundos", id: "300 detik", "pt-br": "300 segundos" } },
        { value: "custom", label: { en: "Custom interval", zh: "自定义间隔", es: "Intervalo personalizado", id: "Interval kustom", "pt-br": "Intervalo personalizado" } }
      ] },
      { id: "pollingIntervalSec", label: { en: "Polling interval", zh: "轮询间隔", es: "Intervalo de sondeo", id: "Interval polling", "pt-br": "Intervalo de polling" }, value: "60", example: "60", unit: { en: "seconds", zh: "秒", es: "segundos", id: "detik", "pt-br": "segundos" } },
      { id: "bytesPerOid", label: { en: "Average request and response bytes per OID", zh: "每个 OID 的请求加响应平均字节", es: "Bytes medios de petición y respuesta por OID", id: "Byte rata-rata permintaan dan jawaban per OID", "pt-br": "Bytes médios de pedido e resposta por OID" }, value: "80", example: "80", unit: { en: "bytes", zh: "字节", es: "bytes", id: "byte", "pt-br": "bytes" } },
      { id: "targetWindowPercent", label: { en: "Target max polling-window utilization", zh: "目标最大轮询窗口占用", es: "Utilización máxima objetivo de la ventana", id: "Utilisasi jendela polling maksimum target", "pt-br": "Utilização máxima alvo da janela de polling" }, value: "70", example: "70", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } }
    ],
    outputs: [
      { id: "totalOids", label: { en: "OIDs per polling cycle", zh: "每个轮询周期的 OID 数", es: "OID por ciclo de sondeo", id: "OID per siklus polling", "pt-br": "OIDs por ciclo de polling" }, unit: { en: "OIDs", zh: "个", es: "OID", id: "OID", "pt-br": "OIDs" } },
      { id: "avgOidsPerSec", label: { en: "Average OIDs per second", zh: "平均每秒 OID 数", es: "OID medios por segundo", id: "OID rata-rata per detik", "pt-br": "OIDs médios por segundo" }, unit: { en: "OIDs/s", zh: "个/秒", es: "OID/s", id: "OID/d", "pt-br": "OIDs/s" } },
      { id: "requiredOidsPerSec", label: { en: "Required OIDs per second in the target window", zh: "目标窗口内所需每秒 OID 数", es: "OID por segundo requeridos en la ventana", id: "OID per detik yang diperlukan dalam jendela target", "pt-br": "OIDs por segundo necessários na janela alvo" }, unit: { en: "OIDs/s", zh: "个/秒", es: "OID/s", id: "OID/d", "pt-br": "OIDs/s" } },
      { id: "bandwidthKbps", label: { en: "Estimated polling bandwidth", zh: "估算轮询带宽", es: "Ancho de banda de sondeo estimado", id: "Bandwidth polling perkiraan", "pt-br": "Banda de polling estimada" }, unit: { en: "kbps", zh: "kbps", es: "kbps", id: "kbps", "pt-br": "kbps" } },
      { id: "bandwidthMbps", label: { en: "Estimated polling bandwidth", zh: "估算轮询带宽", es: "Ancho de banda de sondeo estimado", id: "Bandwidth polling perkiraan", "pt-br": "Banda de polling estimada" }, unit: { en: "Mbps", zh: "Mbps", es: "Mbps", id: "Mbps", "pt-br": "Mbps" } },
      { id: "dailyGB", label: { en: "Daily SNMP traffic volume", zh: "每日 SNMP 流量", es: "Volumen diario de tráfico SNMP", id: "Volume trafik SNMP harian", "pt-br": "Volume diário de tráfego SNMP" }, unit: { en: "GB/day", zh: "GB/天", es: "GB/día", id: "GB/hari", "pt-br": "GB/dia" } }
    ],
    faq: {
      en: [["Why 96,000 OIDs?", "500 × 24 × 8 = 96,000 OIDs in one polling cycle."], ["Why 2,285.7143 OIDs per second?", "1,600 ÷ 0.70 = 2,285.7143. The collector must run faster if it may occupy only 70% of the interval."], ["Why 11.0592 GB per day?", "96,000 × 80 bytes × 1,440 cycles = 11,059,200,000 bytes, which is 11.0592 SI gigabytes."], ["Is 80 bytes a standard PDU size?", "No. It is the request-plus-response size you type for this plan."]],
      zh: [["为什么是 96000 个 OID？", "500 × 24 × 8 = 96000，这是一个轮询周期的 OID 数。"], ["为什么是每秒 2285.7143 个 OID？", "1600 ÷ 0.70 = 2285.7143。如果采集器只能占用间隔的 70%，就必须跑得更快。"], ["为什么每天是 11.0592 GB？", "96000 × 80 字节 × 1440 个周期 = 11059200000 字节，即 11.0592 个 SI 吉字节。"], ["80 字节是标准 PDU 大小吗？", "不是。这是你为这次规划填写的请求加响应大小。"]],
      es: [["¿Por qué 96.000 OID?", "500 × 24 × 8 = 96.000 OID en un ciclo."], ["¿Por qué 2.285,7143 OID por segundo?", "1.600 ÷ 0,70 = 2.285,7143. El colector debe ir más rápido si solo puede ocupar el 70% del intervalo."], ["¿Por qué 11,0592 GB al día?", "96.000 × 80 bytes × 1.440 ciclos = 11.059.200.000 bytes, es decir 11,0592 gigabytes SI."], ["¿80 bytes es un tamaño de PDU estándar?", "No. Es el tamaño de petición más respuesta que escribe para este plan."]],
      id: [["Mengapa 96.000 OID?", "500 × 24 × 8 = 96.000 OID dalam satu siklus polling."], ["Mengapa 2.285,7143 OID per detik?", "1.600 ÷ 0,70 = 2.285,7143. Kolektor harus lebih cepat jika hanya boleh memakai 70% interval."], ["Mengapa 11,0592 GB per hari?", "96.000 × 80 byte × 1.440 siklus = 11.059.200.000 byte, yaitu 11,0592 gigabyte SI."], ["Apakah 80 byte ukuran PDU standar?", "Tidak. Itu ukuran permintaan plus jawaban yang Anda ketik untuk rencana ini."]],
      "pt-br": [["Por que 96.000 OIDs?", "500 × 24 × 8 = 96.000 OIDs num ciclo de polling."], ["Por que 2.285,7143 OIDs por segundo?", "1.600 ÷ 0,70 = 2.285,7143. O coletor precisa ir mais rápido se só puder ocupar 70% do intervalo."], ["Por que 11,0592 GB por dia?", "96.000 × 80 bytes × 1.440 ciclos = 11.059.200.000 bytes, ou 11,0592 gigabytes SI."], ["80 bytes é um tamanho padrão de PDU?", "Não. É o tamanho de pedido mais resposta que você informa para este plano."]]
    },
    errors: {
      en: { "device-range": "Enter 0 to 10000000 monitored devices.", "item-range": "Enter 0 to 100000 items per device.", "oid-range": "Enter 0 to 10000 OIDs per item.", "interval-range": "The polling interval must be greater than 0 and at most 86400 seconds.", "bytes-range": "Bytes per OID must be greater than 0 and at most 65535.", "window-range": "The target window must be greater than 0 and at most 100%." },
      zh: { "device-range": "监控设备数请填 0 到 10000000 的整数。", "item-range": "每台设备项目数请填 0 到 100000 的整数。", "oid-range": "每项目 OID 数请填 0 到 10000 的整数。", "interval-range": "轮询间隔要大于 0，并且不超过 86400 秒。", "bytes-range": "每 OID 字节数要大于 0，并且不超过 65535。", "window-range": "目标窗口要大于 0，并且不超过 100%。" },
      es: { "device-range": "Indique de 0 a 10000000 equipos.", "item-range": "Indique de 0 a 100000 elementos por equipo.", "oid-range": "Indique de 0 a 10000 OID por elemento.", "interval-range": "El intervalo debe ser mayor que 0 y como máximo 86400 segundos.", "bytes-range": "Los bytes por OID deben ser mayores que 0 y como máximo 65535.", "window-range": "La ventana objetivo debe ser mayor que 0 y como máximo 100%." },
      id: { "device-range": "Isi 0 sampai 10000000 perangkat.", "item-range": "Isi 0 sampai 100000 item per perangkat.", "oid-range": "Isi 0 sampai 10000 OID per item.", "interval-range": "Interval polling harus lebih dari 0 dan paling banyak 86400 detik.", "bytes-range": "Byte per OID harus lebih dari 0 dan paling banyak 65535.", "window-range": "Jendela target harus lebih dari 0 dan paling banyak 100%." },
      "pt-br": { "device-range": "Informe de 0 a 10000000 equipamentos.", "item-range": "Informe de 0 a 100000 itens por equipamento.", "oid-range": "Informe de 0 a 10000 OIDs por item.", "interval-range": "O intervalo deve ser maior que 0 e no máximo 86400 segundos.", "bytes-range": "Os bytes por OID devem ser maiores que 0 e no máximo 65535.", "window-range": "A janela alvo deve ser maior que 0 e no máximo 100%." }
    },
    sources: ["https://www.rfc-editor.org/rfc/rfc3416", "https://www.rfc-editor.org/rfc/rfc3411", "https://www.rfc-editor.org/rfc/rfc2578"],
    flowName: {
      en: "Size the SNMP poll, then forecast collector capacity",
      zh: "先估算 SNMP 轮询，再预测采集容量",
      es: "Dimensione el sondeo SNMP y después prevea la capacidad del colector",
      id: "Ukur polling SNMP, lalu perkirakan kapasitas kolektor",
      "pt-br": "Dimensione o polling SNMP e depois preveja a capacidade do coletor"
    },
    flowDesc: {
      en: "Count OIDs, rate and daily volume, then open the network capacity forecast planner.",
      zh: "先算出 OID、速率和日流量，再打开网络容量预测规划器。",
      es: "Cuente OID, tasa y volumen diario, y abra el planificador de previsión de capacidad.",
      id: "Hitung OID, laju, dan volume harian, lalu buka perencana perkiraan kapasitas jaringan.",
      "pt-br": "Conte OIDs, taxa e volume diário, e abra o planejador de previsão de capacidade."
    },
    stepAction: {
      en: "Read OIDs per cycle, polling rate, bandwidth and daily volume",
      zh: "查看每周期 OID、轮询速率、带宽和日流量",
      es: "Lea OID por ciclo, tasa, ancho de banda y volumen diario",
      id: "Baca OID per siklus, laju polling, bandwidth, dan volume harian",
      "pt-br": "Leia OIDs por ciclo, taxa, banda e volume diário"
    },
    partnerAction: {
      en: "Forecast growth of the monitored network",
      zh: "预测被监控网络的增长",
      es: "Prevea el crecimiento de la red monitorizada",
      id: "Perkirakan pertumbuhan jaringan yang dipantau",
      "pt-br": "Preveja o crescimento da rede monitorada"
    }
  },
  {
    id: "dhcp-scope-capacity-calculator",
    order: 92,
    category: "network",
    domain: "ip-networking",
    icon: "DH",
    engine: "NEL_DhcpScope",
    primary: "poolSize",
    partner: "vlan-ip-capacity-planner",
    related: ["vlan-ip-capacity-planner", "subnet-calculator", "dns-ttl-propagation-calculator"],
    workflow: "dhcp-scope-and-vlan-capacity",
    hero: { en: "DHCP SCOPE", zh: "DHCP 地址池", es: "ÁMBITO DHCP", id: "LINGKUP DHCP", "pt-br": "ESCOPO DHCP" },
    name: {
      en: "DHCP Scope Capacity Calculator",
      zh: "DHCP 地址池容量计算器",
      es: "Calculadora de capacidad de ámbito DHCP",
      id: "Kalkulator kapasitas lingkup DHCP",
      "pt-br": "Calculadora de capacidade de escopo DHCP"
    },
    seo: {
      en: "DHCP Scope Capacity: Pool Size, Utilization, Lease Renewals | NetEngineerLab",
      zh: "DHCP 地址池容量：可用池、利用率与租约续租 | NetEngineerLab",
      es: "Capacidad de ámbito DHCP: tamaño del pool, utilización y renovaciones | NetEngineerLab",
      id: "Kapasitas lingkup DHCP: ukuran kolam, utilisasi, dan pembaruan sewa | NetEngineerLab",
      "pt-br": "Capacidade de escopo DHCP: tamanho do pool, utilização e renovações | NetEngineerLab"
    },
    description: {
      en: "Turn an IPv4 prefix, reserved addresses, peak clients, lease time and a utilization threshold into DHCP pool size and status.",
      zh: "按 IPv4 前缀、保留地址、峰值客户端、租期和利用率阈值，算出 DHCP 地址池大小和状态。",
      es: "Pase un prefijo IPv4, direcciones reservadas, clientes pico, tiempo de concesión y un umbral a tamaño de pool y estado DHCP.",
      id: "Ubah prefiks IPv4, alamat cadangan, klien puncak, masa sewa, dan ambang utilisasi menjadi ukuran kolam dan status DHCP.",
      "pt-br": "Transforme um prefixo IPv4, endereços reservados, clientes de pico, tempo de concessão e um limiar em tamanho de pool e estado DHCP."
    },
    tags: {
      en: ["DHCP", "Scope", "Lease"],
      zh: ["DHCP", "地址池", "租约"],
      es: ["DHCP", "Ámbito", "Concesión"],
      id: ["DHCP", "Lingkup", "Sewa"],
      "pt-br": ["DHCP", "Escopo", "Concessão"]
    },
    formula: {
      en: "Usable hosts = 2^(32 − prefix) − 2. Dynamic pool = usable hosts − reserved addresses. Utilization = peak clients ÷ pool. Renewals per hour = peak clients × 2 ÷ lease hours, assuming T1 at 50% of the lease.",
      zh: "可用主机地址 = 2^(32 − 前缀) − 2。动态池 = 可用主机地址 − 保留地址。利用率 = 峰值客户端 ÷ 地址池。每小时续租 = 峰值客户端 × 2 ÷ 租期小时，假定 T1 在租期的 50%。",
      es: "Hosts útiles = 2^(32 − prefijo) − 2. Pool dinámico = hosts útiles − reservas. Utilización = clientes pico ÷ pool. Renovaciones por hora = clientes pico × 2 ÷ horas de concesión, con T1 al 50% de la concesión.",
      id: "Host terpakai = 2^(32 − prefiks) − 2. Kolam dinamis = host terpakai − alamat cadangan. Utilisasi = klien puncak ÷ kolam. Pembaruan per jam = klien puncak × 2 ÷ jam sewa, dengan T1 pada 50% masa sewa.",
      "pt-br": "Hosts úteis = 2^(32 − prefixo) − 2. Pool dinâmico = hosts úteis − reservas. Utilização = clientes de pico ÷ pool. Renovações por hora = clientes de pico × 2 ÷ horas de concessão, com T1 a 50% da concessão."
    },
    about: {
      en: "A /24 has 254 usable host addresses. Ten reserved addresses leave a dynamic pool of 244. One hundred eighty peak clients use 73.7705% of that pool and leave 64 free addresses. With an 8-hour lease, T1 renewal at 50% of the lease is 45 renewals per hour. Against an 80% threshold the default example is a pass. This page does not talk to a DHCP server.",
      zh: "/24 有 254 个可用主机地址。保留 10 个后，动态池是 244。峰值 180 个客户端占用 73.7705%，剩余 64 个空闲地址。租期 8 小时、T1 在 50% 时，每小时续租 45 次。对照 80% 阈值，默认例子是通过。本页不连接 DHCP 服务器。",
      es: "Un /24 tiene 254 direcciones de host útiles. Diez reservas dejan un pool dinámico de 244. Ciento ochenta clientes pico usan el 73,7705% y dejan 64 libres. Con una concesión de 8 horas, T1 al 50% da 45 renovaciones por hora. Frente a un umbral del 80% el ejemplo es apto. Esta página no habla con un servidor DHCP.",
      id: "Sebuah /24 punya 254 alamat host terpakai. Sepuluh alamat cadangan menyisakan kolam dinamis 244. Seratus delapan puluh klien puncak memakai 73,7705% dan menyisakan 64 alamat. Dengan sewa 8 jam, T1 pada 50% menghasilkan 45 pembaruan per jam. Terhadap ambang 80% contoh bawaan lulus. Halaman ini tidak berbicara dengan server DHCP.",
      "pt-br": "Um /24 tem 254 endereços de host úteis. Dez reservas deixam um pool dinâmico de 244. Cento e oitenta clientes de pico usam 73,7705% e deixam 64 livres. Com concessão de 8 horas, T1 a 50% dá 45 renovações por hora. Diante de um limiar de 80% o exemplo padrão é aprovado. Esta página não fala com um servidor DHCP."
    },
    method: {
      en: "The prefix presets fill 20 through 24; you can type another prefix from 8 to 30. Network and broadcast addresses are excluded by the minus 2. Reserved addresses cover the gateway, infrastructure and exclusions you count. Warning means utilization is above the threshold but the pool still holds the peak. Fail means the peak exceeds the pool. Renewals assume every leased client renews at T1.",
      zh: "前缀预设会填入 20 到 24，你也可以填写 8 到 30 的其他前缀。网络地址和广播地址用减 2 排除。保留地址包括网关、基础设施和你计入的排除地址。警告表示利用率超过阈值，但地址池仍能放下峰值。失败表示峰值超过地址池。续租假定每个已租客户端都在 T1 续租。",
      es: "Los preajustes rellenan del 20 al 24; puede escribir otro prefijo de 8 a 30. Las direcciones de red y difusión se excluyen con el menos 2. Las reservas cubren la puerta de enlace, la infraestructura y las exclusiones. Aviso significa que la utilización supera el umbral pero el pool aún cabe el pico. Fallo significa que el pico supera el pool. Las renovaciones suponen que cada cliente renueva en T1.",
      id: "Preset prefiks mengisi 20 sampai 24; Anda dapat mengetik prefiks lain dari 8 sampai 30. Alamat jaringan dan siaran dikecualikan dengan minus 2. Alamat cadangan mencakup gerbang, infrastruktur, dan pengecualian. Peringatan berarti utilisasi di atas ambang tetapi kolam masih menampung puncak. Gagal berarti puncak melebihi kolam. Pembaruan menganggap setiap klien memperbarui pada T1.",
      "pt-br": "As predefinições preenchem de 20 a 24; você pode informar outro prefixo de 8 a 30. Os endereços de rede e difusão saem com o menos 2. As reservas cobrem o gateway, a infraestrutura e as exclusões. Alerta significa utilização acima do limiar, mas o pool ainda comporta o pico. Falha significa que o pico ultrapassa o pool. As renovações assumem que cada cliente renova em T1."
    },
    fields: [
      { id: "prefixPreset", label: { en: "IPv4 prefix preset", zh: "IPv4 前缀预设", es: "Preajuste de prefijo IPv4", id: "Preset prefiks IPv4", "pt-br": "Predefinição de prefixo IPv4" }, select: true, fills: true, fillTarget: "prefixLength", value: "24", example: "24", options: [
        { value: "24", fill: "24", label: { en: "/24", zh: "/24", es: "/24", id: "/24", "pt-br": "/24" } },
        { value: "23", fill: "23", label: { en: "/23", zh: "/23", es: "/23", id: "/23", "pt-br": "/23" } },
        { value: "22", fill: "22", label: { en: "/22", zh: "/22", es: "/22", id: "/22", "pt-br": "/22" } },
        { value: "21", fill: "21", label: { en: "/21", zh: "/21", es: "/21", id: "/21", "pt-br": "/21" } },
        { value: "20", fill: "20", label: { en: "/20", zh: "/20", es: "/20", id: "/20", "pt-br": "/20" } },
        { value: "custom", label: { en: "Custom prefix", zh: "自定义前缀", es: "Prefijo personalizado", id: "Prefiks kustom", "pt-br": "Prefixo personalizado" } }
      ] },
      { id: "prefixLength", label: { en: "IPv4 subnet prefix length", zh: "IPv4 子网前缀长度", es: "Longitud de prefijo IPv4", id: "Panjang prefiks subnet IPv4", "pt-br": "Comprimento do prefixo IPv4" }, value: "24", example: "24", unit: { en: "prefix", zh: "前缀", es: "prefijo", id: "prefiks", "pt-br": "prefixo" } },
      { id: "reservedCount", label: { en: "Reserved or static addresses", zh: "保留或静态地址数", es: "Direcciones reservadas o estáticas", id: "Alamat cadangan atau statis", "pt-br": "Endereços reservados ou estáticos" }, value: "10", example: "10", unit: { en: "addresses", zh: "个", es: "direcciones", id: "alamat", "pt-br": "endereços" } },
      { id: "peakClients", label: { en: "Peak concurrent DHCP clients", zh: "峰值并发 DHCP 客户端", es: "Clientes DHCP concurrentes pico", id: "Klien DHCP bersamaan puncak", "pt-br": "Clientes DHCP simultâneos de pico" }, value: "180", example: "180", unit: { en: "clients", zh: "台", es: "clientes", id: "klien", "pt-br": "clientes" } },
      { id: "leaseHours", label: { en: "Lease duration", zh: "租期", es: "Duración de la concesión", id: "Masa sewa", "pt-br": "Duração da concessão" }, value: "8", example: "8", step: "0.1", unit: { en: "hours", zh: "小时", es: "horas", id: "jam", "pt-br": "horas" } },
      { id: "thresholdPercent", label: { en: "Target utilization threshold", zh: "目标利用率阈值", es: "Umbral de utilización objetivo", id: "Ambang utilisasi target", "pt-br": "Limiar de utilização alvo" }, value: "80", example: "80", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } }
    ],
    outputs: [
      { id: "usableHosts", label: { en: "Usable host addresses", zh: "可用主机地址数", es: "Direcciones de host útiles", id: "Alamat host terpakai", "pt-br": "Endereços de host úteis" }, unit: { en: "addresses", zh: "个", es: "direcciones", id: "alamat", "pt-br": "endereços" } },
      { id: "poolSize", label: { en: "Dynamic DHCP pool size", zh: "动态 DHCP 地址池大小", es: "Tamaño del pool DHCP dinámico", id: "Ukuran kolam DHCP dinamis", "pt-br": "Tamanho do pool DHCP dinâmico" }, unit: { en: "addresses", zh: "个", es: "direcciones", id: "alamat", "pt-br": "endereços" } },
      { id: "utilizationPercent", label: { en: "Peak pool utilization", zh: "峰值地址池利用率", es: "Utilización pico del pool", id: "Utilisasi kolam puncak", "pt-br": "Utilização de pico do pool" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "remainingFree", label: { en: "Remaining free addresses", zh: "剩余空闲地址", es: "Direcciones libres restantes", id: "Alamat bebas yang tersisa", "pt-br": "Endereços livres restantes" }, unit: { en: "addresses", zh: "个", es: "direcciones", id: "alamat", "pt-br": "endereços" } },
      { id: "renewalsPerHour", label: { en: "Estimated lease renewals per hour", zh: "估算每小时租约续租次数", es: "Renovaciones de concesión por hora", id: "Perkiraan pembaruan sewa per jam", "pt-br": "Renovações de concessão por hora" }, unit: { en: "renewals/h", zh: "次/小时", es: "renov./h", id: "pembaruan/j", "pt-br": "renov./h" } },
      { id: "scopeStatus", label: { en: "Against the utilization threshold", zh: "对照利用率阈值", es: "Frente al umbral de utilización", id: "Terhadap ambang utilisasi", "pt-br": "Diante do limiar de utilização" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } }
    ],
    status: passWarnFail,
    faq: {
      en: [["Why 254 usable addresses?", "2^(32−24) − 2 = 254. The network and broadcast addresses are excluded."], ["Why is the pool 244?", "254 − 10 reserved addresses = 244 dynamic addresses."], ["Why 45 renewals per hour?", "T1 is half of the 8-hour lease, so 180 clients renew twice in 8 hours: 180 × 2 ÷ 8 = 45."], ["Does a warning mean clients cannot get a lease?", "No. Warning means utilization is above the threshold you set. Fail means the peak exceeds the pool."]],
      zh: [["为什么可用地址是 254？", "2^(32−24) − 2 = 254。网络地址和广播地址被排除。"], ["为什么地址池是 244？", "254 − 10 个保留地址 = 244 个动态地址。"], ["为什么每小时续租 45 次？", "T1 是 8 小时租期的一半，所以 180 个客户端在 8 小时内续租两次：180 × 2 ÷ 8 = 45。"], ["警告是否表示客户端拿不到租约？", "不是。警告表示利用率超过你设的阈值。失败表示峰值超过地址池。"]],
      es: [["¿Por qué 254 direcciones útiles?", "2^(32−24) − 2 = 254. Se excluyen red y difusión."], ["¿Por qué el pool es 244?", "254 − 10 reservas = 244 direcciones dinámicas."], ["¿Por qué 45 renovaciones por hora?", "T1 es la mitad de la concesión de 8 horas, así que 180 clientes renuevan dos veces en 8 horas: 180 × 2 ÷ 8 = 45."], ["¿Un aviso significa que no hay concesión?", "No. Aviso significa utilización por encima del umbral. Fallo significa que el pico supera el pool."]],
      id: [["Mengapa 254 alamat terpakai?", "2^(32−24) − 2 = 254. Alamat jaringan dan siaran dikecualikan."], ["Mengapa kolam 244?", "254 − 10 cadangan = 244 alamat dinamis."], ["Mengapa 45 pembaruan per jam?", "T1 adalah setengah sewa 8 jam, jadi 180 klien memperbarui dua kali dalam 8 jam: 180 × 2 ÷ 8 = 45."], ["Apakah peringatan berarti klien tidak mendapat sewa?", "Tidak. Peringatan berarti utilisasi di atas ambang. Gagal berarti puncak melebihi kolam."]],
      "pt-br": [["Por que 254 endereços úteis?", "2^(32−24) − 2 = 254. Rede e difusão ficam de fora."], ["Por que o pool é 244?", "254 − 10 reservas = 244 endereços dinâmicos."], ["Por que 45 renovações por hora?", "T1 é metade da concessão de 8 horas, então 180 clientes renovam duas vezes em 8 horas: 180 × 2 ÷ 8 = 45."], ["Um alerta significa que o cliente não recebe concessão?", "Não. Alerta significa utilização acima do limiar. Falha significa que o pico ultrapassa o pool."]]
    },
    errors: {
      en: { "prefix-range": "Enter a prefix length from 8 to 30.", "reserved-range": "Reserved addresses must be a whole number from 0 up to the usable host count.", "pool-empty": "Reserved addresses leave no dynamic DHCP pool.", "client-range": "Enter 0 to 10000000 peak clients.", "lease-range": "Lease duration must be greater than 0 and at most 8760 hours.", "threshold-range": "The threshold must be greater than 0 and at most 100%." },
      zh: { "prefix-range": "前缀长度请填 8 到 30 的整数。", "reserved-range": "保留地址必须是 0 到可用主机数之间的整数。", "pool-empty": "保留地址已经占满，没有动态 DHCP 地址池。", "client-range": "峰值客户端请填 0 到 10000000 的整数。", "lease-range": "租期要大于 0，并且不超过 8760 小时。", "threshold-range": "阈值要大于 0，并且不超过 100%。" },
      es: { "prefix-range": "Indique un prefijo de 8 a 30.", "reserved-range": "Las reservas deben ser un entero entre 0 y los hosts útiles.", "pool-empty": "Las reservas no dejan pool DHCP dinámico.", "client-range": "Indique de 0 a 10000000 clientes pico.", "lease-range": "La concesión debe ser mayor que 0 y como máximo 8760 horas.", "threshold-range": "El umbral debe ser mayor que 0 y como máximo 100%." },
      id: { "prefix-range": "Isi panjang prefiks dari 8 sampai 30.", "reserved-range": "Alamat cadangan harus bilangan bulat dari 0 sampai jumlah host terpakai.", "pool-empty": "Alamat cadangan tidak menyisakan kolam DHCP dinamis.", "client-range": "Isi 0 sampai 10000000 klien puncak.", "lease-range": "Masa sewa harus lebih dari 0 dan paling banyak 8760 jam.", "threshold-range": "Ambang harus lebih dari 0 dan paling banyak 100%." },
      "pt-br": { "prefix-range": "Informe um prefixo de 8 a 30.", "reserved-range": "As reservas devem ser um inteiro de 0 até os hosts úteis.", "pool-empty": "As reservas não deixam pool DHCP dinâmico.", "client-range": "Informe de 0 a 10000000 clientes de pico.", "lease-range": "A concessão deve ser maior que 0 e no máximo 8760 horas.", "threshold-range": "O limiar deve ser maior que 0 e no máximo 100%." }
    },
    sources: ["https://www.rfc-editor.org/rfc/rfc2131", "https://www.rfc-editor.org/rfc/rfc2132", "https://www.rfc-editor.org/rfc/rfc1918"],
    flowName: {
      en: "Size the DHCP pool, then check the VLAN address plan",
      zh: "先估算 DHCP 地址池，再核对 VLAN 地址规划",
      es: "Dimensione el pool DHCP y después revise el plan de direcciones VLAN",
      id: "Ukur kolam DHCP, lalu periksa rencana alamat VLAN",
      "pt-br": "Dimensione o pool DHCP e depois confira o plano de endereços VLAN"
    },
    flowDesc: {
      en: "Count the dynamic pool and lease renewals, then open the VLAN and IP capacity planner.",
      zh: "先算出动态地址池和续租次数，再打开 VLAN 与 IP 容量规划器。",
      es: "Cuente el pool dinámico y las renovaciones, y abra el planificador de capacidad VLAN e IP.",
      id: "Hitung kolam dinamis dan pembaruan sewa, lalu buka perencana kapasitas VLAN dan IP.",
      "pt-br": "Conte o pool dinâmico e as renovações, e abra o planejador de capacidade VLAN e IP."
    },
    stepAction: {
      en: "Read pool size, utilization, renewals and threshold status",
      zh: "查看地址池大小、利用率、续租和阈值状态",
      es: "Lea el tamaño del pool, la utilización, las renovaciones y el estado",
      id: "Baca ukuran kolam, utilisasi, pembaruan, dan status ambang",
      "pt-br": "Leia o tamanho do pool, a utilização, as renovações e o estado"
    },
    partnerAction: {
      en: "Check VLAN host capacity, reserved addresses and growth",
      zh: "核对 VLAN 主机容量、保留地址和增长",
      es: "Revise la capacidad de hosts VLAN, las reservas y el crecimiento",
      id: "Periksa kapasitas host VLAN, alamat cadangan, dan pertumbuhan",
      "pt-br": "Confira a capacidade de hosts VLAN, as reservas e o crescimento"
    }
  },
  {
    id: "wan-failover-capacity-planner",
    order: 93,
    category: "transport",
    domain: "transport",
    icon: "WF",
    engine: "NEL_WanFailover",
    primary: "failoverAllPercent",
    partner: "network-capacity-forecast-planner",
    related: ["network-capacity-forecast-planner", "path-availability-calculator", "switch-uplink-oversubscription-calculator"],
    workflow: "wan-failover-and-capacity-forecast",
    hero: { en: "WAN FAILOVER", zh: "广域网切换", es: "CONMUTACIÓN WAN", id: "FAILOVER WAN", "pt-br": "FAILOVER WAN" },
    name: {
      en: "WAN Failover Capacity Planner",
      zh: "广域网故障切换容量规划器",
      es: "Planificador de capacidad de conmutación WAN",
      id: "Perencana kapasitas failover WAN",
      "pt-br": "Planejador de capacidade de failover WAN"
    },
    seo: {
      en: "WAN Failover Capacity: Backup Utilization, Headroom, Critical Traffic | NetEngineerLab",
      zh: "广域网切换容量：备份利用率、余量与关键流量 | NetEngineerLab",
      es: "Capacidad de conmutación WAN: utilización de respaldo, margen y tráfico crítico | NetEngineerLab",
      id: "Kapasitas failover WAN: utilisasi cadangan, sisa, dan trafik kritis | NetEngineerLab",
      "pt-br": "Capacidade de failover WAN: utilização do backup, folga e tráfego crítico | NetEngineerLab"
    },
    description: {
      en: "Compare primary and backup WAN bandwidth with critical and bulk demand, and see whether failover keeps all traffic or only critical traffic inside the utilization cap.",
      zh: "把主备广域网带宽与关键、尽力而为流量对照，看切换后是全部流量还是仅关键流量仍在利用率上限内。",
      es: "Compare el ancho de banda WAN principal y de respaldo con la demanda crítica y de mejor esfuerzo, y vea si la conmutación mantiene todo el tráfico o solo el crítico dentro del tope.",
      id: "Bandingkan bandwidth WAN utama dan cadangan dengan kebutuhan kritis dan best-effort, lalu lihat apakah failover menjaga semua trafik atau hanya trafik kritis di dalam batas utilisasi.",
      "pt-br": "Compare a banda WAN principal e de backup com a demanda crítica e de melhor esforço, e veja se o failover mantém todo o tráfego ou só o crítico dentro do teto."
    },
    tags: {
      en: ["WAN", "Failover", "Backup"],
      zh: ["广域网", "切换", "备份"],
      es: ["WAN", "Conmutación", "Respaldo"],
      id: ["WAN", "Failover", "Cadangan"],
      "pt-br": ["WAN", "Failover", "Backup"]
    },
    formula: {
      en: "Total demand = critical + bulk. Normal utilization = total ÷ primary. Failover utilization = total ÷ backup, and critical ÷ backup. Headroom = backup × threshold − total demand.",
      zh: "总需求 = 关键流量 + 尽力而为流量。正常利用率 = 总需求 ÷ 主链路。切换利用率 = 总需求 ÷ 备份链路，以及关键流量 ÷ 备份链路。余量 = 备份链路 × 阈值 − 总需求。",
      es: "Demanda total = crítica + mejor esfuerzo. Utilización normal = total ÷ principal. Utilización en conmutación = total ÷ respaldo, y crítica ÷ respaldo. Margen = respaldo × umbral − demanda total.",
      id: "Kebutuhan total = kritis + best-effort. Utilisasi normal = total ÷ utama. Utilisasi failover = total ÷ cadangan, dan kritis ÷ cadangan. Sisa = cadangan × ambang − kebutuhan total.",
      "pt-br": "Demanda total = crítica + melhor esforço. Utilização normal = total ÷ principal. Utilização no failover = total ÷ backup, e crítica ÷ backup. Folga = backup × limiar − demanda total."
    },
    about: {
      en: "A 1,000 Mbps primary, a 500 Mbps backup, 200 Mbps of critical traffic and 150 Mbps of bulk traffic give 350 Mbps total demand. The primary runs at 35%. After failover the backup runs at 70% with all traffic and 40% with critical traffic only. At an 80% cap the usable backup is 400 Mbps, so 50 Mbps remain and the default example is a pass. Warning means only critical traffic still fits. Fail means critical traffic also exceeds the cap.",
      zh: "主链路 1000 Mbps、备份 500 Mbps、关键流量 200 Mbps、尽力而为 150 Mbps 时，总需求 350 Mbps。主链路利用率 35%。切换后，全部流量走备份是 70%，仅关键流量是 40%。上限 80% 时备份可用 400 Mbps，还剩 50 Mbps，默认例子是通过。警告表示只有关键流量仍能放下。失败表示关键流量也超过上限。",
      es: "Un principal de 1.000 Mbps, un respaldo de 500 Mbps, 200 Mbps críticos y 150 Mbps de mejor esfuerzo dan 350 Mbps. El principal va al 35%. Tras la conmutación el respaldo va al 70% con todo el tráfico y al 40% solo con el crítico. Con un tope del 80% el respaldo útil es 400 Mbps, quedan 50 Mbps y el ejemplo es apto. Aviso significa que solo cabe el tráfico crítico. Fallo significa que el crítico también supera el tope.",
      id: "Utama 1.000 Mbps, cadangan 500 Mbps, trafik kritis 200 Mbps, dan best-effort 150 Mbps memberi kebutuhan total 350 Mbps. Utama berjalan pada 35%. Setelah failover, cadangan berjalan pada 70% dengan semua trafik dan 40% hanya dengan trafik kritis. Pada batas 80%, cadangan terpakai adalah 400 Mbps, tersisa 50 Mbps, dan contoh bawaan lulus. Peringatan berarti hanya trafik kritis yang masih muat. Gagal berarti trafik kritis juga melebihi batas.",
      "pt-br": "Um principal de 1.000 Mbps, um backup de 500 Mbps, 200 Mbps críticos e 150 Mbps de melhor esforço dão 350 Mbps. O principal fica em 35%. Depois do failover o backup fica em 70% com todo o tráfego e em 40% só com o crítico. Com teto de 80% o backup útil é 400 Mbps, restam 50 Mbps e o exemplo padrão é aprovado. Alerta significa que só o tráfego crítico ainda cabe. Falha significa que o crítico também ultrapassa o teto."
    },
    method: {
      en: "Choose Mbps or Gbps; every bandwidth and demand figure uses that unit, and the results are shown in Mbps. The threshold is the utilization you allow on the backup during failover. Pass means all traffic stays at or below that cap. Warning means all traffic exceeds the cap but critical traffic does not. Fail means critical traffic also exceeds the cap. This page does not model routing convergence or QoS queues.",
      zh: "先选 Mbps 或 Gbps；所有带宽和需求都用这个单位，结果以 Mbps 显示。阈值是切换期间允许备份链路达到的利用率。通过表示全部流量不超过该上限。警告表示全部流量超限，但关键流量没有超。失败表示关键流量也超限。本页不模拟路由收敛或 QoS 队列。",
      es: "Elija Mbps o Gbps; todas las cifras usan esa unidad y los resultados se muestran en Mbps. El umbral es la utilización permitida en el respaldo durante la conmutación. Apto significa que todo el tráfico queda en el tope o por debajo. Aviso significa que el total lo supera pero el crítico no. Fallo significa que el crítico también lo supera. Esta página no modela convergencia ni colas QoS.",
      id: "Pilih Mbps atau Gbps; setiap angka bandwidth dan kebutuhan memakai satuan itu, dan hasil ditampilkan dalam Mbps. Ambang adalah utilisasi yang diizinkan pada cadangan saat failover. Lulus berarti semua trafik tetap pada atau di bawah batas. Peringatan berarti semua trafik melebihi batas tetapi trafik kritis tidak. Gagal berarti trafik kritis juga melebihi batas. Halaman ini tidak memodelkan konvergensi atau antrean QoS.",
      "pt-br": "Escolha Mbps ou Gbps; todos os valores usam essa unidade e os resultados aparecem em Mbps. O limiar é a utilização permitida no backup durante o failover. Aprovado significa que todo o tráfego fica no teto ou abaixo. Alerta significa que o total ultrapassa o teto, mas o crítico não. Falha significa que o crítico também ultrapassa. Esta página não modela convergência nem filas de QoS."
    },
    fields: [
      { id: "bandwidthUnit", label: { en: "Bandwidth unit", zh: "带宽单位", es: "Unidad de ancho de banda", id: "Satuan bandwidth", "pt-br": "Unidade de banda" }, select: true, value: "Mbps", example: "Mbps", options: ["Mbps", "Gbps"] },
      { id: "primaryBandwidth", label: { en: "Primary WAN link bandwidth", zh: "主用广域网链路带宽", es: "Ancho de banda del enlace WAN principal", id: "Bandwidth tautan WAN utama", "pt-br": "Banda do enlace WAN principal" }, value: "1000", example: "1000", step: "0.001", unit: { en: "selected unit", zh: "所选单位", es: "unidad elegida", id: "satuan terpilih", "pt-br": "unidade escolhida" } },
      { id: "backupBandwidth", label: { en: "Backup WAN link bandwidth", zh: "备用广域网链路带宽", es: "Ancho de banda del enlace WAN de respaldo", id: "Bandwidth tautan WAN cadangan", "pt-br": "Banda do enlace WAN de backup" }, value: "500", example: "500", step: "0.001", unit: { en: "selected unit", zh: "所选单位", es: "unidad elegida", id: "satuan terpilih", "pt-br": "unidade escolhida" } },
      { id: "criticalDemand", label: { en: "Critical or priority traffic demand", zh: "关键或优先业务需求", es: "Demanda de tráfico crítico o prioritario", id: "Kebutuhan trafik kritis atau prioritas", "pt-br": "Demanda de tráfego crítico ou prioritário" }, value: "200", example: "200", step: "0.001", unit: { en: "selected unit", zh: "所选单位", es: "unidad elegida", id: "satuan terpilih", "pt-br": "unidade escolhida" } },
      { id: "bulkDemand", label: { en: "Best-effort or bulk traffic demand", zh: "尽力而为或批量业务需求", es: "Demanda de tráfico de mejor esfuerzo", id: "Kebutuhan trafik best-effort atau bulk", "pt-br": "Demanda de tráfego de melhor esforço" }, value: "150", example: "150", step: "0.001", unit: { en: "selected unit", zh: "所选单位", es: "unidad elegida", id: "satuan terpilih", "pt-br": "unidade escolhida" } },
      { id: "thresholdPercent", label: { en: "Target max utilization during failover", zh: "切换期间目标最大利用率", es: "Utilización máxima objetivo durante la conmutación", id: "Utilisasi maksimum target saat failover", "pt-br": "Utilização máxima alvo durante o failover" }, value: "80", example: "80", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } }
    ],
    outputs: [
      { id: "totalDemandMbps", label: { en: "Total combined traffic demand", zh: "合计业务需求", es: "Demanda total combinada", id: "Total kebutuhan trafik gabungan", "pt-br": "Demanda total combinada" }, unit: { en: "Mbps", zh: "Mbps", es: "Mbps", id: "Mbps", "pt-br": "Mbps" } },
      { id: "normalUtilPercent", label: { en: "Normal utilization on the primary link", zh: "主链路正常利用率", es: "Utilización normal del enlace principal", id: "Utilisasi normal pada tautan utama", "pt-br": "Utilização normal no enlace principal" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "failoverAllPercent", label: { en: "Failover utilization on the backup for all traffic", zh: "全部流量切到备份后的利用率", es: "Utilización del respaldo con todo el tráfico", id: "Utilisasi cadangan untuk semua trafik", "pt-br": "Utilização do backup com todo o tráfego" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "failoverCriticalPercent", label: { en: "Failover utilization on the backup for critical traffic only", zh: "仅关键流量切到备份后的利用率", es: "Utilización del respaldo solo con tráfico crítico", id: "Utilisasi cadangan hanya untuk trafik kritis", "pt-br": "Utilização do backup só com tráfego crítico" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "headroomMbps", label: { en: "Capacity headroom or deficit during failover", zh: "切换期间的容量余量或缺口", es: "Margen o déficit de capacidad en la conmutación", id: "Sisa atau defisit kapasitas saat failover", "pt-br": "Folga ou déficit de capacidade no failover" }, unit: { en: "Mbps", zh: "Mbps", es: "Mbps", id: "Mbps", "pt-br": "Mbps" } },
      { id: "failoverStatus", label: { en: "Full-traffic and critical-only survival", zh: "全部流量与仅关键流量能否保住", es: "Supervivencia de todo el tráfico y solo del crítico", id: "Kelangsungan semua trafik dan hanya trafik kritis", "pt-br": "Sobrevivência de todo o tráfego e só do crítico" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } }
    ],
    status: wanStatus,
    faq: {
      en: [["Why is total demand 350 Mbps?", "200 Mbps critical plus 150 Mbps bulk is 350 Mbps."], ["Why is failover utilization 70%?", "350 ÷ 500 = 70% if every class moves to the backup."], ["Why is the headroom 50 Mbps?", "500 × 80% = 400 Mbps usable. 400 − 350 = 50 Mbps."], ["What does a warning mean?", "All traffic exceeds the backup cap, but critical traffic still fits. Bulk traffic would need to be shed."]],
      zh: [["为什么总需求是 350 Mbps？", "关键 200 Mbps 加尽力而为 150 Mbps 是 350 Mbps。"], ["为什么切换利用率是 70%？", "如果各类流量都切到备份，350 ÷ 500 = 70%。"], ["为什么余量是 50 Mbps？", "500 × 80% = 400 Mbps 可用。400 − 350 = 50 Mbps。"], ["警告表示什么？", "全部流量超过备份上限，但关键流量仍能放下。批量流量需要被丢掉。"]],
      es: [["¿Por qué la demanda total es 350 Mbps?", "200 Mbps críticos más 150 Mbps de mejor esfuerzo son 350 Mbps."], ["¿Por qué la utilización en conmutación es 70%?", "350 ÷ 500 = 70% si todas las clases pasan al respaldo."], ["¿Por qué el margen es 50 Mbps?", "500 × 80% = 400 Mbps útiles. 400 − 350 = 50 Mbps."], ["¿Qué significa un aviso?", "Todo el tráfico supera el tope del respaldo, pero el crítico cabe. El tráfico de mejor esfuerzo tendría que cederse."]],
      id: [["Mengapa kebutuhan total 350 Mbps?", "200 Mbps kritis plus 150 Mbps best-effort adalah 350 Mbps."], ["Mengapa utilisasi failover 70%?", "350 ÷ 500 = 70% jika setiap kelas pindah ke cadangan."], ["Mengapa sisa 50 Mbps?", "500 × 80% = 400 Mbps terpakai. 400 − 350 = 50 Mbps."], ["Apa arti peringatan?", "Semua trafik melebihi batas cadangan, tetapi trafik kritis masih muat. Trafik bulk perlu dibuang."]],
      "pt-br": [["Por que a demanda total é 350 Mbps?", "200 Mbps críticos mais 150 Mbps de melhor esforço são 350 Mbps."], ["Por que a utilização no failover é 70%?", "350 ÷ 500 = 70% se todas as classes forem para o backup."], ["Por que a folga é 50 Mbps?", "500 × 80% = 400 Mbps úteis. 400 − 350 = 50 Mbps."], ["O que significa um alerta?", "Todo o tráfego ultrapassa o teto do backup, mas o crítico ainda cabe. O tráfego de melhor esforço teria de ser descartado."]]
    },
    errors: {
      en: { "primary-range": "Primary bandwidth must be greater than 0.", "backup-range": "Backup bandwidth must be greater than 0.", "critical-range": "Critical demand cannot be negative.", "bulk-range": "Bulk demand cannot be negative.", "threshold-range": "The threshold must be greater than 0 and at most 100%." },
      zh: { "primary-range": "主链路带宽要大于 0。", "backup-range": "备份链路带宽要大于 0。", "critical-range": "关键流量需求不能为负。", "bulk-range": "尽力而为流量需求不能为负。", "threshold-range": "阈值要大于 0，并且不超过 100%。" },
      es: { "primary-range": "El ancho de banda principal debe ser mayor que 0.", "backup-range": "El ancho de banda de respaldo debe ser mayor que 0.", "critical-range": "La demanda crítica no puede ser negativa.", "bulk-range": "La demanda de mejor esfuerzo no puede ser negativa.", "threshold-range": "El umbral debe ser mayor que 0 y como máximo 100%." },
      id: { "primary-range": "Bandwidth utama harus lebih dari 0.", "backup-range": "Bandwidth cadangan harus lebih dari 0.", "critical-range": "Kebutuhan kritis tidak boleh negatif.", "bulk-range": "Kebutuhan bulk tidak boleh negatif.", "threshold-range": "Ambang harus lebih dari 0 dan paling banyak 100%." },
      "pt-br": { "primary-range": "A banda principal deve ser maior que 0.", "backup-range": "A banda de backup deve ser maior que 0.", "critical-range": "A demanda crítica não pode ser negativa.", "bulk-range": "A demanda de melhor esforço não pode ser negativa.", "threshold-range": "O limiar deve ser maior que 0 e no máximo 100%." }
    },
    sources: ["https://www.rfc-editor.org/rfc/rfc791", "https://www.rfc-editor.org/rfc/rfc2474", "https://www.itu.int/rec/T-REC-Y.1541"],
    flowName: {
      en: "Check WAN failover capacity, then forecast growth",
      zh: "先核对广域网切换容量，再预测增长",
      es: "Revise la capacidad de conmutación WAN y después prevea el crecimiento",
      id: "Periksa kapasitas failover WAN, lalu perkirakan pertumbuhan",
      "pt-br": "Confira a capacidade de failover WAN e depois preveja o crescimento"
    },
    flowDesc: {
      en: "See whether the backup holds all traffic or only critical traffic, then open the network capacity forecast planner.",
      zh: "先看备份链路能保住全部流量还是仅关键流量，再打开网络容量预测规划器。",
      es: "Vea si el respaldo sostiene todo el tráfico o solo el crítico, y abra el planificador de previsión de capacidad.",
      id: "Lihat apakah cadangan menahan semua trafik atau hanya trafik kritis, lalu buka perencana perkiraan kapasitas.",
      "pt-br": "Veja se o backup sustenta todo o tráfego ou só o crítico, e abra o planejador de previsão de capacidade."
    },
    stepAction: {
      en: "Read failover utilization, headroom and survival status",
      zh: "查看切换利用率、余量和能否保住",
      es: "Lea la utilización, el margen y el estado de supervivencia",
      id: "Baca utilisasi failover, sisa, dan status kelangsungan",
      "pt-br": "Leia a utilização, a folga e o estado de sobrevivência"
    },
    partnerAction: {
      en: "Forecast growth of the WAN demand",
      zh: "预测广域网需求的增长",
      es: "Prevea el crecimiento de la demanda WAN",
      id: "Perkirakan pertumbuhan kebutuhan WAN",
      "pt-br": "Preveja o crescimento da demanda WAN"
    }
  }
];
