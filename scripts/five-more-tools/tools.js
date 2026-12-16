"use strict";

const fit = {
  en: { within: "Within the ports already installed", exceeds: "Needs more ports than the server has" },
  zh: { within: "未超过现有端口", exceeds: "所需端口超过现有端口" },
  es: { within: "Dentro de los puertos instalados", exceeds: "Hacen falta más puertos de los que tiene el servidor" },
  id: { within: "Masih di dalam port yang terpasang", exceeds: "Butuh lebih banyak port daripada yang dimiliki server" },
  "pt-br": { within: "Dentro das portas já instaladas", exceeds: "Precisa de mais portas do que o servidor tem" }
};
const slotFit = {
  en: { within: "Within the available ODU0 slots", exceeds: "Needs more ODU0 slots than the link has" },
  zh: { within: "未超过可用时隙", exceeds: "所需时隙超过可用时隙" },
  es: { within: "Dentro de los intervalos ODU0 disponibles", exceeds: "Hacen falta más intervalos ODU0 de los que tiene el enlace" },
  id: { within: "Masih di dalam slot ODU0 yang tersedia", exceeds: "Butuh lebih banyak slot ODU0 daripada yang dimiliki link" },
  "pt-br": { within: "Dentro dos slots ODU0 disponíveis", exceeds: "Precisa de mais slots ODU0 do que o enlace tem" }
};

module.exports = [
  {
    id: "server-nic-port-bandwidth-planner",
    order: 84,
    category: "server",
    domain: "power-datacenter",
    icon: "NI",
    engine: "NEL_ServerNic",
    primary: "neededPorts",
    partner: "server-hardware-planner",
    related: ["server-hardware-planner", "server-vcpu-oversubscription-planner", "bandwidth-calculator"],
    workflow: "server-nic-and-hardware",
    hero: { en: "SERVER CAPACITY", zh: "服务器容量", es: "CAPACIDAD DE SERVIDOR", id: "KAPASITAS SERVER", "pt-br": "CAPACIDADE DE SERVIDOR" },
    name: {
      en: "Server NIC Port Bandwidth Planner",
      zh: "服务器网卡端口带宽规划计算器",
      es: "Planificador de ancho de banda de puertos NIC",
      id: "Perencana bandwidth port NIC server",
      "pt-br": "Planejador de banda das portas de NIC"
    },
    seo: {
      en: "Server NIC Port Bandwidth Planner: Ports, Usable Bandwidth, Demand | NetEngineerLab",
      zh: "服务器网卡端口带宽规划：端口数、可用带宽与业务需求 | NetEngineerLab",
      es: "Planificador de puertos NIC: puertos, banda útil y demanda | NetEngineerLab",
      id: "Perencana bandwidth port NIC: port, bandwidth terpakai, kebutuhan | NetEngineerLab",
      "pt-br": "Planejador de portas NIC: portas, banda útil e demanda | NetEngineerLab"
    },
    description: {
      en: "Add up the ports on a server's NICs, apply a utilization cap, and see how many ports a traffic demand needs.",
      zh: "把一台服务器上网卡的端口加总，按利用率上限得到可用带宽，并看出给定业务要占多少个端口。",
      es: "Sume los puertos de las NIC de un servidor, aplique un tope de utilización y vea cuántos puertos pide una demanda.",
      id: "Jumlahkan port pada NIC sebuah server, terapkan batas utilisasi, dan lihat berapa port yang diminta sebuah kebutuhan trafik.",
      "pt-br": "Some as portas das NICs de um servidor, aplique um teto de utilização e veja quantas portas uma demanda pede."
    },
    tags: {
      en: ["NIC", "25GbE", "Ports"],
      zh: ["网卡", "25GbE", "端口"],
      es: ["NIC", "25GbE", "Puertos"],
      id: ["NIC", "25GbE", "Port"],
      "pt-br": ["NIC", "25GbE", "Portas"]
    },
    formula: {
      en: "Port count = NICs × ports per NIC. Raw bandwidth = port count × port rate. Usable bandwidth = raw bandwidth × utilization cap. Ports required = demand ÷ (port rate × utilization cap), rounded up. Remaining = usable bandwidth − demand.",
      zh: "端口总数 = 网卡数量 × 每张网卡端口数。原始总带宽 = 端口总数 × 单端口速率。可用带宽 = 原始总带宽 × 利用率上限。所需端口数 = 需求 ÷（单端口速率 × 利用率上限），向上取整。剩余 = 可用带宽 − 需求。",
      es: "Puertos = NIC × puertos por NIC. Banda bruta = puertos × tasa del puerto. Banda útil = banda bruta × tope de utilización. Puertos necesarios = demanda ÷ (tasa × tope), redondeo hacia arriba. Resto = banda útil − demanda.",
      id: "Jumlah port = NIC × port per NIC. Bandwidth mentah = jumlah port × laju port. Bandwidth terpakai = bandwidth mentah × batas utilisasi. Port yang diperlukan = kebutuhan ÷ (laju port × batas), dibulatkan ke atas. Sisa = bandwidth terpakai − kebutuhan.",
      "pt-br": "Portas = NICs × portas por NIC. Banda bruta = portas × taxa da porta. Banda útil = banda bruta × teto de utilização. Portas necessárias = demanda ÷ (taxa × teto), arredondando para cima. Sobra = banda útil − demanda."
    },
    about: {
      en: "Two dual-port 25 Gbps NICs are 4 ports and 100 Gbps raw. A 70% cap leaves 70 Gbps usable. A 40 Gbps demand is 40 ÷ 17.5 = 2.286, so it takes 3 ports and leaves 30 Gbps. The fourth port is spare. This does not model hashing, PCIe, or a single flow pinned to one port.",
      zh: "两张双口 25 Gbps 网卡是 4 个端口、100 Gbps 原始带宽。利用率上限 70% 时可用 70 Gbps。40 Gbps 需求是 40 ÷ 17.5 = 2.286，向上取整为 3 个端口，剩余 30 Gbps，没有超过现有的 4 个端口。这里不算哈希、PCIe，也不把一条流钉在一个端口上。",
      es: "Dos NIC de dos puertos a 25 Gbps son 4 puertos y 100 Gbps brutos. Un tope del 70% deja 70 Gbps útiles. Una demanda de 40 Gbps es 40 ÷ 17,5 = 2,286, así que ocupa 3 puertos y deja 30 Gbps. No modela el hash, el PCIe ni un flujo fijado a un puerto.",
      id: "Dua NIC 25 Gbps dua port adalah 4 port dan 100 Gbps mentah. Batas 70% menyisakan 70 Gbps terpakai. Kebutuhan 40 Gbps adalah 40 ÷ 17,5 = 2,286, jadi memakai 3 port dan menyisakan 30 Gbps. Ini tidak memodelkan hashing, PCIe, atau satu aliran yang menempel pada satu port.",
      "pt-br": "Duas NICs de duas portas a 25 Gbps são 4 portas e 100 Gbps brutos. Um teto de 70% deixa 70 Gbps úteis. Uma demanda de 40 Gbps é 40 ÷ 17,5 = 2,286, então ocupa 3 portas e deixa 30 Gbps. Isto não modela hash, PCIe nem um fluxo preso a uma porta."
    },
    method: {
      en: "The port rate is the nominal link rate you plan with, such as 10, 25 or 100 Gbps. The cap is the fraction you are willing to schedule, not a measured utilization. A fractional port still consumes a whole port, so the count rounds up. Remaining bandwidth is the usable total minus the demand, before that round-up.",
      zh: "单端口速率用规划时的标称速率，例如 10、25 或 100 Gbps。利用率上限是你允许排进去的比例，不是现网实测利用率。不满一个端口也要占一个端口，所以所需端口数向上取整。剩余带宽是可用总量减去需求，还没有把向上取整多占的端口算回去。",
      es: "La tasa del puerto es la tasa nominal con la que planifica, como 10, 25 o 100 Gbps. El tope es la fracción que acepta reservar, no una utilización medida. Una fracción de puerto ocupa un puerto entero, así que el recuento sube. El resto es el total útil menos la demanda, antes de ese redondeo.",
      id: "Laju port adalah laju nominal yang dipakai untuk perencanaan, misalnya 10, 25, atau 100 Gbps. Batas adalah bagian yang Anda izinkan untuk dijadwalkan, bukan utilisasi terukur. Pecahan port tetap memakai satu port penuh, jadi jumlahnya naik. Sisa adalah total terpakai dikurangi kebutuhan, sebelum pembulatan itu.",
      "pt-br": "A taxa da porta é a taxa nominal do plano, como 10, 25 ou 100 Gbps. O teto é a fração que você aceita ocupar, não uma utilização medida. Uma fração de porta ocupa uma porta inteira, então a contagem sobe. A sobra é o total útil menos a demanda, antes desse arredondamento."
    },
    fields: [
      { id: "nicCount", label: { en: "NIC count", zh: "网卡数量", es: "Cantidad de NIC", id: "Jumlah NIC", "pt-br": "Quantidade de NICs" }, value: "2", example: "2", unit: { en: "NICs", zh: "张", es: "NIC", id: "NIC", "pt-br": "NICs" } },
      { id: "portsPerNic", label: { en: "Ports per NIC", zh: "每张网卡端口数", es: "Puertos por NIC", id: "Port per NIC", "pt-br": "Portas por NIC" }, value: "2", example: "2", unit: { en: "ports", zh: "个", es: "puertos", id: "port", "pt-br": "portas" } },
      { id: "portRateGbps", label: { en: "Rate of one port", zh: "单端口速率", es: "Tasa de un puerto", id: "Laju satu port", "pt-br": "Taxa de uma porta" }, value: "25", example: "25", step: "0.001", unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "utilizationPercent", label: { en: "Planning utilization cap", zh: "规划利用率上限", es: "Tope de utilización de planificación", id: "Batas utilisasi perencanaan", "pt-br": "Teto de utilização do planejamento" }, value: "70", example: "70", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "demandGbps", label: { en: "Traffic demand", zh: "业务需求", es: "Demanda de tráfico", id: "Kebutuhan trafik", "pt-br": "Demanda de tráfego" }, value: "40", example: "40", step: "0.001", unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } }
    ],
    outputs: [
      { id: "portCount", label: { en: "Ports on the server", zh: "端口总数", es: "Puertos del servidor", id: "Jumlah port di server", "pt-br": "Portas no servidor" }, unit: { en: "ports", zh: "个", es: "puertos", id: "port", "pt-br": "portas" } },
      { id: "rawGbps", label: { en: "Raw bandwidth", zh: "原始总带宽", es: "Ancho de banda bruto", id: "Bandwidth mentah", "pt-br": "Banda bruta" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "usableGbps", label: { en: "Usable bandwidth at the cap", zh: "按利用率上限的可用带宽", es: "Banda útil al tope", id: "Bandwidth terpakai pada batas", "pt-br": "Banda útil no teto" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "neededPorts", label: { en: "Ports required by the demand", zh: "满足需求所需端口数", es: "Puertos que pide la demanda", id: "Port yang diminta kebutuhan", "pt-br": "Portas pedidas pela demanda" }, unit: { en: "ports", zh: "个", es: "puertos", id: "port", "pt-br": "portas" } },
      { id: "remainingGbps", label: { en: "Remaining usable bandwidth", zh: "剩余带宽", es: "Banda útil restante", id: "Sisa bandwidth terpakai", "pt-br": "Banda útil restante" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "portFit", label: { en: "Against the installed ports", zh: "是否超过现有端口", es: "Frente a los puertos instalados", id: "Terhadap port yang terpasang", "pt-br": "Diante das portas instaladas" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } }
    ],
    status: fit,
    faq: {
      en: [["Why 3 ports and not 2?", "40 ÷ (25 × 70%) is 2.286. The leftover needs its own port, so the count rounds up to 3."], ["Why is usable bandwidth 70 Gbps?", "4 × 25 Gbps is 100 Gbps raw. 100 × 70% is 70 Gbps."], ["What is the 30 Gbps remainder?", "70 Gbps usable minus the 40 Gbps demand. It is not the spare capacity of the unused fourth port alone."], ["Does this include the CPU plan?", "No. Close the NIC plan here, then check CPU, memory and power for the same server."]],
      zh: [["为什么是 3 个端口而不是 2 个？", "40 ÷（25 × 70%）是 2.286。零头也要占一个端口，所以向上取整为 3。"], ["为什么可用带宽是 70 Gbps？", "4 × 25 Gbps 是 100 Gbps 原始带宽。100 × 70% 是 70 Gbps。"], ["30 Gbps 剩余是什么？", "70 Gbps 可用减去 40 Gbps 需求。它不是单独那个空闲端口的容量。"], ["这里包含 CPU 规划吗？", "不包含。先在这里看网卡，再核对同一台服务器的 CPU、内存和电力。"]],
      es: [["¿Por qué 3 puertos y no 2?", "40 ÷ (25 × 70%) es 2,286. El resto ocupa un puerto, así que sube a 3."], ["¿Por qué la banda útil es 70 Gbps?", "4 × 25 Gbps son 100 Gbps brutos. 100 × 70% son 70 Gbps."], ["¿Qué son los 30 Gbps?", "70 Gbps útiles menos la demanda de 40 Gbps. No es solo la capacidad del cuarto puerto libre."], ["¿Incluye el plan de CPU?", "No. Cierre aquí las NIC y después revise CPU, memoria y potencia del mismo servidor."]],
      id: [["Mengapa 3 port, bukan 2?", "40 ÷ (25 × 70%) adalah 2,286. Sisanya tetap memakai satu port, jadi naik menjadi 3."], ["Mengapa bandwidth terpakai 70 Gbps?", "4 × 25 Gbps adalah 100 Gbps mentah. 100 × 70% adalah 70 Gbps."], ["Apa arti sisa 30 Gbps?", "70 Gbps terpakai dikurangi kebutuhan 40 Gbps. Itu bukan hanya kapasitas port keempat yang kosong."], ["Apakah rencana CPU ikut dihitung?", "Tidak. Tutup rencana NIC di sini, lalu periksa CPU, memori, dan daya server yang sama."]],
      "pt-br": [["Por que 3 portas e não 2?", "40 ÷ (25 × 70%) é 2,286. A sobra ocupa uma porta, então sobe para 3."], ["Por que a banda útil é 70 Gbps?", "4 × 25 Gbps são 100 Gbps brutos. 100 × 70% são 70 Gbps."], ["O que são os 30 Gbps?", "70 Gbps úteis menos a demanda de 40 Gbps. Não é só a capacidade da quarta porta livre."], ["Isto inclui o plano de CPU?", "Não. Feche as NICs aqui e depois confira CPU, memória e energia do mesmo servidor."]]
    },
    errors: {
      en: { "nic-range": "Enter 1 to 64 NICs.", "port-range": "Enter 1 to 64 ports per NIC.", "rate-range": "Port rate must be greater than 0 and at most 1600 Gbps.", "util-range": "The utilization cap must be greater than 0 and at most 100%.", "demand-range": "Demand must be 0 or a positive rate up to 100000000 Gbps." },
      zh: { "nic-range": "网卡数量请填 1 到 64 的整数。", "port-range": "每张网卡端口数请填 1 到 64 的整数。", "rate-range": "单端口速率要大于 0，并且不超过 1600 Gbps。", "util-range": "利用率上限要大于 0，并且不超过 100%。", "demand-range": "业务需求从 0 起，不超过 100000000 Gbps。" },
      es: { "nic-range": "Indique de 1 a 64 NIC.", "port-range": "Indique de 1 a 64 puertos por NIC.", "rate-range": "La tasa del puerto debe ser mayor que 0 y como máximo 1600 Gbps.", "util-range": "El tope debe ser mayor que 0 y como máximo 100%.", "demand-range": "La demanda es 0 o una tasa positiva de hasta 100000000 Gbps." },
      id: { "nic-range": "Isi 1 sampai 64 NIC.", "port-range": "Isi 1 sampai 64 port per NIC.", "rate-range": "Laju port harus lebih dari 0 dan paling banyak 1600 Gbps.", "util-range": "Batas utilisasi harus lebih dari 0 dan paling banyak 100%.", "demand-range": "Kebutuhan mulai dari 0 sampai 100000000 Gbps." },
      "pt-br": { "nic-range": "Informe de 1 a 64 NICs.", "port-range": "Informe de 1 a 64 portas por NIC.", "rate-range": "A taxa da porta deve ser maior que 0 e no máximo 1600 Gbps.", "util-range": "O teto deve ser maior que 0 e no máximo 100%.", "demand-range": "A demanda é 0 ou uma taxa positiva de até 100000000 Gbps." }
    },
    sources: ["https://standards.ieee.org/ieee/802.3/10422/", "https://www.ieee802.org/3/"],
    flowName: {
      en: "NIC ports first, then the rest of the server",
      zh: "先排网卡端口，再看这台服务器的其余资源",
      es: "Primero los puertos NIC y después el resto del servidor",
      id: "Port NIC dulu, lalu sisa server",
      "pt-br": "Primeiro as portas da NIC e depois o restante do servidor"
    },
    flowDesc: {
      en: "Count the ports a demand needs, then open memory, RAID and the load estimate for that server.",
      zh: "先算业务要占多少个端口，再打开这台服务器的内存、RAID 和负载估算。",
      es: "Cuente los puertos que pide la demanda y abra la memoria, el RAID y la carga estimada de ese servidor.",
      id: "Hitung port yang diminta kebutuhan, lalu buka memori, RAID, dan perkiraan beban server itu.",
      "pt-br": "Conte as portas que a demanda pede e abra a memória, o RAID e a carga estimada desse servidor."
    },
    stepAction: {
      en: "Read port count, usable bandwidth and the ports the demand needs",
      zh: "查看端口总数、可用带宽和需求所需端口",
      es: "Lea el número de puertos, la banda útil y los puertos que pide la demanda",
      id: "Baca jumlah port, bandwidth terpakai, dan port yang diminta kebutuhan",
      "pt-br": "Leia a quantidade de portas, a banda útil e as portas que a demanda pede"
    },
    partnerAction: {
      en: "Read usable memory, RAID capacity and estimated load for that server",
      zh: "查看这台服务器的可用内存、RAID 容量和估算负载",
      es: "Lea la memoria útil, la capacidad RAID y la carga estimada de ese servidor",
      id: "Baca memori yang dapat dipakai, kapasitas RAID, dan beban perkiraan server itu",
      "pt-br": "Leia a memória útil, a capacidade de RAID e a carga estimada desse servidor"
    }
  },
  {
    id: "interface-error-packet-loss-calculator",
    order: 85,
    category: "maintenance",
    domain: "ip-networking",
    icon: "IE",
    engine: "NEL_InterfaceLoss",
    primary: "errorPercent",
    partner: "ethernet-ber-test-time-calculator",
    related: ["ethernet-ber-test-time-calculator", "ethernet-line-coding-calculator", "mtu-calculator"],
    workflow: "interface-counters-and-ber",
    hero: { en: "MAINTENANCE", zh: "维护诊断", es: "MANTENIMIENTO", id: "PEMELIHARAAN", "pt-br": "MANUTENÇÃO" },
    name: {
      en: "Interface Error and Packet Loss Rate Calculator",
      zh: "接口错包与丢包率计算器",
      es: "Calculadora de tasa de errores y pérdida de paquetes",
      id: "Kalkulator tingkat galat dan kehilangan paket antarmuka",
      "pt-br": "Calculadora de taxa de erros e perda de pacotes"
    },
    seo: {
      en: "Interface Error and Packet Loss Rate Calculator: Percent and ppm | NetEngineerLab",
      zh: "接口错包与丢包率：百分比与 ppm | NetEngineerLab",
      es: "Tasa de errores y pérdida de paquetes: porcentaje y ppm | NetEngineerLab",
      id: "Tingkat galat dan kehilangan paket: persen dan ppm | NetEngineerLab",
      "pt-br": "Taxa de erros e perda de pacotes: percentual e ppm | NetEngineerLab"
    },
    description: {
      en: "Turn interface packet counters into an error rate and a loss rate, each shown as a percent and as ppm.",
      zh: "用接口上的数据包计数算出错包率和丢包率，百分比和 ppm 一起给出。",
      es: "Pase los contadores de paquetes de una interfaz a una tasa de errores y una tasa de pérdida, cada una en porcentaje y en ppm.",
      id: "Ubah penghitung paket antarmuka menjadi tingkat galat dan tingkat kehilangan, masing-masing dalam persen dan ppm.",
      "pt-br": "Transforme os contadores de pacotes de uma interface em taxa de erros e taxa de perda, cada uma em percentual e em ppm."
    },
    tags: {
      en: ["Errors", "Loss", "ppm"],
      zh: ["错包", "丢包", "ppm"],
      es: ["Errores", "Pérdida", "ppm"],
      id: ["Galat", "Hilang", "ppm"],
      "pt-br": ["Erros", "Perda", "ppm"]
    },
    formula: {
      en: "Error rate = receive errors ÷ receive packets. Loss rate = lost packets ÷ transmit packets. Percent = rate × 100. ppm = rate × 1,000,000. A zero denominator or a negative counter explains why and clears the previous result.",
      zh: "错包率 = 接收错包数 ÷ 接收数据包数。丢包率 = 丢失包数 ÷ 发送数据包数。百分比 = 比率 × 100。ppm = 比率 × 1,000,000。分母为 0 或计数为负时说明原因，并清掉上一组结果。",
      es: "Tasa de errores = errores recibidos ÷ paquetes recibidos. Tasa de pérdida = paquetes perdidos ÷ paquetes enviados. Porcentaje = tasa × 100. ppm = tasa × 1.000.000. Un denominador 0 o un contador negativo explica el motivo y borra el resultado anterior.",
      id: "Tingkat galat = galat terima ÷ paket terima. Tingkat kehilangan = paket hilang ÷ paket kirim. Persen = tingkat × 100. ppm = tingkat × 1.000.000. Penyebut 0 atau penghitung negatif menjelaskan penyebabnya dan menghapus hasil sebelumnya.",
      "pt-br": "Taxa de erros = erros recebidos ÷ pacotes recebidos. Taxa de perda = pacotes perdidos ÷ pacotes enviados. Percentual = taxa × 100. ppm = taxa × 1.000.000. Um denominador 0 ou um contador negativo explica o motivo e apaga o resultado anterior."
    },
    about: {
      en: "One million received packets and 25 receive errors is 25 ÷ 1,000,000 = 0.0025% = 25 ppm. One million transmitted packets and 10 lost packets is 0.001% = 10 ppm. These ratios use packet counters. They are not a bit error rate and they do not use a test duration.",
      zh: "接收 1,000,000 个包、错包 25 个，是 25 ÷ 1,000,000 = 0.0025% = 25 ppm。发送 1,000,000 个包、丢失 10 个，是 0.001% = 10 ppm。这里用的是数据包计数，不是比特误码率，也不用测试时长。",
      es: "Un millón de paquetes recibidos y 25 errores son 25 ÷ 1.000.000 = 0,0025% = 25 ppm. Un millón de paquetes enviados y 10 perdidos son 0,001% = 10 ppm. Estas razones usan contadores de paquetes. No son una BER ni usan una duración de prueba.",
      id: "Satu juta paket diterima dan 25 galat adalah 25 ÷ 1.000.000 = 0,0025% = 25 ppm. Satu juta paket terkirim dan 10 hilang adalah 0,001% = 10 ppm. Rasio ini memakai penghitung paket. Ini bukan BER dan tidak memakai durasi uji.",
      "pt-br": "Um milhão de pacotes recebidos e 25 erros são 25 ÷ 1.000.000 = 0,0025% = 25 ppm. Um milhão de pacotes enviados e 10 perdidos são 0,001% = 10 ppm. Estas razões usam contadores de pacotes. Não são uma BER e não usam uma duração de teste."
    },
    method: {
      en: "Receive errors follow counters such as ifInErrors. Lost packets follow outbound discards or drops such as ifOutDiscards, using the counter you choose to call loss. ppm is the same ratio scaled by one million. If either packet counter is zero, or any counter is negative, there is no rate to report.",
      zh: "接收错包对应 ifInErrors 这一类计数。丢失包对应你拿来当丢包的发送丢弃或丢弃计数，例如 ifOutDiscards。ppm 是同一个比率乘以一百万。接收或发送包数为 0，或者任一计数为负，就没有可以报告的比率。",
      es: "Los errores de recepción siguen contadores como ifInErrors. Los paquetes perdidos siguen descartes de salida como ifOutDiscards, el contador que usted tome como pérdida. ppm es la misma razón por un millón. Si un contador de paquetes es 0, o cualquier contador es negativo, no hay tasa que informar.",
      id: "Galat terima mengikuti penghitung seperti ifInErrors. Paket hilang mengikuti buangan kirim seperti ifOutDiscards, penghitung yang Anda pakai sebagai kehilangan. ppm adalah rasio yang sama dikali satu juta. Jika penghitung paket bernilai 0, atau ada penghitung negatif, tidak ada tingkat yang dapat dilaporkan.",
      "pt-br": "Os erros de recepção seguem contadores como ifInErrors. Os pacotes perdidos seguem descartes de saída como ifOutDiscards, o contador que você tratar como perda. ppm é a mesma razão vezes um milhão. Se um contador de pacotes for 0, ou qualquer contador for negativo, não há taxa para informar."
    },
    fields: [
      { id: "rxPackets", label: { en: "Received packets", zh: "接收数据包数", es: "Paquetes recibidos", id: "Paket diterima", "pt-br": "Pacotes recebidos" }, value: "1000000", example: "1000000", unit: { en: "packets", zh: "包", es: "paquetes", id: "paket", "pt-br": "pacotes" } },
      { id: "rxErrors", label: { en: "Receive errors", zh: "接收错包数", es: "Errores de recepción", id: "Galat terima", "pt-br": "Erros de recepção" }, value: "25", example: "25", unit: { en: "packets", zh: "包", es: "paquetes", id: "paket", "pt-br": "pacotes" } },
      { id: "txPackets", label: { en: "Transmitted packets", zh: "发送数据包数", es: "Paquetes enviados", id: "Paket terkirim", "pt-br": "Pacotes enviados" }, value: "1000000", example: "1000000", unit: { en: "packets", zh: "包", es: "paquetes", id: "paket", "pt-br": "pacotes" } },
      { id: "txLost", label: { en: "Transmitted packets dropped or lost", zh: "发送丢弃或丢失的包数", es: "Paquetes enviados descartados o perdidos", id: "Paket kirim yang dibuang atau hilang", "pt-br": "Pacotes enviados descartados ou perdidos" }, value: "10", example: "10", unit: { en: "packets", zh: "包", es: "paquetes", id: "paket", "pt-br": "pacotes" } }
    ],
    outputs: [
      { id: "errorPercent", label: { en: "Error rate", zh: "错包率", es: "Tasa de errores", id: "Tingkat galat", "pt-br": "Taxa de erros" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "errorPpm", label: { en: "Error rate", zh: "错包率", es: "Tasa de errores", id: "Tingkat galat", "pt-br": "Taxa de erros" }, unit: { en: "ppm", zh: "ppm", es: "ppm", id: "ppm", "pt-br": "ppm" } },
      { id: "lossPercent", label: { en: "Packet loss rate", zh: "丢包率", es: "Tasa de pérdida", id: "Tingkat kehilangan", "pt-br": "Taxa de perda" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "lossPpm", label: { en: "Packet loss rate", zh: "丢包率", es: "Tasa de pérdida", id: "Tingkat kehilangan", "pt-br": "Taxa de perda" }, unit: { en: "ppm", zh: "ppm", es: "ppm", id: "ppm", "pt-br": "ppm" } }
    ],
    faq: {
      en: [["Why is 25 errors equal to 0.0025%?", "25 ÷ 1,000,000 = 0.000025. Times 100 that is 0.0025%. Times 1,000,000 it is 25 ppm."], ["Is this a BER?", "No. BER divides bit errors by bits over a test interval. This divides packet errors by packets."], ["What if the receive counter is zero?", "The error rate has no denominator, so the page explains that and clears every previous number."], ["Can errors be larger than packets?", "The ratio is still errors ÷ packets. A value above 100% means the two counters are not a subset of each other."]],
      zh: [["为什么 25 个错包是 0.0025%？", "25 ÷ 1,000,000 = 0.000025。乘 100 是 0.0025%。乘 1,000,000 是 25 ppm。"], ["这是误码率吗？", "不是。误码率用测试时长里的比特错误除以比特。这里用错包数除以数据包数。"], ["接收包数是 0 怎么办？", "错包率没有分母，页面会说明原因，并清掉上一组数字。"], ["错包可以比数据包多吗？", "比率仍然是错包 ÷ 数据包。超过 100% 说明这两个计数不是包含关系。"]],
      es: [["¿Por qué 25 errores son 0,0025%?", "25 ÷ 1.000.000 = 0,000025. Por 100 es 0,0025%. Por 1.000.000 son 25 ppm."], ["¿Esto es una BER?", "No. La BER divide errores de bit entre bits de un intervalo de prueba. Aquí se dividen errores de paquete entre paquetes."], ["¿Y si el contador de recepción es 0?", "La tasa no tiene denominador, así que la página lo explica y borra los números anteriores."], ["¿Puede haber más errores que paquetes?", "La razón sigue siendo errores ÷ paquetes. Por encima del 100% los dos contadores no son un subconjunto."]],
      id: [["Mengapa 25 galat sama dengan 0,0025%?", "25 ÷ 1.000.000 = 0,000025. Kali 100 menjadi 0,0025%. Kali 1.000.000 menjadi 25 ppm."], ["Apakah ini BER?", "Bukan. BER membagi galat bit dengan bit pada selang uji. Di sini galat paket dibagi paket."], ["Bagaimana jika penghitung terima bernilai 0?", "Tingkat galat tidak punya penyebut, jadi halaman menjelaskan itu dan menghapus angka sebelumnya."], ["Bisakah galat lebih banyak daripada paket?", "Rasio tetap galat ÷ paket. Di atas 100% kedua penghitung bukan hubungan bagian."]],
      "pt-br": [["Por que 25 erros são 0,0025%?", "25 ÷ 1.000.000 = 0,000025. Vezes 100 é 0,0025%. Vezes 1.000.000 são 25 ppm."], ["Isto é uma BER?", "Não. A BER divide erros de bit pelos bits de um intervalo de teste. Aqui os erros de pacote são divididos pelos pacotes."], ["E se o contador de recepção for 0?", "A taxa não tem denominador, então a página explica isso e apaga os números anteriores."], ["Pode haver mais erros do que pacotes?", "A razão continua erros ÷ pacotes. Acima de 100% os dois contadores não são um subconjunto."]]
    },
    errors: {
      en: { "count-negative": "A counter is negative or not a whole number. There is no rate for this input.", "rx-zero": "Received packets are 0, so the error rate has no denominator.", "tx-zero": "Transmitted packets are 0, so the loss rate has no denominator." },
      zh: { "count-negative": "有一个计数是负数或不是整数。这组输入没有比率。", "rx-zero": "接收数据包数是 0，错包率没有分母。", "tx-zero": "发送数据包数是 0，丢包率没有分母。" },
      es: { "count-negative": "Un contador es negativo o no es entero. No hay tasa para esta entrada.", "rx-zero": "Los paquetes recibidos son 0, así que la tasa de errores no tiene denominador.", "tx-zero": "Los paquetes enviados son 0, así que la tasa de pérdida no tiene denominador." },
      id: { "count-negative": "Ada penghitung yang negatif atau bukan bilangan bulat. Tidak ada tingkat untuk masukan ini.", "rx-zero": "Paket diterima bernilai 0, jadi tingkat galat tidak punya penyebut.", "tx-zero": "Paket terkirim bernilai 0, jadi tingkat kehilangan tidak punya penyebut." },
      "pt-br": { "count-negative": "Um contador é negativo ou não é inteiro. Não há taxa para esta entrada.", "rx-zero": "Os pacotes recebidos são 0, então a taxa de erros não tem denominador.", "tx-zero": "Os pacotes enviados são 0, então a taxa de perda não tem denominador." }
    },
    sources: ["https://www.rfc-editor.org/rfc/rfc2863", "https://www.rfc-editor.org/rfc/rfc8343"],
    flowName: {
      en: "Packet counters first, then a bit-level BER check",
      zh: "先看数据包计数，再做比特误码核对",
      es: "Primero los contadores de paquetes y después una BER por bits",
      id: "Penghitung paket dulu, lalu cek BER tingkat bit",
      "pt-br": "Primeiro os contadores de pacotes e depois uma BER por bits"
    },
    flowDesc: {
      en: "Read the packet error and loss rates, then open the bit error rate and test-time calculator when the question is bits rather than packets.",
      zh: "先看错包率和丢包率。问题变成比特而不是数据包时，再打开误码率和测试时长计算器。",
      es: "Lea las tasas de error y pérdida por paquete y abra la calculadora de BER y duración cuando la pregunta sea de bits.",
      id: "Baca tingkat galat dan kehilangan paket, lalu buka kalkulator BER dan durasi uji ketika pertanyaannya adalah bit.",
      "pt-br": "Leia as taxas de erro e perda por pacote e abra a calculadora de BER e duração quando a pergunta for sobre bits."
    },
    stepAction: {
      en: "Read the error rate and the loss rate in percent and ppm",
      zh: "查看百分比和 ppm 两种错包率、丢包率",
      es: "Lea la tasa de errores y la de pérdida en porcentaje y ppm",
      id: "Baca tingkat galat dan kehilangan dalam persen dan ppm",
      "pt-br": "Leia a taxa de erros e a de perda em percentual e ppm"
    },
    partnerAction: {
      en: "Turn a line rate, a duration and bit errors into BER",
      zh: "用线路速率、时长和比特错误计算误码率",
      es: "Pase una tasa, una duración y errores de bit a BER",
      id: "Ubah laju saluran, durasi, dan galat bit menjadi BER",
      "pt-br": "Transforme uma taxa, uma duração e erros de bit em BER"
    }
  }
].concat(require("./tools-b"));
