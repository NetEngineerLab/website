"use strict";

function L(en, zh, es, id, pt) {
  return { en, zh, es, id, "pt-br": pt };
}

module.exports = [
  {
    id: "ieee8023-poe-class-power-calculator",
    order: 89,
    category: "power",
    domain: "power-datacenter",
    icon: "PC",
    engine: "NEL_PoeClass",
    primary: "pdMaxW",
    partner: "poe-power-budget-calculator",
    related: ["poe-power-budget-calculator", "poe-voltage-drop-calculator", "tia568-copper-channel-loss-calculator"],
    workflow: "poe-class-and-budget",
    topic: { slug: "poe-power-cabling", name: L("PoE Power and Cabling", "PoE 供电与布线", "Alimentación y cableado PoE", "Daya dan pengkabelan PoE", "Alimentação e cabeamento PoE") },
    hero: L("POE CLASS POWER", "POE 分级功率", "POTENCIA DE CLASE POE", "DAYA KELAS POE", "POTÊNCIA DE CLASSE POE"),
    name: L("IEEE 802.3 PoE Class Power Calculator", "IEEE 802.3 PoE 分级功率计算器", "Calculadora de potencia de clase PoE IEEE 802.3", "Kalkulator daya kelas PoE IEEE 802.3", "Calculadora de potência de classe PoE IEEE 802.3"),
    seo: L(
      "IEEE 802.3 PoE Class Power Calculator | NetEngineerLab",
      "IEEE 802.3 PoE 分级功率计算器 | NetEngineerLab",
      "Calculadora de clase PoE IEEE 802.3 | NetEngineerLab",
      "Kalkulator daya kelas PoE IEEE 802.3 | NetEngineerLab",
      "Calculadora de classe PoE IEEE 802.3 | NetEngineerLab"
    ),
    description: L(
      "Look up IEEE 802.3 PD class power, PSE minimum watts, and pair current from the class and the PD voltage.",
      "按 IEEE 802.3 分级查出受电设备最大功率、供电设备最小功率，并由分级和受电电压算出线对电流。",
      "Consulte la potencia de clase PD, los vatios mínimos del PSE y la corriente de par a partir de la clase y la tensión del PD.",
      "Lihat daya kelas PD IEEE 802.3, watt minimum PSE, dan arus pasangan dari kelas serta tegangan PD.",
      "Consulte a potência de classe do PD, os watts mínimos do PSE e a corrente do par a partir da classe e da tensão do PD."
    ),
    tags: {
      en: ["PoE", "802.3", "Class"], zh: ["PoE", "802.3", "分级"], es: ["PoE", "802.3", "Clase"],
      id: ["PoE", "802.3", "Kelas"], "pt-br": ["PoE", "802.3", "Classe"]
    },
    formula: L(
      "PD current = PD class maximum power ÷ PD voltage. Pair current = PD current ÷ pair count. PSE minimum power comes from the IEEE 802.3 class table.",
      "受电电流 = 该分级受电最大功率 ÷ 受电电压。线对电流 = 受电电流 ÷ 供电线对数。供电最小功率取自 IEEE 802.3 分级表。",
      "Corriente PD = potencia máxima de la clase ÷ tensión del PD. Corriente de par = corriente PD ÷ pares. La potencia mínima del PSE sale de la tabla IEEE 802.3.",
      "Arus PD = daya maksimum kelas ÷ tegangan PD. Arus pasangan = arus PD ÷ jumlah pasangan. Daya minimum PSE diambil dari tabel kelas IEEE 802.3.",
      "Corrente do PD = potência máxima da classe ÷ tensão do PD. Corrente do par = corrente do PD ÷ pares. A potência mínima do PSE vem da tabela IEEE 802.3."
    ),
    about: L(
      "Class 4 at 50 V is 25.5 W at the PD and 30 W at the PSE. The PD current is 25.5 ÷ 50 = 0.51 A on two pairs, or 0.255 A per pair. This looks up the class table. It does not size a switch budget or a cable voltage drop.",
      "50 V 下的 4 级是受电 25.5 W、供电 30 W。受电电流 25.5 ÷ 50 = 0.51 A，两对线时每对 0.255 A。这里查分级表，不算交换机预算，也不算电缆压降。",
      "La clase 4 a 50 V son 25,5 W en el PD y 30 W en el PSE. La corriente es 25,5 ÷ 50 = 0,51 A en dos pares, o 0,255 A por par. Aquí se consulta la tabla. No se dimensiona el presupuesto del switch ni la caída del cable.",
      "Kelas 4 pada 50 V adalah 25,5 W di PD dan 30 W di PSE. Arus PD 25,5 ÷ 50 = 0,51 A pada dua pasangan, atau 0,255 A per pasangan. Ini membaca tabel kelas. Anggaran switch dan drop kabel dihitung di halaman lain.",
      "A classe 4 a 50 V são 25,5 W no PD e 30 W no PSE. A corrente é 25,5 ÷ 50 = 0,51 A em dois pares, ou 0,255 A por par. Aqui consulta-se a tabela. O orçamento do switch e a queda no cabo ficam em outras páginas."
    ),
    method: L(
      "IEEE 802.3 assigns each PD class a maximum power at the PD and a minimum power the PSE must be able to supply. Classes 0 to 4 use two pairs. Classes 5 to 8 use four pairs. Current is power divided by the PD voltage you enter, from 37 V to 57 V.",
      "IEEE 802.3 给每个受电分级规定受电端最大功率和供电端必须能提供的最小功率。0 到 4 级用两对线，5 到 8 级用四对线。电流等于功率除以你输入的受电电压，电压范围 37 V 到 57 V。",
      "IEEE 802.3 asigna a cada clase una potencia máxima en el PD y una potencia mínima que el PSE debe poder entregar. Las clases 0 a 4 usan dos pares. Las clases 5 a 8 usan cuatro. La corriente es la potencia dividida por la tensión del PD, de 37 V a 57 V.",
      "IEEE 802.3 memberi tiap kelas daya maksimum di PD dan daya minimum yang harus bisa diberikan PSE. Kelas 0 sampai 4 memakai dua pasangan. Kelas 5 sampai 8 memakai empat. Arus adalah daya dibagi tegangan PD, dari 37 V sampai 57 V.",
      "A IEEE 802.3 atribui a cada classe uma potência máxima no PD e uma potência mínima que o PSE deve poder fornecer. As classes 0 a 4 usam dois pares. As classes 5 a 8 usam quatro. A corrente é a potência dividida pela tensão do PD, de 37 V a 57 V."
    ),
    fields: [
      { id: "poeClass", label: L("PD class", "受电分级", "Clase PD", "Kelas PD", "Classe PD"), value: "4", example: "6" },
      { id: "pdVoltage", label: L("PD voltage", "受电电压", "Tensión del PD", "Tegangan PD", "Tensão do PD"), value: "50", example: "54", unit: L("V", "V", "V", "V", "V") }
    ],
    outputs: [
      { id: "pdMaxW", label: L("PD maximum power", "受电最大功率", "Potencia máxima del PD", "Daya maksimum PD", "Potência máxima do PD"), unit: L("W", "W", "W", "W", "W") },
      { id: "pseMinW", label: L("PSE minimum power", "供电最小功率", "Potencia mínima del PSE", "Daya minimum PSE", "Potência mínima do PSE"), unit: L("W", "W", "W", "W", "W") },
      { id: "pdCurrentA", label: L("PD current", "受电电流", "Corriente del PD", "Arus PD", "Corrente do PD"), unit: L("A", "A", "A", "A", "A") },
      { id: "pairCurrentA", label: L("Current per pair", "每对线电流", "Corriente por par", "Arus per pasangan", "Corrente por par"), unit: L("A", "A", "A", "A", "A") },
      { id: "pairCount", label: L("Powered pairs", "供电线对数", "Pares alimentados", "Pasangan berdaya", "Pares alimentados"), unit: L("", "", "", "", "") },
      { id: "typeCode", label: L("IEEE Type", "IEEE 类型", "Tipo IEEE", "Tipe IEEE", "Tipo IEEE"), unit: L("", "", "", "", "") }
    ],
    faq: {
      en: [["Does class 0 equal class 3?", "Both allow 12.95 W at the PD and 15.4 W at the PSE. The classification signature still differs."], ["Is 50 V a measured PD voltage?", "No. It is a planning value inside the 37 V to 57 V window."], ["Does this size the switch budget?", "No. Open the PoE power budget calculator after you have the class watts."], ["Do Type 3 and Type 4 use four pairs?", "Yes. Classes 5 to 8 are four-pair classes."]],
      zh: [["0 级和 3 级一样吗？", "两者受电都允许 12.95 W，供电都是 15.4 W。分级特征仍然不同。"], ["50 V 是实测受电电压吗？", "不是。这是 37 V 到 57 V 窗口内的规划值。"], ["这里会算交换机预算吗？", "不会。有了分级功率后再打开 PoE 功率预算计算器。"], ["类型 3 和类型 4 用四对线吗？", "是。5 到 8 级是四对线分级。"]],
      es: [["¿La clase 0 es igual a la clase 3?", "Ambas admiten 12,95 W en el PD y 15,4 W en el PSE. La firma de clasificación sigue siendo distinta."], ["¿50 V es una tensión medida?", "No. Es un valor de planificación dentro de 37 V a 57 V."], ["¿Esto dimensiona el presupuesto del switch?", "No. Abra la calculadora de presupuesto PoE cuando tenga los vatios de clase."], ["¿Los tipos 3 y 4 usan cuatro pares?", "Sí. Las clases 5 a 8 son de cuatro pares."]],
      id: [["Apakah kelas 0 sama dengan kelas 3?", "Keduanya mengizinkan 12,95 W di PD dan 15,4 W di PSE. Tanda klasifikasi tetap berbeda."], ["Apakah 50 V tegangan PD terukur?", "Bukan. Itu nilai perencanaan di dalam jendela 37 V sampai 57 V."], ["Apakah ini mengukur anggaran switch?", "Tidak. Buka kalkulator anggaran daya PoE setelah watt kelas diketahui."], ["Apakah tipe 3 dan 4 memakai empat pasangan?", "Ya. Kelas 5 sampai 8 adalah kelas empat pasangan."]],
      "pt-br": [["A classe 0 é igual à classe 3?", "As duas admitem 12,95 W no PD e 15,4 W no PSE. A assinatura de classificação continua diferente."], ["50 V é uma tensão medida no PD?", "Não. É um valor de planejamento dentro de 37 V a 57 V."], ["Isto dimensiona o orçamento do switch?", "Não. Abra a calculadora de orçamento PoE depois de ter os watts da classe."], ["Os tipos 3 e 4 usam quatro pares?", "Sim. As classes 5 a 8 são de quatro pares."]]
    },
    errors: {
      en: { "class-range": "Choose a PD class from 0 to 8.", "voltage-range": "PD voltage must be from 37 V to 57 V." },
      zh: { "class-range": "受电分级须为 0 到 8。", "voltage-range": "受电电压须在 37 V 到 57 V。" },
      es: { "class-range": "Elija una clase PD de 0 a 8.", "voltage-range": "La tensión del PD debe estar entre 37 V y 57 V." },
      id: { "class-range": "Pilih kelas PD dari 0 sampai 8.", "voltage-range": "Tegangan PD harus dari 37 V sampai 57 V." },
      "pt-br": { "class-range": "Escolha uma classe PD de 0 a 8.", "voltage-range": "A tensão do PD deve ficar entre 37 V e 57 V." }
    },
    sources: [
      "https://standards.ieee.org/ieee/802.3/10422/",
      "https://en.wikipedia.org/wiki/Power_over_Ethernet",
      "https://www.ieee802.org/3/"
    ],
    flowName: L("Read the PoE class, then the switch budget", "先看 PoE 分级，再看交换机预算", "Lea la clase PoE y después el presupuesto del switch", "Baca kelas PoE, lalu anggaran switch", "Leia a classe PoE e depois o orçamento do switch"),
    flowDesc: L("Turn the PD class into watts and current, then size the switch budget.", "把受电分级换成功率和电流，再估算交换机预算。", "Convierta la clase PD en vatios y corriente, y dimensione el presupuesto del switch.", "Ubah kelas PD menjadi watt dan arus, lalu ukur anggaran switch.", "Converta a classe do PD em watts e corrente e dimensione o orçamento do switch."),
    stepAction: L("Read PD watts, PSE watts and pair current", "查看受电功率、供电功率和线对电流", "Lea los vatios del PD, del PSE y la corriente de par", "Baca watt PD, watt PSE, dan arus pasangan", "Leia os watts do PD, do PSE e a corrente do par"),
    partnerAction: L("Add the powered devices into a switch budget", "把受电设备加进交换机预算", "Sume los dispositivos alimentados en un presupuesto de switch", "Jumlahkan perangkat berdaya ke anggaran switch", "Some os dispositivos alimentados num orçamento de switch")
  },
  {
    id: "tia568-copper-channel-loss-calculator",
    order: 90,
    category: "network",
    domain: "switching",
    icon: "IL",
    engine: "NEL_TiaChannel",
    primary: "limitDb",
    partner: "pathway-fill-calculator",
    related: ["pathway-fill-calculator", "poe-voltage-drop-calculator", "ieee8023-poe-class-power-calculator"],
    workflow: "copper-channel-and-pathway",
    topic: { slug: "poe-power-cabling", name: L("PoE Power and Cabling", "PoE 供电与布线", "Alimentación y cableado PoE", "Daya dan pengkabelan PoE", "Alimentação e cabeamento PoE") },
    hero: L("COPPER CHANNEL LOSS", "铜缆信道损耗", "PÉRDIDA DEL CANAL DE COBRE", "RUGI KANAL TEMBAGA", "PERDA DO CANAL DE COBRE"),
    name: L("TIA-568 Copper Channel Loss Calculator", "TIA-568 铜缆信道损耗计算器", "Calculadora de pérdida de canal de cobre TIA-568", "Kalkulator rugi kanal tembaga TIA-568", "Calculadora de perda de canal de cobre TIA-568"),
    seo: L(
      "TIA-568 Copper Channel Loss Calculator | NetEngineerLab",
      "TIA-568 铜缆信道损耗计算器 | NetEngineerLab",
      "Calculadora de pérdida TIA-568 | NetEngineerLab",
      "Kalkulator rugi kanal TIA-568 | NetEngineerLab",
      "Calculadora de perda TIA-568 | NetEngineerLab"
    ),
    description: L(
      "Scale the TIA-568.2-D 100 MHz channel insertion-loss limit by length and frequency, then compare a measured loss.",
      "按长度和频率缩放 TIA-568.2-D 在 100 MHz 的信道插入损耗限值，并与实测损耗比较。",
      "Escale el límite de pérdida de inserción TIA-568.2-D a 100 MHz por longitud y frecuencia, y compare una pérdida medida.",
      "Skala batas rugi sisipan kanal TIA-568.2-D 100 MHz menurut panjang dan frekuensi, lalu bandingkan rugi terukur.",
      "Escale o limite de perda de inserção TIA-568.2-D a 100 MHz por comprimento e frequência e compare uma perda medida."
    ),
    tags: {
      en: ["TIA-568", "Copper", "Insertion loss"], zh: ["TIA-568", "铜缆", "插入损耗"], es: ["TIA-568", "Cobre", "Pérdida"],
      id: ["TIA-568", "Tembaga", "Rugi sisipan"], "pt-br": ["TIA-568", "Cobre", "Perda"]
    },
    formula: L(
      "Limit = 100 MHz channel limit × sqrt(frequency ÷ 100) × (length ÷ 100). Margin = limit − measured loss.",
      "限值 = 100 MHz 信道限值 × sqrt(频率 ÷ 100) × (长度 ÷ 100)。余量 = 限值 − 实测损耗。",
      "Límite = límite de canal a 100 MHz × sqrt(frecuencia ÷ 100) × (longitud ÷ 100). Margen = límite − pérdida medida.",
      "Batas = batas kanal 100 MHz × sqrt(frekuensi ÷ 100) × (panjang ÷ 100). Margin = batas − rugi terukur.",
      "Limite = limite do canal a 100 MHz × sqrt(frequência ÷ 100) × (comprimento ÷ 100). Margem = limite − perda medida."
    ),
    about: L(
      "A 100 m Cat6 channel at 100 MHz has a 21.3 dB insertion-loss limit. A measured 18 dB leaves 3.3 dB of margin. The 100 MHz limits used here are Cat5e 24.0 dB, Cat6 21.3 dB, and Cat6A 20.9 dB. Length must stay at or below 100 m.",
      "100 m 的 Cat6 信道在 100 MHz 的插入损耗限值是 21.3 dB。实测 18 dB 还剩 3.3 dB 余量。这里用的 100 MHz 限值是 Cat5e 24.0 dB、Cat6 21.3 dB、Cat6A 20.9 dB。长度必须不超过 100 m。",
      "Un canal Cat6 de 100 m a 100 MHz tiene un límite de 21,3 dB. Una medida de 18 dB deja 3,3 dB de margen. Los límites a 100 MHz son Cat5e 24,0 dB, Cat6 21,3 dB y Cat6A 20,9 dB. La longitud no puede pasar de 100 m.",
      "Kanal Cat6 100 m pada 100 MHz punya batas 21,3 dB. Ukuran 18 dB menyisakan margin 3,3 dB. Batas 100 MHz di sini: Cat5e 24,0 dB, Cat6 21,3 dB, Cat6A 20,9 dB. Panjang harus paling banyak 100 m.",
      "Um canal Cat6 de 100 m a 100 MHz tem limite de 21,3 dB. Uma medida de 18 dB deixa 3,3 dB de margem. Os limites a 100 MHz são Cat5e 24,0 dB, Cat6 21,3 dB e Cat6A 20,9 dB. O comprimento não pode passar de 100 m."
    ),
    method: L(
      "TIA-568.2-D publishes a 100 m channel insertion-loss limit at 100 MHz for each copper category. This page scales that published limit by sqrt(f/100) and by length/100. It is a planning check. A field tester still has to measure the installed channel.",
      "TIA-568.2-D 为每类铜缆给出 100 m 信道在 100 MHz 的插入损耗限值。本页按 sqrt(f/100) 和长度/100 缩放该限值。这是规划核对。安装后的信道仍须用现场测试仪测量。",
      "TIA-568.2-D publica un límite de pérdida de inserción de canal de 100 m a 100 MHz para cada categoría de cobre. Esta página escala ese límite por sqrt(f/100) y por longitud/100. Es una comprobación de planificación. Un medidor de campo sigue teniendo que medir el canal instalado.",
      "TIA-568.2-D menerbitkan batas rugi sisipan kanal 100 m pada 100 MHz untuk tiap kategori tembaga. Halaman ini menskalakan batas itu dengan sqrt(f/100) dan panjang/100. Ini pemeriksaan perencanaan. Penguji lapangan tetap harus mengukur kanal terpasang.",
      "A TIA-568.2-D publica um limite de perda de inserção de canal de 100 m a 100 MHz para cada categoria de cobre. Esta página escala esse limite por sqrt(f/100) e por comprimento/100. É uma checagem de planejamento. Um testador de campo ainda precisa medir o canal instalado."
    ),
    fields: [
      { id: "category", select: true, label: L("Copper category", "铜缆类别", "Categoría de cobre", "Kategori tembaga", "Categoria de cobre"), value: "cat6", example: "cat6a", options: [
        { value: "cat5e", label: L("Cat5e", "Cat5e", "Cat5e", "Cat5e", "Cat5e") },
        { value: "cat6", label: L("Cat6", "Cat6", "Cat6", "Cat6", "Cat6") },
        { value: "cat6a", label: L("Cat6A", "Cat6A", "Cat6A", "Cat6A", "Cat6A") }
      ] },
      { id: "lengthM", label: L("Channel length", "信道长度", "Longitud del canal", "Panjang kanal", "Comprimento do canal"), value: "100", example: "90", unit: L("m", "m", "m", "m", "m") },
      { id: "freqMHz", label: L("Frequency", "频率", "Frecuencia", "Frekuensi", "Frequência"), value: "100", example: "250", unit: L("MHz", "MHz", "MHz", "MHz", "MHz") },
      { id: "measuredDb", label: L("Measured insertion loss", "实测插入损耗", "Pérdida de inserción medida", "Rugi sisipan terukur", "Perda de inserção medida"), value: "18", example: "22", unit: L("dB", "dB", "dB", "dB", "dB") }
    ],
    outputs: [
      { id: "limitDb", label: L("Scaled channel limit", "缩放后的信道限值", "Límite de canal escalado", "Batas kanal terskala", "Limite de canal escalado"), unit: L("dB", "dB", "dB", "dB", "dB") },
      { id: "limit100Db", label: L("100 MHz 100 m limit", "100 MHz 100 m 限值", "Límite a 100 MHz y 100 m", "Batas 100 MHz 100 m", "Limite a 100 MHz e 100 m"), unit: L("dB", "dB", "dB", "dB", "dB") },
      { id: "marginDb", label: L("Loss margin", "损耗余量", "Margen de pérdida", "Margin rugi", "Margem de perda"), unit: L("dB", "dB", "dB", "dB", "dB") },
      { id: "status", label: L("Channel status", "信道状态", "Estado del canal", "Status kanal", "Estado do canal"), unit: L("", "", "", "", "") }
    ],
    status: {
      en: { "within-limit": "Within limit", "exceeds-limit": "Exceeds limit", "limit-only": "Limit only" },
      zh: { "within-limit": "在限值内", "exceeds-limit": "超出限值", "limit-only": "仅显示限值" },
      es: { "within-limit": "Dentro del límite", "exceeds-limit": "Supera el límite", "limit-only": "Solo el límite" },
      id: { "within-limit": "Dalam batas", "exceeds-limit": "Melebihi batas", "limit-only": "Hanya batas" },
      "pt-br": { "within-limit": "Dentro do limite", "exceeds-limit": "Acima do limite", "limit-only": "Somente o limite" }
    },
    faq: {
      en: [["Is this a field certification?", "No. It scales the published 100 MHz limit. A tester still has to measure the installed channel."], ["Why must length stay at or below 100 m?", "The published channel limit is defined for a 100 m channel."], ["What if I leave measured loss blank?", "The page still shows the scaled limit and leaves the margin empty."], ["Does frequency scaling replace the full TIA table?", "No. sqrt(f/100) is a planning approximation of the published 100 MHz limit."]],
      zh: [["这是现场认证吗？", "不是。这里缩放的是已公布的 100 MHz 限值。安装后的信道仍须测试仪测量。"], ["为什么长度不能超过 100 m？", "公布的信道限值是按 100 m 信道定义的。"], ["实测损耗留空会怎样？", "页面仍显示缩放后的限值，余量留空。"], ["频率缩放能代替完整 TIA 表吗？", "不能。sqrt(f/100) 是对已公布 100 MHz 限值的规划近似。"]],
      es: [["¿Esto certifica el campo?", "No. Escala el límite publicado a 100 MHz. Un medidor sigue teniendo que medir el canal instalado."], ["¿Por qué la longitud no puede pasar de 100 m?", "El límite de canal publicado se define para un canal de 100 m."], ["¿Qué pasa si dejo vacía la pérdida medida?", "La página sigue mostrando el límite escalado y deja el margen vacío."], ["¿La escala de frecuencia sustituye la tabla TIA completa?", "No. sqrt(f/100) es una aproximación de planificación del límite publicado a 100 MHz."]],
      id: [["Apakah ini sertifikasi lapangan?", "Bukan. Ini menskalakan batas 100 MHz yang diterbitkan. Penguji tetap harus mengukur kanal terpasang."], ["Mengapa panjang paling banyak 100 m?", "Batas kanal yang diterbitkan didefinisikan untuk kanal 100 m."], ["Bagaimana jika rugi terukur dikosongkan?", "Halaman tetap menampilkan batas terskala dan mengosongkan margin."], ["Apakah skala frekuensi mengganti tabel TIA lengkap?", "Tidak. sqrt(f/100) adalah perkiraan perencanaan dari batas 100 MHz yang diterbitkan."]],
      "pt-br": [["Isto certifica o campo?", "Não. Escala o limite publicado a 100 MHz. Um testador ainda precisa medir o canal instalado."], ["Por que o comprimento não pode passar de 100 m?", "O limite de canal publicado é definido para um canal de 100 m."], ["O que acontece se eu deixar a perda medida em branco?", "A página ainda mostra o limite escalado e deixa a margem vazia."], ["A escala de frequência substitui a tabela TIA completa?", "Não. sqrt(f/100) é uma aproximação de planejamento do limite publicado a 100 MHz."]]
    },
    errors: {
      en: { "bad-category": "Choose Cat5e, Cat6, or Cat6A.", "length-range": "Channel length must be greater than 0 m and at most 100 m.", "freq-range": "Frequency must be greater than 0 MHz and at most 500 MHz.", "measured-range": "Measured loss must be 0 dB or greater." },
      zh: { "bad-category": "请选择 Cat5e、Cat6 或 Cat6A。", "length-range": "信道长度须大于 0 m 且不超过 100 m。", "freq-range": "频率须大于 0 MHz 且不超过 500 MHz。", "measured-range": "实测损耗须大于或等于 0 dB。" },
      es: { "bad-category": "Elija Cat5e, Cat6 o Cat6A.", "length-range": "La longitud del canal debe ser mayor que 0 m y como máximo 100 m.", "freq-range": "La frecuencia debe ser mayor que 0 MHz y como máximo 500 MHz.", "measured-range": "La pérdida medida debe ser 0 dB o mayor." },
      id: { "bad-category": "Pilih Cat5e, Cat6, atau Cat6A.", "length-range": "Panjang kanal harus lebih dari 0 m dan paling banyak 100 m.", "freq-range": "Frekuensi harus lebih dari 0 MHz dan paling banyak 500 MHz.", "measured-range": "Rugi terukur harus 0 dB atau lebih." },
      "pt-br": { "bad-category": "Escolha Cat5e, Cat6 ou Cat6A.", "length-range": "O comprimento do canal deve ser maior que 0 m e no máximo 100 m.", "freq-range": "A frequência deve ser maior que 0 MHz e no máximo 500 MHz.", "measured-range": "A perda medida deve ser 0 dB ou maior." }
    },
    sources: [
      "https://tiaonline.org/what-we-do/standards/",
      "https://en.wikipedia.org/wiki/ISO/IEC_11801",
      "https://www.ieee802.org/3/"
    ],
    flowName: L("Check copper channel loss, then pathway fill", "先核对铜缆信道损耗，再看桥架填充", "Revise la pérdida del canal de cobre y después el llenado de la canalización", "Periksa rugi kanal tembaga, lalu isi jalur", "Verifique a perda do canal de cobre e depois o preenchimento da via"),
    flowDesc: L("Scale the channel insertion-loss limit, then check pathway fill for the same cable run.", "先缩放信道插入损耗限值，再核对同一条电缆路径的桥架填充。", "Escale el límite de pérdida de inserción y revise el llenado de la canalización del mismo tendido.", "Skala batas rugi sisipan kanal, lalu periksa isi jalur untuk rute kabel yang sama.", "Escale o limite de perda de inserção e verifique o preenchimento da via do mesmo percurso."),
    stepAction: L("Scale the channel loss limit and margin", "缩放信道损耗限值和余量", "Escale el límite de pérdida y el margen", "Skala batas rugi kanal dan margin", "Escale o limite de perda e a margem"),
    partnerAction: L("Check pathway fill for the same cable run", "核对同一条电缆路径的桥架填充", "Revise el llenado de la canalización del mismo tendido", "Periksa isi jalur untuk rute kabel yang sama", "Verifique o preenchimento da via do mesmo percurso")
  },
  {
    id: "clos-leaf-spine-radix-calculator",
    order: 91,
    category: "network",
    domain: "switching",
    icon: "LS",
    engine: "NEL_ClosRadix",
    primary: "oversub",
    partner: "data-center-network-convergence-fabric-capacity-planner",
    related: ["data-center-network-convergence-fabric-capacity-planner", "switch-uplink-oversubscription-calculator", "ieee8023-pcs-lane-rate-calculator"],
    workflow: "clos-radix-and-fabric",
    topic: { slug: "data-center-fabric-capacity", name: L("Data Center Fabric Capacity", "数据中心 Fabric 容量", "Capacidad del fabric del centro de datos", "Kapasitas fabric pusat data", "Capacidade do fabric do data center") },
    hero: L("LEAF-SPINE RADIX", "叶脊基数", "RADIX HOJA-ESPINA", "RADIX LEAF-SPINE", "RADIX FOLHA-ESPINHA"),
    name: L("Clos Leaf-Spine Radix Calculator", "Clos 叶脊基数计算器", "Calculadora de radix hoja-espina Clos", "Kalkulator radix leaf-spine Clos", "Calculadora de radix folha-espinha Clos"),
    seo: L(
      "Clos Leaf-Spine Radix Calculator | NetEngineerLab",
      "Clos 叶脊基数计算器 | NetEngineerLab",
      "Calculadora de radix hoja-espina Clos | NetEngineerLab",
      "Kalkulator radix leaf-spine Clos | NetEngineerLab",
      "Calculadora de radix folha-espinha Clos | NetEngineerLab"
    ),
    description: L(
      "Size a folded Clos from leaf downlinks, uplinks, leaf count, spine count, and spine radix, including oversubscription.",
      "根据叶交换机下行、上行、叶数量、脊数量和脊基数，估算折叠 Clos 的超订比和是否装得下。",
      "Dimensione un Clos plegado a partir de bajadas y subidas de hoja, número de hojas, número de espinas y radix de espina, incluida la sobresuscripción.",
      "Ukur Clos terlipat dari downlink dan uplink leaf, jumlah leaf, jumlah spine, dan radix spine, termasuk oversubscription.",
      "Dimensione um Clos dobrado a partir de downlinks e uplinks da folha, quantidade de folhas, quantidade de espinhas e radix da espinha, incluindo a sobressubscrição."
    ),
    tags: {
      en: ["Clos", "Leaf-spine", "Radix"], zh: ["Clos", "叶脊", "基数"], es: ["Clos", "Hoja-espina", "Radix"],
      id: ["Clos", "Leaf-spine", "Radix"], "pt-br": ["Clos", "Folha-espinha", "Radix"]
    },
    formula: L(
      "Oversubscription = leaf downlinks ÷ leaf uplinks. Host ports = leaves × downlinks. Fabric links = leaves × uplinks. Required spine radix = ceil(fabric links ÷ spines).",
      "超订比 = 叶下行 ÷ 叶上行。主机口 = 叶数量 × 下行。Fabric 链路 = 叶数量 × 上行。所需脊基数 = ceil(Fabric 链路 ÷ 脊数量)。",
      "Sobresuscripción = bajadas de hoja ÷ subidas de hoja. Puertos de host = hojas × bajadas. Enlaces de fabric = hojas × subidas. Radix de espina requerido = ceil(enlaces de fabric ÷ espinas).",
      "Oversubscription = downlink leaf ÷ uplink leaf. Port host = leaf × downlink. Tautan fabric = leaf × uplink. Radix spine yang dibutuhkan = ceil(tautan fabric ÷ spine).",
      "Sobressubscrição = downlinks da folha ÷ uplinks da folha. Portas de host = folhas × downlinks. Enlaces do fabric = folhas × uplinks. Radix de espinha necessário = ceil(enlaces do fabric ÷ espinhas)."
    ),
    about: L(
      "Eight leaves with 48 downlinks and 8 uplinks give 6:1 oversubscription and 384 host ports. The fabric has 64 links. Eight spines need a radix of 8. A spine radix of 32 fits. This sizes the Clos. It does not measure live fabric utilization.",
      "8 台叶交换机、每台 48 个下行和 8 个上行，超订比是 6:1，主机口 384 个。Fabric 有 64 条链路。8 台脊交换机需要基数 8。脊基数 32 装得下。这里估算 Clos 规模，不测量在线 Fabric 利用率。",
      "Ocho hojas con 48 bajadas y 8 subidas dan una sobresuscripción 6:1 y 384 puertos de host. El fabric tiene 64 enlaces. Ocho espinas necesitan un radix de 8. Un radix de 32 cabe. Aquí se dimensiona el Clos. No se mide la utilización en vivo.",
      "Delapan leaf dengan 48 downlink dan 8 uplink memberi oversubscription 6:1 dan 384 port host. Fabric punya 64 tautan. Delapan spine butuh radix 8. Radix 32 muat. Ini mengukur Clos. Utilisasi fabric langsung tidak diukur di sini.",
      "Oito folhas com 48 downlinks e 8 uplinks dão sobressubscrição 6:1 e 384 portas de host. O fabric tem 64 enlaces. Oito espinhas precisam de radix 8. Um radix de 32 cabe. Aqui dimensiona-se o Clos. A utilização ao vivo do fabric não é medida aqui."
    ),
    method: L(
      "A folded Clos connects every leaf to every spine with one link in this planning model. Leaf uplinks must equal the spine count. Each spine needs at least one port per leaf, so required spine radix is ceil(leaves × uplinks ÷ spines). The entered spine radix must be at least that value, and the leaf count cannot exceed the spine radix.",
      "本规划模型里，折叠 Clos 让每台叶交换机用一条链路连到每台脊交换机。叶上行必须等于脊数量。每台脊交换机至少要为每台叶交换机留一个口，因此所需脊基数是 ceil(叶数量 × 上行 ÷ 脊数量)。输入的脊基数不得小于该值，叶数量也不能超过脊基数。",
      "Un Clos plegado conecta cada hoja con cada espina con un enlace en este modelo. Las subidas de hoja deben igualar el número de espinas. Cada espina necesita al menos un puerto por hoja, así que el radix requerido es ceil(hojas × subidas ÷ espinas). El radix introducido no puede ser menor, y el número de hojas no puede superar el radix de espina.",
      "Clos terlipat menghubungkan setiap leaf ke setiap spine dengan satu tautan dalam model ini. Uplink leaf harus sama dengan jumlah spine. Tiap spine butuh setidaknya satu port per leaf, jadi radix yang dibutuhkan adalah ceil(leaf × uplink ÷ spine). Radix yang dimasukkan tidak boleh lebih kecil, dan jumlah leaf tidak boleh melebihi radix spine.",
      "Um Clos dobrado liga cada folha a cada espinha com um enlace neste modelo. Os uplinks da folha devem igualar a quantidade de espinhas. Cada espinha precisa de pelo menos uma porta por folha, então o radix necessário é ceil(folhas × uplinks ÷ espinhas). O radix informado não pode ser menor, e a quantidade de folhas não pode superar o radix da espinha."
    ),
    fields: [
      { id: "leafDownlinks", label: L("Leaf downlinks", "叶交换机下行", "Bajadas de hoja", "Downlink leaf", "Downlinks da folha"), value: "48", example: "48" },
      { id: "leafUplinks", label: L("Leaf uplinks", "叶交换机上行", "Subidas de hoja", "Uplink leaf", "Uplinks da folha"), value: "8", example: "6" },
      { id: "leafCount", label: L("Leaf switches", "叶交换机数量", "Conmutadores de hoja", "Switch leaf", "Switches de folha"), value: "8", example: "16" },
      { id: "spineCount", label: L("Spine switches", "脊交换机数量", "Conmutadores de espina", "Switch spine", "Switches de espinha"), value: "8", example: "8" },
      { id: "spineRadix", label: L("Spine radix", "脊交换机基数", "Radix de espina", "Radix spine", "Radix da espinha"), value: "32", example: "8" }
    ],
    outputs: [
      { id: "oversub", label: L("Oversubscription", "超订比", "Sobresuscripción", "Oversubscription", "Sobressubscrição"), unit: L(":1", ":1", ":1", ":1", ":1") },
      { id: "hostPorts", label: L("Host ports", "主机口", "Puertos de host", "Port host", "Portas de host"), unit: L("", "", "", "", "") },
      { id: "fabricLinks", label: L("Fabric links", "Fabric 链路", "Enlaces de fabric", "Tautan fabric", "Enlaces do fabric"), unit: L("", "", "", "", "") },
      { id: "requiredSpineRadix", label: L("Required spine radix", "所需脊基数", "Radix de espina requerido", "Radix spine yang dibutuhkan", "Radix de espinha necessário"), unit: L("", "", "", "", "") },
      { id: "maxLeaves", label: L("Maximum leaves", "最大叶数量", "Hojas máximas", "Leaf maksimum", "Folhas máximas"), unit: L("", "", "", "", "") },
      { id: "fit", label: L("Clos fit", "Clos 是否装得下", "Ajuste del Clos", "Kesesuaian Clos", "Ajuste do Clos"), unit: L("", "", "", "", "") }
    ],
    status: {
      en: { fits: "Fits", "does-not-fit": "Does not fit" },
      zh: { fits: "装得下", "does-not-fit": "装不下" },
      es: { fits: "Cabe", "does-not-fit": "No cabe" },
      id: { fits: "Muat", "does-not-fit": "Tidak muat" },
      "pt-br": { fits: "Cabe", "does-not-fit": "Não cabe" }
    },
    faq: {
      en: [["Why must leaf uplinks equal spine count?", "This model puts one link from each leaf to each spine."], ["Does a fit result mean the fabric is underutilized?", "No. Fit only checks port counts. Live utilization is a different calculation."], ["What does oversubscription 6 mean?", "Each leaf has six times as many downlinks as uplinks."], ["Can leaf count exceed spine radix?", "No. Each leaf needs a spine port."]],
      zh: [["为什么叶上行必须等于脊数量？", "本模型让每台叶交换机用一条链路连到每台脊交换机。"], ["装得下是否表示 Fabric 利用率低？", "不是。装得下只核对端口数量。在线利用率是另一项计算。"], ["超订比 6 是什么意思？", "每台叶交换机的下行是上行的六倍。"], ["叶数量可以超过脊基数吗？", "不可以。每台叶交换机都需要一个脊端口。"]],
      es: [["¿Por qué las subidas de hoja deben igualar el número de espinas?", "Este modelo pone un enlace de cada hoja a cada espina."], ["¿Un ajuste significa que el fabric está infrautilizado?", "No. El ajuste solo revisa recuentos de puertos. La utilización en vivo es otro cálculo."], ["¿Qué significa una sobresuscripción de 6?", "Cada hoja tiene seis veces más bajadas que subidas."], ["¿Puede el número de hojas superar el radix de espina?", "No. Cada hoja necesita un puerto de espina."]],
      id: [["Mengapa uplink leaf harus sama dengan jumlah spine?", "Model ini menaruh satu tautan dari setiap leaf ke setiap spine."], ["Apakah hasil muat berarti fabric kurang terpakai?", "Tidak. Muat hanya memeriksa jumlah port. Utilisasi langsung adalah perhitungan lain."], ["Apa arti oversubscription 6?", "Setiap leaf punya downlink enam kali uplink."], ["Bisakah jumlah leaf melebihi radix spine?", "Tidak. Setiap leaf butuh port spine."]],
      "pt-br": [["Por que os uplinks da folha devem igualar a quantidade de espinhas?", "Este modelo coloca um enlace de cada folha para cada espinha."], ["Um resultado de ajuste significa que o fabric está subutilizado?", "Não. O ajuste só confere contagens de portas. A utilização ao vivo é outro cálculo."], ["O que significa sobressubscrição 6?", "Cada folha tem seis vezes mais downlinks do que uplinks."], ["A quantidade de folhas pode superar o radix da espinha?", "Não. Cada folha precisa de uma porta de espinha."]]
    },
    errors: {
      en: { "down-range": "Leaf downlinks must be a whole number from 1 to 1024.", "up-range": "Leaf uplinks must be a whole number from 1 to 1024.", "leaf-range": "Leaf count must be a whole number from 1 to 1024.", "spine-range": "Spine count must be a whole number from 1 to 1024.", "radix-range": "Spine radix must be a whole number from 1 to 1024." },
      zh: { "down-range": "叶下行须为 1 到 1024 的整数。", "up-range": "叶上行须为 1 到 1024 的整数。", "leaf-range": "叶数量须为 1 到 1024 的整数。", "spine-range": "脊数量须为 1 到 1024 的整数。", "radix-range": "脊基数须为 1 到 1024 的整数。" },
      es: { "down-range": "Las bajadas de hoja deben ser un entero de 1 a 1024.", "up-range": "Las subidas de hoja deben ser un entero de 1 a 1024.", "leaf-range": "El número de hojas debe ser un entero de 1 a 1024.", "spine-range": "El número de espinas debe ser un entero de 1 a 1024.", "radix-range": "El radix de espina debe ser un entero de 1 a 1024." },
      id: { "down-range": "Downlink leaf harus bilangan bulat dari 1 sampai 1024.", "up-range": "Uplink leaf harus bilangan bulat dari 1 sampai 1024.", "leaf-range": "Jumlah leaf harus bilangan bulat dari 1 sampai 1024.", "spine-range": "Jumlah spine harus bilangan bulat dari 1 sampai 1024.", "radix-range": "Radix spine harus bilangan bulat dari 1 sampai 1024." },
      "pt-br": { "down-range": "Os downlinks da folha devem ser um inteiro de 1 a 1024.", "up-range": "Os uplinks da folha devem ser um inteiro de 1 a 1024.", "leaf-range": "A quantidade de folhas deve ser um inteiro de 1 a 1024.", "spine-range": "A quantidade de espinhas deve ser um inteiro de 1 a 1024.", "radix-range": "O radix da espinha deve ser um inteiro de 1 a 1024." }
    },
    sources: [
      "https://en.wikipedia.org/wiki/Clos_network",
      "https://www.ieee802.org/3/",
      "https://datatracker.ietf.org/doc/html/rfc7938"
    ],
    flowName: L("Size the Clos, then check fabric utilization", "先估算 Clos 规模，再看 Fabric 利用率", "Dimensione el Clos y después revise la utilización del fabric", "Ukur Clos, lalu periksa utilisasi fabric", "Dimensione o Clos e depois verifique a utilização do fabric"),
    flowDesc: L("Count leaf and spine ports, then check whether the fabric is oversubscribed in use.", "先统计叶脊端口，再核对 Fabric 在用时是否超订。", "Cuente los puertos de hoja y espina, y revise si el fabric está sobresuscrito en uso.", "Hitung port leaf dan spine, lalu periksa apakah fabric oversubscribe saat dipakai.", "Conte as portas de folha e espinha e verifique se o fabric está sobressubscrito em uso."),
    stepAction: L("Count host ports, fabric links and spine radix", "统计主机口、Fabric 链路和脊基数", "Cuente puertos de host, enlaces de fabric y radix de espina", "Hitung port host, tautan fabric, dan radix spine", "Conte portas de host, enlaces do fabric e radix da espinha"),
    partnerAction: L("Check live fabric utilization", "核对在线 Fabric 利用率", "Revise la utilización en vivo del fabric", "Periksa utilisasi fabric langsung", "Verifique a utilização ao vivo do fabric")
  },
  {
    id: "ieee8023-oma-power-calculator",
    order: 92,
    category: "optical",
    domain: "optical",
    icon: "OM",
    engine: "NEL_OmaPower",
    primary: "omaDbm",
    partner: "sfp-qsfp-compatibility-calculator",
    related: ["sfp-qsfp-compatibility-calculator", "optical-power-budget", "ieee8023-pcs-lane-rate-calculator"],
    workflow: "oma-and-module-check",
    topic: { slug: "optical-module-compatibility", name: L("Optical Module Compatibility", "光模块兼容性", "Compatibilidad de módulos ópticos", "Kompatibilitas modul optik", "Compatibilidade de módulos ópticos") },
    hero: L("OMA AND AVERAGE POWER", "OMA 与平均功率", "OMA Y POTENCIA MEDIA", "OMA DAN DAYA RATA-RATA", "OMA E POTÊNCIA MÉDIA"),
    name: L("IEEE 802.3 OMA Power Calculator", "IEEE 802.3 OMA 功率计算器", "Calculadora de potencia OMA IEEE 802.3", "Kalkulator daya OMA IEEE 802.3", "Calculadora de potência OMA IEEE 802.3"),
    seo: L(
      "IEEE 802.3 OMA Power Calculator | NetEngineerLab",
      "IEEE 802.3 OMA 功率计算器 | NetEngineerLab",
      "Calculadora de potencia OMA IEEE 802.3 | NetEngineerLab",
      "Kalkulator daya OMA IEEE 802.3 | NetEngineerLab",
      "Calculadora de potência OMA IEEE 802.3 | NetEngineerLab"
    ),
    description: L(
      "Convert IEEE 802.3 optical average power and OMA from extinction ratio, in either direction, for a module check.",
      "按消光比在 IEEE 802.3 光平均功率和 OMA 之间双向换算，用于光模块核对。",
      "Convierta la potencia óptica media y la OMA de IEEE 802.3 a partir de la relación de extinción, en ambos sentidos, para revisar un módulo.",
      "Ubah daya optik rata-rata IEEE 802.3 dan OMA dari rasio ekstinsi, dua arah, untuk pemeriksaan modul.",
      "Converta a potência óptica média e a OMA da IEEE 802.3 a partir da razão de extinção, nos dois sentidos, para conferir um módulo."
    ),
    tags: {
      en: ["OMA", "802.3", "Extinction ratio"], zh: ["OMA", "802.3", "消光比"], es: ["OMA", "802.3", "Extinción"],
      id: ["OMA", "802.3", "Rasio ekstinsi"], "pt-br": ["OMA", "802.3", "Extinção"]
    },
    formula: L(
      "ER linear = 10^(ER dB ÷ 10). OMA = 2 × Pavg × (ER − 1) ÷ (ER + 1). Average power = OMA × (ER + 1) ÷ (2 × (ER − 1)).",
      "线性消光比 = 10^(消光比 dB ÷ 10)。OMA = 2 × 平均功率 × (消光比 − 1) ÷ (消光比 + 1)。平均功率 = OMA × (消光比 + 1) ÷ (2 × (消光比 − 1))。",
      "ER lineal = 10^(ER dB ÷ 10). OMA = 2 × Pmedia × (ER − 1) ÷ (ER + 1). Potencia media = OMA × (ER + 1) ÷ (2 × (ER − 1)).",
      "ER linear = 10^(ER dB ÷ 10). OMA = 2 × Pavg × (ER − 1) ÷ (ER + 1). Daya rata-rata = OMA × (ER + 1) ÷ (2 × (ER − 1)).",
      "ER linear = 10^(ER dB ÷ 10). OMA = 2 × Pmédia × (ER − 1) ÷ (ER + 1). Potência média = OMA × (ER + 1) ÷ (2 × (ER − 1))."
    ),
    about: L(
      "An average power of −2 dBm with a 9 dB extinction ratio converts to a specific OMA in dBm. The reverse conversion returns −2 dBm. IEEE 802.3 optical clauses quote both average power and OMA. This page converts between them. It does not check module part numbers or a fiber power budget.",
      "平均功率 −2 dBm、消光比 9 dB 会换算成一个确定的 OMA（dBm）。反向换算回到 −2 dBm。IEEE 802.3 光条款同时给出平均功率和 OMA。本页在两者之间换算。它不核对模块型号，也不算光纤功率预算。",
      "Una potencia media de −2 dBm con una relación de extinción de 9 dB se convierte en una OMA concreta en dBm. La conversión inversa vuelve a −2 dBm. Las cláusulas ópticas de IEEE 802.3 citan potencia media y OMA. Esta página convierte entre ambas. No revisa números de parte ni un presupuesto de fibra.",
      "Daya rata-rata −2 dBm dengan rasio ekstinsi 9 dB berubah menjadi OMA tertentu dalam dBm. Konversi balik kembali ke −2 dBm. Klausul optik IEEE 802.3 menyebut daya rata-rata dan OMA. Halaman ini mengubah keduanya. Nomor suku cadang modul dan anggaran daya serat tidak diperiksa di sini.",
      "Uma potência média de −2 dBm com razão de extinção de 9 dB converte-se numa OMA específica em dBm. A conversão inversa volta a −2 dBm. As cláusulas ópticas da IEEE 802.3 citam potência média e OMA. Esta página converte entre as duas. Ela não confere números de peça nem um orçamento de fibra."
    ),
    method: L(
      "Optical modulation amplitude is the difference between the high and low optical levels. With extinction ratio r = P1/P0, average power is (P1 + P0)/2, so OMA = 2 × Pavg × (r − 1) / (r + 1). Enter extinction ratio from greater than 0 dB to 20 dB, and power from −40 dBm to 10 dBm.",
      "光调制幅度是高低光功率之差。消光比 r = P1/P0 时，平均功率是 (P1 + P0)/2，因此 OMA = 2 × 平均功率 × (r − 1) / (r + 1)。消光比须大于 0 dB 且不超过 20 dB，功率须在 −40 dBm 到 10 dBm。",
      "La amplitud de modulación óptica es la diferencia entre los niveles ópticos alto y bajo. Con relación de extinción r = P1/P0, la potencia media es (P1 + P0)/2, así que OMA = 2 × Pmedia × (r − 1) / (r + 1). Introduzca una relación de extinción mayor que 0 dB y como máximo 20 dB, y una potencia de −40 dBm a 10 dBm.",
      "Amplitudo modulasi optik adalah selisih tingkat optik tinggi dan rendah. Dengan rasio ekstinsi r = P1/P0, daya rata-rata adalah (P1 + P0)/2, jadi OMA = 2 × Pavg × (r − 1) / (r + 1). Masukkan rasio ekstinsi lebih dari 0 dB sampai 20 dB, dan daya dari −40 dBm sampai 10 dBm.",
      "A amplitude de modulação óptica é a diferença entre os níveis ópticos alto e baixo. Com razão de extinção r = P1/P0, a potência média é (P1 + P0)/2, então OMA = 2 × Pmédia × (r − 1) / (r + 1). Informe a razão de extinção maior que 0 dB e no máximo 20 dB, e a potência de −40 dBm a 10 dBm."
    ),
    fields: [
      { id: "mode", select: true, label: L("Conversion", "换算方向", "Conversión", "Konversi", "Conversão"), value: "avg-to-oma", example: "oma-to-avg", options: [
        { value: "avg-to-oma", label: L("Average power to OMA", "平均功率到 OMA", "Potencia media a OMA", "Daya rata-rata ke OMA", "Potência média para OMA") },
        { value: "oma-to-avg", label: L("OMA to average power", "OMA 到平均功率", "OMA a potencia media", "OMA ke daya rata-rata", "OMA para potência média") }
      ] },
      { id: "avgDbm", label: L("Average power", "平均功率", "Potencia media", "Daya rata-rata", "Potência média"), value: "-2", example: "-3", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
      { id: "omaDbm", label: L("OMA", "OMA", "OMA", "OMA", "OMA"), value: "-0.089", example: "-2", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
      { id: "erDb", label: L("Extinction ratio", "消光比", "Relación de extinción", "Rasio ekstinsi", "Razão de extinção"), value: "9", example: "8", unit: L("dB", "dB", "dB", "dB", "dB") }
    ],
    outputs: [
      { id: "omaDbm", label: L("OMA", "OMA", "OMA", "OMA", "OMA"), unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
      { id: "avgDbm", label: L("Average power", "平均功率", "Potencia media", "Daya rata-rata", "Potência média"), unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
      { id: "erLin", label: L("Linear extinction ratio", "线性消光比", "Relación de extinción lineal", "Rasio ekstinsi linear", "Razão de extinção linear"), unit: L("", "", "", "", "") },
      { id: "omaMw", label: L("OMA", "OMA", "OMA", "OMA", "OMA"), unit: L("mW", "mW", "mW", "mW", "mW") },
      { id: "avgMw", label: L("Average power", "平均功率", "Potencia media", "Daya rata-rata", "Potência média"), unit: L("mW", "mW", "mW", "mW", "mW") }
    ],
    faq: {
      en: [["Why does IEEE quote both average power and OMA?", "Receivers are specified on modulation amplitude, while many meters read average power."], ["Can extinction ratio be 0 dB?", "No. A 0 dB ratio means the high and low levels are equal, so OMA is zero."], ["Does this check a module part number?", "No. Open the SFP and QSFP compatibility checker for form factor and rate."], ["Is −2 dBm a launch power from a datasheet?", "It is a planning example. Use the module datasheet for a real launch power."]],
      zh: [["为什么 IEEE 同时给出平均功率和 OMA？", "接收机按调制幅度规定，而许多功率计读的是平均功率。"], ["消光比可以是 0 dB 吗？", "不可以。0 dB 表示高低电平相等，OMA 为零。"], ["这里会核对模块型号吗？", "不会。外形和速率请打开 SFP 与 QSFP 兼容性检查器。"], ["−2 dBm 是数据手册上的发射功率吗？", "这是规划示例。真实发射功率请用模块数据手册。"]],
      es: [["¿Por qué IEEE cita potencia media y OMA?", "Los receptores se especifican por amplitud de modulación, mientras muchos medidores leen potencia media."], ["¿Puede la relación de extinción ser 0 dB?", "No. Una relación de 0 dB significa que los niveles alto y bajo son iguales, así que la OMA es cero."], ["¿Esto revisa un número de parte?", "No. Abra el comprobador de compatibilidad SFP y QSFP para el factor de forma y la velocidad."], ["¿−2 dBm es una potencia de lanzamiento de una hoja de datos?", "Es un ejemplo de planificación. Use la hoja de datos del módulo para una potencia real."]],
      id: [["Mengapa IEEE menyebut daya rata-rata dan OMA?", "Penerima dispesifikasikan pada amplitudo modulasi, sementara banyak meter membaca daya rata-rata."], ["Bisakah rasio ekstinsi 0 dB?", "Tidak. Rasio 0 dB berarti tingkat tinggi dan rendah sama, jadi OMA nol."], ["Apakah ini memeriksa nomor suku cadang modul?", "Tidak. Buka pemeriksa kompatibilitas SFP dan QSFP untuk faktor bentuk dan laju."], ["Apakah −2 dBm daya luncur dari lembar data?", "Itu contoh perencanaan. Pakai lembar data modul untuk daya luncur nyata."]],
      "pt-br": [["Por que a IEEE cita potência média e OMA?", "Os receptores são especificados pela amplitude de modulação, enquanto muitos medidores leem potência média."], ["A razão de extinção pode ser 0 dB?", "Não. Uma razão de 0 dB significa que os níveis alto e baixo são iguais, então a OMA é zero."], ["Isto confere um número de peça?", "Não. Abra o verificador de compatibilidade SFP e QSFP para o fator de forma e a taxa."], ["−2 dBm é uma potência de lançamento de um datasheet?", "É um exemplo de planejamento. Use o datasheet do módulo para uma potência real."]]
    },
    errors: {
      en: { "bad-mode": "Choose average power to OMA, or OMA to average power.", "er-range": "Extinction ratio must be greater than 0 dB and at most 20 dB.", "power-range": "Power must be from −40 dBm to 10 dBm." },
      zh: { "bad-mode": "请选择平均功率到 OMA，或 OMA 到平均功率。", "er-range": "消光比须大于 0 dB 且不超过 20 dB。", "power-range": "功率须在 −40 dBm 到 10 dBm。" },
      es: { "bad-mode": "Elija potencia media a OMA, u OMA a potencia media.", "er-range": "La relación de extinción debe ser mayor que 0 dB y como máximo 20 dB.", "power-range": "La potencia debe estar entre −40 dBm y 10 dBm." },
      id: { "bad-mode": "Pilih daya rata-rata ke OMA, atau OMA ke daya rata-rata.", "er-range": "Rasio ekstinsi harus lebih dari 0 dB dan paling banyak 20 dB.", "power-range": "Daya harus dari −40 dBm sampai 10 dBm." },
      "pt-br": { "bad-mode": "Escolha potência média para OMA, ou OMA para potência média.", "er-range": "A razão de extinção deve ser maior que 0 dB e no máximo 20 dB.", "power-range": "A potência deve ficar entre −40 dBm e 10 dBm." }
    },
    sources: [
      "https://standards.ieee.org/ieee/802.3/10422/",
      "https://en.wikipedia.org/wiki/Optical_modulation_amplitude",
      "https://www.ieee802.org/3/"
    ],
    flowName: L("Convert OMA, then check the module", "先换算 OMA，再核对光模块", "Convierta la OMA y después revise el módulo", "Ubah OMA, lalu periksa modul", "Converta a OMA e depois confira o módulo"),
    flowDesc: L("Convert average power and OMA, then check the module form factor and rate.", "先换算平均功率和 OMA，再核对模块外形和速率。", "Convierta potencia media y OMA, y revise el factor de forma y la velocidad del módulo.", "Ubah daya rata-rata dan OMA, lalu periksa faktor bentuk dan laju modul.", "Converta potência média e OMA e confira o fator de forma e a taxa do módulo."),
    stepAction: L("Convert average power and OMA", "换算平均功率和 OMA", "Convierta potencia media y OMA", "Ubah daya rata-rata dan OMA", "Converta potência média e OMA"),
    partnerAction: L("Check SFP and QSFP compatibility", "核对 SFP 与 QSFP 兼容性", "Revise la compatibilidad SFP y QSFP", "Periksa kompatibilitas SFP dan QSFP", "Verifique a compatibilidade SFP e QSFP")
  },
  {
    id: "ieee8023-pcs-lane-rate-calculator",
    order: 93,
    category: "optical",
    domain: "optical",
    icon: "LR",
    engine: "NEL_PcsLane",
    primary: "laneRateGbps",
    partner: "optical-power-budget",
    related: ["optical-power-budget", "sfp-qsfp-compatibility-calculator", "ieee8023-oma-power-calculator"],
    workflow: "pcs-lane-and-budget",
    topic: { slug: "optical-module-compatibility", name: L("Optical Module Compatibility", "光模块兼容性", "Compatibilidad de módulos ópticos", "Kompatibilitas modul optik", "Compatibilidade de módulos ópticos") },
    hero: L("PCS LANE RATE", "PCS 通道速率", "VELOCIDAD DE CARRIL PCS", "LAJU JALUR PCS", "TAXA DE VIA PCS"),
    name: L("IEEE 802.3 PCS Lane Rate Calculator", "IEEE 802.3 PCS 通道速率计算器", "Calculadora de velocidad de carril PCS IEEE 802.3", "Kalkulator laju jalur PCS IEEE 802.3", "Calculadora de taxa de via PCS IEEE 802.3"),
    seo: L(
      "IEEE 802.3 PCS Lane Rate Calculator | NetEngineerLab",
      "IEEE 802.3 PCS 通道速率计算器 | NetEngineerLab",
      "Calculadora de carril PCS IEEE 802.3 | NetEngineerLab",
      "Kalkulator laju jalur PCS IEEE 802.3 | NetEngineerLab",
      "Calculadora de via PCS IEEE 802.3 | NetEngineerLab"
    ),
    description: L(
      "Divide an IEEE 802.3 aggregate rate by the PCS lane count, then convert NRZ or PAM4 lane rate into baud.",
      "用 IEEE 802.3 聚合速率除以 PCS 通道数，再把 NRZ 或 PAM4 通道速率换成波特率。",
      "Divida una velocidad agregada IEEE 802.3 por el número de carriles PCS y convierta la velocidad NRZ o PAM4 en baudios.",
      "Bagi laju agregat IEEE 802.3 dengan jumlah jalur PCS, lalu ubah laju jalur NRZ atau PAM4 menjadi baud.",
      "Divida uma taxa agregada IEEE 802.3 pelo número de vias PCS e converta a taxa NRZ ou PAM4 em baud."
    ),
    tags: {
      en: ["PCS", "Lane rate", "PAM4"], zh: ["PCS", "通道速率", "PAM4"], es: ["PCS", "Carril", "PAM4"],
      id: ["PCS", "Laju jalur", "PAM4"], "pt-br": ["PCS", "Via", "PAM4"]
    },
    formula: L(
      "Lane rate = aggregate rate ÷ lane count. NRZ baud = lane rate. PAM4 baud = lane rate ÷ 2.",
      "通道速率 = 聚合速率 ÷ 通道数。NRZ 波特率 = 通道速率。PAM4 波特率 = 通道速率 ÷ 2。",
      "Velocidad de carril = velocidad agregada ÷ número de carriles. Baudios NRZ = velocidad de carril. Baudios PAM4 = velocidad de carril ÷ 2.",
      "Laju jalur = laju agregat ÷ jumlah jalur. Baud NRZ = laju jalur. Baud PAM4 = laju jalur ÷ 2.",
      "Taxa da via = taxa agregada ÷ número de vias. Baud NRZ = taxa da via. Baud PAM4 = taxa da via ÷ 2."
    ),
    about: L(
      "100 Gbps on 4 NRZ lanes is 25 Gbps and 25 GBd per lane. 400 Gbps on 8 PAM4 lanes is 50 Gbps and 25 GBd per lane. This page divides the aggregate rate. It does not apply a line-coding overhead or a fiber power budget.",
      "100 Gbps 走 4 条 NRZ 通道时，每通道 25 Gbps、25 GBd。400 Gbps 走 8 条 PAM4 通道时，每通道 50 Gbps、25 GBd。本页只做聚合速率除法。它不加线路编码开销，也不算光纤功率预算。",
      "100 Gbps en 4 carriles NRZ son 25 Gbps y 25 GBd por carril. 400 Gbps en 8 carriles PAM4 son 50 Gbps y 25 GBd por carril. Esta página divide la velocidad agregada. No aplica una sobrecarga de codificación de línea ni un presupuesto de fibra.",
      "100 Gbps pada 4 jalur NRZ adalah 25 Gbps dan 25 GBd per jalur. 400 Gbps pada 8 jalur PAM4 adalah 50 Gbps dan 25 GBd per jalur. Halaman ini membagi laju agregat. Overhead pengodean jalur dan anggaran daya serat tidak dihitung di sini.",
      "100 Gbps em 4 vias NRZ são 25 Gbps e 25 GBd por via. 400 Gbps em 8 vias PAM4 são 50 Gbps e 25 GBd por via. Esta página divide a taxa agregada. Ela não aplica sobrecarga de codificação de linha nem um orçamento de fibra."
    ),
    method: L(
      "IEEE 802.3 PCS stripes an aggregate MAC rate across a stated number of lanes. NRZ carries one bit per symbol, so baud equals the lane bit rate. PAM4 carries two bits per symbol, so baud is half the lane bit rate. Lane count must be a whole number from 1 to 16.",
      "IEEE 802.3 PCS 把聚合 MAC 速率条带化到给定数量的通道上。NRZ 每个符号 1 比特，因此波特率等于通道比特率。PAM4 每个符号 2 比特，因此波特率是通道比特率的一半。通道数须为 1 到 16 的整数。",
      "El PCS de IEEE 802.3 reparte una velocidad MAC agregada entre un número declarado de carriles. NRZ lleva un bit por símbolo, así que los baudios igualan la velocidad de bits del carril. PAM4 lleva dos bits por símbolo, así que los baudios son la mitad. El número de carriles debe ser un entero de 1 a 16.",
      "PCS IEEE 802.3 membagi laju MAC agregat ke sejumlah jalur yang dinyatakan. NRZ membawa satu bit per simbol, jadi baud sama dengan laju bit jalur. PAM4 membawa dua bit per simbol, jadi baud setengahnya. Jumlah jalur harus bilangan bulat dari 1 sampai 16.",
      "O PCS da IEEE 802.3 reparte uma taxa MAC agregada por um número declarado de vias. NRZ leva um bit por símbolo, então o baud iguala a taxa de bits da via. PAM4 leva dois bits por símbolo, então o baud é a metade. O número de vias deve ser um inteiro de 1 a 16."
    ),
    fields: [
      { id: "aggregateGbps", label: L("Aggregate rate", "聚合速率", "Velocidad agregada", "Laju agregat", "Taxa agregada"), value: "100", example: "400", unit: L("Gbps", "Gbps", "Gbps", "Gbps", "Gbps") },
      { id: "laneCount", label: L("PCS lanes", "PCS 通道数", "Carriles PCS", "Jalur PCS", "Vias PCS"), value: "4", example: "8" },
      { id: "modulation", select: true, label: L("Modulation", "调制", "Modulación", "Modulasi", "Modulação"), value: "nrz", example: "pam4", options: [
        { value: "nrz", label: L("NRZ", "NRZ", "NRZ", "NRZ", "NRZ") },
        { value: "pam4", label: L("PAM4", "PAM4", "PAM4", "PAM4", "PAM4") }
      ] }
    ],
    outputs: [
      { id: "laneRateGbps", label: L("Lane rate", "通道速率", "Velocidad de carril", "Laju jalur", "Taxa da via"), unit: L("Gbps", "Gbps", "Gbps", "Gbps", "Gbps") },
      { id: "baudGBd", label: L("Lane baud", "通道波特率", "Baudios de carril", "Baud jalur", "Baud da via"), unit: L("GBd", "GBd", "GBd", "GBd", "GBd") },
      { id: "bitsPerSymbol", label: L("Bits per symbol", "每符号比特", "Bits por símbolo", "Bit per simbol", "Bits por símbolo"), unit: L("", "", "", "", "") },
      { id: "laneCount", label: L("PCS lanes", "PCS 通道数", "Carriles PCS", "Jalur PCS", "Vias PCS"), unit: L("", "", "", "", "") }
    ],
    faq: {
      en: [["Does this include 64b/66b overhead?", "No. It divides the stated aggregate rate. Line-coding overhead is a different calculation."], ["Why is PAM4 baud half the lane rate?", "PAM4 carries two bits per symbol."], ["Is 100G always four lanes?", "No. Enter the lane count from the module or PCS clause you are checking."], ["Does this size a fiber budget?", "No. Open the optical power budget calculator after you know the lane rate."]],
      zh: [["这里包含 64b/66b 开销吗？", "不包含。这里只除以给出的聚合速率。线路编码开销是另一项计算。"], ["为什么 PAM4 波特率是通道速率的一半？", "PAM4 每个符号携带 2 比特。"], ["100G 一定是四通道吗？", "不是。请按你正在核对的模块或 PCS 条款输入通道数。"], ["这里会算光纤预算吗？", "不会。知道通道速率后再打开光功率预算计算器。"]],
      es: [["¿Esto incluye la sobrecarga 64b/66b?", "No. Divide la velocidad agregada indicada. La sobrecarga de codificación de línea es otro cálculo."], ["¿Por qué los baudios PAM4 son la mitad de la velocidad de carril?", "PAM4 lleva dos bits por símbolo."], ["¿100G siempre son cuatro carriles?", "No. Introduzca el número de carriles del módulo o de la cláusula PCS que está revisando."], ["¿Esto dimensiona un presupuesto de fibra?", "No. Abra la calculadora de presupuesto óptico cuando conozca la velocidad de carril."]],
      id: [["Apakah ini mencakup overhead 64b/66b?", "Tidak. Ini membagi laju agregat yang dinyatakan. Overhead pengodean jalur adalah perhitungan lain."], ["Mengapa baud PAM4 setengah laju jalur?", "PAM4 membawa dua bit per simbol."], ["Apakah 100G selalu empat jalur?", "Tidak. Masukkan jumlah jalur dari modul atau klausul PCS yang sedang diperiksa."], ["Apakah ini mengukur anggaran serat?", "Tidak. Buka kalkulator anggaran daya optik setelah laju jalur diketahui."]],
      "pt-br": [["Isto inclui a sobrecarga 64b/66b?", "Não. Divide a taxa agregada informada. A sobrecarga de codificação de linha é outro cálculo."], ["Por que o baud PAM4 é metade da taxa da via?", "PAM4 leva dois bits por símbolo."], ["100G é sempre quatro vias?", "Não. Informe o número de vias do módulo ou da cláusula PCS que você está conferindo."], ["Isto dimensiona um orçamento de fibra?", "Não. Abra a calculadora de orçamento óptico depois de conhecer a taxa da via."]]
    },
    errors: {
      en: { "rate-range": "Aggregate rate must be greater than 0 Gbps and at most 1600 Gbps.", "lane-range": "Lane count must be a whole number from 1 to 16.", "bad-modulation": "Choose NRZ or PAM4." },
      zh: { "rate-range": "聚合速率须大于 0 Gbps 且不超过 1600 Gbps。", "lane-range": "通道数须为 1 到 16 的整数。", "bad-modulation": "请选择 NRZ 或 PAM4。" },
      es: { "rate-range": "La velocidad agregada debe ser mayor que 0 Gbps y como máximo 1600 Gbps.", "lane-range": "El número de carriles debe ser un entero de 1 a 16.", "bad-modulation": "Elija NRZ o PAM4." },
      id: { "rate-range": "Laju agregat harus lebih dari 0 Gbps dan paling banyak 1600 Gbps.", "lane-range": "Jumlah jalur harus bilangan bulat dari 1 sampai 16.", "bad-modulation": "Pilih NRZ atau PAM4." },
      "pt-br": { "rate-range": "A taxa agregada deve ser maior que 0 Gbps e no máximo 1600 Gbps.", "lane-range": "O número de vias deve ser um inteiro de 1 a 16.", "bad-modulation": "Escolha NRZ ou PAM4." }
    },
    sources: [
      "https://standards.ieee.org/ieee/802.3/10422/",
      "https://en.wikipedia.org/wiki/Physical_Coding_Sublayer",
      "https://www.ieee802.org/3/"
    ],
    flowName: L("Split the PCS lanes, then check the fiber budget", "先拆 PCS 通道，再核对光纤预算", "Separe los carriles PCS y después revise el presupuesto de fibra", "Pisahkan jalur PCS, lalu periksa anggaran serat", "Separe as vias PCS e depois verifique o orçamento de fibra"),
    flowDesc: L("Divide the aggregate rate across lanes, then check the optical power budget.", "先把聚合速率分到各通道，再核对光功率预算。", "Divida la velocidad agregada entre carriles y revise el presupuesto de potencia óptica.", "Bagi laju agregat ke jalur, lalu periksa anggaran daya optik.", "Divida a taxa agregada pelas vias e verifique o orçamento de potência óptica."),
    stepAction: L("Divide the aggregate rate and convert baud", "拆分聚合速率并换算波特率", "Divida la velocidad agregada y convierta los baudios", "Bagi laju agregat dan ubah baud", "Divida a taxa agregada e converta o baud"),
    partnerAction: L("Check the optical power budget", "核对光功率预算", "Revise el presupuesto de potencia óptica", "Periksa anggaran daya optik", "Verifique o orçamento de potência óptica")
  }
];
