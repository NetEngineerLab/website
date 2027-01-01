"use strict";

function L(en, zh, es, id, pt) {
  return { en, zh, es, id, "pt-br": pt };
}

module.exports = [
  {
    slug: "poe-power-cabling",
    publishedAt: "2026-12-29",
    relatedTopics: ["ip-camera-network-bandwidth-poe", "data-center-power-ups"],
    tools: [
      "ieee8023-poe-class-power-calculator",
      "poe-power-budget-calculator",
      "poe-voltage-drop-calculator",
      "tia568-copper-channel-loss-calculator",
      "pathway-fill-calculator"
    ],
    existingReturns: [
      "poe-power-budget-calculator",
      "poe-voltage-drop-calculator",
      "pathway-fill-calculator"
    ],
    title: L(
      "PoE Power and Cabling | class watts, budget, drop | NetEngineerLab",
      "PoE 供电与布线｜分级功率、预算、压降 | NetEngineerLab",
      "Alimentación y cableado PoE | vatios, presupuesto, caída | NetEngineerLab",
      "Daya dan pengkabelan PoE | watt kelas, anggaran, drop | NetEngineerLab",
      "Alimentação e cabeamento PoE | watts, orçamento, queda | NetEngineerLab"
    ),
    description: L(
      "Read the IEEE 802.3 class watts, then the switch budget, the cable voltage drop, and the copper channel loss.",
      "先读 IEEE 802.3 分级功率，再核对交换机预算、电缆压降和铜缆信道损耗。",
      "Lea los vatios de clase IEEE 802.3, después el presupuesto del switch, la caída del cable y la pérdida del canal de cobre.",
      "Baca watt kelas IEEE 802.3, lalu anggaran switch, drop tegangan kabel, dan rugi kanal tembaga.",
      "Leia os watts de classe IEEE 802.3, depois o orçamento do switch, a queda no cabo e a perda do canal de cobre."
    ),
    h1: L("PoE Power and Cabling", "PoE 供电与布线", "Alimentación y cableado PoE", "Daya dan pengkabelan PoE", "Alimentação e cabeamento PoE"),
    eyebrow: L("POE", "POE", "POE", "POE", "POE"),
    lead: L(
      "Start with the PD class watts, then check the switch budget, the voltage at the end of the cable, and the copper channel loss. Camera bitrate stays on the camera topic.",
      "先看受电分级功率，再核对交换机预算、电缆末端电压和铜缆信道损耗。摄像机码率留在摄像机专题。",
      "Empiece por los vatios de la clase PD, después revise el presupuesto del switch, la tensión al final del cable y la pérdida del canal de cobre. La tasa de la cámara queda en el tema de cámaras.",
      "Mulai dari watt kelas PD, lalu periksa anggaran switch, tegangan di ujung kabel, dan rugi kanal tembaga. Bitrate kamera tetap di topik kamera.",
      "Comece pelos watts da classe do PD, depois confira o orçamento do switch, a tensão no fim do cabo e a perda do canal de cobre. A taxa da câmera fica no tópico de câmeras."
    ),
    meta: L(["Class", "Budget", "Drop", "Channel"], ["分级", "预算", "压降", "信道"], ["Clase", "Presupuesto", "Caída", "Canal"], ["Kelas", "Anggaran", "Drop", "Kanal"], ["Classe", "Orçamento", "Queda", "Canal"]),
    start: L(
      "To turn a PD class into watts and pair current, open the IEEE 802.3 PoE class power calculator. Then add those watts in the PoE power budget calculator. For a long run, open the PoE voltage drop calculator. For the copper channel itself, scale the TIA-568 insertion-loss limit. Pathway fill is a tray check, not a watt check.",
      "要把受电分级换成功率和线对电流，打开 IEEE 802.3 PoE 分级功率计算器。再把这些功率加进 PoE 功率预算计算器。长距离线路打开 PoE 压降计算器。铜缆信道本身用 TIA-568 插入损耗限值缩放。桥架填充是桥架核对，不是功率核对。",
      "Para convertir una clase PD en vatios y corriente de par, abra la calculadora de potencia de clase PoE IEEE 802.3. Después sume esos vatios en la calculadora de presupuesto PoE. Para un tendido largo, abra la calculadora de caída de tensión PoE. Para el canal de cobre, escale el límite de pérdida TIA-568. El llenado de la canalización es una comprobación de bandeja, no de vatios.",
      "Untuk mengubah kelas PD menjadi watt dan arus pasangan, buka kalkulator daya kelas PoE IEEE 802.3. Lalu jumlahkan watt itu di kalkulator anggaran daya PoE. Untuk rute panjang, buka kalkulator drop tegangan PoE. Untuk kanal tembaga, skala batas rugi sisipan TIA-568. Isi jalur adalah pemeriksaan baki, bukan pemeriksaan watt.",
      "Para converter uma classe de PD em watts e corrente de par, abra a calculadora de potência de classe PoE IEEE 802.3. Depois some esses watts na calculadora de orçamento PoE. Para um percurso longo, abra a calculadora de queda de tensão PoE. Para o canal de cobre, escale o limite de perda TIA-568. O preenchimento da via é uma checagem de bandeja, não de watts."
    ),
    checks: L(
      "Class 4 at 50 V is 25.5 W at the PD and 30 W at the PSE. The switch budget adds the powered devices and the reserve. Voltage drop uses length, gauge, and current. Channel loss scales the 100 MHz TIA-568 limit by length and frequency. A pass on one check does not prove the others.",
      "50 V 下的 4 级是受电 25.5 W、供电 30 W。交换机预算把受电设备和预留加在一起。压降用长度、线径和电流。信道损耗按长度和频率缩放 100 MHz 的 TIA-568 限值。一项通过不能证明其余各项也通过。",
      "La clase 4 a 50 V son 25,5 W en el PD y 30 W en el PSE. El presupuesto del switch suma los dispositivos alimentados y la reserva. La caída usa longitud, calibre y corriente. La pérdida de canal escala el límite TIA-568 a 100 MHz por longitud y frecuencia. Un aprobado en una comprobación no demuestra las demás.",
      "Kelas 4 pada 50 V adalah 25,5 W di PD dan 30 W di PSE. Anggaran switch menjumlahkan perangkat berdaya dan cadangan. Drop tegangan memakai panjang, ukuran kawat, dan arus. Rugi kanal menskalakan batas TIA-568 100 MHz menurut panjang dan frekuensi. Lulus satu pemeriksaan tidak membuktikan yang lain.",
      "A classe 4 a 50 V são 25,5 W no PD e 30 W no PSE. O orçamento do switch soma os dispositivos alimentados e a reserva. A queda usa comprimento, bitola e corrente. A perda do canal escala o limite TIA-568 a 100 MHz por comprimento e frequência. Uma aprovação numa checagem não prova as outras."
    ),
    sequence: {
      en: ["Write the PD class, the cable length, and which numbers are measured or assumed.", "Read class watts and pair current.", "Add the powered devices into the switch budget.", "Check voltage at the far end of the cable.", "Scale the copper channel insertion-loss limit, then check pathway fill."],
      zh: ["写下受电分级、电缆长度，以及哪些数字是实测或假设。", "读取分级功率和线对电流。", "把受电设备加进交换机预算。", "核对电缆远端电压。", "缩放铜缆信道插入损耗限值，再核对桥架填充。"],
      es: ["Anote la clase PD, la longitud del cable y qué números son medidos o supuestos.", "Lea los vatios de clase y la corriente de par.", "Sume los dispositivos alimentados en el presupuesto del switch.", "Compruebe la tensión en el extremo lejano del cable.", "Escale el límite de pérdida del canal de cobre y revise el llenado de la canalización."],
      id: ["Tulis kelas PD, panjang kabel, dan angka mana yang diukur atau diasumsikan.", "Baca watt kelas dan arus pasangan.", "Jumlahkan perangkat berdaya ke anggaran switch.", "Periksa tegangan di ujung jauh kabel.", "Skala batas rugi sisipan kanal tembaga, lalu periksa isi jalur."],
      "pt-br": ["Anote a classe do PD, o comprimento do cabo e quais números são medidos ou assumidos.", "Leia os watts da classe e a corrente do par.", "Some os dispositivos alimentados no orçamento do switch.", "Confira a tensão na ponta distante do cabo.", "Escale o limite de perda do canal de cobre e confira o preenchimento da via."]
    },
    tasks: {
      en: [
        ["Read the class watts", "Use the IEEE 802.3 PoE class power calculator for PD watts, PSE watts, and pair current."],
        ["Size the switch budget", "Use the PoE power budget calculator after the class watts are known."],
        ["Check the far-end voltage", "Use the PoE voltage drop calculator for length, gauge, and current."],
        ["Check the copper channel", "Use the TIA-568 copper channel loss calculator, then the pathway fill calculator."]
      ],
      zh: [
        ["读取分级功率", "用 IEEE 802.3 PoE 分级功率计算器查看受电功率、供电功率和线对电流。"],
        ["估算交换机预算", "知道分级功率后，使用 PoE 功率预算计算器。"],
        ["核对远端电压", "用 PoE 压降计算器按长度、线径和电流核对。"],
        ["核对铜缆信道", "先用 TIA-568 铜缆信道损耗计算器，再用桥架填充计算器。"]
      ],
      es: [
        ["Leer los vatios de clase", "Use la calculadora de potencia de clase PoE IEEE 802.3 para los vatios del PD, del PSE y la corriente de par."],
        ["Dimensionar el presupuesto del switch", "Use la calculadora de presupuesto PoE cuando conozca los vatios de clase."],
        ["Comprobar la tensión lejana", "Use la calculadora de caída de tensión PoE con longitud, calibre y corriente."],
        ["Comprobar el canal de cobre", "Use la calculadora de pérdida de canal TIA-568 y después la de llenado de canalización."]
      ],
      id: [
        ["Baca watt kelas", "Pakai kalkulator daya kelas PoE IEEE 802.3 untuk watt PD, watt PSE, dan arus pasangan."],
        ["Ukur anggaran switch", "Pakai kalkulator anggaran daya PoE setelah watt kelas diketahui."],
        ["Periksa tegangan ujung jauh", "Pakai kalkulator drop tegangan PoE untuk panjang, ukuran kawat, dan arus."],
        ["Periksa kanal tembaga", "Pakai kalkulator rugi kanal tembaga TIA-568, lalu kalkulator isi jalur."]
      ],
      "pt-br": [
        ["Ler os watts da classe", "Use a calculadora de potência de classe PoE IEEE 802.3 para os watts do PD, do PSE e a corrente do par."],
        ["Dimensionar o orçamento do switch", "Use a calculadora de orçamento PoE depois de conhecer os watts da classe."],
        ["Conferir a tensão na ponta", "Use a calculadora de queda de tensão PoE com comprimento, bitola e corrente."],
        ["Conferir o canal de cobre", "Use a calculadora de perda de canal TIA-568 e depois a de preenchimento da via."]
      ]
    },
    boundary: L(
      "Camera bitrate and NVR storage stay on the IP camera topic. Data center UPS minutes stay on the data center power topic. This hub sizes PoE class watts, switch budget, cable drop, and copper channel loss.",
      "摄像机码率和 NVR 存储留在 IP 摄像机专题。数据中心 UPS 分钟数留在数据中心电源专题。本专题估算 PoE 分级功率、交换机预算、电缆压降和铜缆信道损耗。",
      "La tasa de la cámara y el almacenamiento NVR quedan en el tema de cámaras IP. Los minutos de SAI del centro de datos quedan en el tema de alimentación. Este tema dimensiona vatios de clase PoE, presupuesto del switch, caída del cable y pérdida del canal de cobre.",
      "Bitrate kamera dan penyimpanan NVR tetap di topik kamera IP. Menit UPS pusat data tetap di topik daya pusat data. Hub ini mengukur watt kelas PoE, anggaran switch, drop kabel, dan rugi kanal tembaga.",
      "A taxa da câmera e o armazenamento do NVR ficam no tópico de câmeras IP. Os minutos de UPS do data center ficam no tópico de energia. Este hub dimensiona watts de classe PoE, orçamento do switch, queda no cabo e perda do canal de cobre."
    ),
    faq: {
      en: [["Does a class watt figure size the switch budget?", "No. Class watts are the PD and PSE limits. The switch budget adds every powered device and the reserve."], ["Does a passing channel loss prove the far-end voltage?", "No. Insertion loss is a copper channel check. Voltage drop is a separate cable check."]],
      zh: [["分级功率能否直接当作交换机预算？", "不能。分级功率是受电端和供电端限值。交换机预算要把每台受电设备和预留加在一起。"], ["信道损耗通过能否证明远端电压合格？", "不能。插入损耗是铜缆信道核对。压降是另一项电缆核对。"]],
      es: [["¿Los vatios de clase dimensionan el presupuesto del switch?", "No. Los vatios de clase son los límites del PD y del PSE. El presupuesto del switch suma cada dispositivo alimentado y la reserva."], ["¿Una pérdida de canal aprobada demuestra la tensión lejana?", "No. La pérdida de inserción es una comprobación del canal de cobre. La caída de tensión es otra comprobación del cable."]],
      id: [["Apakah watt kelas sudah mengukur anggaran switch?", "Tidak. Watt kelas adalah batas PD dan PSE. Anggaran switch menjumlahkan setiap perangkat berdaya dan cadangan."], ["Apakah rugi kanal yang lulus membuktikan tegangan ujung jauh?", "Tidak. Rugi sisipan adalah pemeriksaan kanal tembaga. Drop tegangan adalah pemeriksaan kabel yang terpisah."]],
      "pt-br": [["Os watts da classe dimensionam o orçamento do switch?", "Não. Os watts da classe são os limites do PD e do PSE. O orçamento do switch soma cada dispositivo alimentado e a reserva."], ["Uma perda de canal aprovada prova a tensão na ponta?", "Não. A perda de inserção é uma checagem do canal de cobre. A queda de tensão é outra checagem do cabo."]]
    },
    sources: [
      ["https://standards.ieee.org/ieee/802.3/10422/", "IEEE 802.3"],
      ["https://tiaonline.org/what-we-do/standards/", "TIA standards"]
    ],
    directory: {
      tag: L("PoE", "PoE", "PoE", "PoE", "PoE"),
      name: L("PoE power and cabling", "PoE 供电与布线", "Alimentación y cableado PoE", "Daya dan pengkabelan PoE", "Alimentação e cabeamento PoE"),
      blurb: L("Class watts, switch budget, cable drop and copper channel loss.", "分级功率、交换机预算、电缆压降和铜缆信道损耗。", "Vatios de clase, presupuesto del switch, caída del cable y pérdida del canal.", "Watt kelas, anggaran switch, drop kabel, dan rugi kanal tembaga.", "Watts de classe, orçamento do switch, queda no cabo e perda do canal.")
    }
  },
  {
    slug: "data-center-fabric-capacity",
    publishedAt: "2026-12-29",
    relatedTopics: ["switch-oversubscription", "ai-gpu-networking"],
    tools: [
      "clos-leaf-spine-radix-calculator",
      "data-center-network-convergence-fabric-capacity-planner",
      "switch-uplink-oversubscription-calculator",
      "ieee8023-pcs-lane-rate-calculator"
    ],
    existingReturns: [
      "data-center-network-convergence-fabric-capacity-planner",
      "switch-uplink-oversubscription-calculator"
    ],
    title: L(
      "Data Center Fabric Capacity | Clos radix, oversubscription | NetEngineerLab",
      "数据中心 Fabric 容量｜Clos 基数、超订比 | NetEngineerLab",
      "Capacidad del fabric | radix Clos, sobresuscripción | NetEngineerLab",
      "Kapasitas fabric pusat data | radix Clos, oversubscription | NetEngineerLab",
      "Capacidade do fabric | radix Clos, sobressubscrição | NetEngineerLab"
    ),
    description: L(
      "Size a folded Clos from leaf and spine ports, then check fabric utilization and switch uplink oversubscription.",
      "根据叶脊端口估算折叠 Clos，再核对 Fabric 利用率和交换机上联超订比。",
      "Dimensione un Clos plegado a partir de los puertos de hoja y espina, y revise la utilización del fabric y la sobresuscripción del uplink.",
      "Ukur Clos terlipat dari port leaf dan spine, lalu periksa utilisasi fabric dan oversubscription uplink switch.",
      "Dimensione um Clos dobrado a partir das portas de folha e espinha e confira a utilização do fabric e a sobressubscrição do uplink."
    ),
    h1: L("Data Center Fabric Capacity", "数据中心 Fabric 容量", "Capacidad del fabric del centro de datos", "Kapasitas fabric pusat data", "Capacidade do fabric do data center"),
    eyebrow: L("FABRIC", "FABRIC", "FABRIC", "FABRIC", "FABRIC"),
    lead: L(
      "Count leaf and spine ports first, then check whether the fabric is oversubscribed in use. GPU NIC line rate stays on the AI networking topic.",
      "先统计叶脊端口，再核对 Fabric 在用时是否超订。GPU 网卡线速留在 AI 网络专题。",
      "Cuente primero los puertos de hoja y espina, y después revise si el fabric está sobresuscrito en uso. La tasa de NIC de GPU queda en el tema de redes de IA.",
      "Hitung dulu port leaf dan spine, lalu periksa apakah fabric oversubscribe saat dipakai. Laju NIC GPU tetap di topik jaringan AI.",
      "Conte primeiro as portas de folha e espinha e depois confira se o fabric está sobressubscrito em uso. A taxa da NIC de GPU fica no tópico de redes de IA."
    ),
    meta: L(["Clos", "Radix", "Oversubscription", "Lanes"], ["Clos", "基数", "超订", "通道"], ["Clos", "Radix", "Sobresuscripción", "Carriles"], ["Clos", "Radix", "Oversubscription", "Jalur"], ["Clos", "Radix", "Sobressubscrição", "Vias"]),
    start: L(
      "To count host ports, fabric links, and the required spine radix, open the Clos leaf-spine radix calculator. Then open the data center fabric capacity planner for live utilization. A single switch uplink ratio is a different check. PCS lane rate tells you how an aggregate Ethernet rate is striped.",
      "要统计主机口、Fabric 链路和所需脊基数，打开 Clos 叶脊基数计算器。再用数据中心 Fabric 容量规划器核对在线利用率。单台交换机上联比是另一项核对。PCS 通道速率说明聚合以太网速率如何条带化。",
      "Para contar puertos de host, enlaces de fabric y el radix de espina requerido, abra la calculadora de radix hoja-espina Clos. Después abra el planificador de capacidad del fabric para la utilización en vivo. La relación de uplink de un solo switch es otra comprobación. La velocidad de carril PCS indica cómo se reparte una tasa Ethernet agregada.",
      "Untuk menghitung port host, tautan fabric, dan radix spine yang dibutuhkan, buka kalkulator radix leaf-spine Clos. Lalu buka perencana kapasitas fabric pusat data untuk utilisasi langsung. Rasio uplink satu switch adalah pemeriksaan lain. Laju jalur PCS menunjukkan bagaimana laju Ethernet agregat dibagi.",
      "Para contar portas de host, enlaces do fabric e o radix de espinha necessário, abra a calculadora de radix folha-espinha Clos. Depois abra o planejador de capacidade do fabric para a utilização ao vivo. A razão de uplink de um único switch é outra checagem. A taxa de via PCS mostra como uma taxa Ethernet agregada é repartida."
    ),
    checks: L(
      "Eight leaves with 48 downlinks and 8 uplinks give 6:1 oversubscription and 384 host ports. Eight spines need a radix of 8. A fit result only checks port counts. Live utilization and a single-switch uplink ratio stay on their own calculators.",
      "8 台叶交换机、每台 48 个下行和 8 个上行，超订比是 6:1，主机口 384 个。8 台脊交换机需要基数 8。装得下只核对端口数量。在线利用率和单台交换机上联比留在各自的计算器。",
      "Ocho hojas con 48 bajadas y 8 subidas dan una sobresuscripción 6:1 y 384 puertos de host. Ocho espinas necesitan un radix de 8. Un ajuste solo revisa recuentos de puertos. La utilización en vivo y la relación de uplink de un switch quedan en sus propias calculadoras.",
      "Delapan leaf dengan 48 downlink dan 8 uplink memberi oversubscription 6:1 dan 384 port host. Delapan spine butuh radix 8. Hasil muat hanya memeriksa jumlah port. Utilisasi langsung dan rasio uplink satu switch tetap di kalkulator masing-masing.",
      "Oito folhas com 48 downlinks e 8 uplinks dão sobressubscrição 6:1 e 384 portas de host. Oito espinhas precisam de radix 8. Um ajuste só confere contagens de portas. A utilização ao vivo e a razão de uplink de um switch ficam nas suas próprias calculadoras."
    ),
    sequence: {
      en: ["Write the leaf downlink and uplink counts, and the spine radix.", "Count host ports, fabric links, and required spine radix.", "Check whether the entered spine radix fits.", "Open the fabric capacity planner for utilization.", "Keep a single-switch uplink ratio on the switch oversubscription calculator."],
      zh: ["写下叶下行、上行和脊基数。", "统计主机口、Fabric 链路和所需脊基数。", "核对输入的脊基数是否装得下。", "打开 Fabric 容量规划器核对利用率。", "单台交换机上联比留在交换机超订比计算器。"],
      es: ["Anote las bajadas y subidas de hoja, y el radix de espina.", "Cuente puertos de host, enlaces de fabric y el radix de espina requerido.", "Compruebe si el radix de espina introducido cabe.", "Abra el planificador de capacidad del fabric para la utilización.", "Deje la relación de uplink de un switch en la calculadora de sobresuscripción."],
      id: ["Tulis jumlah downlink dan uplink leaf, serta radix spine.", "Hitung port host, tautan fabric, dan radix spine yang dibutuhkan.", "Periksa apakah radix spine yang dimasukkan muat.", "Buka perencana kapasitas fabric untuk utilisasi.", "Biarkan rasio uplink satu switch di kalkulator oversubscription switch."],
      "pt-br": ["Anote os downlinks e uplinks da folha e o radix da espinha.", "Conte portas de host, enlaces do fabric e o radix de espinha necessário.", "Confira se o radix de espinha informado cabe.", "Abra o planejador de capacidade do fabric para a utilização.", "Deixe a razão de uplink de um switch na calculadora de sobressubscrição."]
    },
    tasks: {
      en: [
        ["Size the Clos", "Use the Clos leaf-spine radix calculator for host ports, fabric links, and spine radix."],
        ["Check fabric utilization", "Use the data center fabric capacity planner after the port counts fit."],
        ["Check one switch uplink", "Use the switch uplink oversubscription calculator for a single switch."],
        ["Split the Ethernet lanes", "Use the IEEE 802.3 PCS lane rate calculator for the aggregate rate."]
      ],
      zh: [
        ["估算 Clos", "用 Clos 叶脊基数计算器统计主机口、Fabric 链路和脊基数。"],
        ["核对 Fabric 利用率", "端口数量装得下之后，使用数据中心 Fabric 容量规划器。"],
        ["核对单台交换机上联", "单台交换机使用交换机上联超订比计算器。"],
        ["拆分以太网通道", "聚合速率使用 IEEE 802.3 PCS 通道速率计算器。"]
      ],
      es: [
        ["Dimensionar el Clos", "Use la calculadora de radix hoja-espina Clos para puertos de host, enlaces de fabric y radix de espina."],
        ["Revisar la utilización del fabric", "Use el planificador de capacidad del fabric cuando quepan los recuentos de puertos."],
        ["Revisar el uplink de un switch", "Use la calculadora de sobresuscripción de uplink para un solo switch."],
        ["Repartir los carriles Ethernet", "Use la calculadora de velocidad de carril PCS IEEE 802.3 para la tasa agregada."]
      ],
      id: [
        ["Ukur Clos", "Pakai kalkulator radix leaf-spine Clos untuk port host, tautan fabric, dan radix spine."],
        ["Periksa utilisasi fabric", "Pakai perencana kapasitas fabric pusat data setelah jumlah port muat."],
        ["Periksa uplink satu switch", "Pakai kalkulator oversubscription uplink switch untuk satu switch."],
        ["Pisahkan jalur Ethernet", "Pakai kalkulator laju jalur PCS IEEE 802.3 untuk laju agregat."]
      ],
      "pt-br": [
        ["Dimensionar o Clos", "Use a calculadora de radix folha-espinha Clos para portas de host, enlaces do fabric e radix da espinha."],
        ["Conferir a utilização do fabric", "Use o planejador de capacidade do fabric depois que as contagens de portas couberem."],
        ["Conferir o uplink de um switch", "Use a calculadora de sobressubscrição de uplink para um único switch."],
        ["Repartir as vias Ethernet", "Use a calculadora de taxa de via PCS IEEE 802.3 para a taxa agregada."]
      ]
    },
    boundary: L(
      "A campus switch uplink ratio stays on the switch oversubscription topic. GPU NIC line rate and all-reduce traffic stay on the AI networking topic. This hub sizes a folded Clos and then checks fabric utilization.",
      "园区交换机上联比留在交换机超订专题。GPU 网卡线速和 All-Reduce 流量留在 AI 网络专题。本专题估算折叠 Clos，再核对 Fabric 利用率。",
      "La relación de uplink de un switch de campus queda en el tema de sobresuscripción. La tasa de NIC de GPU y el tráfico all-reduce quedan en el tema de redes de IA. Este tema dimensiona un Clos plegado y después revisa la utilización del fabric.",
      "Rasio uplink switch kampus tetap di topik oversubscription switch. Laju NIC GPU dan trafik all-reduce tetap di topik jaringan AI. Hub ini mengukur Clos terlipat lalu memeriksa utilisasi fabric.",
      "A razão de uplink de um switch de campus fica no tópico de sobressubscrição. A taxa da NIC de GPU e o tráfego all-reduce ficam no tópico de redes de IA. Este hub dimensiona um Clos dobrado e depois confere a utilização do fabric."
    ),
    faq: {
      en: [["Does a Clos fit result prove the fabric is underutilized?", "No. Fit only checks port counts. Live utilization is a separate planner."], ["Is a single-switch uplink ratio the same as Clos oversubscription?", "No. Clos oversubscription is leaf downlinks divided by leaf uplinks. A switch uplink ratio uses that switch's access and uplink rates."]],
      zh: [["Clos 装得下能否证明 Fabric 利用率低？", "不能。装得下只核对端口数量。在线利用率是另一项规划。"], ["单台交换机上联比是否等于 Clos 超订比？", "不等于。Clos 超订比是叶下行除以叶上行。交换机上联比用该交换机的接入速率和上联速率。"]],
      es: [["¿Un ajuste del Clos demuestra que el fabric está infrautilizado?", "No. El ajuste solo revisa recuentos de puertos. La utilización en vivo es otro planificador."], ["¿La relación de uplink de un switch es la misma que la sobresuscripción Clos?", "No. La sobresuscripción Clos es bajadas de hoja divididas por subidas. La relación de un switch usa las tasas de acceso y de uplink de ese switch."]],
      id: [["Apakah hasil Clos muat membuktikan fabric kurang terpakai?", "Tidak. Muat hanya memeriksa jumlah port. Utilisasi langsung adalah perencana terpisah."], ["Apakah rasio uplink satu switch sama dengan oversubscription Clos?", "Tidak. Oversubscription Clos adalah downlink leaf dibagi uplink leaf. Rasio uplink switch memakai laju akses dan uplink switch itu."]],
      "pt-br": [["Um ajuste do Clos prova que o fabric está subutilizado?", "Não. O ajuste só confere contagens de portas. A utilização ao vivo é outro planejador."], ["A razão de uplink de um switch é a mesma que a sobressubscrição Clos?", "Não. A sobressubscrição Clos é downlinks da folha divididos pelos uplinks. A razão de um switch usa as taxas de acesso e de uplink desse switch."]]
    },
    sources: [
      ["https://datatracker.ietf.org/doc/html/rfc7938", "RFC 7938"],
      ["https://en.wikipedia.org/wiki/Clos_network", "Clos network"]
    ],
    directory: {
      tag: L("Fabric", "Fabric", "Fabric", "Fabric", "Fabric"),
      name: L("Data center fabric capacity", "数据中心 Fabric 容量", "Capacidad del fabric del centro de datos", "Kapasitas fabric pusat data", "Capacidade do fabric do data center"),
      blurb: L("Clos radix, host ports, fabric utilization and uplink ratio.", "Clos 基数、主机口、Fabric 利用率和上联比。", "Radix Clos, puertos de host, utilización del fabric y relación de uplink.", "Radix Clos, port host, utilisasi fabric, dan rasio uplink.", "Radix Clos, portas de host, utilização do fabric e razão de uplink.")
    }
  },
  {
    slug: "optical-module-compatibility",
    publishedAt: "2026-12-29",
    relatedTopics: ["optical-transport-dwdm", "pon-optical"],
    tools: [
      "ieee8023-oma-power-calculator",
      "ieee8023-pcs-lane-rate-calculator",
      "sfp-qsfp-compatibility-calculator",
      "optical-power-budget"
    ],
    existingReturns: [
      "sfp-qsfp-compatibility-calculator",
      "optical-power-budget"
    ],
    title: L(
      "Optical Module Compatibility | OMA, lanes, form factor | NetEngineerLab",
      "光模块兼容性｜OMA、通道、外形 | NetEngineerLab",
      "Compatibilidad de módulos | OMA, carriles, formato | NetEngineerLab",
      "Kompatibilitas modul optik | OMA, jalur, faktor bentuk | NetEngineerLab",
      "Compatibilidade de módulos | OMA, vias, formato | NetEngineerLab"
    ),
    description: L(
      "Convert OMA and average power, split the PCS lane rate, then check module form factor and the fiber power budget.",
      "换算 OMA 与平均功率，拆分 PCS 通道速率，再核对模块外形和光纤功率预算。",
      "Convierta OMA y potencia media, reparta la velocidad de carril PCS, y revise el factor de forma del módulo y el presupuesto de fibra.",
      "Ubah OMA dan daya rata-rata, pisahkan laju jalur PCS, lalu periksa faktor bentuk modul dan anggaran daya serat.",
      "Converta OMA e potência média, reparta a taxa de via PCS e confira o fator de forma do módulo e o orçamento de fibra."
    ),
    h1: L("Optical Module Compatibility", "光模块兼容性", "Compatibilidad de módulos ópticos", "Kompatibilitas modul optik", "Compatibilidade de módulos ópticos"),
    eyebrow: L("OPTICS", "光模块", "ÓPTICA", "OPTIK", "ÓPTICA"),
    lead: L(
      "Convert average power and OMA, split the aggregate rate across PCS lanes, then check the module form factor and the fiber budget. DWDM grid placement stays on the optical transport topic.",
      "先换算平均功率和 OMA，再把聚合速率拆到 PCS 通道，然后核对模块外形和光纤预算。DWDM 栅格放置留在光传输专题。",
      "Convierta potencia media y OMA, reparta la tasa agregada entre carriles PCS, y revise el factor de forma y el presupuesto de fibra. La colocación en la rejilla DWDM queda en el tema de transporte óptico.",
      "Ubah daya rata-rata dan OMA, bagi laju agregat ke jalur PCS, lalu periksa faktor bentuk modul dan anggaran serat. Penempatan kisi DWDM tetap di topik transport optik.",
      "Converta potência média e OMA, reparta a taxa agregada pelas vias PCS e confira o fator de forma e o orçamento de fibra. A colocação na grade DWDM fica no tópico de transporte óptico."
    ),
    meta: L(["OMA", "Lanes", "Form factor", "Budget"], ["OMA", "通道", "外形", "预算"], ["OMA", "Carriles", "Formato", "Presupuesto"], ["OMA", "Jalur", "Faktor bentuk", "Anggaran"], ["OMA", "Vias", "Formato", "Orçamento"]),
    start: L(
      "To convert average power and OMA from extinction ratio, open the IEEE 802.3 OMA power calculator. To divide an aggregate rate across lanes, open the PCS lane rate calculator. Then check form factor and rate on the SFP and QSFP compatibility calculator, and the remaining margin on the optical power budget calculator.",
      "要按消光比换算平均功率和 OMA，打开 IEEE 802.3 OMA 功率计算器。要把聚合速率分到各通道，打开 PCS 通道速率计算器。再用 SFP 与 QSFP 兼容性计算器核对外形和速率，并用光功率预算计算器看剩余余量。",
      "Para convertir potencia media y OMA a partir de la relación de extinción, abra la calculadora de potencia OMA IEEE 802.3. Para dividir una tasa agregada entre carriles, abra la calculadora de carril PCS. Después revise el factor de forma y la tasa en la calculadora de compatibilidad SFP y QSFP, y el margen restante en la calculadora de presupuesto óptico.",
      "Untuk mengubah daya rata-rata dan OMA dari rasio ekstinsi, buka kalkulator daya OMA IEEE 802.3. Untuk membagi laju agregat ke jalur, buka kalkulator laju jalur PCS. Lalu periksa faktor bentuk dan laju di kalkulator kompatibilitas SFP dan QSFP, serta margin tersisa di kalkulator anggaran daya optik.",
      "Para converter potência média e OMA a partir da razão de extinção, abra a calculadora de potência OMA IEEE 802.3. Para dividir uma taxa agregada pelas vias, abra a calculadora de taxa de via PCS. Depois confira o fator de forma e a taxa na calculadora de compatibilidade SFP e QSFP, e a margem restante na calculadora de orçamento óptico."
    ),
    checks: L(
      "Average power of −2 dBm with a 9 dB extinction ratio converts to a specific OMA. 100 Gbps on 4 NRZ lanes is 25 Gbps per lane. A matching form factor does not prove the fiber budget. A remaining power margin does not prove the module part number.",
      "平均功率 −2 dBm、消光比 9 dB 会换算成一个确定的 OMA。100 Gbps 走 4 条 NRZ 通道时，每通道 25 Gbps。外形匹配不能证明光纤预算。剩余功率余量也不能证明模块型号。",
      "Una potencia media de −2 dBm con una relación de extinción de 9 dB se convierte en una OMA concreta. 100 Gbps en 4 carriles NRZ son 25 Gbps por carril. Un factor de forma coincidente no demuestra el presupuesto de fibra. Un margen de potencia restante no demuestra el número de parte.",
      "Daya rata-rata −2 dBm dengan rasio ekstinsi 9 dB berubah menjadi OMA tertentu. 100 Gbps pada 4 jalur NRZ adalah 25 Gbps per jalur. Faktor bentuk yang cocok tidak membuktikan anggaran serat. Margin daya tersisa tidak membuktikan nomor suku cadang modul.",
      "Uma potência média de −2 dBm com razão de extinção de 9 dB converte-se numa OMA específica. 100 Gbps em 4 vias NRZ são 25 Gbps por via. Um fator de forma coincidente não prova o orçamento de fibra. Uma margem de potência restante não prova o número de peça."
    ),
    sequence: {
      en: ["Write the module form factor, the aggregate rate, and the extinction ratio.", "Convert average power and OMA.", "Divide the aggregate rate across PCS lanes.", "Check SFP or QSFP form factor and rate.", "Check the remaining optical power budget."],
      zh: ["写下模块外形、聚合速率和消光比。", "换算平均功率和 OMA。", "把聚合速率分到 PCS 通道。", "核对 SFP 或 QSFP 外形和速率。", "核对剩余光功率预算。"],
      es: ["Anote el factor de forma, la tasa agregada y la relación de extinción.", "Convierta potencia media y OMA.", "Divida la tasa agregada entre carriles PCS.", "Revise el factor de forma y la tasa SFP o QSFP.", "Revise el presupuesto óptico restante."],
      id: ["Tulis faktor bentuk modul, laju agregat, dan rasio ekstinsi.", "Ubah daya rata-rata dan OMA.", "Bagi laju agregat ke jalur PCS.", "Periksa faktor bentuk dan laju SFP atau QSFP.", "Periksa anggaran daya optik yang tersisa."],
      "pt-br": ["Anote o fator de forma, a taxa agregada e a razão de extinção.", "Converta potência média e OMA.", "Divida a taxa agregada pelas vias PCS.", "Confira o fator de forma e a taxa SFP ou QSFP.", "Confira o orçamento óptico restante."]
    },
    tasks: {
      en: [
        ["Convert OMA", "Use the IEEE 802.3 OMA power calculator for average power and OMA."],
        ["Split the lanes", "Use the IEEE 802.3 PCS lane rate calculator for lane rate and baud."],
        ["Check the module", "Use the SFP and QSFP compatibility calculator for form factor and rate."],
        ["Check the fiber budget", "Use the optical power budget calculator for remaining margin."]
      ],
      zh: [
        ["换算 OMA", "用 IEEE 802.3 OMA 功率计算器换算平均功率和 OMA。"],
        ["拆分通道", "用 IEEE 802.3 PCS 通道速率计算器查看通道速率和波特率。"],
        ["核对模块", "用 SFP 与 QSFP 兼容性计算器核对外形和速率。"],
        ["核对光纤预算", "用光功率预算计算器查看剩余余量。"]
      ],
      es: [
        ["Convertir la OMA", "Use la calculadora de potencia OMA IEEE 802.3 para potencia media y OMA."],
        ["Repartir los carriles", "Use la calculadora de carril PCS IEEE 802.3 para la velocidad de carril y los baudios."],
        ["Revisar el módulo", "Use la calculadora de compatibilidad SFP y QSFP para el factor de forma y la tasa."],
        ["Revisar el presupuesto de fibra", "Use la calculadora de presupuesto óptico para el margen restante."]
      ],
      id: [
        ["Ubah OMA", "Pakai kalkulator daya OMA IEEE 802.3 untuk daya rata-rata dan OMA."],
        ["Pisahkan jalur", "Pakai kalkulator laju jalur PCS IEEE 802.3 untuk laju jalur dan baud."],
        ["Periksa modul", "Pakai kalkulator kompatibilitas SFP dan QSFP untuk faktor bentuk dan laju."],
        ["Periksa anggaran serat", "Pakai kalkulator anggaran daya optik untuk margin tersisa."]
      ],
      "pt-br": [
        ["Converter a OMA", "Use a calculadora de potência OMA IEEE 802.3 para potência média e OMA."],
        ["Repartir as vias", "Use a calculadora de taxa de via PCS IEEE 802.3 para a taxa da via e o baud."],
        ["Conferir o módulo", "Use a calculadora de compatibilidade SFP e QSFP para o fator de forma e a taxa."],
        ["Conferir o orçamento de fibra", "Use a calculadora de orçamento óptico para a margem restante."]
      ]
    },
    boundary: L(
      "DWDM channel placement, OSNR, dispersion, and PMD stay on the optical transport topic. PON splitter loss stays on the PON topic. This hub converts OMA, splits PCS lanes, and checks module form factor and fiber budget. It is not a vendor compatibility certificate.",
      "DWDM 信道放置、OSNR、色散和 PMD 留在光传输专题。PON 分光损耗留在 PON 专题。本专题换算 OMA、拆分 PCS 通道，并核对模块外形和光纤预算。它不是厂商兼容证书。",
      "La colocación del canal DWDM, el OSNR, la dispersión y la PMD quedan en el tema de transporte óptico. La pérdida del splitter PON queda en el tema PON. Este tema convierte la OMA, reparte carriles PCS y revisa el factor de forma y el presupuesto de fibra. No es un certificado de compatibilidad del fabricante.",
      "Penempatan kanal DWDM, OSNR, dispersi, dan PMD tetap di topik transport optik. Rugi splitter PON tetap di topik PON. Hub ini mengubah OMA, membagi jalur PCS, dan memeriksa faktor bentuk modul serta anggaran serat. Ini bukan sertifikat kompatibilitas vendor.",
      "A colocação do canal DWDM, o OSNR, a dispersão e a PMD ficam no tópico de transporte óptico. A perda do splitter PON fica no tópico PON. Este hub converte a OMA, reparte vias PCS e confere o fator de forma e o orçamento de fibra. Não é um certificado de compatibilidade do fabricante."
    ),
    faq: {
      en: [["Does a matching form factor prove the fiber budget?", "No. Form factor and rate are one check. Remaining optical margin is a separate calculation."], ["Does an OMA conversion certify a vendor module?", "No. The conversion uses the extinction ratio you enter. Vendor qualification stays with the module datasheet."]],
      zh: [["外形匹配能否证明光纤预算合格？", "不能。外形和速率是一项核对。剩余光余量是另一项计算。"], ["OMA 换算能否认证厂商模块？", "不能。换算使用你输入的消光比。厂商认定仍以模块数据手册为准。"]],
      es: [["¿Un factor de forma coincidente demuestra el presupuesto de fibra?", "No. El factor de forma y la tasa son una comprobación. El margen óptico restante es otro cálculo."], ["¿Una conversión de OMA certifica un módulo de fabricante?", "No. La conversión usa la relación de extinción que usted introduce. La calificación del fabricante queda en la hoja de datos."]],
      id: [["Apakah faktor bentuk yang cocok membuktikan anggaran serat?", "Tidak. Faktor bentuk dan laju adalah satu pemeriksaan. Margin optik tersisa adalah perhitungan terpisah."], ["Apakah konversi OMA menyertifikasi modul vendor?", "Tidak. Konversi memakai rasio ekstinsi yang Anda masukkan. Kualifikasi vendor tetap pada lembar data modul."]],
      "pt-br": [["Um fator de forma coincidente prova o orçamento de fibra?", "Não. Fator de forma e taxa são uma checagem. A margem óptica restante é outro cálculo."], ["Uma conversão de OMA certifica um módulo de fabricante?", "Não. A conversão usa a razão de extinção que você informa. A qualificação do fabricante fica no datasheet do módulo."]]
    },
    sources: [
      ["https://standards.ieee.org/ieee/802.3/10422/", "IEEE 802.3"],
      ["https://en.wikipedia.org/wiki/Optical_modulation_amplitude", "Optical modulation amplitude"]
    ],
    directory: {
      tag: L("Optics", "光模块", "Óptica", "Optik", "Óptica"),
      name: L("Optical module compatibility", "光模块兼容性", "Compatibilidad de módulos ópticos", "Kompatibilitas modul optik", "Compatibilidade de módulos ópticos"),
      blurb: L("OMA, PCS lanes, form factor and fiber budget.", "OMA、PCS 通道、外形和光纤预算。", "OMA, carriles PCS, factor de forma y presupuesto de fibra.", "OMA, jalur PCS, faktor bentuk, dan anggaran serat.", "OMA, vias PCS, fator de forma e orçamento de fibra.")
    }
  }
];
