"use strict";

const LOCALES = ["en", "zh", "es", "id", "pt-br"];
const copies = {
  en: require("./locale-en"),
  zh: require("./locale-zh"),
  es: require("./locale-es"),
  id: require("./locale-id"),
  "pt-br": require("./locale-pt-br")
};

const ALL = LOCALES;

function anchors(map) {
  return map;
}

function link(kind, route, anchorMap, locales = ALL, role) {
  const item = { kind, route, locales, anchors: anchorMap };
  if (role) item.role = role;
  return item;
}

const META = [
  {
    slug: "gpon-1x32-splitter-20km-optical-budget-case",
    indexGroup: { en: "guides-optical", zh: "guides-optical", es: "guides-es-4", id: "guides-optical", "pt-br": "guides-optical" },
    relatedContent: ["/tools/optical-power-budget/", "/tools/pon-splitter-loss/", "/tools/onu-rx-power/", "/guides/pon-splitter-loss-guide/", "/topics/ftth-xgs-pon-upgrade/"],
    sources: ["https://www.itu.int/rec/T-REC-G.984.2", "https://netengineerlab.com/tools/optical-power-budget/"],
    reciprocalTopics: ["/topics/ftth-xgs-pon-upgrade/"],
    associationLinks: [
      link("tool", "/tools/optical-power-budget/", anchors({ en: "Repeat the 20 km 1:32 power budget", zh: "按二十公里 1:32 复算光功率预算", es: "Repita el presupuesto optico de 20 km y 1:32", id: "Ulangi anggaran daya 20 km 1:32", "pt-br": "Repita o orcamento optico de 20 km e 1:32" })),
      link("tool", "/tools/pon-splitter-loss/", anchors({ en: "Check 1:32 and cascade insertion loss", zh: "核对 1:32 与级联插入损耗", es: "Revise la insercion 1:32 y la cascada", id: "Periksa rugi sisipan 1:32 dan kaskade", "pt-br": "Confira a insercao 1:32 e a cascata" })),
      link("tool", "/tools/onu-rx-power/", anchors({ en: "Compare modeled ONU receive power", zh: "对照模型算出的 ONU 接收功率", es: "Compare la potencia recibida modelada de la ONU", id: "Bandingkan daya terima ONU hasil model", "pt-br": "Compare a potencia recebida modelada da ONU" })),
      link("article", "/guides/pon-splitter-loss-guide/", anchors({ en: "Read ideal split loss against planning insertion", zh: "理想分光损耗和规划插入损耗分开看", es: "Separe la perdida ideal de la insercion de planificacion", id: "Pisahkan rugi belah ideal dari sisipan perencanaan", "pt-br": "Separe a perda ideal da insercao de planejamento" })),
      link("article", "/guides/onu-rx-power-troubleshooting/", anchors({ en: "Keep ONU receive diagnosis on its own checklist", zh: "ONU 接收诊断按单独清单核对", es: "Deje el diagnostico de recepcion ONU en su lista", id: "Biarkan diagnosis terima ONU pada daftarnya", "pt-br": "Deixe o diagnostico de recepcao da ONU na lista propria" })),
      link("topic", "/topics/ftth-xgs-pon-upgrade/", anchors({ en: "FTTH coexistence and upgrade topic", zh: "FTTH 共存与升级专题", es: "Tema de coexistencia y actualizacion FTTH", id: "Topik koeksistensi dan peningkatan FTTH", "pt-br": "Topico de coexistencia e atualizacao FTTH" }), ALL, "return")
    ]
  },
  {
    slug: "dns-ttl-300-3600-14400-migration-case",
    indexGroup: { en: "guides-ip", zh: "guides-ip", es: "guides-es-dns", id: "guides-ip", "pt-br": "guides-ip" },
    relatedContent: ["/tools/dns-ttl-propagation-calculator/", "/guides/dns-ttl-explained/", "/topics/enterprise-dhcp-dns-ipam/"],
    sources: ["https://www.rfc-editor.org/rfc/rfc1035", "https://netengineerlab.com/tools/dns-ttl-propagation-calculator/"],
    reciprocalTopics: ["/topics/enterprise-dhcp-dns-ipam/"],
    exceptions: [
      { rule: "articleMinTools", reason: "Only the DNS TTL propagation calculator covers this cutover timing check." },
      { rule: "articleMinArticles", reason: "Only the DNS TTL explained guide exists for this cutover topic in every locale." }
    ],
    associationLinks: [
      link("tool", "/tools/dns-ttl-propagation-calculator/", anchors({ en: "Repeat the TTL lower-ahead timing", zh: "按提前降低 TTL 的时间复算", es: "Repita el adelanto para bajar el TTL", id: "Ulangi waktu penurunan TTL lebih awal", "pt-br": "Repita o prazo para baixar o TTL" })),
      link("article", "/guides/dns-ttl-explained/", anchors({ en: "Convert TTL seconds before the cutover window", zh: "割接窗口之前先换算 TTL 秒数", es: "Convierta los segundos de TTL antes de la ventana", id: "Ubah detik TTL sebelum jendela cutover", "pt-br": "Converta os segundos de TTL antes da janela" })),
      link("topic", "/topics/enterprise-dhcp-dns-ipam/", anchors({ en: "Enterprise DHCP and DNS topic", zh: "企业 DHCP 与 DNS 专题", es: "Tema de DHCP y DNS empresarial", id: "Topik DHCP dan DNS perusahaan", "pt-br": "Topico de DHCP e DNS empresarial" }), ALL, "return")
    ]
  },
  {
    slug: "5g-nr-n78-100mhz-throughput-coverage-case",
    indexGroup: { en: "guides-wireless", zh: "guides-wireless", es: "guides-wireless", id: "guides-wireless", "pt-br": "guides-wireless" },
    relatedContent: ["/tools/5g-nr-throughput-calculator/", "/tools/5g-nr-link-budget-coverage-calculator/", "/tools/antenna-downtilt-coverage-calculator/", "/topics/5g-wireless-radio-planning/"],
    sources: ["https://www.3gpp.org/ftp/Specs/archive/38_series/38.306/", "https://netengineerlab.com/tools/5g-nr-throughput-calculator/"],
    reciprocalTopics: ["/topics/5g-wireless-radio-planning/"],
    associationLinks: [
      link("tool", "/tools/5g-nr-throughput-calculator/", anchors({ en: "Repeat the 100 MHz peak-rate inputs", zh: "按 100 MHz 默认输入复算峰值", es: "Repita las entradas de pico de 100 MHz", id: "Ulangi masukan laju puncak 100 MHz", "pt-br": "Repita as entradas de pico de 100 MHz" })),
      link("tool", "/tools/5g-nr-link-budget-coverage-calculator/", anchors({ en: "Check the uplink-limited n78 radius", zh: "核对 n78 上行受限小区半径", es: "Revise el radio n78 limitado por el enlace ascendente", id: "Periksa radius n78 yang dibatasi uplink", "pt-br": "Confira o raio n78 limitado pelo uplink" })),
      link("tool", "/tools/antenna-downtilt-coverage-calculator/", anchors({ en: "Verify mechanical and electrical downtilt", zh: "核对机械下倾和电子下倾", es: "Verifique el downtilt mecanico y electrico", id: "Verifikasi downtilt mekanis dan elektris", "pt-br": "Verifique o downtilt mecanico e eletrico" })),
      link("article", "/guides/5g-nr-throughput-calculation-guide/", anchors({ en: "Read the TS 38.306 peak-rate derivation", zh: "阅读 TS 38.306 峰值推导", es: "Lea la derivacion de pico TS 38.306", id: "Baca penurunan laju puncak TS 38.306", "pt-br": "Leia a derivacao de pico TS 38.306" }), ["en", "zh"]),
      link("article", "/guides/wireless-link-budget-fade-margin/", anchors({ en: "Keep fade margin separate from NR peak rate", zh: "衰落余量不要和 NR 峰值混算", es: "Separe el margen de desvanecimiento del pico NR", id: "Pisahkan margin fading dari laju puncak NR", "pt-br": "Separe a margem de desvanecimento do pico NR" })),
      link("article", "/guides/microwave-15km-18ghz-rain-fade-fresnel-case/", anchors({ en: "Compare a licensed hop clearance check", zh: "对照一条许可微波的净空核算", es: "Compare la holgura de un vano con licencia", id: "Bandingkan pemeriksaan clearance hop berlisensi", "pt-br": "Compare a folga de um enlace licenciado" })),
      link("topic", "/topics/5g-wireless-radio-planning/", anchors({ en: "5G NR radio planning topic", zh: "5G NR 无线规划专题", es: "Tema de planificacion radio 5G NR", id: "Topik perencanaan radio 5G NR", "pt-br": "Topico de planejamento de radio 5G NR" }), ALL, "return")
    ]
  },
  {
    slug: "10tb-backup-1gbps-10gbps-transfer-time-case",
    indexGroup: { en: "guides-ip", zh: "guides-ip", es: "guides-es-ip", id: "guides-ip", "pt-br": "guides-ip" },
    relatedContent: ["/tools/bandwidth-calculator/", "/guides/backup-window-bandwidth/", "/guides/bandwidth-transfer-time-guide/", "/topics/throughput-channel-capacity/"],
    sources: ["https://netengineerlab.com/tools/bandwidth-calculator/"],
    reciprocalTopics: [],
    exceptions: [
      { rule: "articleMinTools", reason: "Only the bandwidth calculator covers transfer time and required backup bandwidth." }
    ],
    associationLinks: [
      link("tool", "/tools/bandwidth-calculator/", anchors({ en: "Repeat the 10 TB transfer and 8 hour rate", zh: "复算 10 TB 传输时间和八小时速率", es: "Repita el tiempo de 10 TB y la tasa de 8 horas", id: "Ulangi waktu 10 TB dan laju 8 jam", "pt-br": "Repita o tempo de 10 TB e a taxa de 8 horas" })),
      link("article", "/guides/bandwidth-transfer-time-guide/", anchors({ en: "Read the transfer-time formula before the 10 TB case", zh: "先看传输时间公式再代入 10 TB", es: "Lea la formula de tiempo antes del caso de 10 TB", id: "Baca rumus waktu transfer sebelum kasus 10 TB", "pt-br": "Leia a formula de tempo antes do caso de 10 TB" })),
      link("article", "/guides/backup-window-bandwidth/", anchors({ en: "Compare the opened 50 GB backup-window row", zh: "对照默认加载的 50 GB 备份窗口", es: "Compare la fila abierta de copia de 50 GB", id: "Bandingkan baris jendela cadangan 50 GB yang terbuka", "pt-br": "Compare a linha aberta de backup de 50 GB" })),
      link("topic", "/topics/throughput-channel-capacity/", anchors({ en: "Throughput and channel capacity topic", zh: "吞吐与信道容量专题", es: "Tema de capacidad de canal y throughput", id: "Topik kapasitas kanal dan throughput", "pt-br": "Topico de capacidade de canal e throughput" }), ALL, "return")
    ]
  },
  {
    slug: "server-ddr5-memory-bandwidth-latency-case",
    indexGroup: { en: "guides-host-optical-checks", zh: "guides-host-optical-checks", es: "guides-host-optical-checks", id: "guides-host-optical-checks", "pt-br": "guides-host-optical-checks" },
    relatedContent: ["/tools/memory-bandwidth-calculator/", "/tools/ram-latency-calculator/", "/tools/memory-cost-calculator/", "/topics/memory-planning/"],
    sources: ["https://www.jedec.org/standards-documents/docs/jesd79-5c", "https://netengineerlab.com/tools/memory-bandwidth-calculator/"],
    reciprocalTopics: [],
    exceptions: [
      { rule: "articleMinArticles", locales: ["es", "id", "pt-br"], reason: "Only one host memory guide exists in Spanish, Indonesian and Brazilian Portuguese." }
    ],
    associationLinks: [
      link("tool", "/tools/memory-bandwidth-calculator/", anchors({ en: "Repeat channel count and DDR5 data rate", zh: "按通道数和 DDR5 速率复算带宽", es: "Repita canales y tasa DDR5", id: "Ulangi jumlah kanal dan laju DDR5", "pt-br": "Repita canais e taxa DDR5" })),
      link("tool", "/tools/ram-latency-calculator/", anchors({ en: "Convert CL40 into nanoseconds", zh: "把 CL40 换算成纳秒", es: "Convierta CL40 a nanosegundos", id: "Ubah CL40 menjadi nanodetik", "pt-br": "Converta CL40 em nanossegundos" })),
      link("tool", "/tools/memory-cost-calculator/", anchors({ en: "Compare cost per GB on the same capacity", zh: "按相同容量比较每 GB 成本", es: "Compare el costo por GB con la misma capacidad", id: "Bandingkan biaya per GB pada kapasitas yang sama", "pt-br": "Compare o custo por GB na mesma capacidade" })),
      link("article", "/guides/kubernetes-node-memory-requests-limits-guide/", anchors({ en: "Keep node allocatable memory separate from DRAM peak", zh: "节点可分配内存不要和 DRAM 峰值混算", es: "Separe la memoria asignable del pico DRAM", id: "Pisahkan memori allocatable dari puncak DRAM", "pt-br": "Separe a memoria alocavel do pico de DRAM" }), ["en", "zh"]),
      link("article", "/guides/server-vcpu-and-nic-ports/", anchors({ en: "Size host CPU and NIC ports after memory", zh: "内存核对后再看主机 CPU 和网卡端口", es: "Dimensione CPU y puertos NIC despues de la memoria", id: "Ukur CPU host dan port NIC setelah memori", "pt-br": "Dimensione CPU e portas NIC depois da memoria" })),
      link("topic", "/topics/memory-planning/", anchors({ en: "Server and memory planning topic", zh: "服务器与内存规划专题", es: "Tema de planificacion de memoria", id: "Topik perencanaan memori", "pt-br": "Topico de planejamento de memoria" }), ALL, "return")
    ]
  },
  {
    slug: "firewall-10gbps-ipsec-nat-port-sizing-case",
    indexGroup: { en: "guides-ip", zh: "guides-ip", es: "guides-es-ip", id: "guides-ip", "pt-br": "guides-ip" },
    relatedContent: ["/tools/firewall-throughput-sizing-calculator/", "/tools/cloud-nat-port-capacity-calculator/", "/tools/wan-failover-capacity-planner/", "/topics/edge-firewall-nat-wan-failover/"],
    sources: ["https://www.rfc-editor.org/rfc/rfc4301", "https://netengineerlab.com/tools/firewall-throughput-sizing-calculator/"],
    reciprocalTopics: ["/topics/edge-firewall-nat-wan-failover/"],
    associationLinks: [
      link("tool", "/tools/firewall-throughput-sizing-calculator/", anchors({ en: "Size inspected firewall throughput with headroom", zh: "按检测吞吐和余量估算防火墙", es: "Dimensione el caudal inspeccionado con holgura", id: "Ukur throughput firewall terinspeksi dengan cadangan", "pt-br": "Dimensione a vazao inspecionada com folga" })),
      link("tool", "/tools/cloud-nat-port-capacity-calculator/", anchors({ en: "Check the NAT port pool utilization", zh: "核对 NAT 端口池利用率", es: "Revise la utilizacion del pool de puertos NAT", id: "Periksa utilisasi kolam port NAT", "pt-br": "Confira a utilizacao do pool de portas NAT" })),
      link("tool", "/tools/wan-failover-capacity-planner/", anchors({ en: "Check backup WAN headroom after failover", zh: "核对切换后备份广域网余量", es: "Revise la holgura WAN de respaldo", id: "Periksa cadangan WAN setelah failover", "pt-br": "Confira a folga da WAN de backup" })),
      link("article", "/guides/bandwidth-transfer-time-guide/", anchors({ en: "Keep WAN transfer time separate from firewall Mpps", zh: "广域网传输时间不要和防火墙 Mpps 混算", es: "Separe el tiempo WAN de los Mpps del firewall", id: "Pisahkan waktu transfer WAN dari Mpps firewall", "pt-br": "Separe o tempo da WAN dos Mpps do firewall" })),
      link("article", "/guides/10tb-backup-1gbps-10gbps-transfer-time-case/", anchors({ en: "Compare a 10 TB WAN window on the same rates", zh: "用同样速率对照 10 TB 广域网窗口", es: "Compare una ventana WAN de 10 TB con las mismas tasas", id: "Bandingkan jendela WAN 10 TB pada laju yang sama", "pt-br": "Compare uma janela WAN de 10 TB nas mesmas taxas" })),
      link("topic", "/topics/edge-firewall-nat-wan-failover/", anchors({ en: "Edge firewall and WAN failover topic", zh: "边缘防火墙与广域网切换专题", es: "Tema de firewall de borde y failover WAN", id: "Topik firewall tepi dan failover WAN", "pt-br": "Topico de firewall de borda e failover WAN" }), ALL, "return")
    ]
  },
  {
    slug: "office-vlan-slash24-dhcp-scope-capacity-case",
    indexGroup: { en: "guides-ip", zh: "guides-ip", es: "guides-es-ip", id: "guides-ip", "pt-br": "guides-ip" },
    relatedContent: ["/tools/subnet-calculator/", "/tools/vlan-ip-capacity-planner/", "/tools/dhcp-scope-capacity-calculator/", "/guides/subnet-calculator-guide/", "/topics/ip-subnet-planning/"],
    sources: ["https://www.rfc-editor.org/rfc/rfc4632", "https://netengineerlab.com/tools/subnet-calculator/"],
    reciprocalTopics: [],
    associationLinks: [
      link("tool", "/tools/subnet-calculator/", anchors({ en: "Split the office prefix with VLSM", zh: "用 VLSM 划分办公地址块", es: "Divida el prefijo de oficina con VLSM", id: "Pecah prefiks kantor dengan VLSM", "pt-br": "Divida o prefixo do escritorio com VLSM" })),
      link("tool", "/tools/vlan-ip-capacity-planner/", anchors({ en: "Count VLAN hosts after the prefix split", zh: "地址划分后再统计 VLAN 主机数", es: "Cuente hosts VLAN despues del reparto", id: "Hitung host VLAN setelah pemecahan prefiks", "pt-br": "Conte hosts de VLAN depois da divisao" })),
      link("tool", "/tools/dhcp-scope-capacity-calculator/", anchors({ en: "Check DHCP pool utilization and lease load", zh: "核对 DHCP 地址池利用率和租约负荷", es: "Revise la utilizacion del pool DHCP", id: "Periksa utilisasi kolam DHCP dan beban lease", "pt-br": "Confira a utilizacao do pool DHCP" })),
      link("article", "/guides/subnet-calculator-guide/", anchors({ en: "Read CIDR usable-host counting first", zh: "先看 CIDR 可用主机数怎么算", es: "Lea primero el conteo de hosts utiles CIDR", id: "Baca dulu hitungan host usable CIDR", "pt-br": "Leia primeiro a contagem de hosts uteis CIDR" })),
      link("article", "/guides/vlan-ip-segmentation/", anchors({ en: "Compare VLAN utilization bands on a smaller row", zh: "用较小的 VLAN 行对照利用率分档", es: "Compare las bandas de utilizacion VLAN", id: "Bandingkan pita utilisasi VLAN", "pt-br": "Compare as faixas de utilizacao de VLAN" })),
      link("topic", "/topics/ip-subnet-planning/", anchors({ en: "IP and subnet planning topic", zh: "IP 与子网规划专题", es: "Tema de planificacion IP y subred", id: "Topik perencanaan IP dan subnet", "pt-br": "Topico de planejamento de IP e sub-rede" }), ALL, "return")
    ]
  },
  {
    slug: "poe-plus-24-ap-camera-switch-budget-case",
    indexGroup: { en: "guides-ip", zh: "guides-ip", es: "guides-es-3", id: "guides-ip", "pt-br": "guides-ip" },
    relatedContent: ["/tools/poe-power-budget-calculator/", "/tools/ip-camera-network-planner/", "/guides/poe-switch-budget-16-versus-24-cameras/", "/topics/ip-camera-network-bandwidth-poe/"],
    sources: ["https://standards.ieee.org/ieee/802.3at/4055/", "https://netengineerlab.com/tools/poe-power-budget-calculator/"],
    reciprocalTopics: [],
    associationLinks: [
      link("tool", "/tools/poe-power-budget-calculator/", anchors({ en: "Repeat the 24 access-point watt budget", zh: "复算 24 台接入点的功率预算", es: "Repita el presupuesto de 24 puntos de acceso", id: "Ulangi anggaran watt 24 titik akses", "pt-br": "Repita o orcamento de 24 pontos de acesso" })),
      link("tool", "/tools/ip-camera-network-planner/", anchors({ en: "Size camera bitrate and retention storage", zh: "估算摄像机码率和保存存储", es: "Dimensione bitrate y almacenamiento de camaras", id: "Ukur bitrate kamera dan penyimpanan retensi", "pt-br": "Dimensione bitrate e armazenamento das cameras" })),
      link("article", "/guides/ip-camera-network-bandwidth-poe/", anchors({ en: "Read camera throughput separately from watts", zh: "摄像机吞吐和功率分开核算", es: "Separe el caudal de camaras de los vatios", id: "Pisahkan throughput kamera dari watt", "pt-br": "Separe a vazao das cameras dos watts" })),
      link("article", "/guides/poe-switch-budget-16-versus-24-cameras/", anchors({ en: "Compare the 370 W camera budget case", zh: "对照 370 W 摄像机预算案例", es: "Compare el caso de presupuesto de 370 W", id: "Bandingkan kasus anggaran 370 W", "pt-br": "Compare o caso de orcamento de 370 W" })),
      link("article", "/guides/poe-voltage-after-90m/", anchors({ en: "Check far-end voltage on a 90 m run", zh: "核对 90 米末端电压", es: "Revise la tension lejana en 90 m", id: "Periksa tegangan ujung pada jalur 90 m", "pt-br": "Confira a tensao na ponta em 90 m" })),
      link("topic", "/topics/ip-camera-network-bandwidth-poe/", anchors({ en: "Camera bandwidth and PoE topic", zh: "摄像机带宽与 PoE 专题", es: "Tema de ancho de camaras y PoE", id: "Topik bandwidth kamera dan PoE", "pt-br": "Topico de largura de cameras e PoE" }), ALL, "return")
    ]
  },
  {
    slug: "microwave-15km-18ghz-rain-fade-fresnel-case",
    indexGroup: { en: "guides-wireless", zh: "guides-wireless", es: "guides-wireless", id: "guides-wireless", "pt-br": "guides-wireless" },
    relatedContent: ["/tools/rf-fresnel-zone-fspl-calculator/", "/tools/microwave-rain-fade-availability-calculator/", "/guides/wireless-link-budget-fade-margin/", "/topics/microwave-point-to-point-links/"],
    sources: ["https://www.itu.int/rec/R-REC-P.838", "https://netengineerlab.com/tools/microwave-rain-fade-availability-calculator/"],
    reciprocalTopics: ["/topics/microwave-point-to-point-links/"],
    associationLinks: [
      link("tool", "/tools/rf-fresnel-zone-fspl-calculator/", anchors({ en: "Repeat FSPL and 60 percent Fresnel clearance", zh: "复算自由空间损耗和百分之六十菲涅尔净空", es: "Repita FSPL y la holgura Fresnel del 60 por ciento", id: "Ulangi FSPL dan clearance Fresnel 60 persen", "pt-br": "Repita FSPL e a folga de Fresnel de 60 por cento" })),
      link("tool", "/tools/microwave-rain-fade-availability-calculator/", anchors({ en: "Check rain fade margin and annual availability", zh: "核对雨衰余量和年可用度", es: "Revise el margen de lluvia y la disponibilidad anual", id: "Periksa margin hujan dan ketersediaan tahunan", "pt-br": "Confira a margem de chuva e a disponibilidade anual" })),
      link("article", "/guides/rf-fresnel-zone-clearance-fspl-guide/", anchors({ en: "Read the opened 5 GHz Fresnel default", zh: "阅读默认加载的 5 GHz 菲涅尔算例", es: "Lea el valor Fresnel abierto de 5 GHz", id: "Baca default Fresnel 5 GHz yang terbuka", "pt-br": "Leia o padrao Fresnel aberto de 5 GHz" }), ["en", "zh"]),
      link("article", "/guides/wireless-link-budget-fade-margin/", anchors({ en: "Compare fade margin on the opened RF hop", zh: "对照默认射频跳距的衰落余量", es: "Compare el margen de desvanecimiento del vano abierto", id: "Bandingkan margin fading pada hop RF yang terbuka", "pt-br": "Compare a margem de desvanecimento do enlace aberto" })),
      link("article", "/guides/5g-nr-n78-100mhz-throughput-coverage-case/", anchors({ en: "Keep n78 cell radius separate from the microwave hop", zh: "n78 小区半径不要和微波跳距混算", es: "Separe el radio n78 del vano de microondas", id: "Pisahkan radius sel n78 dari hop microwave", "pt-br": "Separe o raio n78 do enlace de micro-ondas" })),
      link("topic", "/topics/microwave-point-to-point-links/", anchors({ en: "Microwave point-to-point topic", zh: "微波点对点专题", es: "Tema de microondas punto a punto", id: "Topik microwave titik ke titik", "pt-br": "Topico de micro-ondas ponto a ponto" }), ALL, "return")
    ]
  },
  {
    slug: "siem-500-devices-syslog-netflow-storage-case",
    indexGroup: { en: "guides-host-optical-checks", zh: "guides-host-optical-checks", es: "guides-host-optical-checks", id: "guides-host-optical-checks", "pt-br": "guides-host-optical-checks" },
    relatedContent: ["/tools/syslog-eps-storage-calculator/", "/tools/netflow-ipfix-storage-calculator/", "/tools/snmp-polling-capacity-calculator/", "/topics/storage-iops-raid-performance/"],
    sources: ["https://www.rfc-editor.org/rfc/rfc5424", "https://www.rfc-editor.org/rfc/rfc7011", "https://netengineerlab.com/tools/syslog-eps-storage-calculator/"],
    reciprocalTopics: ["/topics/storage-iops-raid-performance/"],
    exceptions: [
      { rule: "articleMinArticles", locales: ["es", "id", "pt-br"], reason: "No dedicated syslog or NetFlow guide exists yet in Spanish, Indonesian or Brazilian Portuguese." }
    ],
    associationLinks: [
      link("tool", "/tools/syslog-eps-storage-calculator/", anchors({ en: "Repeat syslog EPS and 90-day retention", zh: "复算 Syslog EPS 和九十天保留", es: "Repita EPS de syslog y retencion de 90 dias", id: "Ulangi EPS syslog dan retensi 90 hari", "pt-br": "Repita EPS de syslog e retencao de 90 dias" })),
      link("tool", "/tools/netflow-ipfix-storage-calculator/", anchors({ en: "Size 90-day NetFlow and IPFIX storage", zh: "估算九十天 NetFlow 与 IPFIX 存储", es: "Dimensione el almacenamiento NetFlow de 90 dias", id: "Ukur penyimpanan NetFlow 90 hari", "pt-br": "Dimensione o armazenamento NetFlow de 90 dias" })),
      link("tool", "/tools/snmp-polling-capacity-calculator/", anchors({ en: "Check SNMP poll rate for 500 devices", zh: "核对五百台设备的 SNMP 轮询速率", es: "Revise la tasa SNMP de 500 equipos", id: "Periksa laju polling SNMP 500 perangkat", "pt-br": "Confira a taxa SNMP de 500 equipamentos" })),
      link("article", "/guides/raid-write-penalty-storage-iops-guide/", anchors({ en: "Keep RAID write penalty separate from log retention", zh: "RAID 写惩罚不要和日志保留混算", es: "Separe la penalizacion RAID de la retencion", id: "Pisahkan penalti tulis RAID dari retensi log", "pt-br": "Separe a penalidade RAID da retencao de log" }), ["en", "zh"]),
      link("article", "/guides/10tb-backup-1gbps-10gbps-transfer-time-case/", anchors({ en: "Compare retention volume with a WAN copy window", zh: "用广域网拷贝窗口对照保留容量", es: "Compare el volumen retenido con una ventana WAN", id: "Bandingkan volume retensi dengan jendela salin WAN", "pt-br": "Compare o volume retido com uma janela WAN" })),
      link("topic", "/topics/network-monitoring-observability/", anchors({ en: "Network monitoring topic", zh: "网络监控专题", es: "Tema de monitoreo de red", id: "Topik pemantauan jaringan", "pt-br": "Topico de monitoramento de rede" }), ["en", "zh", "id", "pt-br"], "return"),
      link("topic", "/topics/storage-iops-raid-performance/", anchors({ en: "Storage retention sizing topic", zh: "存储保留容量专题", es: "Tema de retencion de almacenamiento", id: "Topik retensi penyimpanan", "pt-br": "Topico de retencao de armazenamento" }), ["es"], "return")
    ]
  }
];

module.exports = META.map((meta) => {
  const guide = { ...meta };
  for (const locale of LOCALES) {
    const copy = copies[locale][meta.slug];
    if (!copy) throw new Error(`missing ${locale} copy for ${meta.slug}`);
    guide[locale] = copy;
  }
  return guide;
});
