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
    id: "firewall-throughput-sizing-calculator",
    order: 89,
    category: "network",
    domain: "ip-networking",
    icon: "FW",
    engine: "NEL_FirewallSizing",
    primary: "requiredThroughputGbps",
    partner: "ethernet-serialization-delay-calculator",
    related: ["ethernet-serialization-delay-calculator", "bandwidth-calculator", "switch-uplink-oversubscription-calculator"],
    workflow: "firewall-throughput-and-packet-rate",
    hero: { en: "FIREWALL SIZING", zh: "防火墙选型", es: "DIMENSIONADO DE CORTAFUEGOS", id: "UKURAN FIREWALL", "pt-br": "DIMENSIONAMENTO DE FIREWALL" },
    name: {
      en: "Firewall Throughput and Session Sizing Calculator",
      zh: "防火墙吞吐与会话规模计算器",
      es: "Calculadora de rendimiento y sesiones de cortafuegos",
      id: "Kalkulator throughput dan sesi firewall",
      "pt-br": "Calculadora de vazão e sessões de firewall"
    },
    seo: {
      en: "Firewall Throughput Sizing: Headroom, Packet Rate, Sessions, CPS | NetEngineerLab",
      zh: "防火墙吞吐选型：余量、包速率、会话与每秒新建连接 | NetEngineerLab",
      es: "Dimensionado de cortafuegos: margen, tasa de paquetes, sesiones y CPS | NetEngineerLab",
      id: "Ukuran throughput firewall: cadangan, laju paket, sesi, dan CPS | NetEngineerLab",
      "pt-br": "Dimensionamento de firewall: folga, taxa de pacotes, sessões e CPS | NetEngineerLab"
    },
    description: {
      en: "Turn peak bandwidth, average frame size, sessions, new connections per second and a headroom factor into the firewall capacity those figures require.",
      zh: "按峰值带宽、平均帧长、并发会话、每秒新建连接和余量系数，算出防火墙需要具备的容量。",
      es: "Pase el ancho de banda pico, el tamaño medio de trama, las sesiones, las conexiones nuevas por segundo y un margen a la capacidad que pide el cortafuegos.",
      id: "Ubah bandwidth puncak, ukuran bingkai rata-rata, sesi, koneksi baru per detik, dan faktor cadangan menjadi kapasitas firewall yang dibutuhkan.",
      "pt-br": "Transforme a banda de pico, o tamanho médio do quadro, as sessões, as conexões novas por segundo e uma folga na capacidade que o firewall precisa."
    },
    tags: {
      en: ["Firewall", "Throughput", "Sessions"],
      zh: ["防火墙", "吞吐", "会话"],
      es: ["Cortafuegos", "Rendimiento", "Sesiones"],
      id: ["Firewall", "Throughput", "Sesi"],
      "pt-br": ["Firewall", "Vazão", "Sessões"]
    },
    formula: {
      en: "Required throughput = peak Gbps × (1 + headroom). Packet rate = peak bit/s ÷ ((frame bytes + 20) × 8). Required sessions and CPS use the same headroom factor.",
      zh: "所需吞吐 = 峰值 Gbps ×（1 + 余量）。包速率 = 峰值 bit/s ÷（（帧字节 + 20）× 8）。所需会话和每秒新建连接使用同一余量系数。",
      es: "Rendimiento requerido = Gbps pico × (1 + margen). Tasa de paquetes = bit/s pico ÷ ((bytes de trama + 20) × 8). Sesiones y CPS usan el mismo factor de margen.",
      id: "Throughput yang diperlukan = Gbps puncak × (1 + cadangan). Laju paket = bit/s puncak ÷ ((byte bingkai + 20) × 8). Sesi dan CPS memakai faktor cadangan yang sama.",
      "pt-br": "Vazão necessária = Gbps de pico × (1 + folga). Taxa de pacotes = bit/s de pico ÷ ((bytes do quadro + 20) × 8). Sessões e CPS usam o mesmo fator de folga."
    },
    about: {
      en: "A 10 Gbps peak with 350-byte IMIX frames, 500,000 sessions, 50,000 new connections per second and 30% headroom needs 13 Gbps. The estimated packet rate is 3.3784 Mpps, and 4.3919 Mpps after headroom. Sessions become 650,000 and CPS becomes 65,000. Datasheet ratings depend on the packet mix and on which inspection features are enabled.",
      zh: "峰值 10 Gbps、IMIX 350 字节帧、50 万并发会话、每秒 5 万新建连接、余量 30% 时，需要 13 Gbps。估算包速率是 3.3784 Mpps，加余量后是 4.3919 Mpps。会话变为 65 万，每秒新建连接变为 6.5 万。厂商手册上的额定值取决于包长组合和开启了哪些检测功能。",
      es: "Un pico de 10 Gbps con tramas IMIX de 350 bytes, 500.000 sesiones, 50.000 conexiones nuevas por segundo y un 30% de margen pide 13 Gbps. La tasa estimada es 3,3784 Mpps, y 4,3919 Mpps con margen. Las sesiones pasan a 650.000 y las CPS a 65.000. Las cifras de ficha dependen de la mezcla de paquetes y de las funciones de inspección activas.",
      id: "Puncak 10 Gbps dengan bingkai IMIX 350 byte, 500.000 sesi, 50.000 koneksi baru per detik, dan cadangan 30% membutuhkan 13 Gbps. Laju paket perkiraan adalah 3,3784 Mpps, dan 4,3919 Mpps setelah cadangan. Sesi menjadi 650.000 dan CPS menjadi 65.000. Angka lembar data bergantung pada campuran paket dan fitur inspeksi yang aktif.",
      "pt-br": "Um pico de 10 Gbps com quadros IMIX de 350 bytes, 500.000 sessões, 50.000 conexões novas por segundo e 30% de folga pede 13 Gbps. A taxa estimada é 3,3784 Mpps, e 4,3919 Mpps com a folga. As sessões passam a 650.000 e as CPS a 65.000. Os números de ficha dependem da mistura de pacotes e das funções de inspeção ligadas."
    },
    method: {
      en: "The average packet size is the Ethernet frame size you plan with, such as IMIX 350 B, 512 B or 1500 B. Twenty bytes of Layer-1 overhead are added: 7 B preamble, 1 B start-of-frame delimiter and 12 B inter-frame gap. Headroom covers inspection cost and growth; it is a planning factor you type, not a vendor rating. This page does not invent a firewall model or a datasheet number.",
      zh: "平均包长按规划用的以太网帧长填写，例如 IMIX 350 B、512 B 或 1500 B。另外加上 20 字节一层开销：7 字节前导、1 字节帧起始和 12 字节帧间隙。余量覆盖检测开销和增长，是你填写的规划系数，不是厂商额定值。本页不编造防火墙型号或手册数字。",
      es: "El tamaño medio es el de la trama Ethernet con la que planifica, como IMIX 350 B, 512 B o 1500 B. Se suman 20 bytes de sobrecarga de capa 1: 7 B de preámbulo, 1 B de delimitador y 12 B de intervalo entre tramas. El margen cubre inspección y crecimiento; es un factor que usted escribe, no una cifra de fabricante. Esta página no inventa un modelo ni un dato de ficha.",
      id: "Ukuran paket rata-rata adalah ukuran bingkai Ethernet yang dipakai merencanakan, misalnya IMIX 350 B, 512 B, atau 1500 B. Ditambah 20 byte overhead lapisan 1: 7 B preamble, 1 B pembatas awal bingkai, dan 12 B jeda antar bingkai. Cadangan menutup biaya inspeksi dan pertumbuhan; itu faktor yang Anda ketik, bukan rating vendor. Halaman ini tidak mengarang model firewall atau angka lembar data.",
      "pt-br": "O tamanho médio é o do quadro Ethernet do plano, como IMIX 350 B, 512 B ou 1500 B. Somam-se 20 bytes de sobrecarga da camada 1: 7 B de preâmbulo, 1 B de delimitador e 12 B de intervalo entre quadros. A folga cobre inspeção e crescimento; é um fator que você informa, não um número de fabricante. Esta página não inventa um modelo nem um dado de ficha."
    },
    fields: [
      { id: "peakTrafficGbps", label: { en: "Peak traffic bandwidth", zh: "峰值业务带宽", es: "Ancho de banda pico", id: "Bandwidth trafik puncak", "pt-br": "Banda de pico" }, value: "10", example: "10", step: "0.001", unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "packetPreset", label: { en: "Average frame-size preset", zh: "平均帧长预设", es: "Preajuste de tamaño medio de trama", id: "Preset ukuran bingkai rata-rata", "pt-br": "Predefinição de tamanho médio do quadro" }, select: true, fills: true, fillTarget: "avgPacketSizeBytes", value: "imix", example: "imix", options: [
        { value: "imix", fill: "350", label: { en: "IMIX, 350 B", zh: "IMIX，350 B", es: "IMIX, 350 B", id: "IMIX, 350 B", "pt-br": "IMIX, 350 B" } },
        { value: "512", fill: "512", label: { en: "512 B", zh: "512 B", es: "512 B", id: "512 B", "pt-br": "512 B" } },
        { value: "1500", fill: "1500", label: { en: "1500 B", zh: "1500 B", es: "1500 B", id: "1500 B", "pt-br": "1500 B" } },
        { value: "custom", label: { en: "Custom frame size", zh: "自定义帧长", es: "Tamaño de trama personalizado", id: "Ukuran bingkai kustom", "pt-br": "Tamanho de quadro personalizado" } }
      ] },
      { id: "avgPacketSizeBytes", label: { en: "Average Ethernet frame size", zh: "平均以太网帧长", es: "Tamaño medio de trama Ethernet", id: "Ukuran bingkai Ethernet rata-rata", "pt-br": "Tamanho médio do quadro Ethernet" }, value: "350", example: "350", unit: { en: "bytes", zh: "字节", es: "bytes", id: "byte", "pt-br": "bytes" } },
      { id: "concurrentSessions", label: { en: "Concurrent sessions", zh: "并发会话数", es: "Sesiones concurrentes", id: "Sesi bersamaan", "pt-br": "Sessões simultâneas" }, value: "500000", example: "500000", unit: { en: "sessions", zh: "个", es: "sesiones", id: "sesi", "pt-br": "sessões" } },
      { id: "newCps", label: { en: "New connections per second", zh: "每秒新建连接", es: "Conexiones nuevas por segundo", id: "Koneksi baru per detik", "pt-br": "Conexões novas por segundo" }, value: "50000", example: "50000", unit: { en: "CPS", zh: "CPS", es: "CPS", id: "CPS", "pt-br": "CPS" } },
      { id: "headroomPercent", label: { en: "Inspection and growth headroom", zh: "检测与增长余量", es: "Margen de inspección y crecimiento", id: "Cadangan inspeksi dan pertumbuhan", "pt-br": "Folga de inspeção e crescimento" }, value: "30", example: "30", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } }
    ],
    outputs: [
      { id: "requiredThroughputGbps", label: { en: "Required throughput with headroom", zh: "含余量的所需吞吐", es: "Rendimiento requerido con margen", id: "Throughput yang diperlukan dengan cadangan", "pt-br": "Vazão necessária com folga" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "packetRateMpps", label: { en: "Estimated packet rate at the peak", zh: "峰值下的估算包速率", es: "Tasa de paquetes estimada en el pico", id: "Laju paket perkiraan pada puncak", "pt-br": "Taxa de pacotes estimada no pico" }, unit: { en: "Mpps", zh: "Mpps", es: "Mpps", id: "Mpps", "pt-br": "Mpps" } },
      { id: "packetRateKpps", label: { en: "Estimated packet rate at the peak", zh: "峰值下的估算包速率", es: "Tasa de paquetes estimada en el pico", id: "Laju paket perkiraan pada puncak", "pt-br": "Taxa de pacotes estimada no pico" }, unit: { en: "kpps", zh: "kpps", es: "kpps", id: "kpps", "pt-br": "kpps" } },
      { id: "requiredPacketRateMpps", label: { en: "Packet rate with headroom", zh: "含余量的包速率", es: "Tasa de paquetes con margen", id: "Laju paket dengan cadangan", "pt-br": "Taxa de pacotes com folga" }, unit: { en: "Mpps", zh: "Mpps", es: "Mpps", id: "Mpps", "pt-br": "Mpps" } },
      { id: "requiredSessions", label: { en: "Required concurrent sessions with headroom", zh: "含余量的并发会话容量", es: "Sesiones concurrentes requeridas con margen", id: "Kapasitas sesi bersamaan dengan cadangan", "pt-br": "Sessões simultâneas necessárias com folga" }, unit: { en: "sessions", zh: "个", es: "sesiones", id: "sesi", "pt-br": "sessões" } },
      { id: "requiredCps", label: { en: "Required CPS with headroom", zh: "含余量的每秒新建连接容量", es: "CPS requeridas con margen", id: "CPS yang diperlukan dengan cadangan", "pt-br": "CPS necessárias com folga" }, unit: { en: "CPS", zh: "CPS", es: "CPS", id: "CPS", "pt-br": "CPS" } }
    ],
    faq: {
      en: [["Why add 20 bytes?", "The packet rate uses Ethernet on the wire: frame bytes plus 7 B preamble, 1 B SFD and 12 B inter-frame gap."], ["Why is the required throughput 13 Gbps?", "10 Gbps × 1.30 = 13 Gbps. The 30% is the headroom you typed."], ["Does IMIX 350 B come from a vendor?", "No. 350 B is a planning preset for a mixed frame size. You can type another average."], ["Can I copy a datasheet throughput from this page?", "No. Datasheet ratings depend on packet mix and on which security features are enabled."]],
      zh: [["为什么要加 20 字节？", "包速率按线路上的以太网计算：帧长加上 7 字节前导、1 字节帧起始和 12 字节帧间隙。"], ["为什么所需吞吐是 13 Gbps？", "10 Gbps × 1.30 = 13 Gbps。30% 是你填写的余量。"], ["IMIX 350 B 来自厂商吗？", "不是。350 B 是混合帧长的规划预设。你可以改成别的平均值。"], ["能把这里的结果当成手册吞吐吗？", "不能。手册额定值取决于包长组合和开启了哪些安全功能。"]],
      es: [["¿Por qué sumar 20 bytes?", "La tasa usa Ethernet en el cable: bytes de trama más 7 B de preámbulo, 1 B de SFD y 12 B de intervalo."], ["¿Por qué el rendimiento requerido es 13 Gbps?", "10 Gbps × 1,30 = 13 Gbps. El 30% es el margen que escribió."], ["¿IMIX 350 B sale de un fabricante?", "No. 350 B es un preajuste de planificación para un tamaño mixto. Puede escribir otro promedio."], ["¿Puedo copiar un rendimiento de ficha?", "No. Las cifras de ficha dependen de la mezcla de paquetes y de las funciones de seguridad activas."]],
      id: [["Mengapa menambah 20 byte?", "Laju paket memakai Ethernet di kabel: byte bingkai plus 7 B preamble, 1 B SFD, dan 12 B jeda antar bingkai."], ["Mengapa throughput yang diperlukan 13 Gbps?", "10 Gbps × 1,30 = 13 Gbps. 30% adalah cadangan yang Anda ketik."], ["Apakah IMIX 350 B berasal dari vendor?", "Tidak. 350 B adalah preset perencanaan untuk ukuran campuran. Anda dapat mengetik rata-rata lain."], ["Bisakah angka ini disalin dari lembar data?", "Tidak. Rating lembar data bergantung pada campuran paket dan fitur keamanan yang aktif."]],
      "pt-br": [["Por que somar 20 bytes?", "A taxa usa Ethernet no fio: bytes do quadro mais 7 B de preâmbulo, 1 B de SFD e 12 B de intervalo."], ["Por que a vazão necessária é 13 Gbps?", "10 Gbps × 1,30 = 13 Gbps. Os 30% são a folga que você informou."], ["IMIX 350 B vem de um fabricante?", "Não. 350 B é uma predefinição de planejamento para tamanho misto. Você pode informar outra média."], ["Posso copiar uma vazão de ficha daqui?", "Não. Os números de ficha dependem da mistura de pacotes e das funções de segurança ligadas."]]
    },
    errors: {
      en: { "peak-range": "Peak bandwidth must be greater than 0 and at most 10000 Gbps.", "packet-range": "Enter a whole Ethernet frame size from 64 to 9216 bytes.", "session-range": "Enter a whole number of concurrent sessions from 0 to 1000000000000.", "cps-range": "Enter a whole number of new connections per second from 0 to 1000000000.", "headroom-range": "Headroom must be from 0 to 200%." },
      zh: { "peak-range": "峰值带宽要大于 0，并且不超过 10000 Gbps。", "packet-range": "以太网帧长请填 64 到 9216 字节的整数。", "session-range": "并发会话请填 0 到 1000000000000 的整数。", "cps-range": "每秒新建连接请填 0 到 1000000000 的整数。", "headroom-range": "余量请填 0 到 200%。" },
      es: { "peak-range": "El pico debe ser mayor que 0 y como máximo 10000 Gbps.", "packet-range": "Indique un tamaño entero de trama Ethernet de 64 a 9216 bytes.", "session-range": "Indique un entero de sesiones concurrentes de 0 a 1000000000000.", "cps-range": "Indique un entero de conexiones nuevas por segundo de 0 a 1000000000.", "headroom-range": "El margen debe estar entre 0 y 200%." },
      id: { "peak-range": "Bandwidth puncak harus lebih dari 0 dan paling banyak 10000 Gbps.", "packet-range": "Isi ukuran bingkai Ethernet bulat dari 64 sampai 9216 byte.", "session-range": "Isi jumlah sesi bersamaan bulat dari 0 sampai 1000000000000.", "cps-range": "Isi koneksi baru per detik bulat dari 0 sampai 1000000000.", "headroom-range": "Cadangan harus dari 0 sampai 200%." },
      "pt-br": { "peak-range": "O pico deve ser maior que 0 e no máximo 10000 Gbps.", "packet-range": "Informe um tamanho inteiro de quadro Ethernet de 64 a 9216 bytes.", "session-range": "Informe um inteiro de sessões simultâneas de 0 a 1000000000000.", "cps-range": "Informe um inteiro de conexões novas por segundo de 0 a 1000000000.", "headroom-range": "A folga deve ficar entre 0 e 200%." }
    },
    sources: ["https://standards.ieee.org/ieee/802.3/10422/", "https://www.rfc-editor.org/rfc/rfc2544", "https://www.ietf.org/rfc/rfc3511.txt"],
    flowName: {
      en: "Size the firewall, then read the packet rate on the wire",
      zh: "先估算防火墙容量，再看线路上的包速率",
      es: "Dimensione el cortafuegos y después lea la tasa de paquetes en el cable",
      id: "Ukur firewall, lalu baca laju paket di kabel",
      "pt-br": "Dimensione o firewall e depois leia a taxa de pacotes no fio"
    },
    flowDesc: {
      en: "Turn peak traffic and sessions into required firewall capacity, then open the Ethernet serialization calculator for frame timing.",
      zh: "先把峰值流量和会话换成防火墙所需容量，再打开以太网串行化计算器看帧时序。",
      es: "Pase el tráfico pico y las sesiones a la capacidad del cortafuegos y abra la calculadora de serialización Ethernet.",
      id: "Ubah trafik puncak dan sesi menjadi kapasitas firewall, lalu buka kalkulator serialisasi Ethernet.",
      "pt-br": "Transforme o tráfego de pico e as sessões na capacidade do firewall e abra a calculadora de serialização Ethernet."
    },
    stepAction: {
      en: "Read required throughput, packet rate, sessions and CPS",
      zh: "查看所需吞吐、包速率、会话和每秒新建连接",
      es: "Lea el rendimiento, la tasa de paquetes, las sesiones y las CPS",
      id: "Baca throughput, laju paket, sesi, dan CPS yang diperlukan",
      "pt-br": "Leia a vazão, a taxa de pacotes, as sessões e as CPS necessárias"
    },
    partnerAction: {
      en: "Turn a frame size and a line rate into serialization delay and frames per second",
      zh: "用帧长和线路速率计算串行化时延和每秒帧数",
      es: "Pase un tamaño de trama y una tasa a retardo de serialización y tramas por segundo",
      id: "Ubah ukuran bingkai dan laju saluran menjadi tunda serialisasi dan bingkai per detik",
      "pt-br": "Transforme um tamanho de quadro e uma taxa em atraso de serialização e quadros por segundo"
    }
  },
  {
    id: "cloud-nat-port-capacity-calculator",
    order: 90,
    category: "network",
    domain: "ip-networking",
    icon: "NP",
    engine: "NEL_CloudNatPorts",
    primary: "totalPortPool",
    partner: "ipv6-nat-planner",
    related: ["ipv6-nat-planner", "vpc-cidr-planner", "bandwidth-calculator"],
    workflow: "cloud-nat-ports-and-ipv6",
    hero: { en: "CLOUD NAT", zh: "云 NAT", es: "NAT EN LA NUBE", id: "NAT AWAN", "pt-br": "NAT NA NUVEM" },
    name: {
      en: "Cloud NAT Port Capacity Calculator",
      zh: "云 NAT 端口容量计算器",
      es: "Calculadora de capacidad de puertos NAT en la nube",
      id: "Kalkulator kapasitas port NAT awan",
      "pt-br": "Calculadora de capacidade de portas NAT na nuvem"
    },
    seo: {
      en: "Cloud NAT Port Capacity: Pool, Allocation, SNAT Exhaustion | NetEngineerLab",
      zh: "云 NAT 端口容量：端口池、分配利用率与 SNAT 耗尽 | NetEngineerLab",
      es: "Capacidad de puertos NAT: pool, asignación y agotamiento SNAT | NetEngineerLab",
      id: "Kapasitas port NAT awan: kolam, alokasi, dan kehabisan SNAT | NetEngineerLab",
      "pt-br": "Capacidade de portas NAT: pool, alocação e esgotamento SNAT | NetEngineerLab"
    },
    description: {
      en: "Count the SNAT port pool from NAT addresses and ports per address, then see how many backend instances the chosen allocation supports.",
      zh: "按 NAT 地址数和每地址可用端口算出 SNAT 端口池，再看选定的每实例分配能支撑多少后端实例。",
      es: "Cuente el pool de puertos SNAT a partir de las direcciones NAT y los puertos por dirección, y vea cuántas instancias admite la asignación elegida.",
      id: "Hitung kolam port SNAT dari alamat NAT dan port per alamat, lalu lihat berapa instans backend yang didukung alokasi yang dipilih.",
      "pt-br": "Conte o pool de portas SNAT a partir dos endereços NAT e das portas por endereço, e veja quantas instâncias a alocação escolhida sustenta."
    },
    tags: {
      en: ["NAT", "SNAT", "Ports"],
      zh: ["NAT", "SNAT", "端口"],
      es: ["NAT", "SNAT", "Puertos"],
      id: ["NAT", "SNAT", "Port"],
      "pt-br": ["NAT", "SNAT", "Portas"]
    },
    formula: {
      en: "Port pool = NAT IPs × usable ports per IP. Max instances = floor(pool ÷ ports per instance). Allocated ports = instances × ports per instance. Minimum NAT IPs = allocated ports ÷ ports per IP, rounded up.",
      zh: "端口池 = NAT 地址数 × 每地址可用端口。最多实例 = 端口池 ÷ 每实例端口，向下取整。已分配端口 = 实例数 × 每实例端口。最少 NAT 地址 = 已分配端口 ÷ 每地址端口，向上取整。",
      es: "Pool = IP NAT × puertos útiles por IP. Máximo de instancias = parte entera de pool ÷ puertos por instancia. Puertos asignados = instancias × puertos por instancia. IP NAT mínimas = puertos asignados ÷ puertos por IP, redondeo hacia arriba.",
      id: "Kolam port = IP NAT × port terpakai per IP. Instans maksimum = floor(kolam ÷ port per instans). Port teralokasi = instans × port per instans. IP NAT minimum = port teralokasi ÷ port per IP, dibulatkan ke atas.",
      "pt-br": "Pool = IPs NAT × portas úteis por IP. Máximo de instâncias = piso(pool ÷ portas por instância). Portas alocadas = instâncias × portas por instância. IPs NAT mínimos = portas alocadas ÷ portas por IP, arredondando para cima."
    },
    about: {
      en: "Two NAT addresses with 64,512 usable ports each give a pool of 129,024 ports. At 256 ports per instance that pool supports 504 instances. Two hundred instances allocate 51,200 ports, 39.6825% of the pool, and need at least 1 NAT address for that allocation. Peak concurrent connections of 128 stay inside the 256 allocated ports, so the default example is a pass. Port reuse depends on the destination 5-tuple and on the cloud provider NAT rules.",
      zh: "2 个 NAT 地址、每地址 64512 个可用端口，端口池是 129024。每实例 256 端口时，最多支撑 504 个实例。200 个实例分配 51200 个端口，占端口池 39.6825%，这项分配至少需要 1 个 NAT 地址。每实例到同一目的的峰值并发 128 仍在 256 个已分配端口之内，所以默认例子是通过。端口能否复用取决于目的五元组和云厂商的 NAT 规则。",
      es: "Dos direcciones NAT con 64.512 puertos útiles cada una dan un pool de 129.024. A 256 puertos por instancia caben 504 instancias. Doscientas instancias asignan 51.200 puertos, el 39,6825% del pool, y piden al menos 1 dirección NAT. Un pico de 128 conexiones concurrentes cabe en los 256 puertos, así que el ejemplo es apto. La reutilización depende de la 5-tupla de destino y de las reglas NAT del proveedor.",
      id: "Dua alamat NAT dengan 64.512 port terpakai masing-masing memberi kolam 129.024. Pada 256 port per instans, kolam itu menampung 504 instans. Dua ratus instans mengalokasikan 51.200 port, 39,6825% kolam, dan membutuhkan paling sedikit 1 alamat NAT. Puncak 128 koneksi bersamaan masih di dalam 256 port, jadi contoh bawaan lulus. Pemakaian ulang port bergantung pada 5-tuple tujuan dan aturan NAT penyedia awan.",
      "pt-br": "Dois endereços NAT com 64.512 portas úteis cada um dão um pool de 129.024. Com 256 portas por instância cabem 504 instâncias. Duzentas instâncias alocam 51.200 portas, 39,6825% do pool, e pedem pelo menos 1 endereço NAT. Um pico de 128 conexões simultâneas cabe nas 256 portas, então o exemplo padrão é aprovado. A reutilização depende da 5-tupla de destino e das regras NAT do provedor."
    },
    method: {
      en: "64,512 is a planning default for usable ephemeral ports, not a measured cloud quota. You can type the quota your platform documents. Allocated ports are reserved even when idle. Fail means the allocation exceeds the pool, or the peak concurrent connections to one destination exceed the ports given to one instance, or the cluster peak exceeds the pool. Warning means allocation or peak use is above 80%. This page does not model a specific cloud NAT product.",
      zh: "64512 是可用临时端口的规划默认值，不是测到的云配额。你可以改成平台文档里的配额。已分配端口即使空闲也算占用。失败表示分配超过端口池，或到同一目的的峰值并发超过单实例端口，或集群峰值超过端口池。警告表示分配或峰值占用超过 80%。本页不模拟某一家云 NAT 产品。",
      es: "64.512 es un valor de planificación para puertos efímeros útiles, no una cuota medida. Puede escribir la cuota que documenta su plataforma. Los puertos asignados cuentan aunque estén libres. Fallo significa que la asignación supera el pool, o que el pico hacia un destino supera los puertos de una instancia, o que el pico del conjunto supera el pool. Aviso significa que la asignación o el pico superan el 80%. Esta página no modela un producto NAT concreto.",
      id: "64.512 adalah bawaan perencanaan untuk port ephemeral terpakai, bukan kuota awan yang diukur. Anda dapat mengetik kuota yang didokumentasikan platform. Port teralokasi tetap terhitung meski menganggur. Gagal berarti alokasi melebihi kolam, atau puncak ke satu tujuan melebihi port satu instans, atau puncak klaster melebihi kolam. Peringatan berarti alokasi atau puncak di atas 80%. Halaman ini tidak memodelkan produk NAT awan tertentu.",
      "pt-br": "64.512 é um padrão de planejamento para portas efêmeras úteis, não uma cota medida. Você pode informar a cota documentada da plataforma. Portas alocadas contam mesmo ociosas. Falha significa que a alocação ultrapassa o pool, ou que o pico para um destino ultrapassa as portas de uma instância, ou que o pico do conjunto ultrapassa o pool. Alerta significa alocação ou pico acima de 80%. Esta página não modela um produto NAT específico."
    },
    fields: [
      { id: "natIpCount", label: { en: "NAT IP addresses", zh: "NAT 地址数", es: "Direcciones IP NAT", id: "Alamat IP NAT", "pt-br": "Endereços IP NAT" }, value: "2", example: "2", unit: { en: "IPs", zh: "个", es: "IP", id: "IP", "pt-br": "IPs" } },
      { id: "portsPerNatIp", label: { en: "Usable ephemeral ports per NAT IP", zh: "每个 NAT 地址可用临时端口", es: "Puertos efímeros útiles por IP NAT", id: "Port ephemeral terpakai per IP NAT", "pt-br": "Portas efêmeras úteis por IP NAT" }, value: "64512", example: "64512", unit: { en: "ports", zh: "个", es: "puertos", id: "port", "pt-br": "portas" } },
      { id: "portPreset", label: { en: "Ports-per-instance preset", zh: "每实例端口预设", es: "Preajuste de puertos por instancia", id: "Preset port per instans", "pt-br": "Predefinição de portas por instância" }, select: true, fills: true, fillTarget: "portsPerInstance", value: "256", example: "256", options: [
        { value: "64", fill: "64", label: { en: "64 ports", zh: "64 端口", es: "64 puertos", id: "64 port", "pt-br": "64 portas" } },
        { value: "128", fill: "128", label: { en: "128 ports", zh: "128 端口", es: "128 puertos", id: "128 port", "pt-br": "128 portas" } },
        { value: "256", fill: "256", label: { en: "256 ports", zh: "256 端口", es: "256 puertos", id: "256 port", "pt-br": "256 portas" } },
        { value: "512", fill: "512", label: { en: "512 ports", zh: "512 端口", es: "512 puertos", id: "512 port", "pt-br": "512 portas" } },
        { value: "1024", fill: "1024", label: { en: "1024 ports", zh: "1024 端口", es: "1024 puertos", id: "1024 port", "pt-br": "1024 portas" } },
        { value: "custom", label: { en: "Custom allocation", zh: "自定义分配", es: "Asignación personalizada", id: "Alokasi kustom", "pt-br": "Alocação personalizada" } }
      ] },
      { id: "portsPerInstance", label: { en: "Allocated ports per backend instance", zh: "每台后端实例分配端口", es: "Puertos asignados por instancia", id: "Port yang dialokasikan per instans", "pt-br": "Portas alocadas por instância" }, value: "256", example: "256", unit: { en: "ports", zh: "个", es: "puertos", id: "port", "pt-br": "portas" } },
      { id: "backendInstances", label: { en: "Backend instances", zh: "后端实例数", es: "Instancias de backend", id: "Instans backend", "pt-br": "Instâncias de backend" }, value: "200", example: "200", unit: { en: "instances", zh: "台", es: "instancias", id: "instans", "pt-br": "instâncias" } },
      { id: "peakConcurrentPerInstance", label: { en: "Peak concurrent outbound connections per instance to the same destination", zh: "每实例到同一目的的峰值并发出站连接", es: "Pico de conexiones salientes concurrentes por instancia al mismo destino", id: "Puncak koneksi keluar bersamaan per instans ke tujuan yang sama", "pt-br": "Pico de conexões de saída simultâneas por instância ao mesmo destino" }, value: "128", example: "128", unit: { en: "connections", zh: "条", es: "conexiones", id: "koneksi", "pt-br": "conexões" } }
    ],
    outputs: [
      { id: "totalPortPool", label: { en: "Total NAT port pool", zh: "NAT 端口池总量", es: "Pool total de puertos NAT", id: "Total kolam port NAT", "pt-br": "Pool total de portas NAT" }, unit: { en: "ports", zh: "个", es: "puertos", id: "port", "pt-br": "portas" } },
      { id: "maxSupportedInstances", label: { en: "Max instances at this allocation", zh: "按该分配最多支撑的实例数", es: "Instancias máximas con esta asignación", id: "Instans maksimum pada alokasi ini", "pt-br": "Máximo de instâncias nesta alocação" }, unit: { en: "instances", zh: "台", es: "instancias", id: "instans", "pt-br": "instâncias" } },
      { id: "totalAllocatedPorts", label: { en: "Total allocated ports", zh: "已分配端口总数", es: "Puertos asignados en total", id: "Total port teralokasi", "pt-br": "Total de portas alocadas" }, unit: { en: "ports", zh: "个", es: "puertos", id: "port", "pt-br": "portas" } },
      { id: "allocationUtilizationPercent", label: { en: "Allocation utilization", zh: "分配利用率", es: "Utilización de la asignación", id: "Utilisasi alokasi", "pt-br": "Utilização da alocação" }, unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "minNatIpsRequired", label: { en: "Minimum NAT IPs required", zh: "最少需要的 NAT 地址数", es: "IP NAT mínimas necesarias", id: "IP NAT minimum yang diperlukan", "pt-br": "IPs NAT mínimos necessários" }, unit: { en: "IPs", zh: "个", es: "IP", id: "IP", "pt-br": "IPs" } },
      { id: "exhaustionStatus", label: { en: "SNAT port exhaustion status", zh: "SNAT 端口耗尽状态", es: "Estado de agotamiento de puertos SNAT", id: "Status kehabisan port SNAT", "pt-br": "Estado de esgotamento de portas SNAT" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } }
    ],
    status: passWarnFail,
    faq: {
      en: [["Why is the pool 129,024?", "2 × 64,512 = 129,024. 64,512 is the default usable-port count, and you can change it."], ["Why 504 instances?", "129,024 ÷ 256 = 504 exactly, so the floor does not drop a fraction."], ["Why can 200 instances need only 1 NAT IP?", "51,200 allocated ports fit in 64,512 ports on one address. The second address is spare capacity in this example."], ["Does a pass mean ports can always be reused?", "No. Reuse depends on the destination 5-tuple and on the cloud provider NAT rules."]],
      zh: [["为什么端口池是 129024？", "2 × 64512 = 129024。64512 是可用端口的默认值，可以改。"], ["为什么最多 504 台？", "129024 ÷ 256 = 504，正好整除，向下取整不会丢掉零头。"], ["为什么 200 台只需要 1 个 NAT 地址？", "51200 个已分配端口能放进一个地址的 64512 个端口。这个例子里第二个地址是余量。"], ["通过是否表示端口总能复用？", "不是。能否复用取决于目的五元组和云厂商的 NAT 规则。"]],
      es: [["¿Por qué el pool es 129.024?", "2 × 64.512 = 129.024. 64.512 es el recuento útil por defecto y se puede cambiar."], ["¿Por qué 504 instancias?", "129.024 ÷ 256 = 504 exactos, así que el redondeo no quita una fracción."], ["¿Por qué 200 instancias piden solo 1 IP NAT?", "51.200 puertos caben en los 64.512 de una dirección. La segunda es capacidad de reserva en este ejemplo."], ["¿Un apto significa que los puertos siempre se reutilizan?", "No. La reutilización depende de la 5-tupla de destino y de las reglas NAT del proveedor."]],
      id: [["Mengapa kolam 129.024?", "2 × 64.512 = 129.024. 64.512 adalah jumlah port terpakai bawaan dan dapat diubah."], ["Mengapa 504 instans?", "129.024 ÷ 256 = 504 tepat, jadi pembulatan ke bawah tidak membuang pecahan."], ["Mengapa 200 instans hanya perlu 1 IP NAT?", "51.200 port teralokasi muat di 64.512 port satu alamat. Alamat kedua adalah cadangan pada contoh ini."], ["Apakah lulus berarti port selalu dapat dipakai ulang?", "Tidak. Pemakaian ulang bergantung pada 5-tuple tujuan dan aturan NAT penyedia awan."]],
      "pt-br": [["Por que o pool é 129.024?", "2 × 64.512 = 129.024. 64.512 é a contagem útil padrão e pode ser alterada."], ["Por que 504 instâncias?", "129.024 ÷ 256 = 504 exatos, então o piso não descarta uma fração."], ["Por que 200 instâncias pedem só 1 IP NAT?", "51.200 portas cabem nas 64.512 de um endereço. O segundo é capacidade de reserva neste exemplo."], ["Um aprovado significa que as portas sempre se reutilizam?", "Não. A reutilização depende da 5-tupla de destino e das regras NAT do provedor."]]
    },
    errors: {
      en: { "nat-ip-range": "Enter 1 to 1024 NAT IP addresses.", "ports-ip-range": "Enter 1 to 65535 usable ports per NAT IP.", "ports-instance-range": "Enter 1 to 65535 allocated ports per instance.", "ports-instance-over-ip": "Ports per instance cannot exceed usable ports on one NAT IP.", "instance-range": "Enter 0 to 10000000 backend instances.", "peak-range": "Enter 0 to 65535 peak concurrent connections per instance." },
      zh: { "nat-ip-range": "NAT 地址数请填 1 到 1024 的整数。", "ports-ip-range": "每个 NAT 地址可用端口请填 1 到 65535 的整数。", "ports-instance-range": "每实例分配端口请填 1 到 65535 的整数。", "ports-instance-over-ip": "每实例端口不能超过单个 NAT 地址的可用端口。", "instance-range": "后端实例数请填 0 到 10000000 的整数。", "peak-range": "每实例峰值并发连接请填 0 到 65535 的整数。" },
      es: { "nat-ip-range": "Indique de 1 a 1024 direcciones IP NAT.", "ports-ip-range": "Indique de 1 a 65535 puertos útiles por IP NAT.", "ports-instance-range": "Indique de 1 a 65535 puertos asignados por instancia.", "ports-instance-over-ip": "Los puertos por instancia no pueden superar los puertos útiles de una IP NAT.", "instance-range": "Indique de 0 a 10000000 instancias.", "peak-range": "Indique de 0 a 65535 conexiones concurrentes pico por instancia." },
      id: { "nat-ip-range": "Isi 1 sampai 1024 alamat IP NAT.", "ports-ip-range": "Isi 1 sampai 65535 port terpakai per IP NAT.", "ports-instance-range": "Isi 1 sampai 65535 port teralokasi per instans.", "ports-instance-over-ip": "Port per instans tidak boleh melebihi port terpakai pada satu IP NAT.", "instance-range": "Isi 0 sampai 10000000 instans backend.", "peak-range": "Isi 0 sampai 65535 koneksi bersamaan puncak per instans." },
      "pt-br": { "nat-ip-range": "Informe de 1 a 1024 endereços IP NAT.", "ports-ip-range": "Informe de 1 a 65535 portas úteis por IP NAT.", "ports-instance-range": "Informe de 1 a 65535 portas alocadas por instância.", "ports-instance-over-ip": "As portas por instância não podem ultrapassar as portas úteis de um IP NAT.", "instance-range": "Informe de 0 a 10000000 instâncias.", "peak-range": "Informe de 0 a 65535 conexões simultâneas de pico por instância." }
    },
    sources: ["https://www.rfc-editor.org/rfc/rfc3022", "https://www.rfc-editor.org/rfc/rfc4787", "https://www.rfc-editor.org/rfc/rfc6888"],
    flowName: {
      en: "Count the SNAT ports, then plan the IPv6 NAT layout",
      zh: "先数 SNAT 端口，再规划 IPv6 NAT",
      es: "Cuente los puertos SNAT y después planifique el NAT IPv6",
      id: "Hitung port SNAT, lalu rencanakan NAT IPv6",
      "pt-br": "Conte as portas SNAT e depois planeje o NAT IPv6"
    },
    flowDesc: {
      en: "Size the cloud NAT port pool, then open the IPv6 NAT planner for prefix and translation layout.",
      zh: "先估算云 NAT 端口池，再打开 IPv6 NAT 规划器看前缀和转换布局。",
      es: "Dimensione el pool de puertos NAT y abra el planificador NAT IPv6.",
      id: "Ukur kolam port NAT awan, lalu buka perencana NAT IPv6.",
      "pt-br": "Dimensione o pool de portas NAT e abra o planejador de NAT IPv6."
    },
    stepAction: {
      en: "Read the port pool, allocation and SNAT exhaustion status",
      zh: "查看端口池、分配和 SNAT 耗尽状态",
      es: "Lea el pool, la asignación y el estado de agotamiento SNAT",
      id: "Baca kolam port, alokasi, dan status kehabisan SNAT",
      "pt-br": "Leia o pool, a alocação e o estado de esgotamento SNAT"
    },
    partnerAction: {
      en: "Plan IPv6 NAT prefixes and translation layout",
      zh: "规划 IPv6 NAT 前缀和转换布局",
      es: "Planifique los prefijos NAT IPv6 y el diseño de traducción",
      id: "Rencanakan prefiks NAT IPv6 dan tata letak translasi",
      "pt-br": "Planeje os prefixos de NAT IPv6 e o desenho da tradução"
    }
  }
].concat(require("./tools-b"));
