"use strict";

function L(en, zh, es, id, pt) {
  return { en, zh, es, id, "pt-br": pt };
}

module.exports = [
  {
    slug: "edge-firewall-nat-wan-failover",
    relatedTopics: ["network-availability-reliability", "network-change-validation"],
    tools: [
      "firewall-throughput-sizing-calculator",
      "cloud-nat-port-capacity-calculator",
      "wan-failover-capacity-planner",
      "acl-generator-validator"
    ],
    title: L(
      "Firewall Sizing, Cloud NAT Ports and WAN Failover | NetEngineerLab",
      "防火墙容量、云 NAT 端口与 WAN 故障切换 | NetEngineerLab",
      "Dimensionado de firewall, puertos NAT y failover WAN | NetEngineerLab",
      "Ukuran firewall, port NAT cloud, dan failover WAN | NetEngineerLab",
      "Dimensionamento de firewall, portas NAT e failover WAN | NetEngineerLab"
    ),
    description: L(
      "Size firewall throughput and sessions, count cloud NAT ports, check WAN failover capacity, then validate the ACL that the new path will use.",
      "先核算防火墙吞吐和会话，再统计云 NAT 端口、核对 WAN 故障切换容量，最后校验新路径要用的 ACL。",
      "Dimensione el caudal y las sesiones del firewall, cuente puertos NAT, revise el failover WAN y valide la ACL del nuevo camino.",
      "Ukur throughput dan sesi firewall, hitung port NAT cloud, periksa kapasitas failover WAN, lalu validasi ACL jalur baru.",
      "Dimensione vazão e sessões do firewall, conte portas NAT, confira a capacidade de failover WAN e valide a ACL do novo caminho."
    ),
    h1: L(
      "Edge Firewall Sizing, Cloud NAT Ports and WAN Failover Capacity",
      "边缘防火墙容量、云 NAT 端口与 WAN 故障切换容量",
      "Dimensionado de firewall de borde, puertos NAT en la nube y capacidad de failover WAN",
      "Ukuran firewall tepi, port NAT cloud, dan kapasitas failover WAN",
      "Dimensionamento de firewall de borda, portas NAT na nuvem e capacidade de failover WAN"
    ),
    eyebrow: L("Edge", "边缘", "Borde", "Tepi", "Borda"),
    lead: L(
      "Start with firewall throughput and sessions. Cloud NAT port count and WAN failover capacity are separate checks. The ACL validator confirms the rule set; it does not size the firewall.",
      "先看防火墙吞吐和会话。云 NAT 端口数和 WAN 故障切换容量是另外两项核对。ACL 校验器确认规则集，不核算防火墙容量。",
      "Empiece por el caudal y las sesiones del firewall. El recuento de puertos NAT y el failover WAN son comprobaciones aparte. El validador de ACL confirma las reglas; no dimensiona el firewall.",
      "Mulai dari throughput dan sesi firewall. Jumlah port NAT cloud dan kapasitas failover WAN adalah pemeriksaan terpisah. Validator ACL memastikan aturan; ia tidak mengukur firewall.",
      "Comece pela vazão e pelas sessões do firewall. A contagem de portas NAT e o failover WAN são checagens separadas. O validador de ACL confirma as regras; ele não dimensiona o firewall."
    ),
    meta: L(["Firewall", "Cloud NAT", "WAN failover", "ACL"], ["防火墙", "云 NAT", "WAN 切换", "ACL"], ["Firewall", "NAT", "Failover WAN", "ACL"], ["Firewall", "NAT cloud", "Failover WAN", "ACL"], ["Firewall", "NAT", "Failover WAN", "ACL"]),
    start: {
      en: (h) => `Enter peak bandwidth, frame size, sessions and new connections in <a href="${h.tool("firewall-throughput-sizing-calculator")}">Firewall Throughput and Session Sizing Calculator</a>. Count concurrent translations in <a href="${h.tool("cloud-nat-port-capacity-calculator")}">Cloud NAT Port Capacity Calculator</a>. After a circuit fails, read surviving WAN capacity in <a href="${h.tool("wan-failover-capacity-planner")}">WAN Failover Capacity Planner</a>. Write and check the IPv4 rule set in <a href="${h.tool("acl-generator-validator")}">Multi-Vendor ACL Generator and Validator</a>.`,
      zh: (h) => `在 <a href="${h.tool("firewall-throughput-sizing-calculator")}">防火墙吞吐与会话规模计算器</a> 里填入峰值带宽、帧长、会话和每秒新建连接。在 <a href="${h.tool("cloud-nat-port-capacity-calculator")}">云 NAT 端口容量计算器</a> 里统计并发转换。电路故障后，用 <a href="${h.tool("wan-failover-capacity-planner")}">WAN 故障切换容量规划器</a> 读剩余广域网容量。IPv4 规则集在 <a href="${h.tool("acl-generator-validator")}">多厂商 ACL 生成与校验工具</a> 里编写和核对。`,
      es: (h) => `Introduzca caudal pico, tamaño de trama, sesiones y conexiones nuevas en <a href="${h.tool("firewall-throughput-sizing-calculator")}">Calculadora de caudal y sesiones de firewall</a>. Cuente traducciones concurrentes en <a href="${h.tool("cloud-nat-port-capacity-calculator")}">Calculadora de capacidad de puertos NAT</a>. Tras caer un circuito, lea la capacidad WAN restante en <a href="${h.tool("wan-failover-capacity-planner")}">Planificador de capacidad de failover WAN</a>. Escriba y revise las reglas IPv4 en <a href="${h.tool("acl-generator-validator")}">Generador y validador de ACL multi-fabricante</a>.`,
      id: (h) => `Masukkan bandwidth puncak, ukuran bingkai, sesi, dan koneksi baru di <a href="${h.tool("firewall-throughput-sizing-calculator")}">Kalkulator throughput dan sesi firewall</a>. Hitung terjemahan bersamaan di <a href="${h.tool("cloud-nat-port-capacity-calculator")}">Kalkulator kapasitas port NAT cloud</a>. Setelah sirkuit gagal, baca kapasitas WAN tersisa di <a href="${h.tool("wan-failover-capacity-planner")}">Perencana kapasitas failover WAN</a>. Tulis dan periksa aturan IPv4 di <a href="${h.tool("acl-generator-validator")}">Generator dan validator ACL multi-vendor</a>.`,
      "pt-br": (h) => `Informe vazão de pico, tamanho de quadro, sessões e novas conexões em <a href="${h.tool("firewall-throughput-sizing-calculator")}">Calculadora de vazão e sessões de firewall</a>. Conte traduções simultâneas em <a href="${h.tool("cloud-nat-port-capacity-calculator")}">Calculadora de capacidade de portas NAT</a>. Depois da queda de um circuito, leia a capacidade WAN restante em <a href="${h.tool("wan-failover-capacity-planner")}">Planejador de capacidade de failover WAN</a>. Escreva e confira as regras IPv4 em <a href="${h.tool("acl-generator-validator")}">Gerador e validador de ACL multifabricante</a>.`
    },
    checks: {
      en: () => `Firewall capacity comes from bandwidth, frame size, sessions, new connections and headroom. Cloud NAT capacity comes from concurrent translations and ports per address. WAN failover capacity is the surviving circuit set after one path fails. An ACL check confirms permit and deny order. A passing firewall size does not prove NAT ports or failover capacity.`,
      zh: () => `防火墙容量由带宽、帧长、会话、新建连接和余量算出。云 NAT 容量由并发转换和每个地址的端口数算出。WAN 故障切换容量是一条路径失效后仍存活的电路集合。ACL 核对确认允许和拒绝的顺序。防火墙容量通过，不能证明 NAT 端口或故障切换容量足够。`,
      es: () => `La capacidad del firewall sale del ancho de banda, el tamaño de trama, las sesiones, las conexiones nuevas y el margen. La capacidad NAT sale de las traducciones concurrentes y los puertos por dirección. El failover WAN es el conjunto de circuitos que queda tras caer un camino. La ACL confirma el orden de permiso y denegación. Un firewall aprobado no demuestra puertos NAT ni failover.`,
      id: () => `Kapasitas firewall berasal dari bandwidth, ukuran bingkai, sesi, koneksi baru, dan cadangan. Kapasitas NAT cloud berasal dari terjemahan bersamaan dan port per alamat. Kapasitas failover WAN adalah kumpulan sirkuit yang tersisa setelah satu jalur gagal. Pemeriksaan ACL memastikan urutan izinkan dan tolak. Ukuran firewall yang lulus tidak membuktikan port NAT atau kapasitas failover.`,
      "pt-br": () => `A capacidade do firewall sai da banda, do tamanho de quadro, das sessões, das novas conexões e da folga. A capacidade NAT sai das traduções simultâneas e das portas por endereço. O failover WAN é o conjunto de circuitos que resta depois que um caminho cai. A ACL confirma a ordem de permissão e negação. Um firewall aprovado não prova portas NAT nem failover.`
    },
    sequence: {
      en: ["Write peak bandwidth, sessions and new connections.", "Read the firewall throughput and session result.", "Count cloud NAT ports for the concurrent translations.", "Read surviving WAN capacity after one circuit fails.", "Validate the ACL that the remaining path will apply."],
      zh: ["写下峰值带宽、会话和新建连接。", "读取防火墙吞吐和会话结果。", "按并发转换统计云 NAT 端口。", "一条电路失效后读取剩余 WAN 容量。", "校验剩余路径要执行的 ACL。"],
      es: ["Anote el caudal pico, las sesiones y las conexiones nuevas.", "Lea el resultado de caudal y sesiones del firewall.", "Cuente los puertos NAT para las traducciones concurrentes.", "Lea la capacidad WAN restante tras caer un circuito.", "Valide la ACL que aplicará el camino restante."],
      id: ["Tulis bandwidth puncak, sesi, dan koneksi baru.", "Baca hasil throughput dan sesi firewall.", "Hitung port NAT cloud untuk terjemahan bersamaan.", "Baca kapasitas WAN tersisa setelah satu sirkuit gagal.", "Validasi ACL yang akan dipakai jalur tersisa."],
      "pt-br": ["Anote a vazão de pico, as sessões e as novas conexões.", "Leia o resultado de vazão e sessões do firewall.", "Conte as portas NAT para as traduções simultâneas.", "Leia a capacidade WAN restante depois da queda de um circuito.", "Valide a ACL que o caminho restante vai aplicar."]
    },
    tasks: {
      en: (h) => [
        ["Size the firewall", `Use <a href="${h.tool("firewall-throughput-sizing-calculator")}">Firewall Throughput and Session Sizing Calculator</a> for bandwidth, sessions and headroom.`],
        ["Count NAT ports", `Use <a href="${h.tool("cloud-nat-port-capacity-calculator")}">Cloud NAT Port Capacity Calculator</a> for concurrent translations.`],
        ["Check WAN failover", `Use <a href="${h.tool("wan-failover-capacity-planner")}">WAN Failover Capacity Planner</a> after one circuit fails.`],
        ["Validate the ACL", `Use <a href="${h.tool("acl-generator-validator")}">Multi-Vendor ACL Generator and Validator</a> for the IPv4 rule set.`]
      ],
      zh: (h) => [
        ["核算防火墙", `用 <a href="${h.tool("firewall-throughput-sizing-calculator")}">防火墙吞吐与会话规模计算器</a> 看带宽、会话和余量。`],
        ["统计 NAT 端口", `用 <a href="${h.tool("cloud-nat-port-capacity-calculator")}">云 NAT 端口容量计算器</a> 统计并发转换。`],
        ["核对 WAN 切换", `用 <a href="${h.tool("wan-failover-capacity-planner")}">WAN 故障切换容量规划器</a> 看一条电路失效后的容量。`],
        ["校验 ACL", `用 <a href="${h.tool("acl-generator-validator")}">多厂商 ACL 生成与校验工具</a> 核对 IPv4 规则集。`]
      ],
      es: (h) => [
        ["Dimensionar el firewall", `Use <a href="${h.tool("firewall-throughput-sizing-calculator")}">Calculadora de caudal y sesiones de firewall</a> para ancho de banda, sesiones y margen.`],
        ["Contar puertos NAT", `Use <a href="${h.tool("cloud-nat-port-capacity-calculator")}">Calculadora de capacidad de puertos NAT</a> para traducciones concurrentes.`],
        ["Revisar el failover WAN", `Use <a href="${h.tool("wan-failover-capacity-planner")}">Planificador de capacidad de failover WAN</a> tras caer un circuito.`],
        ["Validar la ACL", `Use <a href="${h.tool("acl-generator-validator")}">Generador y validador de ACL multi-fabricante</a> para las reglas IPv4.`]
      ],
      id: (h) => [
        ["Ukur firewall", `Pakai <a href="${h.tool("firewall-throughput-sizing-calculator")}">Kalkulator throughput dan sesi firewall</a> untuk bandwidth, sesi, dan cadangan.`],
        ["Hitung port NAT", `Pakai <a href="${h.tool("cloud-nat-port-capacity-calculator")}">Kalkulator kapasitas port NAT cloud</a> untuk terjemahan bersamaan.`],
        ["Periksa failover WAN", `Pakai <a href="${h.tool("wan-failover-capacity-planner")}">Perencana kapasitas failover WAN</a> setelah satu sirkuit gagal.`],
        ["Validasi ACL", `Pakai <a href="${h.tool("acl-generator-validator")}">Generator dan validator ACL multi-vendor</a> untuk aturan IPv4.`]
      ],
      "pt-br": (h) => [
        ["Dimensionar o firewall", `Use <a href="${h.tool("firewall-throughput-sizing-calculator")}">Calculadora de vazão e sessões de firewall</a> para banda, sessões e folga.`],
        ["Contar portas NAT", `Use <a href="${h.tool("cloud-nat-port-capacity-calculator")}">Calculadora de capacidade de portas NAT</a> para traduções simultâneas.`],
        ["Conferir o failover WAN", `Use <a href="${h.tool("wan-failover-capacity-planner")}">Planejador de capacidade de failover WAN</a> depois da queda de um circuito.`],
        ["Validar a ACL", `Use <a href="${h.tool("acl-generator-validator")}">Gerador e validador de ACL multifabricante</a> para as regras IPv4.`]
      ]
    },
    sourcesLead: L(
      "These references define the terms in the calculation. Open the document and compare it with the numbers you enter.",
      "下面的文件说明这些量怎么定义。打开链接，对照你填进计算器的数。",
      "Estas referencias definen los términos del cálculo. Abra el documento y compárelo con los números que introduce.",
      "Rujukan ini menjelaskan istilah dalam perhitungan. Buka dokumen dan bandingkan dengan angka yang Anda masukkan.",
      "Estas referências definem os termos do cálculo. Abra o documento e compare com os números que você informa."
    ),
    sources: [
      ["https://www.rfc-editor.org/rfc/rfc3022", "RFC 3022", L("Traditional NAT terminology used when counting translated sessions.", "统计转换会话时使用的传统 NAT 术语。", "Terminología NAT tradicional usada al contar sesiones traducidas.", "Istilah NAT tradisional yang dipakai saat menghitung sesi terjemahan.", "Terminologia NAT tradicional usada ao contar sessões traduzidas.")],
      ["https://www.rfc-editor.org/rfc/rfc4787", "RFC 4787", L("NAT UDP behavior that affects port allocation.", "影响端口分配的 NAT UDP 行为。", "Comportamiento UDP de NAT que afecta la asignación de puertos.", "Perilaku UDP NAT yang memengaruhi alokasi port.", "Comportamento UDP de NAT que afeta a alocação de portas.")]
    ],
    boundary: {
      en: (h) => `Path availability math stays on <a href="${h.topic("network-availability-reliability")}">path availability and reliability</a>. Change diffs stay on <a href="${h.topic("network-change-validation")}">network change and ACL checks</a>. This hub sizes the edge firewall, cloud NAT ports and WAN failover capacity.`,
      zh: (h) => `路径可用度计算留在 <a href="${h.topic("network-availability-reliability")}">路径可用度与可靠性</a>。变更对比留在 <a href="${h.topic("network-change-validation")}">网络变更与 ACL 核对</a>。本专题核算边缘防火墙、云 NAT 端口和 WAN 故障切换容量。`,
      es: (h) => `El cálculo de disponibilidad queda en <a href="${h.topic("network-availability-reliability")}">disponibilidad y fiabilidad de caminos</a>. Los diffs de cambio quedan en <a href="${h.topic("network-change-validation")}">cambio de red y comprobación de ACL</a>. Este tema dimensiona el firewall de borde, los puertos NAT y el failover WAN.`,
      id: (h) => `Hitungan ketersediaan jalur tetap di <a href="${h.topic("network-availability-reliability")}">ketersediaan dan keandalan jalur</a>. Diff perubahan tetap di <a href="${h.topic("network-change-validation")}">perubahan jaringan dan pemeriksaan ACL</a>. Topik ini mengukur firewall tepi, port NAT cloud, dan kapasitas failover WAN.`,
      "pt-br": (h) => `A conta de disponibilidade fica em <a href="${h.topic("network-availability-reliability")}">disponibilidade e confiabilidade de caminhos</a>. Os diffs de mudança ficam em <a href="${h.topic("network-change-validation")}">mudança de rede e checagem de ACL</a>. Este tópico dimensiona o firewall de borda, as portas NAT e o failover WAN.`
    },
    faq: {
      en: [["Does a passing firewall size prove cloud NAT ports?", "No. Firewall capacity is throughput and sessions. Cloud NAT capacity is concurrent translations and ports per address."], ["Does WAN failover capacity replace the ACL check?", "No. Failover capacity is the surviving circuit set. The ACL still has to permit the traffic that those circuits carry."]],
      zh: [["防火墙容量通过能否证明云 NAT 端口足够？", "不能。防火墙容量看吞吐和会话。云 NAT 容量看并发转换和每个地址的端口数。"], ["WAN 故障切换容量能否代替 ACL 核对？", "不能。故障切换容量是仍存活的电路集合。这些电路承载的流量仍要由 ACL 允许。"]],
      es: [["¿Un firewall aprobado demuestra los puertos NAT?", "No. La capacidad del firewall es caudal y sesiones. La capacidad NAT es traducciones concurrentes y puertos por dirección."], ["¿El failover WAN sustituye la comprobación de ACL?", "No. El failover es el conjunto de circuitos que queda. La ACL todavía tiene que permitir el tráfico de esos circuitos."]],
      id: [["Apakah ukuran firewall yang lulus membuktikan port NAT?", "Tidak. Kapasitas firewall adalah throughput dan sesi. Kapasitas NAT cloud adalah terjemahan bersamaan dan port per alamat."], ["Apakah kapasitas failover WAN menggantikan pemeriksaan ACL?", "Tidak. Failover adalah kumpulan sirkuit yang tersisa. ACL tetap harus mengizinkan lalu lintas yang dibawa sirkuit itu."]],
      "pt-br": [["Um firewall aprovado prova as portas NAT?", "Não. A capacidade do firewall é vazão e sessões. A capacidade NAT é traduções simultâneas e portas por endereço."], ["O failover WAN substitui a checagem de ACL?", "Não. O failover é o conjunto de circuitos que resta. A ACL ainda precisa permitir o tráfego desses circuitos."]]
    },
    directory: {
      after: "network-change-validation",
      tag: L("Edge", "边缘", "Borde", "Tepi", "Borda"),
      name: L("Firewall, cloud NAT and WAN failover", "防火墙、云 NAT 与 WAN 切换", "Firewall, NAT en la nube y failover WAN", "Firewall, NAT cloud, dan failover WAN", "Firewall, NAT na nuvem e failover WAN"),
      blurb: L("Size firewall sessions, NAT ports and surviving WAN capacity.", "核算防火墙会话、NAT 端口和剩余 WAN 容量。", "Dimensione sesiones de firewall, puertos NAT y capacidad WAN restante.", "Ukur sesi firewall, port NAT, dan kapasitas WAN tersisa.", "Dimensione sessões de firewall, portas NAT e capacidade WAN restante.")
    },
    associationTools: [
      { id: "firewall-throughput-sizing-calculator", anchors: { en: "Size firewall throughput before the NAT count", zh: "先核算防火墙吞吐再统计 NAT", es: "Dimensione el firewall antes del recuento NAT", id: "Ukur firewall sebelum hitungan NAT", "pt-br": "Dimensione o firewall antes da contagem NAT" } },
      { id: "cloud-nat-port-capacity-calculator", anchors: { en: "Count cloud NAT ports for concurrent translations", zh: "按并发转换统计云 NAT 端口", es: "Cuente puertos NAT para traducciones concurrentes", id: "Hitung port NAT untuk terjemahan bersamaan", "pt-br": "Conte portas NAT para traduções simultâneas" } },
      { id: "wan-failover-capacity-planner", anchors: { en: "Read surviving WAN capacity after one failure", zh: "一条电路失效后读取剩余 WAN 容量", es: "Lea la capacidad WAN restante tras un fallo", id: "Baca kapasitas WAN tersisa setelah satu kegagalan", "pt-br": "Leia a capacidade WAN restante após uma falha" } },
      { id: "acl-generator-validator", anchors: { en: "Validate the ACL on the remaining path", zh: "校验剩余路径要执行的 ACL", es: "Valide la ACL del camino restante", id: "Validasi ACL pada jalur tersisa", "pt-br": "Valide a ACL do caminho restante" } }
    ],
    associationGuides: [],
    articleException: "No dedicated English or Chinese guide yet covers firewall, cloud NAT and WAN failover as one path."
  },
  {
    slug: "enterprise-dhcp-dns-ipam",
    relatedTopics: ["ip-subnet-planning", "cloud-kubernetes-addressing"],
    tools: [
      "dhcp-scope-capacity-calculator",
      "dns-ttl-propagation-calculator",
      "subnet-calculator",
      "vlan-ip-capacity-planner",
      "ipv6-nat-planner"
    ],
    title: L(
      "DHCP Scope, DNS TTL and IPv6 Address Planning | NetEngineerLab",
      "DHCP 地址池、DNS TTL 与 IPv6 地址规划 | NetEngineerLab",
      "Ámbito DHCP, TTL DNS y planificación IPv6 | NetEngineerLab",
      "Lingkup DHCP, TTL DNS, dan perencanaan IPv6 | NetEngineerLab",
      "Escopo DHCP, TTL DNS e planejamento IPv6 | NetEngineerLab"
    ),
    description: L(
      "Size a DHCP scope, convert DNS TTL to cache time, then check subnet, VLAN and IPv6 or NAT address plans.",
      "先核算 DHCP 地址池，再把 DNS TTL 换成缓存时间，然后核对子网、VLAN 以及 IPv6 或 NAT 地址规划。",
      "Dimensione un ámbito DHCP, convierta el TTL DNS a tiempo de caché y revise subred, VLAN e IPv6 o NAT.",
      "Ukur lingkup DHCP, ubah TTL DNS menjadi waktu cache, lalu periksa subnet, VLAN, dan rencana IPv6 atau NAT.",
      "Dimensione um escopo DHCP, converta o TTL DNS em tempo de cache e confira sub-rede, VLAN e IPv6 ou NAT."
    ),
    h1: L(
      "Enterprise DHCP Scopes, DNS TTL and IPv6/NAT Planning",
      "企业 DHCP 地址池、DNS TTL 与 IPv6/NAT 规划",
      "Ámbitos DHCP empresariales, TTL DNS y planificación IPv6/NAT",
      "Lingkup DHCP perusahaan, TTL DNS, dan perencanaan IPv6/NAT",
      "Escopos DHCP empresariais, TTL DNS e planejamento IPv6/NAT"
    ),
    eyebrow: L("Addressing", "地址", "Direccionamiento", "Pengalamatan", "Endereçamento"),
    lead: L(
      "Start with DHCP lease capacity. DNS TTL is cache time, not a cutover clock. Subnet, VLAN and IPv6 or NAT plans are separate address checks.",
      "先看 DHCP 租约容量。DNS TTL 是缓存时间，不是割接时钟。子网、VLAN 以及 IPv6 或 NAT 规划是另外的地址核对。",
      "Empiece por la capacidad de concesiones DHCP. El TTL DNS es tiempo de caché, no un reloj de corte. Subred, VLAN e IPv6 o NAT son comprobaciones de dirección aparte.",
      "Mulai dari kapasitas sewa DHCP. TTL DNS adalah waktu cache, bukan jam cutover. Subnet, VLAN, dan IPv6 atau NAT adalah pemeriksaan alamat terpisah.",
      "Comece pela capacidade de concessões DHCP. O TTL DNS é tempo de cache, não um relógio de corte. Sub-rede, VLAN e IPv6 ou NAT são checagens de endereço separadas."
    ),
    meta: L(["DHCP", "DNS TTL", "Subnet", "VLAN", "IPv6"], ["DHCP", "DNS TTL", "子网", "VLAN", "IPv6"], ["DHCP", "TTL DNS", "Subred", "VLAN", "IPv6"], ["DHCP", "TTL DNS", "Subnet", "VLAN", "IPv6"], ["DHCP", "TTL DNS", "Sub-rede", "VLAN", "IPv6"]),
    start: {
      en: (h) => `Enter pool size, lease time and client count in <a href="${h.tool("dhcp-scope-capacity-calculator")}">DHCP Scope Capacity Calculator</a>. Convert the record TTL in <a href="${h.tool("dns-ttl-propagation-calculator")}">DNS TTL and Propagation Time Calculator</a>. Split the prefix in <a href="${h.tool("subnet-calculator")}">IP Subnet Calculator</a>, then check VLAN host counts in <a href="${h.tool("vlan-ip-capacity-planner")}">VLAN and IP Subnet Capacity Planner</a>. Dual-stack or translation plans use <a href="${h.tool("ipv6-nat-planner")}">IPv6 and NAT Planning Calculator</a>.`,
      zh: (h) => `在 <a href="${h.tool("dhcp-scope-capacity-calculator")}">DHCP 地址池容量计算器</a> 里填入地址池大小、租约和客户端数量。在 <a href="${h.tool("dns-ttl-propagation-calculator")}">DNS TTL 与传播时间计算器</a> 里换算记录 TTL。用 <a href="${h.tool("subnet-calculator")}">IP 子网计算器</a> 划分前缀，再用 <a href="${h.tool("vlan-ip-capacity-planner")}">VLAN 与 IP 子网容量规划器</a> 核对主机数。双栈或转换规划用 <a href="${h.tool("ipv6-nat-planner")}">IPv6 与 NAT 规划计算器</a>。`,
      es: (h) => `Introduzca el tamaño del pool, el tiempo de concesión y el número de clientes en <a href="${h.tool("dhcp-scope-capacity-calculator")}">Calculadora de capacidad de ámbito DHCP</a>. Convierta el TTL en <a href="${h.tool("dns-ttl-propagation-calculator")}">Calculadora de TTL y propagación DNS</a>. Divida el prefijo en <a href="${h.tool("subnet-calculator")}">Calculadora de subred IP</a> y revise los hosts VLAN en <a href="${h.tool("vlan-ip-capacity-planner")}">Planificador de capacidad VLAN e IP</a>. Los planes de doble pila o traducción usan <a href="${h.tool("ipv6-nat-planner")}">Calculadora de planificación IPv6 y NAT</a>.`,
      id: (h) => `Masukkan ukuran pool, waktu sewa, dan jumlah klien di <a href="${h.tool("dhcp-scope-capacity-calculator")}">Kalkulator kapasitas lingkup DHCP</a>. Ubah TTL rekaman di <a href="${h.tool("dns-ttl-propagation-calculator")}">Kalkulator TTL dan propagasi DNS</a>. Bagi prefiks di <a href="${h.tool("subnet-calculator")}">Kalkulator subnet IP</a>, lalu periksa jumlah host VLAN di <a href="${h.tool("vlan-ip-capacity-planner")}">Perencana kapasitas VLAN dan subnet IP</a>. Rencana dual-stack atau terjemahan memakai <a href="${h.tool("ipv6-nat-planner")}">Kalkulator perencanaan IPv6 dan NAT</a>.`,
      "pt-br": (h) => `Informe o tamanho do pool, o tempo de concessão e o número de clientes em <a href="${h.tool("dhcp-scope-capacity-calculator")}">Calculadora de capacidade de escopo DHCP</a>. Converta o TTL em <a href="${h.tool("dns-ttl-propagation-calculator")}">Calculadora de TTL e propagação DNS</a>. Divida o prefixo em <a href="${h.tool("subnet-calculator")}">Calculadora de sub-rede IP</a> e confira os hosts VLAN em <a href="${h.tool("vlan-ip-capacity-planner")}">Planejador de capacidade VLAN e IP</a>. Planos de pilha dupla ou tradução usam <a href="${h.tool("ipv6-nat-planner")}">Calculadora de planejamento IPv6 e NAT</a>.`
    },
    checks: {
      en: () => `DHCP capacity comes from pool size, reservations, lease time and client count. DNS TTL is how long a resolver may keep the old answer. A subnet split gives network, broadcast and usable hosts. VLAN capacity checks whether the planned hosts fit the chosen prefixes. IPv6 and NAT planning is a separate address-family check. A DHCP pass does not prove the DNS cache has expired.`,
      zh: () => `DHCP 容量由地址池大小、保留地址、租约和客户端数量算出。DNS TTL 是解析器可以保留旧答案的时间。子网划分给出网络地址、广播地址和可用主机。VLAN 容量核对规划主机能否放进所选前缀。IPv6 与 NAT 规划是另一项地址族核对。DHCP 通过不能证明 DNS 缓存已经到期。`,
      es: () => `La capacidad DHCP sale del tamaño del pool, las reservas, el tiempo de concesión y el número de clientes. El TTL DNS es cuánto puede guardar un resolvedor la respuesta antigua. Una división de subred da red, difusión y hosts útiles. La capacidad VLAN comprueba si los hosts caben en los prefijos. IPv6 y NAT son otra familia de direcciones. Un DHCP aprobado no demuestra que la caché DNS haya caducado.`,
      id: () => `Kapasitas DHCP berasal dari ukuran pool, reservasi, waktu sewa, dan jumlah klien. TTL DNS adalah lama penyelesai boleh menyimpan jawaban lama. Pembagian subnet memberi jaringan, siaran, dan host terpakai. Kapasitas VLAN memeriksa apakah host muat di prefiks yang dipilih. IPv6 dan NAT adalah pemeriksaan keluarga alamat terpisah. DHCP yang lulus tidak membuktikan cache DNS sudah kedaluwarsa.`,
      "pt-br": () => `A capacidade DHCP sai do tamanho do pool, das reservas, do tempo de concessão e do número de clientes. O TTL DNS é quanto tempo um resolvedor pode guardar a resposta antiga. Uma divisão de sub-rede dá rede, broadcast e hosts úteis. A capacidade VLAN confere se os hosts cabem nos prefixos. IPv6 e NAT são outra família de endereços. Um DHCP aprovado não prova que o cache DNS expirou.`
    },
    sequence: {
      en: ["Write pool size, lease time and client count.", "Read DHCP scope utilization and remaining leases.", "Convert the DNS TTL to cache time.", "Split the IPv4 prefix and count usable hosts.", "Check VLAN capacity, then IPv6 or NAT address plans."],
      zh: ["写下地址池大小、租约和客户端数量。", "读取 DHCP 地址池利用率和剩余租约。", "把 DNS TTL 换成缓存时间。", "划分 IPv4 前缀并统计可用主机。", "核对 VLAN 容量，再核 IPv6 或 NAT 地址规划。"],
      es: ["Anote el tamaño del pool, el tiempo de concesión y los clientes.", "Lea la utilización del ámbito DHCP y las concesiones restantes.", "Convierta el TTL DNS a tiempo de caché.", "Divida el prefijo IPv4 y cuente hosts útiles.", "Revise la capacidad VLAN y después IPv6 o NAT."],
      id: ["Tulis ukuran pool, waktu sewa, dan jumlah klien.", "Baca utilisasi lingkup DHCP dan sisa sewa.", "Ubah TTL DNS menjadi waktu cache.", "Bagi prefiks IPv4 dan hitung host terpakai.", "Periksa kapasitas VLAN, lalu rencana IPv6 atau NAT."],
      "pt-br": ["Anote o tamanho do pool, o tempo de concessão e os clientes.", "Leia a utilização do escopo DHCP e as concessões restantes.", "Converta o TTL DNS em tempo de cache.", "Divida o prefixo IPv4 e conte hosts úteis.", "Confira a capacidade VLAN e depois IPv6 ou NAT."]
    },
    tasks: {
      en: (h) => [
        ["Size the DHCP scope", `Use <a href="${h.tool("dhcp-scope-capacity-calculator")}">DHCP Scope Capacity Calculator</a> for pool, lease and clients.`],
        ["Convert DNS TTL", `Use <a href="${h.tool("dns-ttl-propagation-calculator")}">DNS TTL and Propagation Time Calculator</a> for cache time.`],
        ["Split the prefix", `Use <a href="${h.tool("subnet-calculator")}">IP Subnet Calculator</a> for network and usable hosts.`],
        ["Check VLAN capacity", `Use <a href="${h.tool("vlan-ip-capacity-planner")}">VLAN and IP Subnet Capacity Planner</a> for planned hosts.`],
        ["Plan IPv6 or NAT", `Use <a href="${h.tool("ipv6-nat-planner")}">IPv6 and NAT Planning Calculator</a> for the other address family.`]
      ],
      zh: (h) => [
        ["核算 DHCP 地址池", `用 <a href="${h.tool("dhcp-scope-capacity-calculator")}">DHCP 地址池容量计算器</a> 看地址池、租约和客户端。`],
        ["换算 DNS TTL", `用 <a href="${h.tool("dns-ttl-propagation-calculator")}">DNS TTL 与传播时间计算器</a> 看缓存时间。`],
        ["划分前缀", `用 <a href="${h.tool("subnet-calculator")}">IP 子网计算器</a> 看网络地址和可用主机。`],
        ["核对 VLAN 容量", `用 <a href="${h.tool("vlan-ip-capacity-planner")}">VLAN 与 IP 子网容量规划器</a> 看规划主机。`],
        ["规划 IPv6 或 NAT", `用 <a href="${h.tool("ipv6-nat-planner")}">IPv6 与 NAT 规划计算器</a> 看另一地址族。`]
      ],
      es: (h) => [
        ["Dimensionar el ámbito DHCP", `Use <a href="${h.tool("dhcp-scope-capacity-calculator")}">Calculadora de capacidad de ámbito DHCP</a> para pool, concesión y clientes.`],
        ["Convertir el TTL DNS", `Use <a href="${h.tool("dns-ttl-propagation-calculator")}">Calculadora de TTL y propagación DNS</a> para el tiempo de caché.`],
        ["Dividir el prefijo", `Use <a href="${h.tool("subnet-calculator")}">Calculadora de subred IP</a> para red y hosts útiles.`],
        ["Revisar capacidad VLAN", `Use <a href="${h.tool("vlan-ip-capacity-planner")}">Planificador de capacidad VLAN e IP</a> para hosts planificados.`],
        ["Planificar IPv6 o NAT", `Use <a href="${h.tool("ipv6-nat-planner")}">Calculadora de planificación IPv6 y NAT</a> para la otra familia.`]
      ],
      id: (h) => [
        ["Ukur lingkup DHCP", `Pakai <a href="${h.tool("dhcp-scope-capacity-calculator")}">Kalkulator kapasitas lingkup DHCP</a> untuk pool, sewa, dan klien.`],
        ["Ubah TTL DNS", `Pakai <a href="${h.tool("dns-ttl-propagation-calculator")}">Kalkulator TTL dan propagasi DNS</a> untuk waktu cache.`],
        ["Bagi prefiks", `Pakai <a href="${h.tool("subnet-calculator")}">Kalkulator subnet IP</a> untuk jaringan dan host terpakai.`],
        ["Periksa kapasitas VLAN", `Pakai <a href="${h.tool("vlan-ip-capacity-planner")}">Perencana kapasitas VLAN dan subnet IP</a> untuk host terencana.`],
        ["Rencanakan IPv6 atau NAT", `Pakai <a href="${h.tool("ipv6-nat-planner")}">Kalkulator perencanaan IPv6 dan NAT</a> untuk keluarga alamat lain.`]
      ],
      "pt-br": (h) => [
        ["Dimensionar o escopo DHCP", `Use <a href="${h.tool("dhcp-scope-capacity-calculator")}">Calculadora de capacidade de escopo DHCP</a> para pool, concessão e clientes.`],
        ["Converter o TTL DNS", `Use <a href="${h.tool("dns-ttl-propagation-calculator")}">Calculadora de TTL e propagação DNS</a> para o tempo de cache.`],
        ["Dividir o prefixo", `Use <a href="${h.tool("subnet-calculator")}">Calculadora de sub-rede IP</a> para rede e hosts úteis.`],
        ["Conferir capacidade VLAN", `Use <a href="${h.tool("vlan-ip-capacity-planner")}">Planejador de capacidade VLAN e IP</a> para hosts planejados.`],
        ["Planejar IPv6 ou NAT", `Use <a href="${h.tool("ipv6-nat-planner")}">Calculadora de planejamento IPv6 e NAT</a> para a outra família.`]
      ]
    },
    sourcesLead: L(
      "These references define the terms in the calculation. Open the document and compare it with the numbers you enter.",
      "下面的文件说明这些量怎么定义。打开链接，对照你填进计算器的数。",
      "Estas referencias definen los términos del cálculo. Abra el documento y compárelo con los números que introduce.",
      "Rujukan ini menjelaskan istilah dalam perhitungan. Buka dokumen dan bandingkan dengan angka yang Anda masukkan.",
      "Estas referências definem os termos do cálculo. Abra o documento e compare com os números que você informa."
    ),
    sources: [
      ["https://www.rfc-editor.org/rfc/rfc2131", "RFC 2131", L("DHCP lease and scope behavior.", "DHCP 租约和地址池行为。", "Comportamiento de concesión y ámbito DHCP.", "Perilaku sewa dan lingkup DHCP.", "Comportamento de concessão e escopo DHCP.")],
      ["https://www.rfc-editor.org/rfc/rfc1035", "RFC 1035", L("DNS TTL as a cache lifetime.", "把 DNS TTL 定义为缓存寿命。", "TTL DNS como tiempo de vida de caché.", "TTL DNS sebagai masa hidup cache.", "TTL DNS como tempo de vida de cache.")]
    ],
    boundary: {
      en: (h) => `LAN prefix division stays aligned with <a href="${h.topic("ip-subnet-planning")}">IP and subnet planning</a>. VPC and pod CIDRs stay on <a href="${h.topic("cloud-kubernetes-addressing")}">cloud and Kubernetes addressing</a>. This hub sizes DHCP, DNS TTL, VLAN hosts and IPv6 or NAT plans. The worked TTL cases are in <a href="${h.guide("dns-ttl-explained")}">DNS TTL explained</a>.`,
      zh: (h) => `局域网前缀划分与 <a href="${h.topic("ip-subnet-planning")}">IP 与子网规划</a> 对齐。VPC 和 Pod CIDR 留在 <a href="${h.topic("cloud-kubernetes-addressing")}">云与 Kubernetes 地址规划</a>。本专题核算 DHCP、DNS TTL、VLAN 主机以及 IPv6 或 NAT 规划。TTL 演算见 <a href="${h.guide("dns-ttl-explained")}">DNS TTL 说明</a>。`,
      es: (h) => `La división de prefijos LAN se alinea con <a href="${h.topic("ip-subnet-planning")}">planificación de IP y subred</a>. Los CIDR de VPC y pod quedan en <a href="${h.topic("cloud-kubernetes-addressing")}">direccionamiento cloud y Kubernetes</a>. Este tema dimensiona DHCP, TTL DNS, hosts VLAN e IPv6 o NAT.`,
      id: (h) => `Pembagian prefiks LAN selaras dengan <a href="${h.topic("ip-subnet-planning")}">perencanaan IP dan subnet</a>. CIDR VPC dan pod tetap di <a href="${h.topic("cloud-kubernetes-addressing")}">pengalamatan cloud dan Kubernetes</a>. Topik ini mengukur DHCP, TTL DNS, host VLAN, dan IPv6 atau NAT.`,
      "pt-br": (h) => `A divisão de prefixos LAN se alinha com <a href="${h.topic("ip-subnet-planning")}">planejamento de IP e sub-rede</a>. Os CIDR de VPC e pod ficam em <a href="${h.topic("cloud-kubernetes-addressing")}">endereçamento cloud e Kubernetes</a>. Este tópico dimensiona DHCP, TTL DNS, hosts VLAN e IPv6 ou NAT.`
    },
    faq: {
      en: [["Does a DHCP scope pass prove the DNS cache has expired?", "No. DHCP capacity is leases and pool size. DNS TTL is how long a resolver may keep the old answer."], ["Does a subnet split size the DHCP pool?", "No. A subnet split gives usable hosts. The DHCP scope still has to reserve addresses and fit the client count."]],
      zh: [["DHCP 地址池通过能否证明 DNS 缓存已经到期？", "不能。DHCP 容量看租约和地址池大小。DNS TTL 是解析器可以保留旧答案的时间。"], ["子网划分能否直接当作 DHCP 地址池？", "不能。子网划分给出可用主机。DHCP 地址池还要扣除保留地址，并核对客户端数量。"]],
      es: [["¿Un ámbito DHCP aprobado demuestra que la caché DNS caducó?", "No. La capacidad DHCP es concesiones y tamaño del pool. El TTL DNS es cuánto puede guardar un resolvedor la respuesta antigua."], ["¿Una división de subred dimensiona el pool DHCP?", "No. La subred da hosts útiles. El ámbito DHCP todavía tiene que reservar direcciones y cubrir los clientes."]],
      id: [["Apakah lingkup DHCP yang lulus membuktikan cache DNS sudah kedaluwarsa?", "Tidak. Kapasitas DHCP adalah sewa dan ukuran pool. TTL DNS adalah lama penyelesai boleh menyimpan jawaban lama."], ["Apakah pembagian subnet mengukur pool DHCP?", "Tidak. Subnet memberi host terpakai. Lingkup DHCP tetap harus mencadangkan alamat dan menampung jumlah klien."]],
      "pt-br": [["Um escopo DHCP aprovado prova que o cache DNS expirou?", "Não. A capacidade DHCP é concessões e tamanho do pool. O TTL DNS é quanto tempo um resolvedor pode guardar a resposta antiga."], ["Uma divisão de sub-rede dimensiona o pool DHCP?", "Não. A sub-rede dá hosts úteis. O escopo DHCP ainda precisa reservar endereços e caber o número de clientes."]]
    },
    directory: {
      after: "ip-subnet-planning",
      tag: L("Addressing", "地址", "Direccionamiento", "Pengalamatan", "Endereçamento"),
      name: L("DHCP, DNS TTL and IPAM", "DHCP、DNS TTL 与地址规划", "DHCP, TTL DNS e IPAM", "DHCP, TTL DNS, dan IPAM", "DHCP, TTL DNS e IPAM"),
      blurb: L("Size DHCP leases, DNS cache time, VLAN hosts and IPv6 or NAT.", "核算 DHCP 租约、DNS 缓存时间、VLAN 主机以及 IPv6 或 NAT。", "Dimensione concesiones DHCP, caché DNS, hosts VLAN e IPv6 o NAT.", "Ukur sewa DHCP, waktu cache DNS, host VLAN, dan IPv6 atau NAT.", "Dimensione concessões DHCP, cache DNS, hosts VLAN e IPv6 ou NAT.")
    },
    associationTools: [
      { id: "dhcp-scope-capacity-calculator", anchors: { en: "Size the DHCP pool before the VLAN check", zh: "先核算 DHCP 地址池再核 VLAN", es: "Dimensione el pool DHCP antes de la VLAN", id: "Ukur pool DHCP sebelum cek VLAN", "pt-br": "Dimensione o pool DHCP antes da VLAN" } },
      { id: "dns-ttl-propagation-calculator", anchors: { en: "Convert DNS TTL to cache time", zh: "把 DNS TTL 换成缓存时间", es: "Convierta el TTL DNS a tiempo de caché", id: "Ubah TTL DNS menjadi waktu cache", "pt-br": "Converta o TTL DNS em tempo de cache" } },
      { id: "subnet-calculator", anchors: { en: "Split the prefix and count usable hosts", zh: "划分前缀并统计可用主机", es: "Divida el prefijo y cuente hosts útiles", id: "Bagi prefiks dan hitung host terpakai", "pt-br": "Divida o prefixo e conte hosts úteis" } },
      { id: "vlan-ip-capacity-planner", anchors: { en: "Check whether planned VLAN hosts fit", zh: "核对规划的 VLAN 主机能否放下", es: "Compruebe si caben los hosts VLAN", id: "Periksa apakah host VLAN muat", "pt-br": "Confira se os hosts VLAN cabem" } },
      { id: "ipv6-nat-planner", anchors: { en: "Plan IPv6 or NAT after the IPv4 split", zh: "IPv4 划分之后再规划 IPv6 或 NAT", es: "Planifique IPv6 o NAT después del corte IPv4", id: "Rencanakan IPv6 atau NAT setelah pembagian IPv4", "pt-br": "Planeje IPv6 ou NAT depois da divisão IPv4" } }
    ],
    associationGuides: [
      { slug: "dns-ttl-explained", locales: ["en", "zh", "es", "id", "pt-br"], anchors: { en: "Read the worked DNS TTL cache cases", zh: "阅读 DNS TTL 缓存演算", es: "Lea los casos de caché TTL DNS", id: "Baca kasus cache TTL DNS", "pt-br": "Leia os casos de cache TTL DNS" } },
      { slug: "subnet-calculator-guide", locales: ["en", "zh", "es", "id", "pt-br"], anchors: { en: "Follow the IPv4 subnet calculation method", zh: "按 IPv4 子网计算方法划分前缀", es: "Siga el método de cálculo de subred IPv4", id: "Ikuti metode hitung subnet IPv4", "pt-br": "Siga o método de cálculo de sub-rede IPv4" } },
      { slug: "vlan-ip-segmentation", locales: ["en", "zh", "es", "id", "pt-br"], anchors: { en: "Keep VLAN host counts with the address plan", zh: "地址规划里同时保留 VLAN 主机数", es: "Mantenga el recuento de hosts VLAN en el plan", id: "Simpan jumlah host VLAN dalam rencana alamat", "pt-br": "Mantenha a contagem de hosts VLAN no plano" } }
    ]
  },
  {
    slug: "storage-iops-raid-performance",
    relatedTopics: ["server-storage-compute-sizing", "network-monitoring-observability"],
    tools: [
      "server-storage-iops-planner",
      "raid-storage-capacity-calculator",
      "netflow-ipfix-storage-calculator",
      "syslog-eps-storage-calculator"
    ],
    guideSlug: "raid-write-penalty-storage-iops-guide",
    title: L(
      "RAID Write Penalty, Storage IOPS and Log Retention | NetEngineerLab",
      "RAID 写惩罚、存储 IOPS 与日志保留容量 | NetEngineerLab",
      "Penalización de escritura RAID, IOPS y retención de logs | NetEngineerLab",
      "Penalti tulis RAID, IOPS penyimpanan, dan retensi log | NetEngineerLab",
      "Penalidade de escrita RAID, IOPS e retenção de logs | NetEngineerLab"
    ),
    description: L(
      "Apply the RAID write penalty to random IOPS, then check usable RAID capacity and NetFlow or syslog retention storage.",
      "先把 RAID 写惩罚计入随机 IOPS，再核对可用 RAID 容量，以及 NetFlow 或 syslog 保留存储。",
      "Aplique la penalización de escritura RAID a los IOPS aleatorios y revise la capacidad útil y la retención NetFlow o syslog.",
      "Terapkan penalti tulis RAID pada IOPS acak, lalu periksa kapasitas RAID terpakai dan penyimpanan retensi NetFlow atau syslog.",
      "Aplique a penalidade de escrita RAID aos IOPS aleatórios e confira a capacidade útil e a retenção NetFlow ou syslog."
    ),
    h1: L(
      "RAID Write Penalty, Storage IOPS and Log/NetFlow Retention Sizing",
      "RAID 写惩罚、存储 IOPS 与日志/NetFlow 保留容量",
      "Penalización de escritura RAID, IOPS de almacenamiento y retención de logs/NetFlow",
      "Penalti tulis RAID, IOPS penyimpanan, dan ukuran retensi log/NetFlow",
      "Penalidade de escrita RAID, IOPS de armazenamento e retenção de logs/NetFlow"
    ),
    eyebrow: L("Storage", "存储", "Almacenamiento", "Penyimpanan", "Armazenamento"),
    lead: L(
      "Start with RAID write penalty and effective IOPS. Usable RAID capacity is a different check. NetFlow and syslog retention grow with events per second and days kept.",
      "先看 RAID 写惩罚和有效 IOPS。可用 RAID 容量是另一项核对。NetFlow 和 syslog 保留量随每秒事件数和保留天数增长。",
      "Empiece por la penalización de escritura RAID y los IOPS efectivos. La capacidad útil es otra comprobación. La retención NetFlow y syslog crece con los eventos por segundo y los días guardados.",
      "Mulai dari penalti tulis RAID dan IOPS efektif. Kapasitas RAID terpakai adalah pemeriksaan lain. Retensi NetFlow dan syslog tumbuh menurut peristiwa per detik dan hari simpan.",
      "Comece pela penalidade de escrita RAID e pelos IOPS efetivos. A capacidade útil é outra checagem. A retenção NetFlow e syslog cresce com eventos por segundo e dias guardados."
    ),
    meta: L(["Write penalty", "IOPS", "RAID capacity", "Retention"], ["写惩罚", "IOPS", "RAID 容量", "保留"], ["Penalización", "IOPS", "Capacidad RAID", "Retención"], ["Penalti tulis", "IOPS", "Kapasitas RAID", "Retensi"], ["Penalidade", "IOPS", "Capacidade RAID", "Retenção"]),
    start: {
      en: (h) => `Enter drive count, per-drive IOPS, read mix and RAID penalty in <a href="${h.tool("server-storage-iops-planner")}">Server Storage IOPS and Throughput Planner</a>. Check usable tebibytes in <a href="${h.tool("raid-storage-capacity-calculator")}">RAID Storage Capacity Calculator</a>. Size flow retention in <a href="${h.tool("netflow-ipfix-storage-calculator")}">NetFlow and IPFIX Storage Calculator</a> and log retention in <a href="${h.tool("syslog-eps-storage-calculator")}">Syslog EPS and Log Retention Calculator</a>. The worked RAID 10 row is in <a href="${h.guide("raid-write-penalty-storage-iops-guide")}">RAID write penalty and storage IOPS</a>.`,
      zh: (h) => `在 <a href="${h.tool("server-storage-iops-planner")}">服务器存储 IOPS 与吞吐规划器</a> 里填入盘数、单盘 IOPS、读比例和 RAID 惩罚。用 <a href="${h.tool("raid-storage-capacity-calculator")}">RAID 存储容量计算器</a> 核对可用太字节。流量保留用 <a href="${h.tool("netflow-ipfix-storage-calculator")}">NetFlow 与 IPFIX 存储计算器</a>，日志保留用 <a href="${h.tool("syslog-eps-storage-calculator")}">Syslog EPS 与日志保留计算器</a>。RAID 10 演算见 <a href="${h.guide("raid-write-penalty-storage-iops-guide")}">RAID 写惩罚与存储 IOPS</a>。`,
      es: (h) => `Introduzca discos, IOPS por disco, mezcla de lectura y penalización RAID en <a href="${h.tool("server-storage-iops-planner")}">Planificador de IOPS y caudal de almacenamiento</a>. Revise los tebibytes útiles en <a href="${h.tool("raid-storage-capacity-calculator")}">Calculadora de capacidad RAID</a>. Dimensione la retención de flujos en <a href="${h.tool("netflow-ipfix-storage-calculator")}">Calculadora de almacenamiento NetFlow e IPFIX</a> y la de logs en <a href="${h.tool("syslog-eps-storage-calculator")}">Calculadora de EPS syslog y retención</a>.`,
      id: (h) => `Masukkan jumlah disk, IOPS per disk, campuran baca, dan penalti RAID di <a href="${h.tool("server-storage-iops-planner")}">Perencana IOPS dan throughput penyimpanan server</a>. Periksa tebibyte terpakai di <a href="${h.tool("raid-storage-capacity-calculator")}">Kalkulator kapasitas penyimpanan RAID</a>. Ukur retensi aliran di <a href="${h.tool("netflow-ipfix-storage-calculator")}">Kalkulator penyimpanan NetFlow dan IPFIX</a> dan retensi log di <a href="${h.tool("syslog-eps-storage-calculator")}">Kalkulator EPS syslog dan retensi log</a>.`,
      "pt-br": (h) => `Informe discos, IOPS por disco, mistura de leitura e penalidade RAID em <a href="${h.tool("server-storage-iops-planner")}">Planejador de IOPS e vazão de armazenamento</a>. Confira os tebibytes úteis em <a href="${h.tool("raid-storage-capacity-calculator")}">Calculadora de capacidade RAID</a>. Dimensione a retenção de fluxos em <a href="${h.tool("netflow-ipfix-storage-calculator")}">Calculadora de armazenamento NetFlow e IPFIX</a> e a de logs em <a href="${h.tool("syslog-eps-storage-calculator")}">Calculadora de EPS syslog e retenção</a>.`
    },
    checks: {
      en: () => `Effective IOPS come from raw drive IOPS, the read/write mix and the RAID write penalty. RAID capacity is usable space after mirrors or parity. NetFlow storage grows with flows per second, record size and retention days. Syslog storage grows with events per second, message size and retention days. An IOPS pass does not prove retention disk is large enough.`,
      zh: () => `有效 IOPS 由原始盘 IOPS、读写比和 RAID 写惩罚算出。RAID 容量是镜像或校验之后的可用空间。NetFlow 存储随每秒流数、记录大小和保留天数增长。Syslog 存储随每秒事件数、消息大小和保留天数增长。IOPS 通过不能证明保留磁盘足够大。`,
      es: () => `Los IOPS efectivos salen de los IOPS brutos, la mezcla lectura/escritura y la penalización RAID. La capacidad RAID es el espacio útil tras espejos o paridad. El almacenamiento NetFlow crece con flujos por segundo, tamaño de registro y días. El syslog crece con eventos por segundo, tamaño de mensaje y días. Un IOPS aprobado no demuestra que el disco de retención baste.`,
      id: () => `IOPS efektif berasal dari IOPS mentah, campuran baca/tulis, dan penalti tulis RAID. Kapasitas RAID adalah ruang terpakai setelah cermin atau paritas. Penyimpanan NetFlow tumbuh menurut aliran per detik, ukuran rekaman, dan hari retensi. Syslog tumbuh menurut peristiwa per detik, ukuran pesan, dan hari retensi. IOPS yang lulus tidak membuktikan disk retensi cukup besar.`,
      "pt-br": () => `Os IOPS efetivos saem dos IOPS brutos, da mistura leitura/escrita e da penalidade RAID. A capacidade RAID é o espaço útil depois de espelhos ou paridade. O armazenamento NetFlow cresce com fluxos por segundo, tamanho de registro e dias. O syslog cresce com eventos por segundo, tamanho de mensagem e dias. Um IOPS aprovado não prova que o disco de retenção basta.`
    },
    sequence: {
      en: ["Write drive count, per-drive IOPS, read mix and RAID level.", "Read effective IOPS after the write penalty.", "Check usable RAID capacity for the same disk set.", "Size NetFlow or IPFIX retention storage.", "Size syslog retention storage for the same retention window."],
      zh: ["写下盘数、单盘 IOPS、读比例和 RAID 级别。", "读取写惩罚之后的有效 IOPS。", "核对同一组磁盘的可用 RAID 容量。", "核算 NetFlow 或 IPFIX 保留存储。", "按同一保留窗口核算 syslog 保留存储。"],
      es: ["Anote discos, IOPS por disco, mezcla de lectura y nivel RAID.", "Lea los IOPS efectivos tras la penalización.", "Revise la capacidad RAID útil del mismo conjunto.", "Dimensione la retención NetFlow o IPFIX.", "Dimensione la retención syslog para la misma ventana."],
      id: ["Tulis jumlah disk, IOPS per disk, campuran baca, dan tingkat RAID.", "Baca IOPS efektif setelah penalti tulis.", "Periksa kapasitas RAID terpakai untuk set disk yang sama.", "Ukur penyimpanan retensi NetFlow atau IPFIX.", "Ukur penyimpanan retensi syslog untuk jendela yang sama."],
      "pt-br": ["Anote discos, IOPS por disco, mistura de leitura e nível RAID.", "Leia os IOPS efetivos depois da penalidade.", "Confira a capacidade RAID útil do mesmo conjunto.", "Dimensione a retenção NetFlow ou IPFIX.", "Dimensione a retenção syslog para a mesma janela."]
    },
    tasks: {
      en: (h) => [
        ["Read effective IOPS", `Use <a href="${h.tool("server-storage-iops-planner")}">Server Storage IOPS and Throughput Planner</a> for the write penalty and mix.`],
        ["Check RAID capacity", `Use <a href="${h.tool("raid-storage-capacity-calculator")}">RAID Storage Capacity Calculator</a> for usable space.`],
        ["Size flow retention", `Use <a href="${h.tool("netflow-ipfix-storage-calculator")}">NetFlow and IPFIX Storage Calculator</a> for collector disk.`],
        ["Size log retention", `Use <a href="${h.tool("syslog-eps-storage-calculator")}">Syslog EPS and Log Retention Calculator</a> for events per second.`]
      ],
      zh: (h) => [
        ["读取有效 IOPS", `用 <a href="${h.tool("server-storage-iops-planner")}">服务器存储 IOPS 与吞吐规划器</a> 看写惩罚和读写比。`],
        ["核对 RAID 容量", `用 <a href="${h.tool("raid-storage-capacity-calculator")}">RAID 存储容量计算器</a> 看可用空间。`],
        ["核算流量保留", `用 <a href="${h.tool("netflow-ipfix-storage-calculator")}">NetFlow 与 IPFIX 存储计算器</a> 看采集磁盘。`],
        ["核算日志保留", `用 <a href="${h.tool("syslog-eps-storage-calculator")}">Syslog EPS 与日志保留计算器</a> 看每秒事件数。`]
      ],
      es: (h) => [
        ["Leer IOPS efectivos", `Use <a href="${h.tool("server-storage-iops-planner")}">Planificador de IOPS y caudal de almacenamiento</a> para la penalización y la mezcla.`],
        ["Revisar capacidad RAID", `Use <a href="${h.tool("raid-storage-capacity-calculator")}">Calculadora de capacidad RAID</a> para el espacio útil.`],
        ["Dimensionar retención de flujos", `Use <a href="${h.tool("netflow-ipfix-storage-calculator")}">Calculadora de almacenamiento NetFlow e IPFIX</a> para el disco del colector.`],
        ["Dimensionar retención de logs", `Use <a href="${h.tool("syslog-eps-storage-calculator")}">Calculadora de EPS syslog y retención</a> para eventos por segundo.`]
      ],
      id: (h) => [
        ["Baca IOPS efektif", `Pakai <a href="${h.tool("server-storage-iops-planner")}">Perencana IOPS dan throughput penyimpanan server</a> untuk penalti dan campuran.`],
        ["Periksa kapasitas RAID", `Pakai <a href="${h.tool("raid-storage-capacity-calculator")}">Kalkulator kapasitas penyimpanan RAID</a> untuk ruang terpakai.`],
        ["Ukur retensi aliran", `Pakai <a href="${h.tool("netflow-ipfix-storage-calculator")}">Kalkulator penyimpanan NetFlow dan IPFIX</a> untuk disk kolektor.`],
        ["Ukur retensi log", `Pakai <a href="${h.tool("syslog-eps-storage-calculator")}">Kalkulator EPS syslog dan retensi log</a> untuk peristiwa per detik.`]
      ],
      "pt-br": (h) => [
        ["Ler IOPS efetivos", `Use <a href="${h.tool("server-storage-iops-planner")}">Planejador de IOPS e vazão de armazenamento</a> para a penalidade e a mistura.`],
        ["Conferir capacidade RAID", `Use <a href="${h.tool("raid-storage-capacity-calculator")}">Calculadora de capacidade RAID</a> para o espaço útil.`],
        ["Dimensionar retenção de fluxos", `Use <a href="${h.tool("netflow-ipfix-storage-calculator")}">Calculadora de armazenamento NetFlow e IPFIX</a> para o disco do coletor.`],
        ["Dimensionar retenção de logs", `Use <a href="${h.tool("syslog-eps-storage-calculator")}">Calculadora de EPS syslog e retenção</a> para eventos por segundo.`]
      ]
    },
    sourcesLead: L(
      "These references define the terms in the calculation. Open the document and compare it with the numbers you enter.",
      "下面的文件说明这些量怎么定义。打开链接，对照你填进计算器的数。",
      "Estas referencias definen los términos del cálculo. Abra el documento y compárelo con los números que introduce.",
      "Rujukan ini menjelaskan istilah dalam perhitungan. Buka dokumen dan bandingkan dengan angka yang Anda masukkan.",
      "Estas referências definem os termos do cálculo. Abra o documento e compare com os números que você informa."
    ),
    sources: [
      ["https://www.snia.org/", "SNIA", L("Storage performance terms used when comparing IOPS and throughput.", "比较 IOPS 和吞吐时使用的存储性能术语。", "Términos de rendimiento de almacenamiento para comparar IOPS y caudal.", "Istilah kinerja penyimpanan untuk membandingkan IOPS dan throughput.", "Termos de desempenho de armazenamento para comparar IOPS e vazão.")],
      ["https://www.rfc-editor.org/rfc/rfc7011", "RFC 7011", L("IPFIX message export used when sizing flow retention.", "核算流量保留时使用的 IPFIX 报文导出。", "Exportación IPFIX usada al dimensionar la retención de flujos.", "Ekspor pesan IPFIX yang dipakai saat mengukur retensi aliran.", "Exportação IPFIX usada ao dimensionar a retenção de fluxos.")]
    ],
    boundary: {
      en: (h) => `Host vCPU, NIC and RAID capacity planning stays on <a href="${h.topic("server-storage-compute-sizing")}">server compute and RAID sizing</a>. Collector polling load stays on <a href="${h.topic("network-monitoring-observability")}">network monitoring and observability</a>. This hub sizes write-penalty IOPS, usable RAID space and retention disk.`,
      zh: (h) => `主机 vCPU、网卡和 RAID 容量规划留在 <a href="${h.topic("server-storage-compute-sizing")}">服务器计算与 RAID 容量</a>。采集轮询负荷留在 <a href="${h.topic("network-monitoring-observability")}">网络监控与可观测性</a>。本专题核算写惩罚后的 IOPS、可用 RAID 空间和保留磁盘。`,
      es: (h) => `La planificación de vCPU, NIC y capacidad RAID queda en <a href="${h.topic("server-storage-compute-sizing")}">cálculo de servidor y RAID</a>. La carga de sondeo queda en <a href="${h.topic("network-monitoring-observability")}">monitorización y observabilidad</a>. Este tema dimensiona IOPS con penalización, espacio RAID útil y disco de retención.`,
      id: (h) => `Perencanaan vCPU, NIC, dan kapasitas RAID tetap di <a href="${h.topic("server-storage-compute-sizing")}">ukuran komputasi server dan RAID</a>. Beban polling kolektor tetap di <a href="${h.topic("network-monitoring-observability")}">pemantauan dan observabilitas jaringan</a>. Topik ini mengukur IOPS setelah penalti, ruang RAID terpakai, dan disk retensi.`,
      "pt-br": (h) => `O planejamento de vCPU, NIC e capacidade RAID fica em <a href="${h.topic("server-storage-compute-sizing")}">dimensionamento de servidor e RAID</a>. A carga de sondagem fica em <a href="${h.topic("network-monitoring-observability")}">monitoramento e observabilidade</a>. Este tópico dimensiona IOPS com penalidade, espaço RAID útil e disco de retenção.`
    },
    faq: {
      en: [["Does a raw IOPS sum prove the RAID set meets the application?", "No. Effective IOPS divide the raw sum by the read share plus the write share times the RAID write penalty."], ["Does an IOPS result size NetFlow or syslog retention?", "No. Retention storage grows with events or flows per second, record size and days kept."]],
      zh: [["原始 IOPS 相加能否证明 RAID 组满足应用？", "不能。有效 IOPS 要用原始合计除以读比例加上写比例乘 RAID 写惩罚。"], ["IOPS 结果能否直接当作 NetFlow 或 syslog 保留容量？", "不能。保留存储随每秒事件或流数、记录大小和保留天数增长。"]],
      es: [["¿La suma de IOPS brutos demuestra que el RAID cumple?", "No. Los IOPS efectivos dividen la suma bruta por la lectura más la escritura por la penalización RAID."], ["¿Un resultado de IOPS dimensiona la retención NetFlow o syslog?", "No. La retención crece con eventos o flujos por segundo, tamaño de registro y días."]],
      id: [["Apakah jumlah IOPS mentah membuktikan set RAID memenuhi aplikasi?", "Tidak. IOPS efektif membagi jumlah mentah dengan porsi baca plus porsi tulis kali penalti RAID."], ["Apakah hasil IOPS mengukur retensi NetFlow atau syslog?", "Tidak. Penyimpanan retensi tumbuh menurut peristiwa atau aliran per detik, ukuran rekaman, dan hari simpan."]],
      "pt-br": [["A soma de IOPS brutos prova que o RAID atende a aplicação?", "Não. Os IOPS efetivos dividem a soma bruta pela leitura mais a escrita vezes a penalidade RAID."], ["Um resultado de IOPS dimensiona a retenção NetFlow ou syslog?", "Não. A retenção cresce com eventos ou fluxos por segundo, tamanho de registro e dias."]]
    },
    directory: {
      after: "server-storage-compute-sizing",
      tag: L("Storage", "存储", "Almacenamiento", "Penyimpanan", "Armazenamento"),
      name: L("RAID IOPS and log retention", "RAID IOPS 与日志保留", "IOPS RAID y retención de logs", "IOPS RAID dan retensi log", "IOPS RAID e retenção de logs"),
      blurb: L("Apply write penalty, then size RAID space and retention disk.", "先计入写惩罚，再核算 RAID 空间和保留磁盘。", "Aplique la penalización y dimensione espacio RAID y disco de retención.", "Terapkan penalti tulis, lalu ukur ruang RAID dan disk retensi.", "Aplique a penalidade e dimensione espaço RAID e disco de retenção.")
    },
    associationTools: [
      { id: "server-storage-iops-planner", anchors: { en: "Apply the RAID write penalty to random IOPS", zh: "把 RAID 写惩罚计入随机 IOPS", es: "Aplique la penalización RAID a los IOPS", id: "Terapkan penalti tulis RAID pada IOPS", "pt-br": "Aplique a penalidade RAID aos IOPS" } },
      { id: "raid-storage-capacity-calculator", anchors: { en: "Check usable RAID space after the IOPS mix", zh: "IOPS 组合之后再核可用 RAID 空间", es: "Revise el espacio RAID útil tras los IOPS", id: "Periksa ruang RAID terpakai setelah IOPS", "pt-br": "Confira o espaço RAID útil depois dos IOPS" } },
      { id: "netflow-ipfix-storage-calculator", anchors: { en: "Size flow retention disk from records per second", zh: "按每秒记录数核算流量保留磁盘", es: "Dimensione el disco de flujos por registros", id: "Ukur disk retensi aliran dari rekaman per detik", "pt-br": "Dimensione o disco de fluxos por registros" } },
      { id: "syslog-eps-storage-calculator", anchors: { en: "Size syslog retention from events per second", zh: "按每秒事件数核算 syslog 保留", es: "Dimensione la retención syslog por eventos", id: "Ukur retensi syslog dari peristiwa per detik", "pt-br": "Dimensione a retenção syslog por eventos" } }
    ],
    associationGuides: [
      { slug: "raid-write-penalty-storage-iops-guide", locales: ["en", "zh"], anchors: { en: "Walk the default RAID 10 IOPS example", zh: "按默认 RAID 10 算例核对有效 IOPS" } },
      { slug: "server-vcpu-and-nic-ports", locales: ["en", "zh", "es", "id", "pt-br"], anchors: { en: "Keep host CPU and NIC ports as a separate check", zh: "主机 CPU 和网卡端口仍单独核对", es: "Mantenga CPU y puertos NIC como otra comprobación", id: "Simpan CPU host dan port NIC sebagai cek terpisah", "pt-br": "Mantenha CPU e portas NIC como outra checagem" } }
    ],
    articleException: "Spanish, Indonesian and Brazilian Portuguese do not yet have the RAID write-penalty guide, so those topic pages keep one published storage article."
  }
];
