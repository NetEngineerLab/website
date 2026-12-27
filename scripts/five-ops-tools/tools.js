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
    id: "server-storage-iops-planner",
    order: 89,
    category: "server",
    domain: "power-datacenter",
    icon: "IO",
    engine: "NEL_StorageIops",
    primary: "effectiveIops",
    partner: "raid-storage-capacity-calculator",
    related: ["raid-storage-capacity-calculator", "server-hardware-planner", "server-nic-port-bandwidth-planner"],
    workflow: "storage-iops-and-raid-capacity",
    hero: { en: "SERVER STORAGE", zh: "服务器存储", es: "ALMACENAMIENTO DE SERVIDOR", id: "PENYIMPANAN SERVER", "pt-br": "ARMAZENAMENTO DE SERVIDOR" },
    name: {
      en: "Server Storage IOPS and Throughput Planner",
      zh: "服务器存储 IOPS 与吞吐规划计算器",
      es: "Planificador de IOPS y rendimiento de almacenamiento",
      id: "Perencana IOPS dan throughput penyimpanan server",
      "pt-br": "Planejador de IOPS e vazão de armazenamento"
    },
    seo: {
      en: "Server Storage IOPS Planner: RAID Penalty and Throughput | NetEngineerLab",
      zh: "服务器存储 IOPS 规划：RAID 写惩罚与吞吐 | NetEngineerLab",
      es: "Planificador de IOPS: penalización RAID y rendimiento | NetEngineerLab",
      id: "Perencana IOPS penyimpanan: penalti RAID dan throughput | NetEngineerLab",
      "pt-br": "Planejador de IOPS: penalidade RAID e vazão | NetEngineerLab"
    },
    description: {
      en: "Turn drive count and per-drive random IOPS into raw array IOPS, usable IOPS after the RAID write penalty, and estimated throughput.",
      zh: "用硬盘数量和单盘随机 IOPS 算出阵列原始 IOPS、计入 RAID 写惩罚后的可用 IOPS，以及估算吞吐。",
      es: "Pase el número de discos y los IOPS aleatorios por disco a IOPS brutos, IOPS útiles tras la penalización RAID y un rendimiento estimado.",
      id: "Ubah jumlah drive dan IOPS acak per drive menjadi IOPS array mentah, IOPS terpakai setelah penalti tulis RAID, dan perkiraan throughput.",
      "pt-br": "Transforme a quantidade de discos e os IOPS aleatórios por disco em IOPS brutos, IOPS úteis após a penalidade RAID e uma vazão estimada."
    },
    tags: {
      en: ["IOPS", "RAID", "Throughput"],
      zh: ["IOPS", "RAID", "吞吐"],
      es: ["IOPS", "RAID", "Rendimiento"],
      id: ["IOPS", "RAID", "Throughput"],
      "pt-br": ["IOPS", "RAID", "Vazão"]
    },
    formula: {
      en: "Raw IOPS = drives × per-drive IOPS. Write % = 100 − read %. Effective IOPS = raw IOPS ÷ (read ratio + write ratio × write penalty). Read IOPS = effective × read ratio. Write IOPS = effective × write ratio. Throughput MB/s = effective IOPS × block size KB ÷ 1024.",
      zh: "原始 IOPS = 硬盘数 × 单盘 IOPS。写比例 = 100 − 读比例。有效 IOPS = 原始 IOPS ÷（读比例 + 写比例 × 写惩罚）。读 IOPS = 有效 IOPS × 读比例。写 IOPS = 有效 IOPS × 写比例。吞吐 MB/s = 有效 IOPS × 块大小 KB ÷ 1024。",
      es: "IOPS brutos = discos × IOPS por disco. Escritura % = 100 − lectura %. IOPS efectivos = IOPS brutos ÷ (ratio de lectura + ratio de escritura × penalización). IOPS de lectura = efectivos × ratio de lectura. IOPS de escritura = efectivos × ratio de escritura. MB/s = IOPS efectivos × tamaño de bloque KB ÷ 1024.",
      id: "IOPS mentah = drive × IOPS per drive. Tulis % = 100 − baca %. IOPS efektif = IOPS mentah ÷ (rasio baca + rasio tulis × penalti tulis). IOPS baca = efektif × rasio baca. IOPS tulis = efektif × rasio tulis. MB/s = IOPS efektif × ukuran blok KB ÷ 1024.",
      "pt-br": "IOPS brutos = discos × IOPS por disco. Escrita % = 100 − leitura %. IOPS efetivos = IOPS brutos ÷ (razão de leitura + razão de escrita × penalidade). IOPS de leitura = efetivos × razão de leitura. IOPS de escrita = efetivos × razão de escrita. MB/s = IOPS efetivos × tamanho do bloco KB ÷ 1024."
    },
    about: {
      en: "Four drives at 200 random IOPS each are 800 raw IOPS. With 75% reads, RAID 10 write penalty 2, effective IOPS are 800 ÷ (0.75 + 0.25 × 2) = 640. That is 480 read IOPS, 160 write IOPS, and 10 MB/s at 16 KB. The 200 IOPS figure is a planning input you type, not a vendor rating. This page does not size usable RAID capacity.",
      zh: "4 块盘、每盘 200 随机 IOPS，原始 IOPS 是 800。读 75%、RAID 10 写惩罚 2 时，有效 IOPS 是 800 ÷（0.75 + 0.25 × 2）= 640。其中读 480、写 160，16 KB 块时吞吐 10 MB/s。200 IOPS 是你填的规划值，不是厂商标称。这一页不算 RAID 可用容量。",
      es: "Cuatro discos a 200 IOPS aleatorios son 800 IOPS brutos. Con 75% de lecturas y penalización 2 de RAID 10, los IOPS efectivos son 800 ÷ (0,75 + 0,25 × 2) = 640. Eso son 480 IOPS de lectura, 160 de escritura y 10 MB/s a 16 KB. Los 200 IOPS son una entrada de planificación, no una cifra de fabricante. Esta página no dimensiona la capacidad RAID.",
      id: "Empat drive pada 200 IOPS acak adalah 800 IOPS mentah. Dengan 75% baca dan penalti RAID 10 sebesar 2, IOPS efektif adalah 800 ÷ (0,75 + 0,25 × 2) = 640. Itu 480 IOPS baca, 160 IOPS tulis, dan 10 MB/s pada 16 KB. Angka 200 IOPS adalah masukan perencanaan yang Anda ketik, bukan rating vendor. Halaman ini tidak mengukur kapasitas RAID.",
      "pt-br": "Quatro discos a 200 IOPS aleatórios são 800 IOPS brutos. Com 75% de leituras e penalidade 2 do RAID 10, os IOPS efetivos são 800 ÷ (0,75 + 0,25 × 2) = 640. Isso são 480 IOPS de leitura, 160 de escrita e 10 MB/s a 16 KB. Os 200 IOPS são uma entrada de planejamento, não uma cifra de fabricante. Esta página não dimensiona a capacidade RAID."
    },
    method: {
      en: "The RAID preset only fills the write penalty: RAID 0 writes 1, RAID 1 or 10 writes 2, RAID 5 writes 4, RAID 6 writes 6. Custom leaves the penalty you typed. The formula treats each host write as that many array writes. Sequential throughput is not this random-IOPS estimate. Capacity, hot spares and rebuild risk belong on the RAID capacity calculator.",
      zh: "RAID 预设只填写入惩罚：RAID 0 写入 1，RAID 1 或 10 写入 2，RAID 5 写入 4，RAID 6 写入 6。自定义保留你填的惩罚。公式把一次主机写看成那么多次阵列写。顺序吞吐不是这里的随机 IOPS 估算。容量、热备和重建风险在 RAID 容量计算器里。",
      es: "El preajuste RAID solo rellena la penalización de escritura: RAID 0 escribe 1, RAID 1 o 10 escribe 2, RAID 5 escribe 4, RAID 6 escribe 6. Personalizado deja la penalización escrita. La fórmula trata cada escritura del host como esas escrituras de arreglo. El rendimiento secuencial no es esta estimación de IOPS aleatorios. Capacidad, repuestos y reconstrucción están en la calculadora RAID.",
      id: "Preset RAID hanya mengisi penalti tulis: RAID 0 menulis 1, RAID 1 atau 10 menulis 2, RAID 5 menulis 4, RAID 6 menulis 6. Kustom membiarkan penalti yang Anda ketik. Rumus memperlakukan setiap tulis host sebagai sebanyak itu tulis array. Throughput sekuensial bukan perkiraan IOPS acak ini. Kapasitas, hot spare, dan risiko rebuild ada di kalkulator kapasitas RAID.",
      "pt-br": "A predefinição RAID só preenche a penalidade de escrita: RAID 0 escreve 1, RAID 1 ou 10 escreve 2, RAID 5 escreve 4, RAID 6 escreve 6. Personalizado deixa a penalidade digitada. A fórmula trata cada escrita do host como essas escritas do arranjo. A vazão sequencial não é esta estimativa de IOPS aleatórios. Capacidade, hot spare e reconstrução ficam na calculadora RAID."
    },
    fields: [
      { id: "driveCount", label: { en: "Drive count", zh: "硬盘数量", es: "Cantidad de discos", id: "Jumlah drive", "pt-br": "Quantidade de discos" }, value: "4", example: "4", unit: { en: "drives", zh: "块", es: "discos", id: "drive", "pt-br": "discos" } },
      { id: "perDriveIops", label: { en: "Random IOPS per drive", zh: "单盘随机 IOPS", es: "IOPS aleatorios por disco", id: "IOPS acak per drive", "pt-br": "IOPS aleatórios por disco" }, value: "200", example: "200", step: "0.001", unit: { en: "IOPS", zh: "IOPS", es: "IOPS", id: "IOPS", "pt-br": "IOPS" } },
      { id: "readPercent", label: { en: "Read percentage", zh: "读比例", es: "Porcentaje de lectura", id: "Persentase baca", "pt-br": "Percentual de leitura" }, value: "75", example: "75", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "raidPreset", label: { en: "RAID write-penalty preset", zh: "RAID 写惩罚预设", es: "Preajuste de penalización RAID", id: "Preset penalti tulis RAID", "pt-br": "Predefinição de penalidade RAID" }, select: true, fills: true, fillTarget: "writePenalty", value: "raid10", example: "raid10", options: [
        { value: "raid0", label: { en: "RAID 0, penalty 1", zh: "RAID 0，惩罚 1", es: "RAID 0, penalización 1", id: "RAID 0, penalti 1", "pt-br": "RAID 0, penalidade 1" }, fill: "1" },
        { value: "raid10", label: { en: "RAID 1 or 10, penalty 2", zh: "RAID 1 或 10，惩罚 2", es: "RAID 1 o 10, penalización 2", id: "RAID 1 atau 10, penalti 2", "pt-br": "RAID 1 ou 10, penalidade 2" }, fill: "2" },
        { value: "raid5", label: { en: "RAID 5, penalty 4", zh: "RAID 5，惩罚 4", es: "RAID 5, penalización 4", id: "RAID 5, penalti 4", "pt-br": "RAID 5, penalidade 4" }, fill: "4" },
        { value: "raid6", label: { en: "RAID 6, penalty 6", zh: "RAID 6，惩罚 6", es: "RAID 6, penalización 6", id: "RAID 6, penalti 6", "pt-br": "RAID 6, penalidade 6" }, fill: "6" },
        { value: "custom", label: { en: "Custom penalty", zh: "自定义惩罚", es: "Penalización personalizada", id: "Penalti kustom", "pt-br": "Penalidade personalizada" } }
      ] },
      { id: "writePenalty", label: { en: "Write penalty", zh: "写惩罚", es: "Penalización de escritura", id: "Penalti tulis", "pt-br": "Penalidade de escrita" }, value: "2", example: "2", step: "0.001", unit: { en: "array writes", zh: "次数组写", es: "escrituras", id: "tulis array", "pt-br": "escritas" } },
      { id: "blockSizeKB", label: { en: "Average I/O block size", zh: "平均 I/O 块大小", es: "Tamaño medio de bloque", id: "Ukuran blok I/O rata-rata", "pt-br": "Tamanho médio do bloco" }, value: "16", example: "16", step: "0.001", unit: { en: "KB", zh: "KB", es: "KB", id: "KB", "pt-br": "KB" } }
    ],
    outputs: [
      { id: "rawIops", label: { en: "Raw array IOPS", zh: "阵列原始 IOPS", es: "IOPS brutos del arreglo", id: "IOPS array mentah", "pt-br": "IOPS brutos do arranjo" }, unit: { en: "IOPS", zh: "IOPS", es: "IOPS", id: "IOPS", "pt-br": "IOPS" } },
      { id: "effectiveIops", label: { en: "Usable IOPS after the write penalty", zh: "计入写惩罚后的可用 IOPS", es: "IOPS útiles tras la penalización", id: "IOPS terpakai setelah penalti tulis", "pt-br": "IOPS úteis após a penalidade" }, unit: { en: "IOPS", zh: "IOPS", es: "IOPS", id: "IOPS", "pt-br": "IOPS" } },
      { id: "readIops", label: { en: "Read IOPS", zh: "读 IOPS", es: "IOPS de lectura", id: "IOPS baca", "pt-br": "IOPS de leitura" }, unit: { en: "IOPS", zh: "IOPS", es: "IOPS", id: "IOPS", "pt-br": "IOPS" } },
      { id: "writeIops", label: { en: "Write IOPS", zh: "写 IOPS", es: "IOPS de escritura", id: "IOPS tulis", "pt-br": "IOPS de escrita" }, unit: { en: "IOPS", zh: "IOPS", es: "IOPS", id: "IOPS", "pt-br": "IOPS" } },
      { id: "throughputMBps", label: { en: "Estimated throughput", zh: "估算吞吐", es: "Rendimiento estimado", id: "Perkiraan throughput", "pt-br": "Vazão estimada" }, unit: { en: "MB/s", zh: "MB/s", es: "MB/s", id: "MB/s", "pt-br": "MB/s" } },
      { id: "writePercent", label: { en: "Write percentage", zh: "写比例", es: "Porcentaje de escritura", id: "Persentase tulis", "pt-br": "Percentual de escrita" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } }
    ],
    faq: {
      en: [["Why is usable IOPS 640 and not 800?", "Each write costs two array writes on RAID 10. With 25% writes the divisor is 0.75 + 0.50 = 1.25, so 800 ÷ 1.25 = 640."], ["Where does 10 MB/s come from?", "640 IOPS × 16 KB ÷ 1024 = 10 MB/s. That is the random-I/O estimate at the block size you typed."], ["Is 200 IOPS a disk rating?", "No. It is the planning figure you enter. This page does not ship vendor IOPS tables."], ["Does this replace the RAID capacity calculator?", "No. Capacity, hot spares and rebuild risk stay on the RAID storage capacity calculator."]],
      zh: [["为什么可用 IOPS 是 640 而不是 800？", "RAID 10 上每次写要做两次阵列写。写占 25% 时，分母是 0.75 + 0.50 = 1.25，所以 800 ÷ 1.25 = 640。"], ["10 MB/s 从哪里来？", "640 IOPS × 16 KB ÷ 1024 = 10 MB/s。这是按你填的块大小得到的随机 I/O 估算。"], ["200 IOPS 是硬盘标称吗？", "不是。这是你填的规划值。这一页不提供厂商 IOPS 表。"], ["这能代替 RAID 容量计算器吗？", "不能。容量、热备和重建风险仍在 RAID 存储容量计算器里。"]],
      es: [["¿Por qué los IOPS útiles son 640 y no 800?", "En RAID 10 cada escritura cuesta dos escrituras de arreglo. Con 25% de escrituras el divisor es 0,75 + 0,50 = 1,25, así que 800 ÷ 1,25 = 640."], ["¿De dónde salen los 10 MB/s?", "640 IOPS × 16 KB ÷ 1024 = 10 MB/s. Es la estimación de E/S aleatoria al tamaño de bloque escrito."], ["¿200 IOPS es una cifra de disco?", "No. Es el valor de planificación que usted escribe. Esta página no trae tablas de IOPS de fabricante."], ["¿Sustituye a la calculadora de capacidad RAID?", "No. Capacidad, repuestos y reconstrucción siguen en la calculadora de capacidad RAID."]],
      id: [["Mengapa IOPS terpakai 640, bukan 800?", "Pada RAID 10 setiap tulis berharga dua tulis array. Dengan 25% tulis, pembagi adalah 0,75 + 0,50 = 1,25, jadi 800 ÷ 1,25 = 640."], ["Dari mana 10 MB/s?", "640 IOPS × 16 KB ÷ 1024 = 10 MB/s. Itu perkiraan I/O acak pada ukuran blok yang Anda ketik."], ["Apakah 200 IOPS adalah rating disk?", "Bukan. Itu angka perencanaan yang Anda isi. Halaman ini tidak membawa tabel IOPS vendor."], ["Apakah ini mengganti kalkulator kapasitas RAID?", "Tidak. Kapasitas, hot spare, dan risiko rebuild tetap di kalkulator kapasitas RAID."]],
      "pt-br": [["Por que os IOPS úteis são 640 e não 800?", "No RAID 10 cada escrita custa duas escritas do arranjo. Com 25% de escritas o divisor é 0,75 + 0,50 = 1,25, então 800 ÷ 1,25 = 640."], ["De onde vêm os 10 MB/s?", "640 IOPS × 16 KB ÷ 1024 = 10 MB/s. É a estimativa de E/S aleatória no tamanho de bloco digitado."], ["200 IOPS é uma cifra de disco?", "Não. É o valor de planejamento que você informa. Esta página não traz tabelas de IOPS de fabricante."], ["Isto substitui a calculadora de capacidade RAID?", "Não. Capacidade, hot spare e reconstrução continuam na calculadora de capacidade RAID."]]
    },
    errors: {
      en: { "drive-range": "Enter 1 to 256 drives.", "iops-range": "Per-drive IOPS must be greater than 0 and at most 10000000.", "read-range": "Read percentage must be from 0 to 100.", "penalty-range": "Write penalty must be greater than 0 and at most 32.", "block-range": "Block size must be greater than 0 and at most 16384 KB." },
      zh: { "drive-range": "硬盘数量请填 1 到 256 的整数。", "iops-range": "单盘 IOPS 要大于 0，并且不超过 10000000。", "read-range": "读比例请填 0 到 100。", "penalty-range": "写惩罚要大于 0，并且不超过 32。", "block-range": "块大小要大于 0，并且不超过 16384 KB。" },
      es: { "drive-range": "Indique de 1 a 256 discos.", "iops-range": "Los IOPS por disco deben ser mayores que 0 y como máximo 10000000.", "read-range": "El porcentaje de lectura debe estar entre 0 y 100.", "penalty-range": "La penalización debe ser mayor que 0 y como máximo 32.", "block-range": "El tamaño de bloque debe ser mayor que 0 y como máximo 16384 KB." },
      id: { "drive-range": "Isi 1 sampai 256 drive.", "iops-range": "IOPS per drive harus lebih dari 0 dan paling banyak 10000000.", "read-range": "Persentase baca harus dari 0 sampai 100.", "penalty-range": "Penalti tulis harus lebih dari 0 dan paling banyak 32.", "block-range": "Ukuran blok harus lebih dari 0 dan paling banyak 16384 KB." },
      "pt-br": { "drive-range": "Informe de 1 a 256 discos.", "iops-range": "Os IOPS por disco devem ser maiores que 0 e no máximo 10000000.", "read-range": "O percentual de leitura deve ficar entre 0 e 100.", "penalty-range": "A penalidade deve ser maior que 0 e no máximo 32.", "block-range": "O tamanho do bloco deve ser maior que 0 e no máximo 16384 KB." }
    },
    sources: ["https://www.snia.org/", "https://www.t10.org/"],
    flowName: {
      en: "Random IOPS first, then RAID usable capacity",
      zh: "先看随机 IOPS，再看 RAID 可用容量",
      es: "Primero los IOPS aleatorios y después la capacidad RAID",
      id: "IOPS acak dulu, lalu kapasitas RAID yang dapat dipakai",
      "pt-br": "Primeiro os IOPS aleatórios e depois a capacidade RAID"
    },
    flowDesc: {
      en: "Read usable IOPS and throughput, then open the RAID capacity calculator when the question is terabytes rather than IOPS.",
      zh: "先看可用 IOPS 和吞吐。问题变成太字节而不是 IOPS 时，再打开 RAID 容量计算器。",
      es: "Lea los IOPS útiles y el rendimiento, y abra la calculadora de capacidad RAID cuando la pregunta sea de terabytes.",
      id: "Baca IOPS terpakai dan throughput, lalu buka kalkulator kapasitas RAID ketika pertanyaannya adalah terabyte.",
      "pt-br": "Leia os IOPS úteis e a vazão, e abra a calculadora de capacidade RAID quando a pergunta for de terabytes."
    },
    stepAction: {
      en: "Read raw IOPS, usable IOPS after the write penalty, and estimated throughput",
      zh: "查看原始 IOPS、计入写惩罚后的可用 IOPS 和估算吞吐",
      es: "Lea los IOPS brutos, los IOPS útiles tras la penalización y el rendimiento estimado",
      id: "Baca IOPS mentah, IOPS terpakai setelah penalti tulis, dan perkiraan throughput",
      "pt-br": "Leia os IOPS brutos, os IOPS úteis após a penalidade e a vazão estimada"
    },
    partnerAction: {
      en: "Size RAID usable capacity, hot spares and rebuild risk",
      zh: "计算 RAID 可用容量、热备和重建风险",
      es: "Dimensione la capacidad útil RAID, los repuestos y el riesgo de reconstrucción",
      id: "Hitung kapasitas RAID yang dapat dipakai, hot spare, dan risiko rebuild",
      "pt-br": "Dimensione a capacidade útil de RAID, hot spares e o risco de reconstrução"
    }
  },
  {
    id: "mimo-throughput-estimator",
    order: 90,
    category: "wireless",
    domain: "wireless",
    icon: "MI",
    engine: "NEL_MimoThroughput",
    primary: "netMbps",
    partner: "shannon-capacity-calculator",
    related: ["shannon-capacity-calculator", "wifi-coverage-capacity-planner", "ran-fronthaul-bandwidth-calculator"],
    workflow: "mimo-estimate-and-shannon-bound",
    hero: { en: "WIRELESS PLANNING", zh: "无线规划", es: "PLANIFICACIÓN INALÁMBRICA", id: "PERENCANAAN NIRKABEL", "pt-br": "PLANEJAMENTO SEM FIO" },
    name: {
      en: "MIMO Throughput Estimator",
      zh: "MIMO 吞吐估算计算器",
      es: "Estimador de rendimiento MIMO",
      id: "Estimator throughput MIMO",
      "pt-br": "Estimador de vazão MIMO"
    },
    seo: {
      en: "MIMO Throughput Estimator: PHY Rate, Streams, Spectral Efficiency | NetEngineerLab",
      zh: "MIMO 吞吐估算：物理层速率、空间流与频谱效率 | NetEngineerLab",
      es: "Estimador MIMO: tasa PHY, flujos y eficiencia espectral | NetEngineerLab",
      id: "Estimator MIMO: laju PHY, aliran, dan efisiensi spektrum | NetEngineerLab",
      "pt-br": "Estimador MIMO: taxa PHY, fluxos e eficiência espectral | NetEngineerLab"
    },
    description: {
      en: "Estimate a MIMO PHY bit rate from bandwidth, modulation, code rate, spatial streams and a planning efficiency factor. This is not the Shannon limit.",
      zh: "用带宽、调制、码率、空间流和规划效率因子估算 MIMO 物理层比特率。这不是香农极限。",
      es: "Estime la tasa PHY MIMO a partir del ancho, la modulación, la tasa de código, los flujos y un factor de eficiencia. No es el límite de Shannon.",
      id: "Perkirakan laju bit PHY MIMO dari lebar pita, modulasi, laju kode, aliran spasial, dan faktor efisiensi. Ini bukan batas Shannon.",
      "pt-br": "Estime a taxa PHY MIMO a partir da largura, da modulação, da taxa de código, dos fluxos e de um fator de eficiência. Não é o limite de Shannon."
    },
    tags: {
      en: ["MIMO", "PHY", "bps/Hz"],
      zh: ["MIMO", "物理层", "bps/Hz"],
      es: ["MIMO", "PHY", "bps/Hz"],
      id: ["MIMO", "PHY", "bps/Hz"],
      "pt-br": ["MIMO", "PHY", "bps/Hz"]
    },
    formula: {
      en: "Raw PHY Mbps = bandwidth MHz × bits per symbol × code rate × spatial streams × efficiency factor. Net throughput = raw PHY × MAC efficiency. Per-stream throughput = raw PHY ÷ streams. Spectral efficiency = raw PHY Mbps ÷ bandwidth MHz.",
      zh: "原始物理层 Mbps = 带宽 MHz × 每符号比特 × 码率 × 空间流 × 效率因子。净吞吐 = 原始物理层 × MAC 效率。每流吞吐 = 原始物理层 ÷ 流数。频谱效率 = 原始物理层 Mbps ÷ 带宽 MHz。",
      es: "PHY bruta Mbps = ancho MHz × bits por símbolo × tasa de código × flujos × factor de eficiencia. Rendimiento neto = PHY bruta × eficiencia MAC. Por flujo = PHY bruta ÷ flujos. Eficiencia espectral = PHY bruta Mbps ÷ ancho MHz.",
      id: "PHY mentah Mbps = lebar pita MHz × bit per simbol × laju kode × aliran spasial × faktor efisiensi. Throughput bersih = PHY mentah × efisiensi MAC. Per aliran = PHY mentah ÷ aliran. Efisiensi spektrum = PHY mentah Mbps ÷ lebar pita MHz.",
      "pt-br": "PHY bruta Mbps = largura MHz × bits por símbolo × taxa de código × fluxos × fator de eficiência. Vazão líquida = PHY bruta × eficiência MAC. Por fluxo = PHY bruta ÷ fluxos. Eficiência espectral = PHY bruta Mbps ÷ largura MHz."
    },
    about: {
      en: "A 20 MHz channel, 64-QAM, code rate 5/6, 2 streams and a 0.75 efficiency factor is 20 × 6 × 5/6 × 2 × 0.75 = 150 Mbps raw PHY. At 80% MAC efficiency the net throughput is 120 Mbps. Each stream carries 75 Mbps of that raw PHY, and spectral efficiency is 7.5 bps/Hz. The 0.75 factor is a planning ratio you type. This is not C = B log2(1+S/N).",
      zh: "20 MHz 信道、64-QAM、码率 5/6、2 条空间流、效率因子 0.75 时，原始物理层是 20 × 6 × 5/6 × 2 × 0.75 = 150 Mbps。MAC 效率 80% 时净吞吐 120 Mbps。每条流承担其中 75 Mbps，频谱效率 7.5 bps/Hz。0.75 是你填的规划比例。这不是 C = B log2(1+S/N)。",
      es: "Un canal de 20 MHz, 64-QAM, tasa 5/6, 2 flujos y factor 0,75 es 20 × 6 × 5/6 × 2 × 0,75 = 150 Mbps de PHY bruta. Al 80% de eficiencia MAC el neto es 120 Mbps. Cada flujo lleva 75 Mbps de esa PHY, y la eficiencia espectral es 7,5 bps/Hz. El 0,75 es un ratio de planificación. Esto no es C = B log2(1+S/N).",
      id: "Kanal 20 MHz, 64-QAM, laju 5/6, 2 aliran, dan faktor 0,75 adalah 20 × 6 × 5/6 × 2 × 0,75 = 150 Mbps PHY mentah. Pada efisiensi MAC 80% throughput bersih 120 Mbps. Tiap aliran membawa 75 Mbps dari PHY itu, dan efisiensi spektrum 7,5 bps/Hz. Faktor 0,75 adalah rasio perencanaan. Ini bukan C = B log2(1+S/N).",
      "pt-br": "Um canal de 20 MHz, 64-QAM, taxa 5/6, 2 fluxos e fator 0,75 é 20 × 6 × 5/6 × 2 × 0,75 = 150 Mbps de PHY bruta. A 80% de eficiência MAC a vazão líquida é 120 Mbps. Cada fluxo leva 75 Mbps dessa PHY, e a eficiência espectral é 7,5 bps/Hz. O 0,75 é uma razão de planejamento. Isto não é C = B log2(1+S/N)."
    },
    method: {
      en: "Modulation order is the bits per symbol: QPSK 2, 16-QAM 4, 64-QAM 6, 256-QAM 8, 1024-QAM 10. Code rate may be typed as 5/6 or as 0.833333. The efficiency factor is the planning ratio of usable symbol rate to channel bandwidth, not a measured MCS table. MAC efficiency is the fraction left after protocol overhead. Open the Shannon calculator when the question is the AWGN capacity bound from SNR.",
      zh: "调制阶数就是每符号比特：QPSK 为 2，16-QAM 为 4，64-QAM 为 6，256-QAM 为 8，1024-QAM 为 10。码率可以填 5/6，也可以填 0.833333。效率因子是可用符号率相对信道带宽的规划比例，不是实测 MCS 表。MAC 效率是扣掉协议开销后剩下的比例。问题变成由信噪比得到的 AWGN 容量上界时，再打开香农计算器。",
      es: "El orden de modulación son los bits por símbolo: QPSK 2, 16-QAM 4, 64-QAM 6, 256-QAM 8, 1024-QAM 10. La tasa de código puede escribirse 5/6 o 0,833333. El factor de eficiencia es el ratio de planificación entre la tasa de símbolo útil y el ancho, no una tabla MCS medida. La eficiencia MAC es la fracción que queda tras la sobrecarga. Abra Shannon cuando la pregunta sea la cota AWGN a partir de la SNR.",
      id: "Orde modulasi adalah bit per simbol: QPSK 2, 16-QAM 4, 64-QAM 6, 256-QAM 8, 1024-QAM 10. Laju kode dapat diketik 5/6 atau 0,833333. Faktor efisiensi adalah rasio perencanaan laju simbol terpakai terhadap lebar pita, bukan tabel MCS terukur. Efisiensi MAC adalah bagian yang tersisa setelah overhead. Buka kalkulator Shannon ketika pertanyaannya adalah batas AWGN dari SNR.",
      "pt-br": "A ordem de modulação são os bits por símbolo: QPSK 2, 16-QAM 4, 64-QAM 6, 256-QAM 8, 1024-QAM 10. A taxa de código pode ser 5/6 ou 0,833333. O fator de eficiência é a razão de planejamento entre a taxa de símbolo útil e a largura, não uma tabela MCS medida. A eficiência MAC é a fração que resta após o overhead. Abra Shannon quando a pergunta for o limite AWGN a partir da SNR."
    },
    fields: [
      { id: "bandwidthMHz", label: { en: "Channel bandwidth", zh: "信道带宽", es: "Ancho de canal", id: "Lebar pita kanal", "pt-br": "Largura do canal" }, value: "20", example: "20", step: "0.001", unit: { en: "MHz", zh: "MHz", es: "MHz", id: "MHz", "pt-br": "MHz" } },
      { id: "modulationBits", label: { en: "Modulation order", zh: "调制阶数", es: "Orden de modulación", id: "Orde modulasi", "pt-br": "Ordem de modulação" }, select: true, value: "6", example: "6", options: [
        { value: "2", label: { en: "QPSK, 2 bits/symbol", zh: "QPSK，每符号 2 比特", es: "QPSK, 2 bits/símbolo", id: "QPSK, 2 bit/simbol", "pt-br": "QPSK, 2 bits/símbolo" } },
        { value: "4", label: { en: "16-QAM, 4 bits/symbol", zh: "16-QAM，每符号 4 比特", es: "16-QAM, 4 bits/símbolo", id: "16-QAM, 4 bit/simbol", "pt-br": "16-QAM, 4 bits/símbolo" } },
        { value: "6", label: { en: "64-QAM, 6 bits/symbol", zh: "64-QAM，每符号 6 比特", es: "64-QAM, 6 bits/símbolo", id: "64-QAM, 6 bit/simbol", "pt-br": "64-QAM, 6 bits/símbolo" } },
        { value: "8", label: { en: "256-QAM, 8 bits/symbol", zh: "256-QAM，每符号 8 比特", es: "256-QAM, 8 bits/símbolo", id: "256-QAM, 8 bit/simbol", "pt-br": "256-QAM, 8 bits/símbolo" } },
        { value: "10", label: { en: "1024-QAM, 10 bits/symbol", zh: "1024-QAM，每符号 10 比特", es: "1024-QAM, 10 bits/símbolo", id: "1024-QAM, 10 bit/simbol", "pt-br": "1024-QAM, 10 bits/símbolo" } }
      ] },
      { id: "codeRate", label: { en: "Code rate", zh: "码率", es: "Tasa de código", id: "Laju kode", "pt-br": "Taxa de código" }, value: "5/6", example: "5/6", unit: { en: "ratio", zh: "比值", es: "razón", id: "rasio", "pt-br": "razão" } },
      { id: "spatialStreams", label: { en: "MIMO spatial streams", zh: "MIMO 空间流", es: "Flujos espaciales MIMO", id: "Aliran spasial MIMO", "pt-br": "Fluxos espaciais MIMO" }, value: "2", example: "2", unit: { en: "streams", zh: "条", es: "flujos", id: "aliran", "pt-br": "fluxos" } },
      { id: "efficiencyFactor", label: { en: "Spectral or symbol-rate efficiency factor", zh: "频谱或符号率效率因子", es: "Factor de eficiencia espectral o de símbolo", id: "Faktor efisiensi spektrum atau laju simbol", "pt-br": "Fator de eficiência espectral ou de símbolo" }, value: "0.75", example: "0.75", step: "0.001", unit: { en: "ratio", zh: "比值", es: "razón", id: "rasio", "pt-br": "razão" } },
      { id: "macEfficiencyPercent", label: { en: "MAC or protocol efficiency", zh: "MAC 或协议效率", es: "Eficiencia MAC o de protocolo", id: "Efisiensi MAC atau protokol", "pt-br": "Eficiência MAC ou de protocolo" }, value: "80", example: "80", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } }
    ],
    outputs: [
      { id: "rawPhyMbps", label: { en: "Raw PHY bit rate", zh: "原始物理层比特率", es: "Tasa PHY bruta", id: "Laju bit PHY mentah", "pt-br": "Taxa PHY bruta" }, unit: { en: "Mbps", zh: "Mbps", es: "Mbps", id: "Mbps", "pt-br": "Mbps" } },
      { id: "netMbps", label: { en: "Net throughput after MAC overhead", zh: "扣除 MAC 开销后的净吞吐", es: "Rendimiento neto tras la sobrecarga MAC", id: "Throughput bersih setelah overhead MAC", "pt-br": "Vazão líquida após o overhead MAC" }, unit: { en: "Mbps", zh: "Mbps", es: "Mbps", id: "Mbps", "pt-br": "Mbps" } },
      { id: "perStreamMbps", label: { en: "Per-stream PHY throughput", zh: "每条空间流的物理层吞吐", es: "Rendimiento PHY por flujo", id: "Throughput PHY per aliran", "pt-br": "Vazão PHY por fluxo" }, unit: { en: "Mbps", zh: "Mbps", es: "Mbps", id: "Mbps", "pt-br": "Mbps" } },
      { id: "spectralBpsHz", label: { en: "Spectral efficiency", zh: "频谱效率", es: "Eficiencia espectral", id: "Efisiensi spektrum", "pt-br": "Eficiência espectral" }, unit: { en: "bps/Hz", zh: "bps/Hz", es: "bps/Hz", id: "bps/Hz", "pt-br": "bps/Hz" } },
      { id: "rawPhyGbps", label: { en: "Raw PHY bit rate", zh: "原始物理层比特率", es: "Tasa PHY bruta", id: "Laju bit PHY mentah", "pt-br": "Taxa PHY bruta" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "netGbps", label: { en: "Net throughput after MAC overhead", zh: "扣除 MAC 开销后的净吞吐", es: "Rendimiento neto tras la sobrecarga MAC", id: "Throughput bersih setelah overhead MAC", "pt-br": "Vazão líquida após o overhead MAC" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } }
    ],
    faq: {
      en: [["Why is the raw PHY 150 Mbps?", "20 × 6 × 5/6 × 2 × 0.75 = 150. Each factor is an input you can change."], ["Why is the net rate 120 Mbps?", "150 × 80% = 120. The 80% is the MAC efficiency you typed, not a measured overhead."], ["Is 7.5 bps/Hz the Shannon limit?", "No. It is raw PHY divided by channel bandwidth. The Shannon bound uses SNR and is a different calculator."], ["Can I type 0.833 instead of 5/6?", "Yes. A decimal code rate and a fraction are both accepted, as long as the rate is greater than 0 and at most 1."]],
      zh: [["为什么原始物理层是 150 Mbps？", "20 × 6 × 5/6 × 2 × 0.75 = 150。每一个因子都是可以改的输入。"], ["为什么净速率是 120 Mbps？", "150 × 80% = 120。80% 是你填的 MAC 效率，不是实测开销。"], ["7.5 bps/Hz 是香农极限吗？", "不是。它是原始物理层除以信道带宽。香农上界用信噪比，是另一个计算器。"], ["可以填 0.833 而不是 5/6 吗？", "可以。小数码率和分数都可以，只要码率大于 0 并且不超过 1。"]],
      es: [["¿Por qué la PHY bruta es 150 Mbps?", "20 × 6 × 5/6 × 2 × 0,75 = 150. Cada factor es una entrada que puede cambiar."], ["¿Por qué la tasa neta es 120 Mbps?", "150 × 80% = 120. El 80% es la eficiencia MAC escrita, no una sobrecarga medida."], ["¿7,5 bps/Hz es el límite de Shannon?", "No. Es la PHY bruta dividida por el ancho. La cota de Shannon usa SNR y es otra calculadora."], ["¿Puedo escribir 0,833 en lugar de 5/6?", "Sí. Se acepta una tasa decimal o una fracción, si es mayor que 0 y como máximo 1."]],
      id: [["Mengapa PHY mentah 150 Mbps?", "20 × 6 × 5/6 × 2 × 0,75 = 150. Setiap faktor adalah masukan yang dapat diubah."], ["Mengapa laju bersih 120 Mbps?", "150 × 80% = 120. 80% adalah efisiensi MAC yang Anda ketik, bukan overhead terukur."], ["Apakah 7,5 bps/Hz adalah batas Shannon?", "Bukan. Itu PHY mentah dibagi lebar pita. Batas Shannon memakai SNR dan ada di kalkulator lain."], ["Bisakah saya mengetik 0,833, bukan 5/6?", "Bisa. Laju kode desimal dan pecahan diterima, asalkan lebih dari 0 dan paling banyak 1."]],
      "pt-br": [["Por que a PHY bruta é 150 Mbps?", "20 × 6 × 5/6 × 2 × 0,75 = 150. Cada fator é uma entrada que pode mudar."], ["Por que a taxa líquida é 120 Mbps?", "150 × 80% = 120. Os 80% são a eficiência MAC digitada, não um overhead medido."], ["7,5 bps/Hz é o limite de Shannon?", "Não. É a PHY bruta dividida pela largura. O limite de Shannon usa SNR e é outra calculadora."], ["Posso digitar 0,833 em vez de 5/6?", "Sim. Uma taxa decimal e uma fração são aceitas, desde que seja maior que 0 e no máximo 1."]]
    },
    errors: {
      en: { "bw-range": "Channel bandwidth must be greater than 0 and at most 1600 MHz.", "mod-range": "Choose QPSK, 16-QAM, 64-QAM, 256-QAM or 1024-QAM.", "code-range": "Code rate must be greater than 0 and at most 1. Type 5/6 or a decimal.", "stream-range": "Enter 1 to 8 spatial streams.", "eff-range": "The efficiency factor must be greater than 0 and at most 2.", "mac-range": "MAC efficiency must be greater than 0 and at most 100%." },
      zh: { "bw-range": "信道带宽要大于 0，并且不超过 1600 MHz。", "mod-range": "请选择 QPSK、16-QAM、64-QAM、256-QAM 或 1024-QAM。", "code-range": "码率要大于 0，并且不超过 1。可填 5/6 或小数。", "stream-range": "空间流请填 1 到 8 的整数。", "eff-range": "效率因子要大于 0，并且不超过 2。", "mac-range": "MAC 效率要大于 0，并且不超过 100%。" },
      es: { "bw-range": "El ancho debe ser mayor que 0 y como máximo 1600 MHz.", "mod-range": "Elija QPSK, 16-QAM, 64-QAM, 256-QAM o 1024-QAM.", "code-range": "La tasa de código debe ser mayor que 0 y como máximo 1. Escriba 5/6 o un decimal.", "stream-range": "Indique de 1 a 8 flujos espaciales.", "eff-range": "El factor de eficiencia debe ser mayor que 0 y como máximo 2.", "mac-range": "La eficiencia MAC debe ser mayor que 0 y como máximo 100%." },
      id: { "bw-range": "Lebar pita harus lebih dari 0 dan paling banyak 1600 MHz.", "mod-range": "Pilih QPSK, 16-QAM, 64-QAM, 256-QAM, atau 1024-QAM.", "code-range": "Laju kode harus lebih dari 0 dan paling banyak 1. Ketik 5/6 atau desimal.", "stream-range": "Isi 1 sampai 8 aliran spasial.", "eff-range": "Faktor efisiensi harus lebih dari 0 dan paling banyak 2.", "mac-range": "Efisiensi MAC harus lebih dari 0 dan paling banyak 100%." },
      "pt-br": { "bw-range": "A largura deve ser maior que 0 e no máximo 1600 MHz.", "mod-range": "Escolha QPSK, 16-QAM, 64-QAM, 256-QAM ou 1024-QAM.", "code-range": "A taxa de código deve ser maior que 0 e no máximo 1. Digite 5/6 ou um decimal.", "stream-range": "Informe de 1 a 8 fluxos espaciais.", "eff-range": "O fator de eficiência deve ser maior que 0 e no máximo 2.", "mac-range": "A eficiência MAC deve ser maior que 0 e no máximo 100%." }
    },
    sources: ["https://www.ieee802.org/11/", "https://www.3gpp.org/"],
    flowName: {
      en: "MIMO planning estimate first, then the Shannon bound",
      zh: "先做 MIMO 规划估算，再看香农上界",
      es: "Primero la estimación MIMO y después la cota de Shannon",
      id: "Perkiraan MIMO dulu, lalu batas Shannon",
      "pt-br": "Primeiro a estimativa MIMO e depois o limite de Shannon"
    },
    flowDesc: {
      en: "Read the PHY and net throughput, then open the Shannon calculator when the question is the AWGN capacity bound from bandwidth and SNR.",
      zh: "先看物理层和净吞吐。问题变成由带宽和信噪比得到的 AWGN 容量上界时，再打开香农计算器。",
      es: "Lea la PHY y el rendimiento neto, y abra Shannon cuando la pregunta sea la cota AWGN a partir del ancho y la SNR.",
      id: "Baca PHY dan throughput bersih, lalu buka kalkulator Shannon ketika pertanyaannya adalah batas AWGN dari lebar pita dan SNR.",
      "pt-br": "Leia a PHY e a vazão líquida, e abra Shannon quando a pergunta for o limite AWGN a partir da largura e da SNR."
    },
    stepAction: {
      en: "Read raw PHY rate, net throughput, per-stream rate and spectral efficiency",
      zh: "查看原始物理层速率、净吞吐、每流速率和频谱效率",
      es: "Lea la tasa PHY, el rendimiento neto, la tasa por flujo y la eficiencia espectral",
      id: "Baca laju PHY mentah, throughput bersih, laju per aliran, dan efisiensi spektrum",
      "pt-br": "Leia a taxa PHY, a vazão líquida, a taxa por fluxo e a eficiência espectral"
    },
    partnerAction: {
      en: "Calculate the AWGN Shannon capacity bound from bandwidth and SNR",
      zh: "用带宽和信噪比计算 AWGN 香农容量上界",
      es: "Calcule la cota de Shannon AWGN a partir del ancho y la SNR",
      id: "Hitung batas kapasitas Shannon AWGN dari lebar pita dan SNR",
      "pt-br": "Calcule o limite de Shannon AWGN a partir da largura e da SNR"
    }
  }
].concat(require("./tools-b"));
