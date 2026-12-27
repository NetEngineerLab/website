"use strict";

const lacpStatus = {
  en: { pass: "Pass: post-failure utilization is within the threshold", warning: "Warning: post-failure utilization is above the threshold", fail: "Fail: demand exceeds surviving capacity" },
  zh: { pass: "通过：故障后利用率未超过阈值", warning: "警告：故障后利用率超过阈值", fail: "失败：需求超过幸存容量" },
  es: { pass: "Pasa: la utilización tras el fallo queda en el umbral", warning: "Aviso: la utilización tras el fallo supera el umbral", fail: "Falla: la demanda supera la capacidad superviviente" },
  id: { pass: "Lulus: utilisasi setelah gagal masih di dalam ambang", warning: "Peringatan: utilisasi setelah gagal di atas ambang", fail: "Gagal: kebutuhan melebihi kapasitas yang tersisa" },
  "pt-br": { pass: "Passa: a utilização após a falha fica no limiar", warning: "Aviso: a utilização após a falha passa do limiar", fail: "Falha: a demanda supera a capacidade sobrevivente" }
};

module.exports = [
  {
    id: "netflow-ipfix-storage-calculator",
    order: 91,
    category: "operations",
    domain: "operations",
    icon: "NF",
    engine: "NEL_NetflowStorage",
    primary: "retentionGB",
    partner: "bandwidth-calculator",
    related: ["bandwidth-calculator", "network-capacity-forecast-planner", "yang-path-explorer"],
    workflow: "netflow-storage-and-link-rate",
    hero: { en: "OPERATIONS", zh: "运维与报告", es: "OPERACIONES", id: "OPERASI", "pt-br": "OPERAÇÕES" },
    name: {
      en: "NetFlow and IPFIX Storage Calculator",
      zh: "NetFlow 与 IPFIX 存储计算器",
      es: "Calculadora de almacenamiento NetFlow e IPFIX",
      id: "Kalkulator penyimpanan NetFlow dan IPFIX",
      "pt-br": "Calculadora de armazenamento NetFlow e IPFIX"
    },
    seo: {
      en: "NetFlow IPFIX Storage Calculator: Bandwidth and Retention | NetEngineerLab",
      zh: "NetFlow 与 IPFIX 存储：采集带宽与保留容量 | NetEngineerLab",
      es: "Almacenamiento NetFlow e IPFIX: ancho y retención | NetEngineerLab",
      id: "Penyimpanan NetFlow IPFIX: bandwidth dan retensi | NetEngineerLab",
      "pt-br": "Armazenamento NetFlow e IPFIX: banda e retenção | NetEngineerLab"
    },
    description: {
      en: "Turn exported flows per second and bytes per record into collector bandwidth, daily storage and retention volume.",
      zh: "用每秒导出流数和每条记录字节数，算出采集带宽、每日存储和保留容量。",
      es: "Pase los flujos exportados por segundo y los bytes por registro a ancho del colector, almacenamiento diario y volumen de retención.",
      id: "Ubah aliran terekspor per detik dan byte per rekaman menjadi bandwidth kolektor, penyimpanan harian, dan volume retensi.",
      "pt-br": "Transforme os fluxos exportados por segundo e os bytes por registro em banda do coletor, armazenamento diário e volume de retenção."
    },
    tags: {
      en: ["NetFlow", "IPFIX", "Retention"],
      zh: ["NetFlow", "IPFIX", "保留"],
      es: ["NetFlow", "IPFIX", "Retención"],
      id: ["NetFlow", "IPFIX", "Retensi"],
      "pt-br": ["NetFlow", "IPFIX", "Retenção"]
    },
    formula: {
      en: "Ingress Mbps = flows per second × bytes per record × 8 ÷ 1,000,000. Raw GB/day = flows per second × bytes × 86,400 ÷ 10^9. Compressed GB/day = raw GB/day ÷ compression ratio. Retention GB = compressed GB/day × days. Retention TB = retention GB ÷ 1,000. Gigabytes here are SI units of 10^9 bytes.",
      zh: "采集 Mbps = 每秒流数 × 每条字节 × 8 ÷ 1,000,000。原始 GB/天 = 每秒流数 × 字节 × 86,400 ÷ 10^9。压缩后 GB/天 = 原始 GB/天 ÷ 压缩比。保留 GB = 压缩后 GB/天 × 天数。保留 TB = 保留 GB ÷ 1,000。这里的 GB 是 10^9 字节的 SI 单位。",
      es: "Mbps de ingreso = flujos por segundo × bytes × 8 ÷ 1.000.000. GB/día brutos = flujos × bytes × 86.400 ÷ 10^9. GB/día comprimidos = GB/día brutos ÷ ratio. GB de retención = GB/día comprimidos × días. TB = GB ÷ 1.000. Los gigabytes son unidades SI de 10^9 bytes.",
      id: "Mbps masuk = aliran per detik × byte × 8 ÷ 1.000.000. GB/hari mentah = aliran × byte × 86.400 ÷ 10^9. GB/hari terkompresi = GB/hari mentah ÷ rasio. GB retensi = GB/hari terkompresi × hari. TB = GB ÷ 1.000. Gigabyte di sini adalah satuan SI 10^9 byte.",
      "pt-br": "Mbps de ingresso = fluxos por segundo × bytes × 8 ÷ 1.000.000. GB/dia brutos = fluxos × bytes × 86.400 ÷ 10^9. GB/dia comprimidos = GB/dia brutos ÷ razão. GB de retenção = GB/dia comprimidos × dias. TB = GB ÷ 1.000. Os gigabytes aqui são unidades SI de 10^9 bytes."
    },
    about: {
      en: "10,000 flows per second at 48 bytes is 3.84 Mbps into the collector. One day of those records is 41.472 GB before compression. A 2× ratio leaves 20.736 GB/day, and 30 days need 622.08 GB, or 0.62208 TB. The 48-byte figure is a planning size for a compact NetFlow v5-style record, not a measured export from your collector. Templates and options records are not added on top.",
      zh: "每秒 10,000 条流、每条 48 字节，进入采集器的带宽是 3.84 Mbps。一天的原始记录是 41.472 GB。压缩比 2 时每天 20.736 GB，保留 30 天需要 622.08 GB，也就是 0.62208 TB。48 字节是紧凑 NetFlow v5 风格记录的规划大小，不是你采集器的实测导出。模板记录和选项记录没有另加。",
      es: "10.000 flujos por segundo a 48 bytes son 3,84 Mbps hacia el colector. Un día de esos registros son 41,472 GB antes de comprimir. Un ratio 2 deja 20,736 GB/día, y 30 días piden 622,08 GB, o 0,62208 TB. Los 48 bytes son un tamaño de planificación para un registro compacto tipo NetFlow v5, no una exportación medida. No se suman registros de plantilla ni de opciones.",
      id: "10.000 aliran per detik pada 48 byte adalah 3,84 Mbps ke kolektor. Satu hari rekaman itu 41,472 GB sebelum kompresi. Rasio 2 menyisakan 20,736 GB/hari, dan 30 hari membutuhkan 622,08 GB, atau 0,62208 TB. Angka 48 byte adalah ukuran perencanaan untuk rekaman ringkas bergaya NetFlow v5, bukan ekspor terukur. Rekaman templat dan opsi tidak ditambahkan.",
      "pt-br": "10.000 fluxos por segundo a 48 bytes são 3,84 Mbps para o coletor. Um dia desses registros são 41,472 GB antes da compressão. Uma razão 2 deixa 20,736 GB/dia, e 30 dias pedem 622,08 GB, ou 0,62208 TB. Os 48 bytes são um tamanho de planejamento para um registro compacto no estilo NetFlow v5, não uma exportação medida. Registros de modelo e de opções não são somados."
    },
    method: {
      en: "The preset only fills bytes per record: a compact v5-style record writes 48, a v9-style planning size writes 72, an IPFIX-style planning size writes 96. Custom leaves the size you typed. Those three sizes are planning labels, not a claim that every exporter uses them. Compression ratio 1 means no compression. Open the bandwidth calculator when the question is how long a file of that size takes to move.",
      zh: "预设只填写每条记录字节数：紧凑 v5 风格写入 48，v9 风格规划值写入 72，IPFIX 风格规划值写入 96。自定义保留你填的大小。这三个数是规划标签，不是说每个导出器都用它们。压缩比 1 表示不压缩。问题变成这么大的文件要传多久时，再打开带宽计算器。",
      es: "El preajuste solo rellena los bytes por registro: un registro compacto tipo v5 escribe 48, un tamaño de planificación tipo v9 escribe 72, uno tipo IPFIX escribe 96. Personalizado deja el tamaño escrito. Esas tres cifras son etiquetas de planificación, no una afirmación de que todo exportador las use. El ratio 1 significa sin compresión. Abra la calculadora de ancho cuando la pregunta sea cuánto tarda en moverse un archivo de ese tamaño.",
      id: "Preset hanya mengisi byte per rekaman: rekaman ringkas bergaya v5 menulis 48, ukuran perencanaan bergaya v9 menulis 72, ukuran bergaya IPFIX menulis 96. Kustom membiarkan ukuran yang Anda ketik. Tiga angka itu adalah label perencanaan, bukan klaim bahwa setiap pengekspor memakainya. Rasio 1 berarti tanpa kompresi. Buka kalkulator bandwidth ketika pertanyaannya adalah berapa lama berkas sebesar itu dipindahkan.",
      "pt-br": "A predefinição só preenche os bytes por registro: um registro compacto no estilo v5 escreve 48, um tamanho de planejamento no estilo v9 escreve 72, um no estilo IPFIX escreve 96. Personalizado deixa o tamanho digitado. Essas três cifras são rótulos de planejamento, não uma afirmação de que todo exportador as usa. A razão 1 significa sem compressão. Abra a calculadora de banda quando a pergunta for quanto tempo um arquivo desse tamanho leva para ser movido."
    },
    fields: [
      { id: "flowsPerSecond", label: { en: "Exported flows per second", zh: "每秒导出流数", es: "Flujos exportados por segundo", id: "Aliran terekspor per detik", "pt-br": "Fluxos exportados por segundo" }, value: "10000", example: "10000", step: "0.001", unit: { en: "flows/s", zh: "流/秒", es: "flujos/s", id: "aliran/d", "pt-br": "fluxos/s" } },
      { id: "recordPreset", label: { en: "Record-size preset", zh: "记录大小预设", es: "Preajuste de tamaño de registro", id: "Preset ukuran rekaman", "pt-br": "Predefinição de tamanho do registro" }, select: true, fills: true, fillTarget: "bytesPerRecord", value: "v5", example: "v5", options: [
        { value: "v5", label: { en: "NetFlow v5 planning size, 48 B", zh: "NetFlow v5 规划大小，48 B", es: "Tamaño de planificación NetFlow v5, 48 B", id: "Ukuran perencanaan NetFlow v5, 48 B", "pt-br": "Tamanho de planejamento NetFlow v5, 48 B" }, fill: "48" },
        { value: "v9", label: { en: "NetFlow v9 planning size, 72 B", zh: "NetFlow v9 规划大小，72 B", es: "Tamaño de planificación NetFlow v9, 72 B", id: "Ukuran perencanaan NetFlow v9, 72 B", "pt-br": "Tamanho de planejamento NetFlow v9, 72 B" }, fill: "72" },
        { value: "ipfix", label: { en: "IPFIX planning size, 96 B", zh: "IPFIX 规划大小，96 B", es: "Tamaño de planificación IPFIX, 96 B", id: "Ukuran perencanaan IPFIX, 96 B", "pt-br": "Tamanho de planejamento IPFIX, 96 B" }, fill: "96" },
        { value: "custom", label: { en: "Custom record size", zh: "自定义记录大小", es: "Tamaño personalizado", id: "Ukuran rekaman kustom", "pt-br": "Tamanho personalizado" } }
      ] },
      { id: "bytesPerRecord", label: { en: "Average bytes per flow record", zh: "每条流记录的平均字节数", es: "Bytes medios por registro de flujo", id: "Byte rata-rata per rekaman aliran", "pt-br": "Bytes médios por registro de fluxo" }, value: "48", example: "48", step: "0.001", unit: { en: "bytes", zh: "字节", es: "bytes", id: "byte", "pt-br": "bytes" } },
      { id: "compressionRatio", label: { en: "Compression ratio", zh: "压缩比", es: "Ratio de compresión", id: "Rasio kompresi", "pt-br": "Razão de compressão" }, value: "2", example: "2", step: "0.001", unit: { en: "×", zh: "倍", es: "×", id: "×", "pt-br": "×" } },
      { id: "retentionDays", label: { en: "Retention period", zh: "保留天数", es: "Periodo de retención", id: "Masa retensi", "pt-br": "Período de retenção" }, value: "30", example: "30", unit: { en: "days", zh: "天", es: "días", id: "hari", "pt-br": "dias" } }
    ],
    outputs: [
      { id: "ingressMbps", label: { en: "Collector ingress bandwidth", zh: "采集器入口带宽", es: "Ancho de ingreso del colector", id: "Bandwidth masuk kolektor", "pt-br": "Banda de ingresso do coletor" }, unit: { en: "Mbps", zh: "Mbps", es: "Mbps", id: "Mbps", "pt-br": "Mbps" } },
      { id: "rawDailyGB", label: { en: "Raw daily storage", zh: "每日原始存储", es: "Almacenamiento diario bruto", id: "Penyimpanan harian mentah", "pt-br": "Armazenamento diário bruto" }, unit: { en: "GB/day", zh: "GB/天", es: "GB/día", id: "GB/hari", "pt-br": "GB/dia" } },
      { id: "compressedDailyGB", label: { en: "Compressed daily storage", zh: "每日压缩后存储", es: "Almacenamiento diario comprimido", id: "Penyimpanan harian terkompresi", "pt-br": "Armazenamento diário comprimido" }, unit: { en: "GB/day", zh: "GB/天", es: "GB/día", id: "GB/hari", "pt-br": "GB/dia" } },
      { id: "retentionGB", label: { en: "Retention storage", zh: "保留存储", es: "Almacenamiento de retención", id: "Penyimpanan retensi", "pt-br": "Armazenamento de retenção" }, unit: { en: "GB", zh: "GB", es: "GB", id: "GB", "pt-br": "GB" } },
      { id: "retentionTB", label: { en: "Retention storage", zh: "保留存储", es: "Almacenamiento de retención", id: "Penyimpanan retensi", "pt-br": "Armazenamento de retenção" }, unit: { en: "TB", zh: "TB", es: "TB", id: "TB", "pt-br": "TB" } }
    ],
    faq: {
      en: [["Why is ingress 3.84 Mbps?", "10,000 × 48 × 8 = 3,840,000 bits per second, which is 3.84 Mbps."], ["Why is raw storage 41.472 GB/day?", "10,000 × 48 × 86,400 = 41,472,000,000 bytes, and 1 GB here is 10^9 bytes."], ["What does the 2× ratio change?", "It halves the stored volume. Ingress bandwidth stays 3.84 Mbps because compression happens after the collector receives the records."], ["Are 48, 72 and 96 bytes exact exporter sizes?", "No. They are planning sizes you can replace. Measure your own records when the collector is already exporting."]],
      zh: [["为什么入口带宽是 3.84 Mbps？", "10,000 × 48 × 8 = 每秒 3,840,000 比特，也就是 3.84 Mbps。"], ["为什么原始存储是 41.472 GB/天？", "10,000 × 48 × 86,400 = 41,472,000,000 字节，这里 1 GB 是 10^9 字节。"], ["压缩比 2 改变了什么？", "它把存储量减半。入口带宽仍是 3.84 Mbps，因为压缩发生在采集器收到记录之后。"], ["48、72、96 字节是精确的导出大小吗？", "不是。它们是可以改掉的规划大小。采集器已经在导出时，用你自己测到的记录大小。"]],
      es: [["¿Por qué el ingreso es 3,84 Mbps?", "10.000 × 48 × 8 = 3.840.000 bits por segundo, es decir 3,84 Mbps."], ["¿Por qué el almacenamiento bruto es 41,472 GB/día?", "10.000 × 48 × 86.400 = 41.472.000.000 bytes, y 1 GB aquí son 10^9 bytes."], ["¿Qué cambia el ratio 2?", "Parte por la mitad el volumen guardado. El ancho de ingreso sigue en 3,84 Mbps porque la compresión ocurre después de recibir los registros."], ["¿48, 72 y 96 bytes son tamaños exactos?", "No. Son tamaños de planificación que puede cambiar. Mida sus propios registros cuando el colector ya exporta."]],
      id: [["Mengapa bandwidth masuk 3,84 Mbps?", "10.000 × 48 × 8 = 3.840.000 bit per detik, yaitu 3,84 Mbps."], ["Mengapa penyimpanan mentah 41,472 GB/hari?", "10.000 × 48 × 86.400 = 41.472.000.000 byte, dan 1 GB di sini adalah 10^9 byte."], ["Apa yang diubah rasio 2?", "Ia membagi dua volume yang disimpan. Bandwidth masuk tetap 3,84 Mbps karena kompresi terjadi setelah kolektor menerima rekaman."], ["Apakah 48, 72, dan 96 byte adalah ukuran pengekspor yang persis?", "Bukan. Itu ukuran perencanaan yang dapat diganti. Ukur rekaman Anda sendiri ketika kolektor sudah mengekspor."]],
      "pt-br": [["Por que o ingresso é 3,84 Mbps?", "10.000 × 48 × 8 = 3.840.000 bits por segundo, ou seja 3,84 Mbps."], ["Por que o armazenamento bruto é 41,472 GB/dia?", "10.000 × 48 × 86.400 = 41.472.000.000 bytes, e 1 GB aqui são 10^9 bytes."], ["O que a razão 2 muda?", "Ela reduz o volume guardado pela metade. A banda de ingresso continua 3,84 Mbps porque a compressão ocorre depois que o coletor recebe os registros."], ["48, 72 e 96 bytes são tamanhos exatos do exportador?", "Não. São tamanhos de planejamento que você pode trocar. Meça os seus registros quando o coletor já exporta."]]
    },
    errors: {
      en: { "flow-range": "Flows per second must be greater than 0 and at most 100000000.", "bytes-range": "Bytes per record must be greater than 0 and at most 65535.", "compress-range": "Compression ratio must be at least 1 and at most 20.", "days-range": "Retention must be a whole number of days from 1 to 3650." },
      zh: { "flow-range": "每秒流数要大于 0，并且不超过 100000000。", "bytes-range": "每条记录字节数要大于 0，并且不超过 65535。", "compress-range": "压缩比至少为 1，并且不超过 20。", "days-range": "保留天数请填 1 到 3650 的整数。" },
      es: { "flow-range": "Los flujos por segundo deben ser mayores que 0 y como máximo 100000000.", "bytes-range": "Los bytes por registro deben ser mayores que 0 y como máximo 65535.", "compress-range": "El ratio de compresión debe ser al menos 1 y como máximo 20.", "days-range": "La retención debe ser un número entero de días de 1 a 3650." },
      id: { "flow-range": "Aliran per detik harus lebih dari 0 dan paling banyak 100000000.", "bytes-range": "Byte per rekaman harus lebih dari 0 dan paling banyak 65535.", "compress-range": "Rasio kompresi paling sedikit 1 dan paling banyak 20.", "days-range": "Retensi harus bilangan bulat hari dari 1 sampai 3650." },
      "pt-br": { "flow-range": "Os fluxos por segundo devem ser maiores que 0 e no máximo 100000000.", "bytes-range": "Os bytes por registro devem ser maiores que 0 e no máximo 65535.", "compress-range": "A razão de compressão deve ser pelo menos 1 e no máximo 20.", "days-range": "A retenção deve ser um número inteiro de dias de 1 a 3650." }
    },
    sources: ["https://www.rfc-editor.org/rfc/rfc3954", "https://www.rfc-editor.org/rfc/rfc7011"],
    flowName: {
      en: "Flow storage first, then the link that carries the export",
      zh: "先算流记录存储，再看承载导出的链路",
      es: "Primero el almacenamiento de flujos y después el enlace que lleva la exportación",
      id: "Penyimpanan aliran dulu, lalu tautan yang membawa ekspor",
      "pt-br": "Primeiro o armazenamento de fluxos e depois o enlace que leva a exportação"
    },
    flowDesc: {
      en: "Read collector bandwidth and retention volume, then open the bandwidth calculator when the question is transfer time for that volume.",
      zh: "先看采集带宽和保留容量。问题变成这些数据要传多久时，再打开带宽计算器。",
      es: "Lea el ancho del colector y el volumen de retención, y abra la calculadora de ancho cuando la pregunta sea el tiempo de transferencia.",
      id: "Baca bandwidth kolektor dan volume retensi, lalu buka kalkulator bandwidth ketika pertanyaannya adalah waktu transfer volume itu.",
      "pt-br": "Leia a banda do coletor e o volume de retenção, e abra a calculadora de banda quando a pergunta for o tempo de transferência desse volume."
    },
    stepAction: {
      en: "Read collector bandwidth, daily storage and retention volume",
      zh: "查看采集带宽、每日存储和保留容量",
      es: "Lea el ancho del colector, el almacenamiento diario y el volumen de retención",
      id: "Baca bandwidth kolektor, penyimpanan harian, dan volume retensi",
      "pt-br": "Leia a banda do coletor, o armazenamento diário e o volume de retenção"
    },
    partnerAction: {
      en: "Turn a data volume and a link rate into transfer time",
      zh: "用数据量和链路速率计算传输时间",
      es: "Pase un volumen y una tasa de enlace a tiempo de transferencia",
      id: "Ubah volume data dan laju tautan menjadi waktu transfer",
      "pt-br": "Transforme um volume e uma taxa de enlace em tempo de transferência"
    }
  },
  {
    id: "syslog-eps-storage-calculator",
    order: 92,
    category: "maintenance",
    domain: "ip-networking",
    icon: "SY",
    engine: "NEL_SyslogStorage",
    primary: "retentionGB",
    partner: "bandwidth-calculator",
    related: ["bandwidth-calculator", "network-capacity-forecast-planner", "interface-error-packet-loss-calculator"],
    workflow: "syslog-storage-and-link-rate",
    hero: { en: "MAINTENANCE", zh: "维护诊断", es: "MANTENIMIENTO", id: "PEMELIHARAAN", "pt-br": "MANUTENÇÃO" },
    name: {
      en: "Syslog EPS and Log Retention Calculator",
      zh: "Syslog EPS 与日志保留计算器",
      es: "Calculadora de EPS syslog y retención de registros",
      id: "Kalkulator EPS syslog dan retensi log",
      "pt-br": "Calculadora de EPS syslog e retenção de logs"
    },
    seo: {
      en: "Syslog EPS Storage Calculator: Ingest Bandwidth and Retention | NetEngineerLab",
      zh: "Syslog EPS 存储：采集带宽与日志保留 | NetEngineerLab",
      es: "Almacenamiento syslog EPS: ancho de ingesta y retención | NetEngineerLab",
      id: "Penyimpanan EPS syslog: bandwidth ingest dan retensi | NetEngineerLab",
      "pt-br": "Armazenamento EPS syslog: banda de ingestão e retenção | NetEngineerLab"
    },
    description: {
      en: "Turn device count, events per second and message size into cluster EPS, ingest bandwidth, daily log volume and retention storage.",
      zh: "用设备数量、每秒事件数和消息大小，算出集群 EPS、采集带宽、每日日志量和保留存储。",
      es: "Pase el número de equipos, los eventos por segundo y el tamaño del mensaje a EPS del conjunto, ancho de ingesta, volumen diario y retención.",
      id: "Ubah jumlah perangkat, peristiwa per detik, dan ukuran pesan menjadi EPS klaster, bandwidth ingest, volume log harian, dan penyimpanan retensi.",
      "pt-br": "Transforme a quantidade de equipamentos, os eventos por segundo e o tamanho da mensagem em EPS do conjunto, banda de ingestão, volume diário e retenção."
    },
    tags: {
      en: ["Syslog", "EPS", "Retention"],
      zh: ["Syslog", "EPS", "保留"],
      es: ["Syslog", "EPS", "Retención"],
      id: ["Syslog", "EPS", "Retensi"],
      "pt-br": ["Syslog", "EPS", "Retenção"]
    },
    formula: {
      en: "Cluster EPS = devices × EPS per device. Ingest Mbps = cluster EPS × message bytes × 8 ÷ 1,000,000. Raw GB/day = cluster EPS × bytes × 86,400 ÷ 10^9. Compressed GB/day = raw GB/day ÷ compression ratio. Retention GB = compressed GB/day × days. Retention TB = retention GB ÷ 1,000.",
      zh: "集群 EPS = 设备数 × 每台 EPS。采集 Mbps = 集群 EPS × 消息字节 × 8 ÷ 1,000,000。原始 GB/天 = 集群 EPS × 字节 × 86,400 ÷ 10^9。压缩后 GB/天 = 原始 GB/天 ÷ 压缩比。保留 GB = 压缩后 GB/天 × 天数。保留 TB = 保留 GB ÷ 1,000。",
      es: "EPS del conjunto = equipos × EPS por equipo. Mbps de ingesta = EPS × bytes × 8 ÷ 1.000.000. GB/día brutos = EPS × bytes × 86.400 ÷ 10^9. GB/día comprimidos = GB/día brutos ÷ ratio. GB de retención = GB/día comprimidos × días. TB = GB ÷ 1.000.",
      id: "EPS klaster = perangkat × EPS per perangkat. Mbps ingest = EPS klaster × byte × 8 ÷ 1.000.000. GB/hari mentah = EPS × byte × 86.400 ÷ 10^9. GB/hari terkompresi = GB/hari mentah ÷ rasio. GB retensi = GB/hari terkompresi × hari. TB = GB ÷ 1.000.",
      "pt-br": "EPS do conjunto = equipamentos × EPS por equipamento. Mbps de ingestão = EPS × bytes × 8 ÷ 1.000.000. GB/dia brutos = EPS × bytes × 86.400 ÷ 10^9. GB/dia comprimidos = GB/dia brutos ÷ razão. GB de retenção = GB/dia comprimidos × dias. TB = GB ÷ 1.000."
    },
    about: {
      en: "50 devices at 20 EPS each are 1,000 EPS. At 200 bytes that is 1.6 Mbps of ingest. One uncompressed day is 17.28 GB. A 2× ratio leaves 8.64 GB/day, and 90 days need 777.6 GB, or 0.7776 TB. The 20 EPS and 200-byte figures are planning inputs, not a measured syslog rate from your estate. Indexes, replicas and search overhead are not added.",
      zh: "50 台设备、每台 20 EPS，集群是 1,000 EPS。每条 200 字节时，采集带宽是 1.6 Mbps。未压缩的一天是 17.28 GB。压缩比 2 时每天 8.64 GB，保留 90 天需要 777.6 GB，也就是 0.7776 TB。20 EPS 和 200 字节是规划输入，不是现网测到的 syslog 速率。索引、副本和检索开销没有另加。",
      es: "50 equipos a 20 EPS son 1.000 EPS. A 200 bytes eso son 1,6 Mbps de ingesta. Un día sin comprimir son 17,28 GB. Un ratio 2 deja 8,64 GB/día, y 90 días piden 777,6 GB, o 0,7776 TB. Los 20 EPS y los 200 bytes son entradas de planificación, no una tasa syslog medida. Índices, réplicas y sobrecarga de búsqueda no se suman.",
      id: "50 perangkat pada 20 EPS adalah 1.000 EPS. Pada 200 byte itu 1,6 Mbps ingest. Satu hari tanpa kompresi adalah 17,28 GB. Rasio 2 menyisakan 8,64 GB/hari, dan 90 hari membutuhkan 777,6 GB, atau 0,7776 TB. Angka 20 EPS dan 200 byte adalah masukan perencanaan, bukan laju syslog terukur. Indeks, replika, dan overhead pencarian tidak ditambahkan.",
      "pt-br": "50 equipamentos a 20 EPS são 1.000 EPS. A 200 bytes isso são 1,6 Mbps de ingestão. Um dia sem compressão são 17,28 GB. Uma razão 2 deixa 8,64 GB/dia, e 90 dias pedem 777,6 GB, ou 0,7776 TB. Os 20 EPS e os 200 bytes são entradas de planejamento, não uma taxa syslog medida. Índices, réplicas e overhead de busca não são somados."
    },
    method: {
      en: "EPS is events per second, not packets per second. Message size is the average stored or received length you plan with, including any header you choose to count. Compression ratio 1 means the retained volume equals the raw volume. Gigabytes are SI units of 10^9 bytes. Open the bandwidth calculator when the question is how long that retained volume takes to move.",
      zh: "EPS 是每秒事件数，不是每秒包数。消息大小是你规划用的平均存储或接收长度，含你决定计入的头部。压缩比 1 表示保留量等于原始量。GB 是 10^9 字节的 SI 单位。问题变成这些保留数据要传多久时，再打开带宽计算器。",
      es: "EPS son eventos por segundo, no paquetes por segundo. El tamaño del mensaje es la longitud media con la que planifica, incluida la cabecera que decida contar. El ratio 1 significa que el volumen retenido iguala al bruto. Los gigabytes son unidades SI de 10^9 bytes. Abra la calculadora de ancho cuando la pregunta sea cuánto tarda en moverse ese volumen.",
      id: "EPS adalah peristiwa per detik, bukan paket per detik. Ukuran pesan adalah panjang rata-rata yang Anda rencanakan, termasuk header yang Anda hitung. Rasio 1 berarti volume retensi sama dengan volume mentah. Gigabyte adalah satuan SI 10^9 byte. Buka kalkulator bandwidth ketika pertanyaannya adalah berapa lama volume itu dipindahkan.",
      "pt-br": "EPS são eventos por segundo, não pacotes por segundo. O tamanho da mensagem é o comprimento médio com o qual você planeja, incluindo o cabeçalho que decidir contar. A razão 1 significa que o volume retido iguala o bruto. Os gigabytes são unidades SI de 10^9 bytes. Abra a calculadora de banda quando a pergunta for quanto tempo esse volume leva para ser movido."
    },
    fields: [
      { id: "deviceCount", label: { en: "Network devices", zh: "网络设备数量", es: "Equipos de red", id: "Perangkat jaringan", "pt-br": "Equipamentos de rede" }, value: "50", example: "50", unit: { en: "devices", zh: "台", es: "equipos", id: "perangkat", "pt-br": "equipamentos" } },
      { id: "epsPerDevice", label: { en: "Average EPS per device", zh: "每台设备平均 EPS", es: "EPS medios por equipo", id: "EPS rata-rata per perangkat", "pt-br": "EPS médios por equipamento" }, value: "20", example: "20", step: "0.001", unit: { en: "EPS", zh: "EPS", es: "EPS", id: "EPS", "pt-br": "EPS" } },
      { id: "messageBytes", label: { en: "Average log message size", zh: "平均日志消息大小", es: "Tamaño medio del mensaje", id: "Ukuran pesan log rata-rata", "pt-br": "Tamanho médio da mensagem" }, value: "200", example: "200", step: "0.001", unit: { en: "bytes", zh: "字节", es: "bytes", id: "byte", "pt-br": "bytes" } },
      { id: "compressionRatio", label: { en: "Compression ratio", zh: "压缩比", es: "Ratio de compresión", id: "Rasio kompresi", "pt-br": "Razão de compressão" }, value: "2", example: "2", step: "0.001", unit: { en: "×", zh: "倍", es: "×", id: "×", "pt-br": "×" } },
      { id: "retentionDays", label: { en: "Retention period", zh: "保留天数", es: "Periodo de retención", id: "Masa retensi", "pt-br": "Período de retenção" }, value: "90", example: "90", unit: { en: "days", zh: "天", es: "días", id: "hari", "pt-br": "dias" } }
    ],
    outputs: [
      { id: "totalEps", label: { en: "Cluster EPS", zh: "集群 EPS", es: "EPS del conjunto", id: "EPS klaster", "pt-br": "EPS do conjunto" }, unit: { en: "EPS", zh: "EPS", es: "EPS", id: "EPS", "pt-br": "EPS" } },
      { id: "ingestMbps", label: { en: "Ingest bandwidth", zh: "采集带宽", es: "Ancho de ingesta", id: "Bandwidth ingest", "pt-br": "Banda de ingestão" }, unit: { en: "Mbps", zh: "Mbps", es: "Mbps", id: "Mbps", "pt-br": "Mbps" } },
      { id: "rawDailyGB", label: { en: "Uncompressed daily log volume", zh: "每日未压缩日志量", es: "Volumen diario sin comprimir", id: "Volume log harian tanpa kompresi", "pt-br": "Volume diário sem compressão" }, unit: { en: "GB/day", zh: "GB/天", es: "GB/día", id: "GB/hari", "pt-br": "GB/dia" } },
      { id: "compressedDailyGB", label: { en: "Compressed daily volume", zh: "每日压缩后日志量", es: "Volumen diario comprimido", id: "Volume harian terkompresi", "pt-br": "Volume diário comprimido" }, unit: { en: "GB/day", zh: "GB/天", es: "GB/día", id: "GB/hari", "pt-br": "GB/dia" } },
      { id: "retentionGB", label: { en: "Retention storage", zh: "保留存储", es: "Almacenamiento de retención", id: "Penyimpanan retensi", "pt-br": "Armazenamento de retenção" }, unit: { en: "GB", zh: "GB", es: "GB", id: "GB", "pt-br": "GB" } },
      { id: "retentionTB", label: { en: "Retention storage", zh: "保留存储", es: "Almacenamiento de retención", id: "Penyimpanan retensi", "pt-br": "Armazenamento de retenção" }, unit: { en: "TB", zh: "TB", es: "TB", id: "TB", "pt-br": "TB" } }
    ],
    faq: {
      en: [["Why is cluster EPS 1,000?", "50 devices × 20 EPS = 1,000 events per second."], ["Why is ingest 1.6 Mbps?", "1,000 × 200 × 8 = 1,600,000 bits per second, which is 1.6 Mbps."], ["Why is retention 777.6 GB?", "8.64 GB/day × 90 days = 777.6 GB. Indexes and replicas are not included."], ["Does a zero EPS clear the page?", "Zero EPS is allowed and reports zero volume. A negative EPS, a zero message size or a missing device count explains the error and clears the previous result."]],
      zh: [["为什么集群 EPS 是 1,000？", "50 台 × 20 EPS = 每秒 1,000 个事件。"], ["为什么采集带宽是 1.6 Mbps？", "1,000 × 200 × 8 = 每秒 1,600,000 比特，也就是 1.6 Mbps。"], ["为什么保留量是 777.6 GB？", "8.64 GB/天 × 90 天 = 777.6 GB。索引和副本没有计入。"], ["EPS 为 0 会清掉页面吗？", "EPS 为 0 是允许的，结果是零容量。EPS 为负、消息大小为 0，或者设备数缺失时，页面会说明原因并清掉上一组结果。"]],
      es: [["¿Por qué el EPS del conjunto es 1.000?", "50 equipos × 20 EPS = 1.000 eventos por segundo."], ["¿Por qué la ingesta es 1,6 Mbps?", "1.000 × 200 × 8 = 1.600.000 bits por segundo, es decir 1,6 Mbps."], ["¿Por qué la retención es 777,6 GB?", "8,64 GB/día × 90 días = 777,6 GB. Índices y réplicas no están incluidos."], ["¿Un EPS 0 borra la página?", "Un EPS 0 se admite e informa volumen cero. Un EPS negativo, un tamaño 0 o un recuento de equipos ausente explica el error y borra el resultado anterior."]],
      id: [["Mengapa EPS klaster 1.000?", "50 perangkat × 20 EPS = 1.000 peristiwa per detik."], ["Mengapa ingest 1,6 Mbps?", "1.000 × 200 × 8 = 1.600.000 bit per detik, yaitu 1,6 Mbps."], ["Mengapa retensi 777,6 GB?", "8,64 GB/hari × 90 hari = 777,6 GB. Indeks dan replika tidak termasuk."], ["Apakah EPS 0 menghapus halaman?", "EPS 0 diizinkan dan melaporkan volume nol. EPS negatif, ukuran pesan 0, atau jumlah perangkat yang hilang menjelaskan galat dan menghapus hasil sebelumnya."]],
      "pt-br": [["Por que o EPS do conjunto é 1.000?", "50 equipamentos × 20 EPS = 1.000 eventos por segundo."], ["Por que a ingestão é 1,6 Mbps?", "1.000 × 200 × 8 = 1.600.000 bits por segundo, ou seja 1,6 Mbps."], ["Por que a retenção é 777,6 GB?", "8,64 GB/dia × 90 dias = 777,6 GB. Índices e réplicas não estão incluídos."], ["Um EPS 0 apaga a página?", "EPS 0 é permitido e informa volume zero. Um EPS negativo, um tamanho 0 ou uma contagem de equipamentos ausente explica o erro e apaga o resultado anterior."]]
    },
    errors: {
      en: { "device-range": "Enter 1 to 1000000 devices.", "eps-range": "EPS per device must be 0 or a positive rate up to 1000000.", "bytes-range": "Message size must be greater than 0 and at most 65535 bytes.", "compress-range": "Compression ratio must be at least 1 and at most 20.", "days-range": "Retention must be a whole number of days from 1 to 3650." },
      zh: { "device-range": "设备数量请填 1 到 1000000 的整数。", "eps-range": "每台 EPS 从 0 起，不超过 1000000。", "bytes-range": "消息大小要大于 0，并且不超过 65535 字节。", "compress-range": "压缩比至少为 1，并且不超过 20。", "days-range": "保留天数请填 1 到 3650 的整数。" },
      es: { "device-range": "Indique de 1 a 1000000 equipos.", "eps-range": "El EPS por equipo es 0 o una tasa positiva de hasta 1000000.", "bytes-range": "El tamaño del mensaje debe ser mayor que 0 y como máximo 65535 bytes.", "compress-range": "El ratio de compresión debe ser al menos 1 y como máximo 20.", "days-range": "La retención debe ser un número entero de días de 1 a 3650." },
      id: { "device-range": "Isi 1 sampai 1000000 perangkat.", "eps-range": "EPS per perangkat mulai dari 0 sampai 1000000.", "bytes-range": "Ukuran pesan harus lebih dari 0 dan paling banyak 65535 byte.", "compress-range": "Rasio kompresi paling sedikit 1 dan paling banyak 20.", "days-range": "Retensi harus bilangan bulat hari dari 1 sampai 3650." },
      "pt-br": { "device-range": "Informe de 1 a 1000000 equipamentos.", "eps-range": "O EPS por equipamento é 0 ou uma taxa positiva de até 1000000.", "bytes-range": "O tamanho da mensagem deve ser maior que 0 e no máximo 65535 bytes.", "compress-range": "A razão de compressão deve ser pelo menos 1 e no máximo 20.", "days-range": "A retenção deve ser um número inteiro de dias de 1 a 3650." }
    },
    sources: ["https://www.rfc-editor.org/rfc/rfc5424", "https://www.rfc-editor.org/rfc/rfc5426"],
    flowName: {
      en: "Syslog volume first, then the link that carries the logs",
      zh: "先算 syslog 容量，再看承载日志的链路",
      es: "Primero el volumen syslog y después el enlace que lleva los registros",
      id: "Volume syslog dulu, lalu tautan yang membawa log",
      "pt-br": "Primeiro o volume syslog e depois o enlace que leva os logs"
    },
    flowDesc: {
      en: "Read cluster EPS, ingest bandwidth and retention volume, then open the bandwidth calculator when the question is transfer time.",
      zh: "先看集群 EPS、采集带宽和保留容量。问题变成传输时间时，再打开带宽计算器。",
      es: "Lea el EPS del conjunto, el ancho de ingesta y el volumen de retención, y abra la calculadora de ancho cuando la pregunta sea el tiempo de transferencia.",
      id: "Baca EPS klaster, bandwidth ingest, dan volume retensi, lalu buka kalkulator bandwidth ketika pertanyaannya adalah waktu transfer.",
      "pt-br": "Leia o EPS do conjunto, a banda de ingestão e o volume de retenção, e abra a calculadora de banda quando a pergunta for o tempo de transferência."
    },
    stepAction: {
      en: "Read cluster EPS, ingest bandwidth, daily volume and retention storage",
      zh: "查看集群 EPS、采集带宽、每日日志量和保留存储",
      es: "Lea el EPS del conjunto, el ancho de ingesta, el volumen diario y la retención",
      id: "Baca EPS klaster, bandwidth ingest, volume harian, dan penyimpanan retensi",
      "pt-br": "Leia o EPS do conjunto, a banda de ingestão, o volume diário e a retenção"
    },
    partnerAction: {
      en: "Turn a data volume and a link rate into transfer time",
      zh: "用数据量和链路速率计算传输时间",
      es: "Pase un volumen y una tasa de enlace a tiempo de transferencia",
      id: "Ubah volume data dan laju tautan menjadi waktu transfer",
      "pt-br": "Transforme um volume e uma taxa de enlace em tempo de transferência"
    }
  },
  {
    id: "lacp-member-failure-planner",
    order: 93,
    category: "network",
    domain: "ip-networking",
    icon: "LA",
    engine: "NEL_LacpFailure",
    primary: "postUtil",
    partner: "switch-uplink-oversubscription-calculator",
    related: ["switch-uplink-oversubscription-calculator", "bandwidth-calculator", "ethernet-line-coding-calculator"],
    workflow: "lacp-failure-and-uplink-oversubscription",
    hero: { en: "LINK AGGREGATION", zh: "链路聚合", es: "AGREGACIÓN DE ENLACES", id: "AGREGASI TAUTAN", "pt-br": "AGREGAÇÃO DE ENLACES" },
    name: {
      en: "LACP Member Failure Planner",
      zh: "LACP 成员故障规划计算器",
      es: "Planificador de fallo de miembros LACP",
      id: "Perencana kegagalan anggota LACP",
      "pt-br": "Planejador de falha de membros LACP"
    },
    seo: {
      en: "LACP Member Failure Planner: Surviving Capacity and Utilization | NetEngineerLab",
      zh: "LACP 成员故障规划：幸存容量与利用率 | NetEngineerLab",
      es: "Planificador LACP: capacidad superviviente y utilización | NetEngineerLab",
      id: "Perencana LACP: kapasitas tersisa dan utilisasi | NetEngineerLab",
      "pt-br": "Planejador LACP: capacidade sobrevivente e utilização | NetEngineerLab"
    },
    description: {
      en: "Compare LAG capacity before and after member failures, then check utilization against a planning threshold. Hash imbalance can reduce real balance.",
      zh: "比较成员故障前后的聚合容量，再按规划阈值核对利用率。哈希不均会降低实际均衡。",
      es: "Compare la capacidad del LAG antes y después de fallos de miembros, y contraste la utilización con un umbral. El desequilibrio de hash puede reducir el balance real.",
      id: "Bandingkan kapasitas LAG sebelum dan sesudah kegagalan anggota, lalu periksa utilisasi terhadap ambang perencanaan. Ketidakseimbangan hash dapat mengurangi keseimbangan nyata.",
      "pt-br": "Compare a capacidade do LAG antes e depois de falhas de membros, e confira a utilização contra um limiar. O desequilíbrio de hash pode reduzir o balanceamento real."
    },
    tags: {
      en: ["LACP", "LAG", "N-1"],
      zh: ["LACP", "LAG", "N-1"],
      es: ["LACP", "LAG", "N-1"],
      id: ["LACP", "LAG", "N-1"],
      "pt-br": ["LACP", "LAG", "N-1"]
    },
    formula: {
      en: "Nominal capacity = member links × link speed. Surviving capacity = (members − failed members) × link speed. Normal utilization = demand ÷ nominal capacity. Post-failure utilization = demand ÷ surviving capacity. Headroom = surviving capacity − demand. Pass if post-failure utilization is at most the threshold, warning if it is above the threshold but at most 100%, fail if demand exceeds surviving capacity.",
      zh: "标称容量 = 成员链路数 × 单链路速率。幸存容量 =（成员数 − 故障成员数）× 单链路速率。正常利用率 = 需求 ÷ 标称容量。故障后利用率 = 需求 ÷ 幸存容量。余量 = 幸存容量 − 需求。故障后利用率不超过阈值则为通过，超过阈值但不超过 100% 则为警告，需求超过幸存容量则为失败。",
      es: "Capacidad nominal = miembros × tasa. Capacidad superviviente = (miembros − fallidos) × tasa. Utilización normal = demanda ÷ capacidad nominal. Utilización tras el fallo = demanda ÷ capacidad superviviente. Margen = capacidad superviviente − demanda. Pasa si la utilización tras el fallo no supera el umbral, aviso si lo supera pero no pasa del 100%, falla si la demanda supera la capacidad superviviente.",
      id: "Kapasitas nominal = anggota × laju tautan. Kapasitas tersisa = (anggota − anggota gagal) × laju. Utilisasi normal = kebutuhan ÷ kapasitas nominal. Utilisasi setelah gagal = kebutuhan ÷ kapasitas tersisa. Sisa = kapasitas tersisa − kebutuhan. Lulus jika utilisasi setelah gagal paling banyak sebesar ambang, peringatan jika di atas ambang tetapi paling banyak 100%, gagal jika kebutuhan melebihi kapasitas tersisa.",
      "pt-br": "Capacidade nominal = membros × taxa. Capacidade sobrevivente = (membros − falhos) × taxa. Utilização normal = demanda ÷ capacidade nominal. Utilização após a falha = demanda ÷ capacidade sobrevivente. Folga = capacidade sobrevivente − demanda. Passa se a utilização após a falha não passa do limiar, aviso se passa do limiar mas não de 100%, falha se a demanda supera a capacidade sobrevivente."
    },
    about: {
      en: "Four 10 Gbps members make a 40 Gbps LAG. With one member failed, 30 Gbps remains. A 20 Gbps demand is 50% of the healthy LAG and 66.6667% after the failure, with 10 Gbps of headroom. Against an 80% threshold that is a pass. Real per-flow hashing can put more than an equal share on one surviving member, so this equal-split plan is an upper bound on balance.",
      zh: "4 条 10 Gbps 成员组成 40 Gbps 聚合。故障 1 条后剩余 30 Gbps。20 Gbps 需求在健康聚合上是 50%，故障后是 66.6667%，余量 10 Gbps。相对 80% 阈值，结果是通过。真实按流哈希可能让某条幸存成员超过均分份额，所以这里的均分规划是均衡程度上界。",
      es: "Cuatro miembros de 10 Gbps hacen un LAG de 40 Gbps. Con un miembro caído quedan 30 Gbps. Una demanda de 20 Gbps es el 50% del LAG sano y el 66,6667% tras el fallo, con 10 Gbps de margen. Frente a un umbral del 80% eso pasa. El hash real por flujo puede cargar más de una parte igual en un miembro superviviente, así que este plan de reparto igual es un techo de equilibrio.",
      id: "Empat anggota 10 Gbps membuat LAG 40 Gbps. Dengan satu anggota gagal, tersisa 30 Gbps. Kebutuhan 20 Gbps adalah 50% dari LAG sehat dan 66,6667% setelah gagal, dengan sisa 10 Gbps. Terhadap ambang 80% itu lulus. Hash per aliran yang nyata dapat menaruh lebih dari bagian sama pada satu anggota tersisa, jadi rencana bagi rata ini adalah batas atas keseimbangan.",
      "pt-br": "Quatro membros de 10 Gbps fazem um LAG de 40 Gbps. Com um membro falho restam 30 Gbps. Uma demanda de 20 Gbps é 50% do LAG saudável e 66,6667% após a falha, com 10 Gbps de folga. Diante de um limiar de 80% isso passa. O hash real por fluxo pode colocar mais do que uma parte igual em um membro sobrevivente, então este plano de divisão igual é um teto de equilíbrio."
    },
    method: {
      en: "Failed members must be fewer than the member count, otherwise no capacity remains. The threshold is the utilization you are willing to schedule after the failure, not a measured load. Headroom is surviving capacity minus demand, so it can be negative on a fail. Open the switch uplink calculator when the question is access-port oversubscription rather than LAG member loss.",
      zh: "故障成员数必须少于成员总数，否则没有剩余容量。阈值是故障后你允许排进去的利用率，不是实测负载。余量是幸存容量减去需求，失败时可以为负。问题变成接入端口超售而不是聚合成员丢失时，再打开交换机上联计算器。",
      es: "Los miembros fallidos deben ser menos que el total; si no, no queda capacidad. El umbral es la utilización que acepta reservar tras el fallo, no una carga medida. El margen es la capacidad superviviente menos la demanda, así que puede ser negativo en un fallo. Abra la calculadora de uplink cuando la pregunta sea la sobresuscripción de acceso y no la pérdida de un miembro.",
      id: "Anggota gagal harus lebih sedikit daripada jumlah anggota; jika tidak, tidak ada kapasitas tersisa. Ambang adalah utilisasi yang Anda izinkan setelah gagal, bukan beban terukur. Sisa adalah kapasitas tersisa dikurangi kebutuhan, jadi bisa negatif saat gagal. Buka kalkulator uplink ketika pertanyaannya adalah oversubscription akses, bukan hilangnya anggota LAG.",
      "pt-br": "Os membros falhos devem ser menos que o total; senão não resta capacidade. O limiar é a utilização que você aceita ocupar após a falha, não uma carga medida. A folga é a capacidade sobrevivente menos a demanda, então pode ser negativa numa falha. Abra a calculadora de uplink quando a pergunta for a sobressubscrição de acesso e não a perda de um membro."
    },
    fields: [
      { id: "memberCount", label: { en: "LAG member links", zh: "聚合组成员链路数", es: "Enlaces miembro del LAG", id: "Tautan anggota LAG", "pt-br": "Enlaces membro do LAG" }, value: "4", example: "4", unit: { en: "links", zh: "条", es: "enlaces", id: "tautan", "pt-br": "enlaces" } },
      { id: "linkSpeedGbps", label: { en: "Speed of one member", zh: "单条成员速率", es: "Tasa de un miembro", id: "Laju satu anggota", "pt-br": "Taxa de um membro" }, select: true, value: "10", example: "10", options: [
        { value: "1", label: { en: "1 Gbps", zh: "1 Gbps", es: "1 Gbps", id: "1 Gbps", "pt-br": "1 Gbps" } },
        { value: "10", label: { en: "10 Gbps", zh: "10 Gbps", es: "10 Gbps", id: "10 Gbps", "pt-br": "10 Gbps" } },
        { value: "25", label: { en: "25 Gbps", zh: "25 Gbps", es: "25 Gbps", id: "25 Gbps", "pt-br": "25 Gbps" } },
        { value: "40", label: { en: "40 Gbps", zh: "40 Gbps", es: "40 Gbps", id: "40 Gbps", "pt-br": "40 Gbps" } },
        { value: "100", label: { en: "100 Gbps", zh: "100 Gbps", es: "100 Gbps", id: "100 Gbps", "pt-br": "100 Gbps" } },
        { value: "400", label: { en: "400 Gbps", zh: "400 Gbps", es: "400 Gbps", id: "400 Gbps", "pt-br": "400 Gbps" } }
      ] },
      { id: "failedMembers", label: { en: "Failed member links", zh: "故障成员链路数", es: "Enlaces miembro fallidos", id: "Tautan anggota yang gagal", "pt-br": "Enlaces membro falhos" }, value: "1", example: "1", unit: { en: "links", zh: "条", es: "enlaces", id: "tautan", "pt-br": "enlaces" } },
      { id: "demandGbps", label: { en: "Peak aggregate traffic demand", zh: "峰值聚合业务需求", es: "Demanda agregada de pico", id: "Kebutuhan trafik agregat puncak", "pt-br": "Demanda agregada de pico" }, value: "20", example: "20", step: "0.001", unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "utilizationThreshold", label: { en: "Target maximum utilization", zh: "目标最高利用率", es: "Utilización máxima objetivo", id: "Utilisasi maksimum target", "pt-br": "Utilização máxima alvo" }, value: "80", example: "80", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } }
    ],
    outputs: [
      { id: "nominalGbps", label: { en: "Nominal LAG capacity", zh: "聚合标称容量", es: "Capacidad nominal del LAG", id: "Kapasitas nominal LAG", "pt-br": "Capacidade nominal do LAG" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "survivingGbps", label: { en: "Surviving capacity after failure", zh: "故障后幸存容量", es: "Capacidad superviviente tras el fallo", id: "Kapasitas tersisa setelah gagal", "pt-br": "Capacidade sobrevivente após a falha" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "normalUtil", label: { en: "Normal utilization", zh: "正常利用率", es: "Utilización normal", id: "Utilisasi normal", "pt-br": "Utilização normal" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "postUtil", label: { en: "Post-failure utilization", zh: "故障后利用率", es: "Utilización tras el fallo", id: "Utilisasi setelah gagal", "pt-br": "Utilização após a falha" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "headroomGbps", label: { en: "Headroom remaining", zh: "剩余余量", es: "Margen restante", id: "Sisa ruang", "pt-br": "Folga restante" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "status", label: { en: "Against the utilization threshold", zh: "相对利用率阈值", es: "Frente al umbral de utilización", id: "Terhadap ambang utilisasi", "pt-br": "Diante do limiar de utilização" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } }
    ],
    status: lacpStatus,
    faq: {
      en: [["Why is surviving capacity 30 Gbps?", "Four 10 Gbps members minus one failed member leave three members, 30 Gbps."], ["Why is post-failure utilization 66.6667%?", "20 ÷ 30 = 0.666667, which is 66.6667%."], ["When is the result a warning rather than a fail?", "If demand still fits in the surviving capacity but the utilization is above the threshold, the result is a warning. If demand exceeds surviving capacity, the result is a fail."], ["Does this model hash imbalance?", "No. It assumes the demand can use the surviving members evenly. A single heavy flow can still congest one member."]],
      zh: [["为什么幸存容量是 30 Gbps？", "4 条 10 Gbps 成员去掉 1 条故障成员，剩下 3 条，即 30 Gbps。"], ["为什么故障后利用率是 66.6667%？", "20 ÷ 30 = 0.666667，也就是 66.6667%。"], ["什么时候是警告而不是失败？", "需求仍能放进幸存容量，但利用率超过阈值时，结果是警告。需求超过幸存容量时，结果是失败。"], ["这里模拟哈希不均了吗？", "没有。它假设需求可以均分到幸存成员上。一条大流仍可能把单个成员打满。"]],
      es: [["¿Por qué la capacidad superviviente es 30 Gbps?", "Cuatro miembros de 10 Gbps menos uno fallido dejan tres miembros, 30 Gbps."], ["¿Por qué la utilización tras el fallo es 66,6667%?", "20 ÷ 30 = 0,666667, es decir 66,6667%."], ["¿Cuándo el resultado es un aviso y no un fallo?", "Si la demanda aún cabe en la capacidad superviviente pero la utilización supera el umbral, el resultado es un aviso. Si la demanda supera esa capacidad, es un fallo."], ["¿Esto modela el desequilibrio de hash?", "No. Asume que la demanda puede repartirse por igual. Un solo flujo pesado aún puede congestionar un miembro."]],
      id: [["Mengapa kapasitas tersisa 30 Gbps?", "Empat anggota 10 Gbps dikurangi satu anggota gagal menyisakan tiga anggota, 30 Gbps."], ["Mengapa utilisasi setelah gagal 66,6667%?", "20 ÷ 30 = 0,666667, yaitu 66,6667%."], ["Kapan hasilnya peringatan, bukan gagal?", "Jika kebutuhan masih muat di kapasitas tersisa tetapi utilisasi di atas ambang, hasilnya peringatan. Jika kebutuhan melebihi kapasitas tersisa, hasilnya gagal."], ["Apakah ini memodelkan ketidakseimbangan hash?", "Tidak. Ini mengasumsikan kebutuhan dapat dibagi rata. Satu aliran berat tetap dapat membuat satu anggota sesak."]],
      "pt-br": [["Por que a capacidade sobrevivente é 30 Gbps?", "Quatro membros de 10 Gbps menos um falho deixam três membros, 30 Gbps."], ["Por que a utilização após a falha é 66,6667%?", "20 ÷ 30 = 0,666667, ou seja 66,6667%."], ["Quando o resultado é um aviso e não uma falha?", "Se a demanda ainda cabe na capacidade sobrevivente mas a utilização passa do limiar, o resultado é um aviso. Se a demanda supera essa capacidade, é uma falha."], ["Isto modela o desequilíbrio de hash?", "Não. Assume que a demanda pode ser dividida por igual. Um único fluxo pesado ainda pode congestionar um membro."]]
    },
    errors: {
      en: { "member-range": "Enter 1 to 64 member links.", "speed-range": "Link speed must be greater than 0 and at most 800 Gbps.", "fail-range": "Failed members must be a whole number from 0 to 63.", "fail-all": "Failed members must be fewer than the member count, otherwise no capacity remains.", "demand-range": "Demand must be 0 or a positive rate up to 100000000 Gbps.", "util-range": "The utilization threshold must be greater than 0 and at most 100%." },
      zh: { "member-range": "成员链路数请填 1 到 64 的整数。", "speed-range": "单链路速率要大于 0，并且不超过 800 Gbps。", "fail-range": "故障成员数请填 0 到 63 的整数。", "fail-all": "故障成员数必须少于成员总数，否则没有剩余容量。", "demand-range": "业务需求从 0 起，不超过 100000000 Gbps。", "util-range": "利用率阈值要大于 0，并且不超过 100%。" },
      es: { "member-range": "Indique de 1 a 64 enlaces miembro.", "speed-range": "La tasa debe ser mayor que 0 y como máximo 800 Gbps.", "fail-range": "Los miembros fallidos deben ser un entero de 0 a 63.", "fail-all": "Los miembros fallidos deben ser menos que el total; si no, no queda capacidad.", "demand-range": "La demanda es 0 o una tasa positiva de hasta 100000000 Gbps.", "util-range": "El umbral debe ser mayor que 0 y como máximo 100%." },
      id: { "member-range": "Isi 1 sampai 64 tautan anggota.", "speed-range": "Laju tautan harus lebih dari 0 dan paling banyak 800 Gbps.", "fail-range": "Anggota gagal harus bilangan bulat dari 0 sampai 63.", "fail-all": "Anggota gagal harus lebih sedikit daripada jumlah anggota; jika tidak, tidak ada kapasitas tersisa.", "demand-range": "Kebutuhan mulai dari 0 sampai 100000000 Gbps.", "util-range": "Ambang utilisasi harus lebih dari 0 dan paling banyak 100%." },
      "pt-br": { "member-range": "Informe de 1 a 64 enlaces membro.", "speed-range": "A taxa deve ser maior que 0 e no máximo 800 Gbps.", "fail-range": "Os membros falhos devem ser um inteiro de 0 a 63.", "fail-all": "Os membros falhos devem ser menos que o total; senão não resta capacidade.", "demand-range": "A demanda é 0 ou uma taxa positiva de até 100000000 Gbps.", "util-range": "O limiar deve ser maior que 0 e no máximo 100%." }
    },
    sources: ["https://standards.ieee.org/ieee/802.1AX/6768/", "https://www.ieee802.org/1/pages/802.1ax.html"],
    flowName: {
      en: "LAG member loss first, then access-port oversubscription",
      zh: "先看聚合成员丢失，再看接入端口超售",
      es: "Primero la pérdida de un miembro del LAG y después la sobresuscripción de acceso",
      id: "Kehilangan anggota LAG dulu, lalu oversubscription port akses",
      "pt-br": "Primeiro a perda de um membro do LAG e depois a sobressubscrição de acesso"
    },
    flowDesc: {
      en: "Read surviving LAG capacity and post-failure utilization, then open the switch uplink calculator when the question is access ports versus uplink capacity.",
      zh: "先看幸存聚合容量和故障后利用率。问题变成接入端口相对上联容量时，再打开交换机上联计算器。",
      es: "Lea la capacidad superviviente y la utilización tras el fallo, y abra la calculadora de uplink cuando la pregunta sea puertos de acceso frente a capacidad de uplink.",
      id: "Baca kapasitas LAG tersisa dan utilisasi setelah gagal, lalu buka kalkulator uplink ketika pertanyaannya adalah port akses dibanding kapasitas uplink.",
      "pt-br": "Leia a capacidade sobrevivente e a utilização após a falha, e abra a calculadora de uplink quando a pergunta for portas de acesso versus capacidade de uplink."
    },
    stepAction: {
      en: "Read nominal capacity, surviving capacity, utilization and pass, warning or fail",
      zh: "查看标称容量、幸存容量、利用率，以及通过、警告或失败",
      es: "Lea la capacidad nominal, la superviviente, la utilización y el resultado de pasa, aviso o falla",
      id: "Baca kapasitas nominal, kapasitas tersisa, utilisasi, dan hasil lulus, peringatan, atau gagal",
      "pt-br": "Leia a capacidade nominal, a sobrevivente, a utilização e o resultado de passa, aviso ou falha"
    },
    partnerAction: {
      en: "Size switch uplinks from access ports, utilization and redundancy",
      zh: "按接入端口、利用率和冗余规划交换机上联",
      es: "Dimensione los uplinks del switch según puertos de acceso, utilización y redundancia",
      id: "Hitung uplink switch dari port akses, utilisasi, dan redundansi",
      "pt-br": "Dimensione os uplinks do switch a partir das portas de acesso, da utilização e da redundância"
    }
  }
];
