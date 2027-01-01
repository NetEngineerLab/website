"use strict";

function L(en, zh, es, id, pt) {
  return { en, zh, es, id, "pt-br": pt };
}

function A(en, zh, es, id, pt) {
  return { en, zh, es, id, "pt-br": pt };
}

module.exports = [
  {
    slug: "5g-wireless-radio-planning",
    relatedTopics: ["wifi-coverage-capacity", "microwave-point-to-point-links"],
    tools: [
      "5g-nr-throughput-calculator",
      "5g-nr-link-budget-coverage-calculator",
      "ran-fronthaul-bandwidth-calculator",
      "wireless-link-budget-calculator"
    ],
    title: L(
      "5G NR Radio Planning | TS 38.306, MAPL | NetEngineerLab",
      "5G NR 无线规划｜TS 38.306 峰值、MAPL | NetEngineerLab",
      "Planificación radio 5G NR | TS 38.306, MAPL | NetEngineerLab",
      "Perencanaan radio 5G NR | TS 38.306, MAPL | NetEngineerLab",
      "Planejamento de rádio 5G NR | TS 38.306, MAPL | NetEngineerLab"
    ),
    description: L(
      "Read 3GPP TS 38.306 peak rates, TR 38.901 MAPL and cell radius, then size eCPRI fronthaul and verify the RF link budget.",
      "先读 3GPP TS 38.306 峰值速率和 TR 38.901 的 MAPL 与小区半径，再核算 eCPRI 前传并核对射频链路预算。",
      "Lea las tasas pico de 3GPP TS 38.306, el MAPL y el radio TR 38.901, y dimensione el fronthaul eCPRI y el presupuesto RF.",
      "Baca laju puncak 3GPP TS 38.306, MAPL dan radius sel TR 38.901, lalu ukur fronthaul eCPRI dan anggaran tautan RF.",
      "Leia as taxas de pico 3GPP TS 38.306, o MAPL e o raio TR 38.901, depois dimensione o fronthaul eCPRI e o orçamento RF."
    ),
    h1: L("5G NR Wireless Access and Cell Planning", "5G NR 无线接入与小区规划", "Acceso radio 5G NR y planificación de celdas", "Akses radio 5G NR dan perencanaan sel", "Acesso rádio 5G NR e planejamento de células"),
    eyebrow: L("5G NR", "5G NR", "5G NR", "5G NR", "5G NR"),
    lead: L(
      "Start with the TS 38.306 peak rate, then the TR 38.901 MAPL and cell radius. Fronthaul bandwidth and a point-to-point RF budget are separate checks. Wi-Fi AP counts stay on the Wi-Fi topic.",
      "先看 3GPP TS 38.306 峰值速率，再看 TR 38.901 的最大允许路径损耗（MAPL）和小区半径。前传带宽和点对点射频预算是另外两项核对。Wi-Fi 的 AP 数量留在 Wi-Fi 专题。",
      "Empiece por la tasa pico de TS 38.306 y después el MAPL y el radio de celda de TR 38.901. El fronthaul y el presupuesto RF punto a punto son comprobaciones aparte. El recuento de AP Wi-Fi queda en el tema Wi-Fi.",
      "Mulai dari laju puncak TS 38.306, lalu MAPL dan radius sel TR 38.901. Bandwidth fronthaul dan anggaran RF titik-ke-titik adalah pemeriksaan terpisah. Jumlah AP Wi-Fi tetap di topik Wi-Fi.",
      "Comece pela taxa de pico da TS 38.306 e depois o MAPL e o raio de célula da TR 38.901. A banda de fronthaul e o orçamento RF ponto a ponto são checagens separadas. A contagem de APs Wi-Fi fica no tópico Wi-Fi."
    ),
    meta: L(["Peak rate", "MAPL", "Fronthaul", "Link budget"], ["峰值速率", "MAPL", "前传", "链路预算"], ["Tasa pico", "MAPL", "Fronthaul", "Presupuesto"], ["Laju puncak", "MAPL", "Fronthaul", "Anggaran tautan"], ["Taxa de pico", "MAPL", "Fronthaul", "Orçamento"]),
    start: {
      en: (h) => `To estimate a carrier peak, enter bandwidth, SCS, MIMO layers and modulation in <a href="${h.tool("5g-nr-throughput-calculator")}">5G NR Peak Throughput Calculator</a>. Then enter the radio and the UMa, UMi or RMa model in <a href="${h.tool("5g-nr-link-budget-coverage-calculator")}">5G NR Link Budget Coverage Calculator</a> and read MAPL, the limiting direction and cell radius. Size the BBU/DU to RRU/RU hop in <a href="${h.tool("ran-fronthaul-bandwidth-calculator")}">RAN Fronthaul Bandwidth Calculator</a>. A microwave or other RF hop still uses <a href="${h.tool("wireless-link-budget-calculator")}">Wireless Link Budget Calculator</a>.`,
      zh: (h) => `要估算载波峰值，在 <a href="${h.tool("5g-nr-throughput-calculator")}">5G NR 峰值吞吐计算器</a> 里填入带宽、子载波间隔（SCS）、MIMO 层数和调制。再在 <a href="${h.tool("5g-nr-link-budget-coverage-calculator")}">5G NR 链路预算与覆盖半径计算器</a> 里选择 UMa、UMi 或 RMa，读出 MAPL、受限方向和小区半径。BBU/DU 到 RRU/RU 的前传用 <a href="${h.tool("ran-fronthaul-bandwidth-calculator")}">RAN 前传带宽计算器</a>。微波或其他射频跳距仍用 <a href="${h.tool("wireless-link-budget-calculator")}">无线链路预算计算器</a>。`,
      es: (h) => `Para estimar el pico de una portadora, introduzca ancho de banda, SCS, capas MIMO y modulación en <a href="${h.tool("5g-nr-throughput-calculator")}">Calculadora de caudal pico 5G NR</a>. Después elija UMa, UMi o RMa en <a href="${h.tool("5g-nr-link-budget-coverage-calculator")}">Calculadora de presupuesto y cobertura 5G NR</a> y lea el MAPL, el sentido limitante y el radio. Dimensione el salto BBU/DU a RRU/RU en <a href="${h.tool("ran-fronthaul-bandwidth-calculator")}">Calculadora de ancho de banda de fronthaul RAN</a>. Un vano de microondas sigue en <a href="${h.tool("wireless-link-budget-calculator")}">Calculadora de presupuesto de enlace inalámbrico</a>.`,
      id: (h) => `Untuk memperkirakan puncak pembawa, masukkan lebar pita, SCS, lapisan MIMO, dan modulasi di <a href="${h.tool("5g-nr-throughput-calculator")}">Kalkulator throughput puncak 5G NR</a>. Lalu pilih UMa, UMi, atau RMa di <a href="${h.tool("5g-nr-link-budget-coverage-calculator")}">Kalkulator anggaran tautan dan cakupan 5G NR</a> dan baca MAPL, arah pembatas, serta radius sel. Ukur hop BBU/DU ke RRU/RU di <a href="${h.tool("ran-fronthaul-bandwidth-calculator")}">Kalkulator bandwidth fronthaul RAN</a>. Hop gelombang mikro tetap memakai <a href="${h.tool("wireless-link-budget-calculator")}">Kalkulator anggaran tautan nirkabel</a>.`,
      "pt-br": (h) => `Para estimar o pico de uma portadora, informe largura de banda, SCS, camadas MIMO e modulação em <a href="${h.tool("5g-nr-throughput-calculator")}">Calculadora de vazão de pico 5G NR</a>. Depois escolha UMa, UMi ou RMa em <a href="${h.tool("5g-nr-link-budget-coverage-calculator")}">Calculadora de orçamento e cobertura 5G NR</a> e leia o MAPL, o sentido limitante e o raio. Dimensione o salto BBU/DU até RRU/RU em <a href="${h.tool("ran-fronthaul-bandwidth-calculator")}">Calculadora de banda de fronthaul RAN</a>. Um vão de micro-ondas continua em <a href="${h.tool("wireless-link-budget-calculator")}">Calculadora de orçamento de enlace sem fio</a>.`
    },
    checks: {
      en: () => `TS 38.306 peak throughput is the arithmetic of the bandwidth, SCS, layers, modulation and carrier aggregation you enter. TR 38.901 MAPL and cell radius use the UMa, UMi or RMa model you select. Fronthaul bandwidth comes from sample rate, I/Q bits, streams, control-word overhead and line coding, then is compared with the interface rate. A passing peak rate does not prove coverage, and a cell radius does not size the fronthaul.`,
      zh: () => `TS 38.306 峰值吞吐是你填入的带宽、SCS、层数、调制和载波聚合的运算结果。TR 38.901 的 MAPL 和小区半径取决于你选的 UMa、UMi 或 RMa。前传带宽由采样率、I/Q 位宽、流数、控制字开销和线路编码算出，再和接口速率比较。峰值通过不能证明覆盖，小区半径也不能代替前传核算。`,
      es: () => `El caudal pico de TS 38.306 es la aritmética del ancho de banda, SCS, capas, modulación y agregación que introduce. El MAPL y el radio de TR 38.901 usan el modelo UMa, UMi o RMa elegido. El fronthaul sale de la tasa de muestreo, los bits I/Q, los flujos, la palabra de control y la codificación, y se compara con la interfaz. Un pico aprobado no demuestra la cobertura, y el radio no dimensiona el fronthaul.`,
      id: () => `Throughput puncak TS 38.306 adalah hitungan lebar pita, SCS, lapisan, modulasi, dan agregasi yang Anda masukkan. MAPL dan radius TR 38.901 memakai model UMa, UMi, atau RMa yang dipilih. Bandwidth fronthaul berasal dari laju sampel, bit I/Q, aliran, overhead kata kontrol, dan pengodean, lalu dibandingkan dengan laju antarmuka. Laju puncak yang lulus tidak membuktikan cakupan, dan radius sel tidak mengukur fronthaul.`,
      "pt-br": () => `A vazão de pico da TS 38.306 é a conta da largura de banda, SCS, camadas, modulação e agregação que você informa. O MAPL e o raio da TR 38.901 usam o modelo UMa, UMi ou RMa escolhido. A banda de fronthaul sai da taxa de amostragem, dos bits I/Q, dos fluxos, da palavra de controle e da codificação, e é comparada com a interface. Um pico aprovado não prova a cobertura, e o raio não dimensiona o fronthaul.`
    },
    sequence: {
      en: ["Write the carrier bandwidth, SCS, layers and the clutter model.", "Read downlink and uplink peak rates from TS 38.306.", "Read MAPL, the limiting direction and the TR 38.901 cell radius.", "Size eCPRI or CPRI fronthaul against the interface rate.", "If a separate RF hop is in the path, check EIRP, FSPL and fade margin."],
      zh: ["写下载波带宽、SCS、层数和传播模型。", "按 TS 38.306 读取上下行峰值速率。", "读取 MAPL、受限方向和 TR 38.901 小区半径。", "按接口速率核算 eCPRI 或 CPRI 前传。", "路径上若还有独立射频跳距，再核对 EIRP、FSPL 和衰落余量。"],
      es: ["Anote el ancho de banda, el SCS, las capas y el modelo de clutter.", "Lea las tasas pico de bajada y subida de TS 38.306.", "Lea el MAPL, el sentido limitante y el radio TR 38.901.", "Dimensione el fronthaul eCPRI o CPRI frente a la interfaz.", "Si hay otro vano RF, compruebe EIRP, FSPL y margen de desvanecimiento."],
      id: ["Tulis lebar pita pembawa, SCS, lapisan, dan model clutter.", "Baca laju puncak unduh dan unggah dari TS 38.306.", "Baca MAPL, arah pembatas, dan radius sel TR 38.901.", "Ukur fronthaul eCPRI atau CPRI terhadap laju antarmuka.", "Jika ada hop RF terpisah, periksa EIRP, FSPL, dan margin fading."],
      "pt-br": ["Anote a largura de banda, o SCS, as camadas e o modelo de clutter.", "Leia as taxas de pico de descida e subida da TS 38.306.", "Leia o MAPL, o sentido limitante e o raio TR 38.901.", "Dimensione o fronthaul eCPRI ou CPRI contra a interface.", "Se houver outro vão RF, confira EIRP, FSPL e margem de desvanecimento."]
    },
    tasks: {
      en: (h) => [
        ["Read the peak rate", `Use <a href="${h.tool("5g-nr-throughput-calculator")}">5G NR Peak Throughput Calculator</a> for TS 38.306 downlink and uplink peaks.`],
        ["Read MAPL and cell radius", `Use <a href="${h.tool("5g-nr-link-budget-coverage-calculator")}">5G NR Link Budget Coverage Calculator</a> for UMa, UMi or RMa.`],
        ["Size the fronthaul", `Use <a href="${h.tool("ran-fronthaul-bandwidth-calculator")}">RAN Fronthaul Bandwidth Calculator</a> for the BBU/DU to RRU/RU hop.`],
        ["Check a separate RF hop", `Use <a href="${h.tool("wireless-link-budget-calculator")}">Wireless Link Budget Calculator</a> for EIRP, FSPL and fade margin.`]
      ],
      zh: (h) => [
        ["读取峰值速率", `用 <a href="${h.tool("5g-nr-throughput-calculator")}">5G NR 峰值吞吐计算器</a> 看 TS 38.306 上下行峰值。`],
        ["读取 MAPL 和小区半径", `用 <a href="${h.tool("5g-nr-link-budget-coverage-calculator")}">5G NR 链路预算与覆盖半径计算器</a> 选择 UMa、UMi 或 RMa。`],
        ["核算前传", `用 <a href="${h.tool("ran-fronthaul-bandwidth-calculator")}">RAN 前传带宽计算器</a> 核算 BBU/DU 到 RRU/RU。`],
        ["核对独立射频跳距", `用 <a href="${h.tool("wireless-link-budget-calculator")}">无线链路预算计算器</a> 看 EIRP、FSPL 和衰落余量。`]
      ],
      es: (h) => [
        ["Leer la tasa pico", `Use <a href="${h.tool("5g-nr-throughput-calculator")}">Calculadora de caudal pico 5G NR</a> para los picos de TS 38.306.`],
        ["Leer MAPL y radio", `Use <a href="${h.tool("5g-nr-link-budget-coverage-calculator")}">Calculadora de presupuesto y cobertura 5G NR</a> para UMa, UMi o RMa.`],
        ["Dimensionar el fronthaul", `Use <a href="${h.tool("ran-fronthaul-bandwidth-calculator")}">Calculadora de ancho de banda de fronthaul RAN</a> para el salto BBU/DU a RRU/RU.`],
        ["Revisar otro vano RF", `Use <a href="${h.tool("wireless-link-budget-calculator")}">Calculadora de presupuesto de enlace inalámbrico</a> para EIRP, FSPL y margen.`]
      ],
      id: (h) => [
        ["Baca laju puncak", `Pakai <a href="${h.tool("5g-nr-throughput-calculator")}">Kalkulator throughput puncak 5G NR</a> untuk puncak TS 38.306.`],
        ["Baca MAPL dan radius", `Pakai <a href="${h.tool("5g-nr-link-budget-coverage-calculator")}">Kalkulator anggaran tautan dan cakupan 5G NR</a> untuk UMa, UMi, atau RMa.`],
        ["Ukur fronthaul", `Pakai <a href="${h.tool("ran-fronthaul-bandwidth-calculator")}">Kalkulator bandwidth fronthaul RAN</a> untuk hop BBU/DU ke RRU/RU.`],
        ["Periksa hop RF terpisah", `Pakai <a href="${h.tool("wireless-link-budget-calculator")}">Kalkulator anggaran tautan nirkabel</a> untuk EIRP, FSPL, dan margin fading.`]
      ],
      "pt-br": (h) => [
        ["Ler a taxa de pico", `Use <a href="${h.tool("5g-nr-throughput-calculator")}">Calculadora de vazão de pico 5G NR</a> para os picos da TS 38.306.`],
        ["Ler MAPL e raio", `Use <a href="${h.tool("5g-nr-link-budget-coverage-calculator")}">Calculadora de orçamento e cobertura 5G NR</a> para UMa, UMi ou RMa.`],
        ["Dimensionar o fronthaul", `Use <a href="${h.tool("ran-fronthaul-bandwidth-calculator")}">Calculadora de banda de fronthaul RAN</a> para o salto BBU/DU até RRU/RU.`],
        ["Conferir outro vão RF", `Use <a href="${h.tool("wireless-link-budget-calculator")}">Calculadora de orçamento de enlace sem fio</a> para EIRP, FSPL e margem.`]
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
      ["https://www.3gpp.org/dynareport/38306.htm", "3GPP TS 38.306", L("Peak rate model for NR user equipment.", "NR 终端峰值速率模型。", "Modelo de tasa pico del equipo de usuario NR.", "Model laju puncak perangkat pengguna NR.", "Modelo de taxa de pico do equipamento de usuário NR.")],
      ["https://www.3gpp.org/dynareport/38901.htm", "3GPP TR 38.901", L("UMa, UMi and RMa path-loss models used for MAPL and cell radius.", "用于 MAPL 和小区半径的 UMa、UMi、RMa 路径损耗模型。", "Modelos de pérdida UMa, UMi y RMa para MAPL y radio de celda.", "Model rugi lintasan UMa, UMi, dan RMa untuk MAPL dan radius sel.", "Modelos de perda UMa, UMi e RMa para MAPL e raio de célula.")],
      ["https://www.cpri.info/spec.html", "CPRI / eCPRI", L("Fronthaul interface rates used after the bandwidth is calculated.", "前传带宽算出之后用来对照的接口速率。", "Tasas de interfaz de fronthaul usadas después de calcular el ancho de banda.", "Laju antarmuka fronthaul yang dipakai setelah bandwidth dihitung.", "Taxas de interface de fronthaul usadas depois de calcular a banda.")]
    ],
    boundary: {
      en: (h) => `Wi-Fi AP counts stay on <a href="${h.topic("wifi-coverage-capacity")}">Wi-Fi coverage and capacity</a>. Microwave Fresnel clearance and path availability stay on <a href="${h.topic("microwave-point-to-point-links")}">microwave point-to-point links</a>. This hub sizes 5G NR peak rate, cell radius, fronthaul and a supporting RF budget.`,
      zh: (h) => `Wi-Fi 的 AP 数量留在 <a href="${h.topic("wifi-coverage-capacity")}">Wi-Fi 覆盖与容量</a>。微波菲涅尔净空和路径可用度留在 <a href="${h.topic("microwave-point-to-point-links")}">微波点对点链路</a>。本专题核算 5G NR 峰值速率、小区半径、前传和配套射频预算。`,
      es: (h) => `El recuento de AP Wi-Fi queda en <a href="${h.topic("wifi-coverage-capacity")}">cobertura y capacidad Wi-Fi</a>. La holgura de Fresnel y la disponibilidad del vano quedan en <a href="${h.topic("microwave-point-to-point-links")}">enlaces de microondas punto a punto</a>. Este tema dimensiona la tasa pico 5G NR, el radio de celda, el fronthaul y un presupuesto RF de apoyo.`,
      id: (h) => `Jumlah AP Wi-Fi tetap di <a href="${h.topic("wifi-coverage-capacity")}">cakupan dan kapasitas Wi-Fi</a>. Kelonggaran Fresnel dan ketersediaan hop tetap di <a href="${h.topic("microwave-point-to-point-links")}">tautan gelombang mikro titik-ke-titik</a>. Topik ini mengukur laju puncak 5G NR, radius sel, fronthaul, dan anggaran RF pendukung.`,
      "pt-br": (h) => `A contagem de APs Wi-Fi fica em <a href="${h.topic("wifi-coverage-capacity")}">cobertura e capacidade Wi-Fi</a>. A folga de Fresnel e a disponibilidade do vão ficam em <a href="${h.topic("microwave-point-to-point-links")}">enlaces de micro-ondas ponto a ponto</a>. Este tópico dimensiona a taxa de pico 5G NR, o raio de célula, o fronthaul e um orçamento RF de apoio.`
    },
    faq: {
      en: [["Does a TS 38.306 peak rate prove the cell radius?", "No. Peak throughput is a carrier arithmetic result. MAPL and the TR 38.901 radius are a separate coverage check."], ["Does a cell radius size the fronthaul?", "No. Fronthaul bandwidth comes from sample rate, I/Q bits, streams and coding, then is compared with the interface."]],
      zh: [["TS 38.306 峰值速率能否证明小区半径？", "不能。峰值吞吐是载波运算结果。MAPL 和 TR 38.901 半径是另一项覆盖核对。"], ["小区半径能否直接当前传带宽？", "不能。前传带宽由采样率、I/Q 位宽、流数和编码算出，再和接口速率比较。"]],
      es: [["¿La tasa pico de TS 38.306 demuestra el radio de celda?", "No. El caudal pico es un resultado aritmético de la portadora. El MAPL y el radio TR 38.901 son otra comprobación de cobertura."], ["¿El radio de celda dimensiona el fronthaul?", "No. El ancho de banda de fronthaul sale de la tasa de muestreo, los bits I/Q, los flujos y la codificación, y se compara con la interfaz."]],
      id: [["Apakah laju puncak TS 38.306 membuktikan radius sel?", "Tidak. Throughput puncak adalah hasil hitungan pembawa. MAPL dan radius TR 38.901 adalah pemeriksaan cakupan yang terpisah."], ["Apakah radius sel sudah mengukur fronthaul?", "Tidak. Bandwidth fronthaul berasal dari laju sampel, bit I/Q, aliran, dan pengodean, lalu dibandingkan dengan antarmuka."]],
      "pt-br": [["A taxa de pico da TS 38.306 prova o raio da célula?", "Não. A vazão de pico é um resultado aritmético da portadora. O MAPL e o raio da TR 38.901 são outra checagem de cobertura."], ["O raio da célula dimensiona o fronthaul?", "Não. A banda de fronthaul sai da taxa de amostragem, dos bits I/Q, dos fluxos e da codificação, e é comparada com a interface."]]
    },
    directory: {
      after: "wifi-coverage-capacity",
      tag: L("5G NR", "5G NR", "5G NR", "5G NR", "5G NR"),
      name: L("5G NR radio and cell planning", "5G NR 无线与小区规划", "Radio 5G NR y planificación de celdas", "Radio 5G NR dan perencanaan sel", "Rádio 5G NR e planejamento de células"),
      blurb: L("TS 38.306 peak rate, TR 38.901 MAPL, fronthaul and RF budget.", "TS 38.306 峰值、TR 38.901 MAPL、前传和射频预算。", "Tasa pico TS 38.306, MAPL TR 38.901, fronthaul y presupuesto RF.", "Laju puncak TS 38.306, MAPL TR 38.901, fronthaul, dan anggaran RF.", "Taxa de pico TS 38.306, MAPL TR 38.901, fronthaul e orçamento RF.")
    },
    associationTools: [
      { id: "5g-nr-throughput-calculator", anchors: A("Read the TS 38.306 peak before the radius", "先读 TS 38.306 峰值再看半径", "Lea el pico TS 38.306 antes del radio", "Baca puncak TS 38.306 sebelum radius", "Leia o pico TS 38.306 antes do raio") },
      { id: "5g-nr-link-budget-coverage-calculator", anchors: A("Read MAPL and the TR 38.901 cell radius", "读取 MAPL 和 TR 38.901 小区半径", "Lea el MAPL y el radio de celda TR 38.901", "Baca MAPL dan radius sel TR 38.901", "Leia o MAPL e o raio de célula TR 38.901") },
      { id: "ran-fronthaul-bandwidth-calculator", anchors: A("Size the eCPRI hop after the radio plan", "无线方案之后再核算 eCPRI 前传", "Dimensione el salto eCPRI después del plan radio", "Ukur hop eCPRI setelah rencana radio", "Dimensione o salto eCPRI depois do plano de rádio") },
      { id: "wireless-link-budget-calculator", anchors: A("Check a separate RF hop on the same site", "同一站点再核独立射频跳距", "Revise otro vano RF en el mismo emplazamiento", "Periksa hop RF terpisah di situs yang sama", "Confira outro vão RF no mesmo sítio") }
    ],
    associationGuides: [
      { slug: "wireless-link-budget-fade-margin", anchors: A("Keep the 17.3 dB fade-margin warning in view", "留意 17.3 dB 衰落余量旁边的警告", "Deje a la vista el aviso del margen de 17.3 dB", "Biarkan peringatan margin 17.3 dB tetap terlihat", "Deixe à vista o aviso da margem de 17.3 dB") }
    ],
    articleException: "Only one published guide walks a wireless fade-margin row. A second 5G NR article is not invented for this hub."
  },
  {
    slug: "microwave-point-to-point-links",
    relatedTopics: ["5g-wireless-radio-planning", "wifi-coverage-capacity", "network-availability-reliability"],
    tools: [
      "rf-fresnel-zone-fspl-calculator",
      "wireless-link-budget-calculator",
      "path-availability-calculator",
      "shannon-capacity-calculator"
    ],
    title: L(
      "Microwave P2P Links | Fresnel, fade, Shannon | NetEngineerLab",
      "微波点对点链路｜菲涅尔、衰落、香农 | NetEngineerLab",
      "Enlaces P2P de microondas | Fresnel, margen | NetEngineerLab",
      "Tautan P2P gelombang mikro | Fresnel, fade | NetEngineerLab",
      "Enlaces P2P de micro-ondas | Fresnel, margem | NetEngineerLab"
    ),
    description: L(
      "Check FSPL, 60 percent first-Fresnel clearance and Earth bulge, then fade margin, path availability and the Shannon capacity bound.",
      "先核自由空间损耗、第一菲涅尔区 60% 净空和地球凸起，再看衰落余量、路径可用度和香农容量上界。",
      "Revise FSPL, holgura del 60 por ciento de Fresnel y abultamiento, después margen, disponibilidad y la cota de Shannon.",
      "Periksa FSPL, kelonggaran Fresnel 60 persen dan tonjolan Bumi, lalu margin fade, ketersediaan, dan batas Shannon.",
      "Confira FSPL, folga de 60 por cento de Fresnel e abaulamento, depois margem, disponibilidade e o limite de Shannon."
    ),
    h1: L("Microwave and Point-to-Point Wireless Backhaul", "微波与点对点无线回传", "Microondas y backhaul inalámbrico punto a punto", "Gelombang mikro dan backhaul nirkabel titik-ke-titik", "Micro-ondas e backhaul sem fio ponto a ponto"),
    eyebrow: L("MICROWAVE", "微波", "MICROONDAS", "GELOMBANG MIKRO", "MICRO-ONDAS"),
    lead: L(
      "Clear the first Fresnel zone and Earth bulge first, then read fade margin. Path availability and Shannon capacity are later checks. A 5G cell radius is a different plan.",
      "先核第一菲涅尔区净空和地球凸起，再读衰落余量。路径可用度和香农容量是后面的核对。5G 小区半径是另一套规划。",
      "Despeje primero la zona de Fresnel y el abultamiento, y después lea el margen. La disponibilidad y Shannon son comprobaciones posteriores. El radio de una celda 5G es otro plan.",
      "Bersihkan dulu zona Fresnel dan tonjolan Bumi, lalu baca margin fade. Ketersediaan jalur dan kapasitas Shannon adalah pemeriksaan berikutnya. Radius sel 5G adalah rencana lain.",
      "Limpe primeiro a zona de Fresnel e o abaulamento, depois leia a margem. Disponibilidade e Shannon são checagens posteriores. O raio de uma célula 5G é outro plano."
    ),
    meta: L(["FSPL", "Fresnel", "Fade margin", "Availability"], ["FSPL", "菲涅尔", "衰落余量", "可用度"], ["FSPL", "Fresnel", "Margen", "Disponibilidad"], ["FSPL", "Fresnel", "Margin fade", "Ketersediaan"], ["FSPL", "Fresnel", "Margem", "Disponibilidade"]),
    start: {
      en: (h) => `Enter frequency, distance and obstacle height in <a href="${h.tool("rf-fresnel-zone-fspl-calculator")}">RF Fresnel Zone and FSPL Calculator</a> and read FSPL, first Fresnel radius, 60 percent clearance and Earth bulge at K=4/3. Then enter power, antenna gain and the same hop in <a href="${h.tool("wireless-link-budget-calculator")}">Wireless Link Budget Calculator</a> for EIRP, received level and fade margin. Combine hop availability in <a href="${h.tool("path-availability-calculator")}">Path Availability Calculator</a>. Read the AWGN bound in <a href="${h.tool("shannon-capacity-calculator")}">Shannon AWGN Capacity Calculator</a>.`,
      zh: (h) => `在 <a href="${h.tool("rf-fresnel-zone-fspl-calculator")}">射频菲涅尔区与自由空间损耗计算器</a> 里填入频率、距离和障碍高度，读出自由空间损耗（FSPL）、第一菲涅尔区半径、60% 净空，以及 K=4/3 时的地球凸起。再在 <a href="${h.tool("wireless-link-budget-calculator")}">无线链路预算计算器</a> 里用同一跳距读 EIRP、接收电平和衰落余量。跳距可用度在 <a href="${h.tool("path-availability-calculator")}">路径可用度计算器</a> 里合成。AWGN 容量上界用 <a href="${h.tool("shannon-capacity-calculator")}">香农 AWGN 信道容量计算器</a>。`,
      es: (h) => `Introduzca frecuencia, distancia y altura del obstáculo en <a href="${h.tool("rf-fresnel-zone-fspl-calculator")}">Calculadora de zona de Fresnel y FSPL</a> y lea FSPL, radio de la primera zona, holgura del 60 por ciento y abultamiento con K=4/3. Después use el mismo vano en <a href="${h.tool("wireless-link-budget-calculator")}">Calculadora de presupuesto de enlace inalámbrico</a> para EIRP, nivel recibido y margen. Combine la disponibilidad en <a href="${h.tool("path-availability-calculator")}">Calculadora de disponibilidad de trayecto</a>. Lea la cota AWGN en <a href="${h.tool("shannon-capacity-calculator")}">Calculadora de capacidad AWGN de Shannon</a>.`,
      id: (h) => `Masukkan frekuensi, jarak, dan tinggi rintangan di <a href="${h.tool("rf-fresnel-zone-fspl-calculator")}">Kalkulator zona Fresnel RF dan FSPL</a>, lalu baca FSPL, radius Fresnel pertama, kelonggaran 60 persen, dan tonjolan Bumi pada K=4/3. Kemudian pakai hop yang sama di <a href="${h.tool("wireless-link-budget-calculator")}">Kalkulator anggaran tautan nirkabel</a> untuk EIRP, level terima, dan margin fade. Gabungkan ketersediaan di <a href="${h.tool("path-availability-calculator")}">Kalkulator ketersediaan jalur</a>. Baca batas AWGN di <a href="${h.tool("shannon-capacity-calculator")}">Kalkulator kapasitas AWGN Shannon</a>.`,
      "pt-br": (h) => `Informe frequência, distância e altura do obstáculo em <a href="${h.tool("rf-fresnel-zone-fspl-calculator")}">Calculadora de zona de Fresnel e FSPL</a> e leia FSPL, raio da primeira zona, folga de 60 por cento e abaulamento com K=4/3. Depois use o mesmo vão em <a href="${h.tool("wireless-link-budget-calculator")}">Calculadora de orçamento de enlace sem fio</a> para EIRP, nível recebido e margem. Combine a disponibilidade em <a href="${h.tool("path-availability-calculator")}">Calculadora de disponibilidade de caminho</a>. Leia o limite AWGN em <a href="${h.tool("shannon-capacity-calculator")}">Calculadora de capacidade AWGN de Shannon</a>.`
    },
    checks: {
      en: () => `FSPL grows with frequency and distance. The first Fresnel radius is largest at mid-path. A 60 percent clearance check also subtracts Earth bulge for the K-factor you enter; the usual planning value is 4/3. Fade margin is received level minus the receiver threshold. Path availability combines independent hops or converts MTBF and MTTR. Shannon capacity is an AWGN bound from bandwidth and SNR, not a modem throughput.`,
      zh: () => `自由空间损耗随频率和距离增大。第一菲涅尔区半径在路径中点最大。60% 净空还要按你填的 K 因子扣除地球凸起，规划里常用 4/3。衰落余量是接收电平减去接收门限。路径可用度把独立跳距合成，或把 MTBF 与 MTTR 换算过来。香农容量是由带宽和信噪比得到的 AWGN 上界，不是调制解调器的实测吞吐。`,
      es: () => `La FSPL crece con la frecuencia y la distancia. El radio de la primera zona de Fresnel es máximo a mitad de vano. La holgura del 60 por ciento también resta el abultamiento con el factor K; el valor habitual es 4/3. El margen es el nivel recibido menos el umbral. La disponibilidad combina vanos independientes o convierte MTBF y MTTR. Shannon es una cota AWGN, no el caudal de un módem.`,
      id: () => `FSPL naik bersama frekuensi dan jarak. Radius Fresnel pertama paling besar di tengah hop. Kelonggaran 60 persen juga mengurangi tonjolan Bumi menurut faktor K; nilai perencanaan yang biasa adalah 4/3. Margin fade adalah level terima dikurangi ambang penerima. Ketersediaan jalur menggabungkan hop independen atau mengubah MTBF dan MTTR. Kapasitas Shannon adalah batas AWGN, bukan throughput modem.`,
      "pt-br": () => `A FSPL cresce com a frequência e a distância. O raio da primeira zona de Fresnel é máximo no meio do vão. A folga de 60 por cento também subtrai o abaulamento com o fator K; o valor usual é 4/3. A margem é o nível recebido menos o limiar. A disponibilidade combina vãos independentes ou converte MTBF e MTTR. Shannon é um limite AWGN, não a vazão de um modem.`
    },
    sequence: {
      en: ["Write frequency, hop length, antenna heights and the obstacle.", "Read FSPL, first Fresnel radius, 60 percent clearance and Earth bulge.", "Read EIRP, received level and fade margin for the same hop.", "Combine hop availability or convert MTBF and MTTR.", "Read the Shannon bound from bandwidth and SNR, then stop."],
      zh: ["写下频率、跳距、天线高度和障碍物。", "读取 FSPL、第一菲涅尔区半径、60% 净空和地球凸起。", "用同一跳距读取 EIRP、接收电平和衰落余量。", "合成跳距可用度，或换算 MTBF 与 MTTR。", "用带宽和信噪比读取香农上界，然后停在这里。"],
      es: ["Anote frecuencia, longitud del vano, alturas y el obstáculo.", "Lea FSPL, radio de Fresnel, holgura del 60 por ciento y abultamiento.", "Lea EIRP, nivel recibido y margen del mismo vano.", "Combine la disponibilidad o convierta MTBF y MTTR.", "Lea la cota de Shannon con ancho de banda y SNR."],
      id: ["Tulis frekuensi, panjang hop, tinggi antena, dan rintangan.", "Baca FSPL, radius Fresnel, kelonggaran 60 persen, dan tonjolan Bumi.", "Baca EIRP, level terima, dan margin fade untuk hop yang sama.", "Gabungkan ketersediaan atau ubah MTBF dan MTTR.", "Baca batas Shannon dari lebar pita dan SNR."],
      "pt-br": ["Anote frequência, comprimento do vão, alturas e o obstáculo.", "Leia FSPL, raio de Fresnel, folga de 60 por cento e abaulamento.", "Leia EIRP, nível recebido e margem do mesmo vão.", "Combine a disponibilidade ou converta MTBF e MTTR.", "Leia o limite de Shannon com largura de banda e SNR."]
    },
    tasks: {
      en: (h) => [
        ["Clear the Fresnel zone", `Use <a href="${h.tool("rf-fresnel-zone-fspl-calculator")}">RF Fresnel Zone and FSPL Calculator</a> for FSPL, 60 percent clearance and Earth bulge.`],
        ["Read fade margin", `Use <a href="${h.tool("wireless-link-budget-calculator")}">Wireless Link Budget Calculator</a> for EIRP, received level and fade margin.`],
        ["Combine availability", `Use <a href="${h.tool("path-availability-calculator")}">Path Availability Calculator</a> for series or parallel hops, or MTBF and MTTR.`],
        ["Read the Shannon bound", `Use <a href="${h.tool("shannon-capacity-calculator")}">Shannon AWGN Capacity Calculator</a> for C = B log2(1+S/N).`]
      ],
      zh: (h) => [
        ["核对菲涅尔净空", `用 <a href="${h.tool("rf-fresnel-zone-fspl-calculator")}">射频菲涅尔区与自由空间损耗计算器</a> 看 FSPL、60% 净空和地球凸起。`],
        ["读取衰落余量", `用 <a href="${h.tool("wireless-link-budget-calculator")}">无线链路预算计算器</a> 看 EIRP、接收电平和衰落余量。`],
        ["合成可用度", `用 <a href="${h.tool("path-availability-calculator")}">路径可用度计算器</a> 合成串联或并联跳距，或换算 MTBF 与 MTTR。`],
        ["读取香农上界", `用 <a href="${h.tool("shannon-capacity-calculator")}">香农 AWGN 信道容量计算器</a> 看 C = B log2(1+S/N)。`]
      ],
      es: (h) => [
        ["Despejar la zona de Fresnel", `Use <a href="${h.tool("rf-fresnel-zone-fspl-calculator")}">Calculadora de zona de Fresnel y FSPL</a> para FSPL, holgura del 60 por ciento y abultamiento.`],
        ["Leer el margen", `Use <a href="${h.tool("wireless-link-budget-calculator")}">Calculadora de presupuesto de enlace inalámbrico</a> para EIRP, nivel recibido y margen.`],
        ["Combinar la disponibilidad", `Use <a href="${h.tool("path-availability-calculator")}">Calculadora de disponibilidad de trayecto</a> para vanos en serie o paralelo, o MTBF y MTTR.`],
        ["Leer la cota de Shannon", `Use <a href="${h.tool("shannon-capacity-calculator")}">Calculadora de capacidad AWGN de Shannon</a> para C = B log2(1+S/N).`]
      ],
      id: (h) => [
        ["Bersihkan zona Fresnel", `Pakai <a href="${h.tool("rf-fresnel-zone-fspl-calculator")}">Kalkulator zona Fresnel RF dan FSPL</a> untuk FSPL, kelonggaran 60 persen, dan tonjolan Bumi.`],
        ["Baca margin fade", `Pakai <a href="${h.tool("wireless-link-budget-calculator")}">Kalkulator anggaran tautan nirkabel</a> untuk EIRP, level terima, dan margin fade.`],
        ["Gabungkan ketersediaan", `Pakai <a href="${h.tool("path-availability-calculator")}">Kalkulator ketersediaan jalur</a> untuk hop seri atau paralel, atau MTBF dan MTTR.`],
        ["Baca batas Shannon", `Pakai <a href="${h.tool("shannon-capacity-calculator")}">Kalkulator kapasitas AWGN Shannon</a> untuk C = B log2(1+S/N).`]
      ],
      "pt-br": (h) => [
        ["Limpar a zona de Fresnel", `Use <a href="${h.tool("rf-fresnel-zone-fspl-calculator")}">Calculadora de zona de Fresnel e FSPL</a> para FSPL, folga de 60 por cento e abaulamento.`],
        ["Ler a margem", `Use <a href="${h.tool("wireless-link-budget-calculator")}">Calculadora de orçamento de enlace sem fio</a> para EIRP, nível recebido e margem.`],
        ["Combinar a disponibilidade", `Use <a href="${h.tool("path-availability-calculator")}">Calculadora de disponibilidade de caminho</a> para vãos em série ou paralelo, ou MTBF e MTTR.`],
        ["Ler o limite de Shannon", `Use <a href="${h.tool("shannon-capacity-calculator")}">Calculadora de capacidade AWGN de Shannon</a> para C = B log2(1+S/N).`]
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
      ["https://www.itu.int/rec/R-REC-P.525", "ITU-R P.525", L("Free-space path loss used on a radio hop.", "无线跳距上使用的自由空间路径损耗。", "Pérdida de espacio libre usada en un vano radio.", "Rugi lintasan ruang bebas pada hop radio.", "Perda no espaço livre usada num vão de rádio.")],
      ["https://www.itu.int/rec/R-REC-P.526", "ITU-R P.526", L("Diffraction and clearance terms behind Fresnel and obstacle checks.", "菲涅尔和障碍核对背后的绕射与净空术语。", "Términos de difracción y holgura detrás de Fresnel y obstáculos.", "Istilah difraksi dan kelonggaran di balik Fresnel dan rintangan.", "Termos de difração e folga por trás de Fresnel e obstáculos.")],
      ["https://www.itu.int/rec/R-REC-P.530", "ITU-R P.530", L("Terrestrial line-of-sight planning terms, including fade and availability.", "地面视距规划术语，包括衰落和可用度。", "Términos de planificación con visibilidad directa, incluidos desvanecimiento y disponibilidad.", "Istilah perencanaan garis pandang darat, termasuk fade dan ketersediaan.", "Termos de planejamento com visada direta, incluindo desvanecimento e disponibilidade.")]
    ],
    boundary: {
      en: (h) => `5G NR peak rate and cell radius stay on <a href="${h.topic("5g-wireless-radio-planning")}">5G NR radio planning</a>. Wi-Fi AP counts stay on <a href="${h.topic("wifi-coverage-capacity")}">Wi-Fi coverage and capacity</a>. Series and parallel availability for other paths stays on <a href="${h.topic("network-availability-reliability")}">path availability and reliability</a>. This hub sizes a microwave hop.`,
      zh: (h) => `5G NR 峰值和小区半径留在 <a href="${h.topic("5g-wireless-radio-planning")}">5G NR 无线规划</a>。Wi-Fi 的 AP 数量留在 <a href="${h.topic("wifi-coverage-capacity")}">Wi-Fi 覆盖与容量</a>。其他路径的串并联可用度留在 <a href="${h.topic("network-availability-reliability")}">路径可用度与可靠性</a>。本专题核算微波跳距。`,
      es: (h) => `La tasa pico 5G NR y el radio de celda quedan en <a href="${h.topic("5g-wireless-radio-planning")}">planificación radio 5G NR</a>. El recuento de AP Wi-Fi queda en <a href="${h.topic("wifi-coverage-capacity")}">cobertura Wi-Fi</a>. La disponibilidad de otros trayectos queda en <a href="${h.topic("network-availability-reliability")}">disponibilidad del trayecto</a>. Este tema dimensiona un vano de microondas.`,
      id: (h) => `Laju puncak 5G NR dan radius sel tetap di <a href="${h.topic("5g-wireless-radio-planning")}">perencanaan radio 5G NR</a>. Jumlah AP Wi-Fi tetap di <a href="${h.topic("wifi-coverage-capacity")}">cakupan Wi-Fi</a>. Ketersediaan jalur lain tetap di <a href="${h.topic("network-availability-reliability")}">ketersediaan jalur</a>. Topik ini mengukur hop gelombang mikro.`,
      "pt-br": (h) => `A taxa de pico 5G NR e o raio de célula ficam em <a href="${h.topic("5g-wireless-radio-planning")}">planejamento de rádio 5G NR</a>. A contagem de APs Wi-Fi fica em <a href="${h.topic("wifi-coverage-capacity")}">cobertura Wi-Fi</a>. A disponibilidade de outros caminhos fica em <a href="${h.topic("network-availability-reliability")}">disponibilidade do caminho</a>. Este tópico dimensiona um vão de micro-ondas.`
    },
    faq: {
      en: [["Does 60 percent Fresnel clearance prove fade margin?", "No. Clearance is a path-geometry check. Fade margin is received level minus the receiver threshold."], ["Is Shannon capacity the microwave modem rate?", "No. C = B log2(1+S/N) is an AWGN bound. A modem rate sits below that bound."]],
      zh: [["第一菲涅尔区 60% 净空能否证明衰落余量？", "不能。净空是路径几何核对。衰落余量是接收电平减去接收门限。"], ["香农容量是不是微波调制解调器的速率？", "不是。C = B log2(1+S/N) 是 AWGN 上界。调制解调器速率低于这个上界。"]],
      es: [["¿La holgura del 60 por ciento de Fresnel demuestra el margen?", "No. La holgura es una comprobación geométrica. El margen es el nivel recibido menos el umbral."], ["¿La capacidad de Shannon es la tasa del módem?", "No. C = B log2(1+S/N) es una cota AWGN. La tasa del módem queda por debajo."]],
      id: [["Apakah kelonggaran Fresnel 60 persen membuktikan margin fade?", "Tidak. Kelonggaran adalah pemeriksaan geometri jalur. Margin fade adalah level terima dikurangi ambang penerima."], ["Apakah kapasitas Shannon adalah laju modem gelombang mikro?", "Tidak. C = B log2(1+S/N) adalah batas AWGN. Laju modem berada di bawah batas itu."]],
      "pt-br": [["A folga de 60 por cento de Fresnel prova a margem?", "Não. A folga é uma checagem geométrica. A margem é o nível recebido menos o limiar."], ["A capacidade de Shannon é a taxa do modem?", "Não. C = B log2(1+S/N) é um limite AWGN. A taxa do modem fica abaixo desse limite."]]
    },
    directory: {
      after: "5g-wireless-radio-planning",
      tag: L("Microwave", "微波", "Microondas", "Gelombang mikro", "Micro-ondas"),
      name: L("Microwave point-to-point links", "微波点对点链路", "Enlaces de microondas punto a punto", "Tautan gelombang mikro titik-ke-titik", "Enlaces de micro-ondas ponto a ponto"),
      blurb: L("FSPL, Fresnel clearance, fade margin, availability and Shannon.", "FSPL、菲涅尔净空、衰落余量、可用度和香农上界。", "FSPL, holgura de Fresnel, margen, disponibilidad y Shannon.", "FSPL, kelonggaran Fresnel, margin fade, ketersediaan, dan Shannon.", "FSPL, folga de Fresnel, margem, disponibilidade e Shannon.")
    },
    associationTools: [
      { id: "rf-fresnel-zone-fspl-calculator", anchors: A("Clear 60 percent of the first Fresnel zone", "先核第一菲涅尔区 60% 净空", "Despeje el 60 por ciento de la primera zona", "Bersihkan 60 persen zona Fresnel pertama", "Limpe 60 por cento da primeira zona de Fresnel") },
      { id: "wireless-link-budget-calculator", anchors: A("Read fade margin after the hop is clear", "净空通过后再读衰落余量", "Lea el margen cuando el vano esté despejado", "Baca margin fade setelah hop bersih", "Leia a margem depois que o vão estiver limpo") },
      { id: "path-availability-calculator", anchors: A("Combine hop availability after the fade check", "衰落核对之后再合成跳距可用度", "Combine la disponibilidad después del margen", "Gabungkan ketersediaan setelah pemeriksaan fade", "Combine a disponibilidade depois da margem") },
      { id: "shannon-capacity-calculator", anchors: A("Read the AWGN bound, not the modem rate", "读 AWGN 上界，不是调制解调器速率", "Lea la cota AWGN, no la tasa del módem", "Baca batas AWGN, bukan laju modem", "Leia o limite AWGN, não a taxa do modem") }
    ],
    associationGuides: [
      { slug: "wireless-link-budget-fade-margin", anchors: A("Keep the fade-margin warning next to the Good badge", "良好徽章旁边仍要看衰落余量警告", "Deje el aviso del margen junto a la insignia Good", "Biarkan peringatan margin di samping lencana Good", "Deixe o aviso da margem ao lado do selo Good") }
    ],
    articleException: "Only one published guide walks a wireless fade-margin row. A second microwave article is not invented for this hub."
  },
  {
    slug: "optical-fiber-testing-diagnostics",
    relatedTopics: ["pon-optical", "optical-module-compatibility", "ftth-xgs-pon-upgrade"],
    tools: [
      "optical-dbm-mw-return-loss-calculator",
      "otdr-event",
      "fiber-loss",
      "optical-power-budget",
      "onu-rx-power"
    ],
    title: L(
      "Fiber Test and OTDR | return loss, ONU Rx | NetEngineerLab",
      "光纤测试与 OTDR｜回损、ONU 收光 | NetEngineerLab",
      "Prueba de fibra y OTDR | retorno, ONU | NetEngineerLab",
      "Uji serat dan OTDR | rugi balik, ONU | NetEngineerLab",
      "Teste de fibra e OTDR | retorno, ONU | NetEngineerLab"
    ),
    description: L(
      "Convert dBm and mW, check UPC or APC return loss, size a fixed attenuator, then read OTDR events and the fiber loss budget.",
      "先做 dBm 与 mW 互换，按 UPC 或 APC 核对回损并估算固定衰减器，再读 OTDR 事件和光纤损耗预算。",
      "Convierta dBm y mW, revise el retorno UPC o APC, dimensione un atenuador y lea eventos OTDR y la pérdida de fibra.",
      "Ubah dBm dan mW, periksa rugi balik UPC atau APC, ukur atenuator, lalu baca peristiwa OTDR dan rugi serat.",
      "Converta dBm e mW, confira o retorno UPC ou APC, dimensione um atenuador e leia eventos OTDR e a perda da fibra."
    ),
    h1: L("Optical Fiber Testing and OTDR Diagnostics", "光纤测试、回损与 OTDR 诊断", "Pruebas de fibra óptica y diagnóstico OTDR", "Pengujian serat optik dan diagnosis OTDR", "Testes de fibra óptica e diagnóstico OTDR"),
    eyebrow: L("FIBER TEST", "光纤测试", "PRUEBA DE FIBRA", "UJI SERAT", "TESTE DE FIBRA"),
    lead: L(
      "Start with a field power reading, then return loss and overload. OTDR events, fiber loss and ONU receive level are later checks. A GPON to XGS-PON coexistence budget is a different plan.",
      "先读现场光功率，再核回波损耗和过载。OTDR 事件、光纤损耗和 ONU 收光是后面的核对。GPON 到 XGS-PON 的共存预算是另一套规划。",
      "Empiece por una lectura de potencia, después el retorno y la sobrecarga. Los eventos OTDR, la pérdida y el nivel de la ONU son comprobaciones posteriores. El presupuesto de coexistencia GPON a XGS-PON es otro plan.",
      "Mulai dari pembacaan daya lapangan, lalu rugi balik dan kelebihan beban. Peristiwa OTDR, rugi serat, dan level terima ONU adalah pemeriksaan berikutnya. Anggaran koeksistensi GPON ke XGS-PON adalah rencana lain.",
      "Comece por uma leitura de potência, depois o retorno e a sobrecarga. Eventos OTDR, perda e o nível da ONU são checagens posteriores. O orçamento de coexistência GPON para XGS-PON é outro plano."
    ),
    meta: L(["dBm", "Return loss", "OTDR", "ONU Rx"], ["dBm", "回损", "OTDR", "ONU 收光"], ["dBm", "Retorno", "OTDR", "Rx ONU"], ["dBm", "Rugi balik", "OTDR", "Rx ONU"], ["dBm", "Retorno", "OTDR", "Rx ONU"]),
    start: {
      en: (h) => `Convert the meter reading in <a href="${h.tool("optical-dbm-mw-return-loss-calculator")}">Optical Power Return Loss Calculator</a>, check return loss against UPC (≥50 dB) or APC (≥60 dB), and size a fixed attenuator if the receiver would overload. Classify splices, connectors and breaks in <a href="${h.tool("otdr-event")}">OTDR Event Analyzer</a>. Add fiber, splice and connector loss in <a href="${h.tool("fiber-loss")}">Fiber Loss Calculator</a>, then compare transmit power and sensitivity in <a href="${h.tool("optical-power-budget")}">Optical Power Budget Calculator</a>. Diagnose a measured ONU level in <a href="${h.tool("onu-rx-power")}">ONU RX Power Diagnosis</a>.`,
      zh: (h) => `在 <a href="${h.tool("optical-dbm-mw-return-loss-calculator")}">光功率、回损与衰减器计算器</a> 里换算仪表读数，按 UPC（≥50 dB）或 APC（≥60 dB）核对回波损耗，接收端可能过载时再估算固定光衰减器。熔接、连接器和断纤在 <a href="${h.tool("otdr-event")}">OTDR事件分析工具</a> 里归类。光纤、熔接和连接器损耗在 <a href="${h.tool("fiber-loss")}">光纤链路损耗计算器</a> 里相加，再用 <a href="${h.tool("optical-power-budget")}">光功率预算计算器</a> 对照发送功率和灵敏度。实测 ONU 电平用 <a href="${h.tool("onu-rx-power")}">ONU接收光功率诊断</a>。`,
      es: (h) => `Convierta la lectura en <a href="${h.tool("optical-dbm-mw-return-loss-calculator")}">Calculadora de potencia óptica y pérdida de retorno</a>, revise el retorno frente a UPC (≥50 dB) o APC (≥60 dB) y dimensione un atenuador si el receptor se sobrecarga. Clasifique empalmes, conectores y roturas en <a href="${h.tool("otdr-event")}">Analizador de eventos OTDR</a>. Sume fibra, empalmes y conectores en <a href="${h.tool("fiber-loss")}">Calculadora de pérdidas de fibra</a> y compare potencia y sensibilidad en <a href="${h.tool("optical-power-budget")}">Calculadora de presupuesto óptico</a>. Diagnostique un nivel de ONU en <a href="${h.tool("onu-rx-power")}">Herramienta de diagnóstico de potencia RX de ONU</a>.`,
      id: (h) => `Ubah pembacaan meter di <a href="${h.tool("optical-dbm-mw-return-loss-calculator")}">Kalkulator daya optik dan rugi balik</a>, periksa rugi balik terhadap UPC (≥50 dB) atau APC (≥60 dB), dan ukur atenuator jika penerima kelebihan beban. Klasifikasikan sambungan, konektor, dan putus di <a href="${h.tool("otdr-event")}">Analisis peristiwa OTDR</a>. Jumlahkan rugi serat, sambungan, dan konektor di <a href="${h.tool("fiber-loss")}">Kalkulator rugi serat</a>, lalu bandingkan daya pancar dan sensitivitas di <a href="${h.tool("optical-power-budget")}">Kalkulator anggaran daya optik</a>. Diagnosis level ONU di <a href="${h.tool("onu-rx-power")}">Diagnosis daya terima ONU</a>.`,
      "pt-br": (h) => `Converta a leitura em <a href="${h.tool("optical-dbm-mw-return-loss-calculator")}">Calculadora de potência óptica e perda de retorno</a>, confira o retorno contra UPC (≥50 dB) ou APC (≥60 dB) e dimensione um atenuador se o receptor sobrecarregar. Classifique emendas, conectores e rompimentos em <a href="${h.tool("otdr-event")}">Analisador de eventos OTDR</a>. Some fibra, emendas e conectores em <a href="${h.tool("fiber-loss")}">Calculadora de perda de fibra</a> e compare potência e sensibilidade em <a href="${h.tool("optical-power-budget")}">Calculadora de orçamento de potência óptica</a>. Diagnostique um nível de ONU em <a href="${h.tool("onu-rx-power")}">Diagnóstico de potência de recepção da ONU</a>.`
    },
    checks: {
      en: () => `dBm and mW are the same power on two scales. Return loss is a reflectance check: UPC is screened at 50 dB and APC at 60 dB on this calculator. A fixed attenuator protects a receiver that would otherwise sit above overload. An OTDR event names a splice, connector, bend, break or ghost; it does not by itself give the end-to-end budget. Fiber loss adds the cable and the joints. ONU receive diagnosis compares a measured level with sensitivity and overload.`,
      zh: () => `dBm 和 mW 是同一功率的两种刻度。回波损耗是反射核对：本计算器按 UPC 50 dB、APC 60 dB 筛查。固定衰减器用来保护会超过过载门限的接收端。OTDR 事件指出熔接、连接器、弯曲、断纤或鬼影，它本身给不出端到端预算。光纤损耗把光缆和接头加在一起。ONU 收光诊断把实测电平与灵敏度和过载门限比较。`,
      es: () => `dBm y mW son la misma potencia en dos escalas. El retorno es una comprobación de reflectancia: UPC se criba a 50 dB y APC a 60 dB. Un atenuador fijo protege un receptor que quedaría por encima de la sobrecarga. Un evento OTDR nombra un empalme, conector, curva, rotura o fantasma; no da por sí solo el presupuesto de extremo a extremo. La pérdida de fibra suma el cable y las uniones. El diagnóstico de la ONU compara un nivel medido con sensibilidad y sobrecarga.`,
      id: () => `dBm dan mW adalah daya yang sama pada dua skala. Rugi balik adalah pemeriksaan pantulan: UPC disaring pada 50 dB dan APC pada 60 dB. Atenuator tetap melindungi penerima yang akan berada di atas beban lebih. Peristiwa OTDR menamai sambungan, konektor, tekukan, putus, atau ghost; itu sendiri tidak memberi anggaran ujung ke ujung. Rugi serat menjumlahkan kabel dan sambungan. Diagnosis terima ONU membandingkan level terukur dengan sensitivitas dan beban lebih.`,
      "pt-br": () => `dBm e mW são a mesma potência em duas escalas. O retorno é uma checagem de reflectância: UPC é filtrado a 50 dB e APC a 60 dB. Um atenuador fixo protege um receptor que ficaria acima da sobrecarga. Um evento OTDR nomeia emenda, conector, curvatura, rompimento ou fantasma; sozinho não dá o orçamento ponta a ponta. A perda da fibra soma o cabo e as juntas. O diagnóstico da ONU compara um nível medido com sensibilidade e sobrecarga.`
    },
    sequence: {
      en: ["Write the wavelength, the meter reading and the connector type.", "Convert dBm and mW, then check return loss and overload.", "Classify each OTDR event at both wavelengths if you have them.", "Add fiber, splice and connector loss, then the power budget.", "Compare the measured ONU level with sensitivity and overload."],
      zh: ["写下波长、仪表读数和连接器类型。", "换算 dBm 与 mW，再核回损和过载。", "若有双波长，把每个 OTDR 事件归类。", "把光纤、熔接和连接器损耗加总，再核功率预算。", "把实测 ONU 电平与灵敏度和过载门限比较。"],
      es: ["Anote la longitud de onda, la lectura y el tipo de conector.", "Convierta dBm y mW, y revise retorno y sobrecarga.", "Clasifique cada evento OTDR en ambas longitudes si las tiene.", "Sume fibra, empalmes y conectores, y después el presupuesto.", "Compare el nivel medido de la ONU con sensibilidad y sobrecarga."],
      id: ["Tulis panjang gelombang, pembacaan meter, dan jenis konektor.", "Ubah dBm dan mW, lalu periksa rugi balik dan beban lebih.", "Klasifikasikan setiap peristiwa OTDR pada dua panjang gelombang jika ada.", "Jumlahkan rugi serat, sambungan, dan konektor, lalu anggaran daya.", "Bandingkan level ONU terukur dengan sensitivitas dan beban lebih."],
      "pt-br": ["Anote o comprimento de onda, a leitura e o tipo de conector.", "Converta dBm e mW e confira retorno e sobrecarga.", "Classifique cada evento OTDR nos dois comprimentos se os tiver.", "Some fibra, emendas e conectores e depois o orçamento.", "Compare o nível medido da ONU com sensibilidade e sobrecarga."]
    },
    tasks: {
      en: (h) => [
        ["Convert power and check return loss", `Use <a href="${h.tool("optical-dbm-mw-return-loss-calculator")}">Optical Power Return Loss Calculator</a> for dBm, mW, UPC or APC, and a fixed attenuator.`],
        ["Classify OTDR events", `Use <a href="${h.tool("otdr-event")}">OTDR Event Analyzer</a> for splices, connectors, bends, breaks and ghosts.`],
        ["Add the fiber loss", `Use <a href="${h.tool("fiber-loss")}">Fiber Loss Calculator</a>, then <a href="${h.tool("optical-power-budget")}">Optical Power Budget Calculator</a>.`],
        ["Diagnose the ONU level", `Use <a href="${h.tool("onu-rx-power")}">ONU RX Power Diagnosis</a> for a measured receive level.`]
      ],
      zh: (h) => [
        ["换算功率并核回损", `用 <a href="${h.tool("optical-dbm-mw-return-loss-calculator")}">光功率、回损与衰减器计算器</a> 做 dBm、mW、UPC 或 APC，以及固定衰减器。`],
        ["归类 OTDR 事件", `用 <a href="${h.tool("otdr-event")}">OTDR事件分析工具</a> 识别熔接、连接器、弯曲、断纤和鬼影。`],
        ["加总光纤损耗", `先用 <a href="${h.tool("fiber-loss")}">光纤链路损耗计算器</a>，再用 <a href="${h.tool("optical-power-budget")}">光功率预算计算器</a>。`],
        ["诊断 ONU 电平", `用 <a href="${h.tool("onu-rx-power")}">ONU接收光功率诊断</a> 看实测收光。`]
      ],
      es: (h) => [
        ["Convertir potencia y revisar el retorno", `Use <a href="${h.tool("optical-dbm-mw-return-loss-calculator")}">Calculadora de potencia óptica y pérdida de retorno</a> para dBm, mW, UPC o APC y un atenuador fijo.`],
        ["Clasificar eventos OTDR", `Use <a href="${h.tool("otdr-event")}">Analizador de eventos OTDR</a> para empalmes, conectores, curvas, roturas y fantasmas.`],
        ["Sumar la pérdida de fibra", `Use <a href="${h.tool("fiber-loss")}">Calculadora de pérdidas de fibra</a> y después <a href="${h.tool("optical-power-budget")}">Calculadora de presupuesto óptico</a>.`],
        ["Diagnosticar el nivel de la ONU", `Use <a href="${h.tool("onu-rx-power")}">Herramienta de diagnóstico de potencia RX de ONU</a> para un nivel medido.`]
      ],
      id: (h) => [
        ["Ubah daya dan periksa rugi balik", `Pakai <a href="${h.tool("optical-dbm-mw-return-loss-calculator")}">Kalkulator daya optik dan rugi balik</a> untuk dBm, mW, UPC atau APC, dan atenuator tetap.`],
        ["Klasifikasikan peristiwa OTDR", `Pakai <a href="${h.tool("otdr-event")}">Analisis peristiwa OTDR</a> untuk sambungan, konektor, tekukan, putus, dan ghost.`],
        ["Jumlahkan rugi serat", `Pakai <a href="${h.tool("fiber-loss")}">Kalkulator rugi serat</a>, lalu <a href="${h.tool("optical-power-budget")}">Kalkulator anggaran daya optik</a>.`],
        ["Diagnosis level ONU", `Pakai <a href="${h.tool("onu-rx-power")}">Diagnosis daya terima ONU</a> untuk level terima yang terukur.`]
      ],
      "pt-br": (h) => [
        ["Converter potência e conferir o retorno", `Use <a href="${h.tool("optical-dbm-mw-return-loss-calculator")}">Calculadora de potência óptica e perda de retorno</a> para dBm, mW, UPC ou APC e um atenuador fixo.`],
        ["Classificar eventos OTDR", `Use <a href="${h.tool("otdr-event")}">Analisador de eventos OTDR</a> para emendas, conectores, curvaturas, rompimentos e fantasmas.`],
        ["Somar a perda da fibra", `Use <a href="${h.tool("fiber-loss")}">Calculadora de perda de fibra</a> e depois <a href="${h.tool("optical-power-budget")}">Calculadora de orçamento de potência óptica</a>.`],
        ["Diagnosticar o nível da ONU", `Use <a href="${h.tool("onu-rx-power")}">Diagnóstico de potência de recepção da ONU</a> para um nível medido.`]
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
      ["https://www.itu.int/rec/T-REC-G.652", "ITU-T G.652", L("Single-mode fiber attenuation used in the loss budget.", "损耗预算里使用的单模光纤衰减。", "Atenuación de fibra monomodo usada en el presupuesto.", "Atenuasi serat moda tunggal pada anggaran rugi.", "Atenuação de fibra monomodo usada no orçamento.")],
      ["https://www.itu.int/rec/T-REC-G.671", "ITU-T G.671", L("Passive optical component terms, including connectors and return loss.", "无源光器件术语，包括连接器和回波损耗。", "Términos de componentes ópticos pasivos, incluidos conectores y retorno.", "Istilah komponen optik pasif, termasuk konektor dan rugi balik.", "Termos de componentes ópticos passivos, incluindo conectores e retorno.")],
      ["https://www.itu.int/rec/T-REC-G.9807.1", "ITU-T G.9807.1", L("XGS-PON wavelength and receive windows used when the ONU is on that system.", "ONU 处于该系统时使用的 XGS-PON 波长和接收窗口。", "Ventanas de longitud y recepción XGS-PON cuando la ONU está en ese sistema.", "Jendela panjang gelombang dan terima XGS-PON saat ONU berada di sistem itu.", "Janelas de comprimento e recepção XGS-PON quando a ONU está nesse sistema.")]
    ],
    boundary: {
      en: (h) => `Splitter topology and ONU receive on a PON stay on <a href="${h.topic("pon-optical")}">PON and optical networks</a>. Module OMA and form factor stay on <a href="${h.topic("optical-module-compatibility")}">optical module compatibility</a>. GPON and XGS-PON coexistence stays on <a href="${h.topic("ftth-xgs-pon-upgrade")}">FTTH gigabit to 10G upgrade</a>. This hub tests a fiber path.`,
      zh: (h) => `PON 上的分光拓扑和 ONU 收光留在 <a href="${h.topic("pon-optical")}">PON 与光链路</a>。模块 OMA 和外形留在 <a href="${h.topic("optical-module-compatibility")}">光模块兼容性</a>。GPON 与 XGS-PON 共存留在 <a href="${h.topic("ftth-xgs-pon-upgrade")}">FTTH 千兆到 10G 升级</a>。本专题测试一条光纤路径。`,
      es: (h) => `La topología de divisores y el nivel de ONU en una PON quedan en <a href="${h.topic("pon-optical")}">redes PON y óptica</a>. La OMA y el factor de forma quedan en <a href="${h.topic("optical-module-compatibility")}">compatibilidad de módulos</a>. La coexistencia GPON y XGS-PON queda en <a href="${h.topic("ftth-xgs-pon-upgrade")}">actualización FTTH de gigabit a 10G</a>. Este tema prueba un trayecto de fibra.`,
      id: (h) => `Topologi splitter dan terima ONU pada PON tetap di <a href="${h.topic("pon-optical")}">PON dan jaringan optik</a>. OMA dan faktor bentuk modul tetap di <a href="${h.topic("optical-module-compatibility")}">kompatibilitas modul optik</a>. Koeksistensi GPON dan XGS-PON tetap di <a href="${h.topic("ftth-xgs-pon-upgrade")}">peningkatan FTTH gigabit ke 10G</a>. Topik ini menguji satu jalur serat.`,
      "pt-br": (h) => `A topologia de splitters e o nível da ONU numa PON ficam em <a href="${h.topic("pon-optical")}">PON e redes ópticas</a>. A OMA e o fator de forma ficam em <a href="${h.topic("optical-module-compatibility")}">compatibilidade de módulos</a>. A coexistência GPON e XGS-PON fica em <a href="${h.topic("ftth-xgs-pon-upgrade")}">atualização FTTH de gigabit para 10G</a>. Este tópico testa um caminho de fibra.`
    },
    faq: {
      en: [["Does a passing UPC return loss prove the fiber budget?", "No. Return loss is a reflectance check. End-to-end loss and the power budget are separate calculations."], ["Does an OTDR event list replace the ONU receive check?", "No. OTDR events locate joints and faults. The ONU level still has to be compared with sensitivity and overload."]],
      zh: [["UPC 回损通过能否证明光纤预算合格？", "不能。回损是反射核对。端到端损耗和功率预算是另外的计算。"], ["OTDR 事件列表能否代替 ONU 收光核对？", "不能。OTDR 事件定位接头和故障。ONU 电平仍要和灵敏度和过载门限比较。"]],
      es: [["¿Un retorno UPC aprobado demuestra el presupuesto de fibra?", "No. El retorno es una comprobación de reflectancia. La pérdida de extremo a extremo y el presupuesto son cálculos aparte."], ["¿La lista de eventos OTDR sustituye el nivel de la ONU?", "No. Los eventos OTDR localizan uniones y fallos. El nivel de la ONU sigue comparándose con sensibilidad y sobrecarga."]],
      id: [["Apakah rugi balik UPC yang lulus membuktikan anggaran serat?", "Tidak. Rugi balik adalah pemeriksaan pantulan. Rugi ujung ke ujung dan anggaran daya adalah hitungan terpisah."], ["Apakah daftar peristiwa OTDR menggantikan pemeriksaan terima ONU?", "Tidak. Peristiwa OTDR menemukan sambungan dan gangguan. Level ONU tetap dibandingkan dengan sensitivitas dan beban lebih."]],
      "pt-br": [["Um retorno UPC aprovado prova o orçamento da fibra?", "Não. O retorno é uma checagem de reflectância. A perda ponta a ponta e o orçamento são contas separadas."], ["A lista de eventos OTDR substitui o nível da ONU?", "Não. Os eventos OTDR localizam juntas e falhas. O nível da ONU ainda é comparado com sensibilidade e sobrecarga."]]
    },
    directory: {
      after: "pon-optical",
      tag: L("Fiber test", "光纤测试", "Prueba de fibra", "Uji serat", "Teste de fibra"),
      name: L("Optical fiber testing and OTDR", "光纤测试与 OTDR", "Pruebas de fibra y OTDR", "Pengujian serat dan OTDR", "Testes de fibra e OTDR"),
      blurb: L("dBm, return loss, attenuator, OTDR events and ONU receive.", "dBm、回损、衰减器、OTDR 事件和 ONU 收光。", "dBm, retorno, atenuador, eventos OTDR y nivel de ONU.", "dBm, rugi balik, atenuator, peristiwa OTDR, dan terima ONU.", "dBm, retorno, atenuador, eventos OTDR e recepção da ONU.")
    },
    associationTools: [
      { id: "optical-dbm-mw-return-loss-calculator", anchors: A("Convert the meter reading and screen return loss", "先换算仪表读数并筛查回损", "Convierta la lectura y cribe el retorno", "Ubah pembacaan meter dan saring rugi balik", "Converta a leitura e filtre o retorno") },
      { id: "otdr-event", anchors: A("Name each OTDR event before the loss budget", "损耗预算之前先给 OTDR 事件定性", "Nombre cada evento OTDR antes del presupuesto", "Namai setiap peristiwa OTDR sebelum anggaran rugi", "Nomeie cada evento OTDR antes do orçamento") },
      { id: "fiber-loss", anchors: A("Add cable, splice and connector loss", "把光缆、熔接和连接器损耗加总", "Sume cable, empalmes y conectores", "Jumlahkan rugi kabel, sambungan, dan konektor", "Some cabo, emendas e conectores") },
      { id: "optical-power-budget", anchors: A("Compare transmit power with sensitivity", "把发送功率和灵敏度对照", "Compare la potencia de transmisión con la sensibilidad", "Bandingkan daya pancar dengan sensitivitas", "Compare a potência de transmissão com a sensibilidade") },
      { id: "onu-rx-power", anchors: A("Compare the measured ONU level with the window", "把实测 ONU 电平与窗口对照", "Compare el nivel medido de la ONU con la ventana", "Bandingkan level ONU terukur dengan jendela", "Compare o nível medido da ONU com a janela") }
    ],
    associationGuides: [
      { slug: "fiber-loss-per-kilometer", anchors: A("Keep 0.30 dB/km as the fiber coefficient", "光纤系数保持 0.30 dB/km", "Deje 0.30 dB/km como coeficiente de la fibra", "Biarkan 0.30 dB/km sebagai koefisien serat", "Deixe 0.30 dB/km como coeficiente da fibra") },
      { slug: "onu-rx-power-troubleshooting", anchors: A("Read a weak ONU level after the path is known", "路径清楚后再读偏弱的 ONU 电平", "Lea un nivel débil de ONU cuando el trayecto esté claro", "Baca level ONU lemah setelah jalur diketahui", "Leia um nível fraco da ONU depois que o caminho estiver claro") }
    ]
  },
  {
    slug: "ftth-xgs-pon-upgrade",
    relatedTopics: ["pon-optical", "olt-access-capacity", "optical-fiber-testing-diagnostics"],
    tools: [
      "pon-coexistence-wdm-budget-calculator",
      "ftth-cascade-splitter-topology-calculator",
      "olt-pon-port-capacity-planner",
      "pon-port-user-bandwidth-calculator",
      "odf-odn-resource-planner"
    ],
    title: L(
      "FTTH GPON to XGS-PON | WDM1r, split, ports | NetEngineerLab",
      "FTTH 千兆升 10G｜WDM1r、分光、PON 口 | NetEngineerLab",
      "FTTH de GPON a XGS-PON | WDM1r, puertos | NetEngineerLab",
      "FTTH GPON ke XGS-PON | WDM1r, port | NetEngineerLab",
      "FTTH de GPON a XGS-PON | WDM1r, portas | NetEngineerLab"
    ),
    description: L(
      "Add WDM1r or CEx loss on GPON and XGS-PON, then check cascade split, OLT PON ports, per-user bandwidth and ODF capacity.",
      "先把 GPON 与 XGS-PON 上的 WDM1r 或 CEx 插损加总，再核级联分光、OLT PON 口、每户带宽和 ODF 容量。",
      "Sume la pérdida WDM1r o CEx en GPON y XGS-PON, y revise cascada, puertos PON, ancho por usuario y capacidad ODF.",
      "Jumlahkan rugi WDM1r atau CEx pada GPON dan XGS-PON, lalu periksa kaskade, port PON, bandwidth per pengguna, dan kapasitas ODF.",
      "Some a perda WDM1r ou CEx em GPON e XGS-PON e confira cascata, portas PON, banda por usuário e capacidade de ODF."
    ),
    h1: L("FTTH Gigabit to 10G Coexistence and Upgrade", "FTTH 千兆到 10G 共存与升级", "Coexistencia y actualización FTTH de gigabit a 10G", "Koeksistensi dan peningkatan FTTH gigabit ke 10G", "Coexistência e atualização FTTH de gigabit para 10G"),
    eyebrow: L("FTTH", "FTTH", "FTTH", "FTTH", "FTTH"),
    lead: L(
      "Start with the coexistence insertion loss on both wavelength sets, then the optical class margin. Split topology, PON ports, per-user bandwidth and ODF capacity follow. Field OTDR work stays on the fiber-test topic.",
      "先把两套波长上的共存插损算进去，再看光功率等级余量。分光拓扑、PON 口、每户带宽和 ODF 容量随后核对。现场 OTDR 留在光纤测试专题。",
      "Empiece por la pérdida de coexistencia en ambos juegos de longitudes y después el margen de clase. La cascada, los puertos PON, el ancho por usuario y la capacidad ODF vienen después. El OTDR de campo queda en el tema de prueba de fibra.",
      "Mulai dari rugi sisipan koeksistensi pada kedua set panjang gelombang, lalu margin kelas optik. Topologi split, port PON, bandwidth per pengguna, dan kapasitas ODF menyusul. OTDR lapangan tetap di topik uji serat.",
      "Comece pela perda de coexistência nos dois conjuntos de comprimentos e depois a margem de classe. A cascata, as portas PON, a banda por usuário e a capacidade de ODF vêm depois. O OTDR de campo fica no tópico de teste de fibra."
    ),
    meta: L(["WDM1r", "Class margin", "Split", "PON ports"], ["WDM1r", "等级余量", "分光", "PON 口"], ["WDM1r", "Margen de clase", "División", "Puertos PON"], ["WDM1r", "Margin kelas", "Split", "Port PON"], ["WDM1r", "Margem de classe", "Divisão", "Portas PON"]),
    start: {
      en: (h) => `Add ODN loss and WDM1r or CEx insertion loss on the GPON and XGS-PON wavelengths in <a href="${h.tool("pon-coexistence-wdm-budget-calculator")}">GPON XGS-PON Coexistence Budget Calculator</a>, then compare Class B+/C+ with N1/N2/E1 remaining margin. Model a two-stage or unbalanced cascade in <a href="${h.tool("ftth-cascade-splitter-topology-calculator")}">FTTH Cascade Splitter Topology Calculator</a>. Count OLT PON ports in <a href="${h.tool("olt-pon-port-capacity-planner")}">OLT PON Port Capacity Planner</a> and share the port rate in <a href="${h.tool("pon-port-user-bandwidth-calculator")}">PON Port Per-User Bandwidth Calculator</a>. Close the fiber and splitter inventory in <a href="${h.tool("odf-odn-resource-planner")}">ODF / ODN Fiber Resource &amp; Split Planning Planner</a>.`,
      zh: (h) => `在 <a href="${h.tool("pon-coexistence-wdm-budget-calculator")}">GPON 与 XGS-PON 共存功率预算计算器</a> 里把 GPON 与 XGS-PON 波长上的 ODN 损耗和 WDM1r 或 CEx 插损加总，再比较 B+/C+ 与 N1/N2/E1 的剩余余量。二级或不等分分光在 <a href="${h.tool("ftth-cascade-splitter-topology-calculator")}">FTTH 级联分光拓扑计算器</a> 里建模。OLT 需要多少 PON 口用 <a href="${h.tool("olt-pon-port-capacity-planner")}">OLT PON 口容量规划器</a>，每户能分到多少带宽用 <a href="${h.tool("pon-port-user-bandwidth-calculator")}">PON 口用户带宽分配计算器</a>。纤芯和分光器库存用 <a href="${h.tool("odf-odn-resource-planner")}">ODF / ODN 光纤资源与分光规划器</a> 收口。`,
      es: (h) => `Sume la pérdida ODN y la inserción WDM1r o CEx en las longitudes GPON y XGS-PON en <a href="${h.tool("pon-coexistence-wdm-budget-calculator")}">Calculadora de presupuesto de coexistencia GPON y XGS-PON</a>, y compare el margen restante de B+/C+ con N1/N2/E1. Modele una cascada de dos etapas o desequilibrada en <a href="${h.tool("ftth-cascade-splitter-topology-calculator")}">Calculadora de topología de divisores FTTH en cascada</a>. Cuente puertos PON en <a href="${h.tool("olt-pon-port-capacity-planner")}">Planificador de capacidad de puertos PON del OLT</a> y reparta la tasa en <a href="${h.tool("pon-port-user-bandwidth-calculator")}">Calculadora de ancho de banda por usuario en un puerto PON</a>. Cierre el inventario en <a href="${h.tool("odf-odn-resource-planner")}">Planificador de recursos de fibra y división ODF/ODN</a>.`,
      id: (h) => `Jumlahkan rugi ODN dan sisipan WDM1r atau CEx pada panjang gelombang GPON dan XGS-PON di <a href="${h.tool("pon-coexistence-wdm-budget-calculator")}">Kalkulator anggaran koeksistensi GPON dan XGS-PON</a>, lalu bandingkan sisa margin B+/C+ dengan N1/N2/E1. Modelkan kaskade dua tahap atau tidak seimbang di <a href="${h.tool("ftth-cascade-splitter-topology-calculator")}">Kalkulator topologi splitter kaskade FTTH</a>. Hitung port PON di <a href="${h.tool("olt-pon-port-capacity-planner")}">Perencana kapasitas port PON OLT</a> dan bagi laju port di <a href="${h.tool("pon-port-user-bandwidth-calculator")}">Kalkulator bandwidth per pengguna pada port PON</a>. Tutup inventaris di <a href="${h.tool("odf-odn-resource-planner")}">Perencana sumber daya serat dan split ODF/ODN</a>.`,
      "pt-br": (h) => `Some a perda ODN e a inserção WDM1r ou CEx nos comprimentos GPON e XGS-PON em <a href="${h.tool("pon-coexistence-wdm-budget-calculator")}">Calculadora de orçamento de coexistência GPON e XGS-PON</a> e compare a margem restante de B+/C+ com N1/N2/E1. Modele uma cascata de dois estágios ou desbalanceada em <a href="${h.tool("ftth-cascade-splitter-topology-calculator")}">Calculadora de topologia de splitters FTTH em cascata</a>. Conte portas PON em <a href="${h.tool("olt-pon-port-capacity-planner")}">Planejador de capacidade de portas PON da OLT</a> e divida a taxa em <a href="${h.tool("pon-port-user-bandwidth-calculator")}">Calculadora de banda por usuário em uma porta PON</a>. Feche o inventário em <a href="${h.tool("odf-odn-resource-planner")}">Planejador de recursos de fibra e divisão ODF/ODN</a>.`
    },
    checks: {
      en: () => `ITU-T G.9805 and G.9807 coexistence adds WDM1r or CEx insertion loss on each wavelength set. Remaining margin is the class budget minus that total. Class B+/C+ belongs to GPON; N1/N2/E1 belongs to XGS-PON. A cascade changes the loss at each ONU. PON port count uses split ratio, take rate and reserve. Per-user bandwidth shares one port across connected homes, then across busy-hour homes. ODF and ODN capacity is a fiber and splitter inventory, not an optical margin.`,
      zh: () => `ITU-T G.9805 与 G.9807 共存要把每套波长上的 WDM1r 或 CEx 插损加进去。剩余余量是等级预算减去这个合计。B+/C+ 属于 GPON，N1/N2/E1 属于 XGS-PON。级联会改变每个 ONU 上的损耗。PON 口数量用分光比、实装率和预留。每户带宽先按已接入用户分，再按忙时用户分。ODF 与 ODN 容量是纤芯和分光器库存，不是光功率余量。`,
      es: () => `La coexistencia ITU-T G.9805 y G.9807 suma la inserción WDM1r o CEx en cada juego de longitudes. El margen restante es el presupuesto de clase menos ese total. B+/C+ pertenece a GPON; N1/N2/E1 pertenece a XGS-PON. Una cascada cambia la pérdida en cada ONU. El recuento de puertos usa la división, la ocupación y la reserva. El ancho por usuario reparte un puerto entre hogares conectados y, otra vez, entre los de hora punta. La capacidad ODF/ODN es un inventario, no un margen óptico.`,
      id: () => `Koeksistensi ITU-T G.9805 dan G.9807 menambahkan rugi sisipan WDM1r atau CEx pada setiap set panjang gelombang. Sisa margin adalah anggaran kelas dikurangi total itu. B+/C+ milik GPON; N1/N2/E1 milik XGS-PON. Kaskade mengubah rugi di setiap ONU. Jumlah port PON memakai rasio split, tingkat pemasangan, dan cadangan. Bandwidth per pengguna membagi satu port ke rumah terpasang, lalu ke rumah jam sibuk. Kapasitas ODF/ODN adalah inventaris, bukan margin optik.`,
      "pt-br": () => `A coexistência ITU-T G.9805 e G.9807 soma a inserção WDM1r ou CEx em cada conjunto de comprimentos. A margem restante é o orçamento de classe menos esse total. B+/C+ pertence ao GPON; N1/N2/E1 pertence ao XGS-PON. Uma cascata muda a perda em cada ONU. A contagem de portas usa a divisão, a ocupação e a reserva. A banda por usuário divide uma porta entre lares ligados e, de novo, entre os da hora de pico. A capacidade ODF/ODN é um inventário, não uma margem óptica.`
    },
    sequence: {
      en: ["Write the GPON and XGS-PON classes and whether WDM1r or CEx is used.", "Add ODN and coexistence loss, then read remaining margin on both systems.", "Model the splitter cascade and read power at the ONU.", "Count OLT PON ports, then share the port rate per user.", "Close ODF, splitter and fiber-core capacity."],
      zh: ["写下 GPON 与 XGS-PON 的光功率等级，以及用的是 WDM1r 还是 CEx。", "加总 ODN 和共存插损，再读两套系统的剩余余量。", "建模分光级联，读取 ONU 上的光功率。", "统计 OLT PON 口，再按用户分配端口速率。", "收口 ODF、分光器和纤芯容量。"],
      es: ["Anote las clases GPON y XGS-PON y si se usa WDM1r o CEx.", "Sume ODN y coexistencia, y lea el margen restante en ambos sistemas.", "Modele la cascada y lea la potencia en la ONU.", "Cuente puertos PON y reparta la tasa por usuario.", "Cierre la capacidad de ODF, divisores y fibras."],
      id: ["Tulis kelas GPON dan XGS-PON serta apakah memakai WDM1r atau CEx.", "Jumlahkan rugi ODN dan koeksistensi, lalu baca sisa margin kedua sistem.", "Modelkan kaskade splitter dan baca daya di ONU.", "Hitung port PON, lalu bagi laju port per pengguna.", "Tutup kapasitas ODF, splitter, dan inti serat."],
      "pt-br": ["Anote as classes GPON e XGS-PON e se usa WDM1r ou CEx.", "Some ODN e coexistência e leia a margem restante nos dois sistemas.", "Modele a cascata e leia a potência na ONU.", "Conte portas PON e divida a taxa por usuário.", "Feche a capacidade de ODF, splitters e fibras."]
    },
    tasks: {
      en: (h) => [
        ["Check coexistence margin", `Use <a href="${h.tool("pon-coexistence-wdm-budget-calculator")}">GPON XGS-PON Coexistence Budget Calculator</a> for WDM1r or CEx loss and remaining class margin.`],
        ["Model the cascade", `Use <a href="${h.tool("ftth-cascade-splitter-topology-calculator")}">FTTH Cascade Splitter Topology Calculator</a> for two-stage or unbalanced split.`],
        ["Count ports and share bandwidth", `Use <a href="${h.tool("olt-pon-port-capacity-planner")}">OLT PON Port Capacity Planner</a>, then <a href="${h.tool("pon-port-user-bandwidth-calculator")}">PON Port Per-User Bandwidth Calculator</a>.`],
        ["Close the ODN inventory", `Use <a href="${h.tool("odf-odn-resource-planner")}">ODF / ODN Fiber Resource &amp; Split Planning Planner</a> for ports, splitters and fiber cores.`]
      ],
      zh: (h) => [
        ["核对共存余量", `用 <a href="${h.tool("pon-coexistence-wdm-budget-calculator")}">GPON 与 XGS-PON 共存功率预算计算器</a> 看 WDM1r 或 CEx 插损和剩余等级余量。`],
        ["建模级联分光", `用 <a href="${h.tool("ftth-cascade-splitter-topology-calculator")}">FTTH 级联分光拓扑计算器</a> 看二级或不等分。`],
        ["统计端口并分配带宽", `先用 <a href="${h.tool("olt-pon-port-capacity-planner")}">OLT PON 口容量规划器</a>，再用 <a href="${h.tool("pon-port-user-bandwidth-calculator")}">PON 口用户带宽分配计算器</a>。`],
        ["收口 ODN 库存", `用 <a href="${h.tool("odf-odn-resource-planner")}">ODF / ODN 光纤资源与分光规划器</a> 看端口、分光器和纤芯。`]
      ],
      es: (h) => [
        ["Revisar el margen de coexistencia", `Use <a href="${h.tool("pon-coexistence-wdm-budget-calculator")}">Calculadora de presupuesto de coexistencia GPON y XGS-PON</a> para la pérdida WDM1r o CEx y el margen restante.`],
        ["Modelar la cascada", `Use <a href="${h.tool("ftth-cascade-splitter-topology-calculator")}">Calculadora de topología de divisores FTTH en cascada</a> para dos etapas o división desigual.`],
        ["Contar puertos y repartir ancho", `Use <a href="${h.tool("olt-pon-port-capacity-planner")}">Planificador de capacidad de puertos PON del OLT</a> y después <a href="${h.tool("pon-port-user-bandwidth-calculator")}">Calculadora de ancho de banda por usuario en un puerto PON</a>.`],
        ["Cerrar el inventario ODN", `Use <a href="${h.tool("odf-odn-resource-planner")}">Planificador de recursos de fibra y división ODF/ODN</a> para puertos, divisores y fibras.`]
      ],
      id: (h) => [
        ["Periksa margin koeksistensi", `Pakai <a href="${h.tool("pon-coexistence-wdm-budget-calculator")}">Kalkulator anggaran koeksistensi GPON dan XGS-PON</a> untuk rugi WDM1r atau CEx dan sisa margin kelas.`],
        ["Modelkan kaskade", `Pakai <a href="${h.tool("ftth-cascade-splitter-topology-calculator")}">Kalkulator topologi splitter kaskade FTTH</a> untuk split dua tahap atau tidak seimbang.`],
        ["Hitung port dan bagi bandwidth", `Pakai <a href="${h.tool("olt-pon-port-capacity-planner")}">Perencana kapasitas port PON OLT</a>, lalu <a href="${h.tool("pon-port-user-bandwidth-calculator")}">Kalkulator bandwidth per pengguna pada port PON</a>.`],
        ["Tutup inventaris ODN", `Pakai <a href="${h.tool("odf-odn-resource-planner")}">Perencana sumber daya serat dan split ODF/ODN</a> untuk port, splitter, dan inti serat.`]
      ],
      "pt-br": (h) => [
        ["Conferir a margem de coexistência", `Use <a href="${h.tool("pon-coexistence-wdm-budget-calculator")}">Calculadora de orçamento de coexistência GPON e XGS-PON</a> para a perda WDM1r ou CEx e a margem restante.`],
        ["Modelar a cascata", `Use <a href="${h.tool("ftth-cascade-splitter-topology-calculator")}">Calculadora de topologia de splitters FTTH em cascata</a> para dois estágios ou divisão desigual.`],
        ["Contar portas e dividir banda", `Use <a href="${h.tool("olt-pon-port-capacity-planner")}">Planejador de capacidade de portas PON da OLT</a> e depois <a href="${h.tool("pon-port-user-bandwidth-calculator")}">Calculadora de banda por usuário em uma porta PON</a>.`],
        ["Fechar o inventário ODN", `Use <a href="${h.tool("odf-odn-resource-planner")}">Planejador de recursos de fibra e divisão ODF/ODN</a> para portas, splitters e fibras.`]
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
      ["https://www.itu.int/rec/T-REC-G.9805", "ITU-T G.9805", L("Coexistence element terms used with WDM1r.", "与 WDM1r 一起使用的共存元件术语。", "Términos del elemento de coexistencia usados con WDM1r.", "Istilah elemen koeksistensi yang dipakai bersama WDM1r.", "Termos do elemento de coexistência usados com WDM1r.")],
      ["https://www.itu.int/rec/T-REC-G.9807.1", "ITU-T G.9807.1", L("XGS-PON optical classes N1, N2 and E1.", "XGS-PON 光功率等级 N1、N2 和 E1。", "Clases ópticas XGS-PON N1, N2 y E1.", "Kelas optik XGS-PON N1, N2, dan E1.", "Classes ópticas XGS-PON N1, N2 e E1.")],
      ["https://www.itu.int/rec/T-REC-G.984.2", "ITU-T G.984.2", L("GPON optical classes B+ and C+.", "GPON 光功率等级 B+ 和 C+。", "Clases ópticas GPON B+ y C+.", "Kelas optik GPON B+ dan C+.", "Classes ópticas GPON B+ e C+.")]
    ],
    boundary: {
      en: (h) => `Splitter loss on a live PON plant stays on <a href="${h.topic("pon-optical")}">PON and optical networks</a>. Dual OLT uplinks stay on <a href="${h.topic("olt-access-capacity")}">OLT and access capacity</a>. Field return loss and OTDR stay on <a href="${h.topic("optical-fiber-testing-diagnostics")}">optical fiber testing</a>. This hub plans a GPON to XGS-PON coexistence upgrade.`,
      zh: (h) => `现网 PON 的分光损耗留在 <a href="${h.topic("pon-optical")}">PON 与光链路</a>。OLT 双上联留在 <a href="${h.topic("olt-access-capacity")}">OLT 与接入容量</a>。现场回损和 OTDR 留在 <a href="${h.topic("optical-fiber-testing-diagnostics")}">光纤测试</a>。本专题规划 GPON 到 XGS-PON 的共存升级。`,
      es: (h) => `La pérdida de divisores en una planta PON queda en <a href="${h.topic("pon-optical")}">redes PON y óptica</a>. Los dobles uplinks del OLT quedan en <a href="${h.topic("olt-access-capacity")}">capacidad de OLT y acceso</a>. El retorno y el OTDR de campo quedan en <a href="${h.topic("optical-fiber-testing-diagnostics")}">pruebas de fibra</a>. Este tema planifica una actualización de coexistencia GPON a XGS-PON.`,
      id: (h) => `Rugi splitter pada plant PON tetap di <a href="${h.topic("pon-optical")}">PON dan jaringan optik</a>. Uplink ganda OLT tetap di <a href="${h.topic("olt-access-capacity")}">kapasitas OLT dan akses</a>. Rugi balik dan OTDR lapangan tetap di <a href="${h.topic("optical-fiber-testing-diagnostics")}">pengujian serat</a>. Topik ini merencanakan peningkatan koeksistensi GPON ke XGS-PON.`,
      "pt-br": (h) => `A perda de splitters numa planta PON fica em <a href="${h.topic("pon-optical")}">PON e redes ópticas</a>. Os uplinks duplos da OLT ficam em <a href="${h.topic("olt-access-capacity")}">capacidade de OLT e acesso</a>. O retorno e o OTDR de campo ficam em <a href="${h.topic("optical-fiber-testing-diagnostics")}">testes de fibra</a>. Este tópico planeja uma atualização de coexistência GPON para XGS-PON.`
    },
    faq: {
      en: [["Does a passing GPON margin prove the XGS-PON upgrade?", "No. GPON Class B+/C+ and XGS-PON N1/N2/E1 are different budgets. Read remaining margin on both wavelength sets."], ["Does a PON port count prove per-user bandwidth?", "No. Port count uses split, take rate and reserve. Per-user bandwidth shares one port rate across connected and busy-hour homes."]],
      zh: [["GPON 余量通过能否证明可以升到 XGS-PON？", "不能。GPON 的 B+/C+ 和 XGS-PON 的 N1/N2/E1 是两套预算。两套波长的剩余余量都要读。"], ["PON 口数量能否证明每户带宽够用？", "不能。端口数量用分光比、实装率和预留。每户带宽把一个端口速率分给已接入用户和忙时用户。"]],
      es: [["¿Un margen GPON aprobado demuestra la actualización a XGS-PON?", "No. Las clases B+/C+ de GPON y N1/N2/E1 de XGS-PON son presupuestos distintos. Lea el margen restante en ambos juegos de longitudes."], ["¿El recuento de puertos PON demuestra el ancho por usuario?", "No. El recuento usa división, ocupación y reserva. El ancho por usuario reparte la tasa de un puerto entre hogares conectados y de hora punta."]],
      id: [["Apakah margin GPON yang lulus membuktikan peningkatan ke XGS-PON?", "Tidak. Kelas B+/C+ GPON dan N1/N2/E1 XGS-PON adalah anggaran yang berbeda. Baca sisa margin pada kedua set panjang gelombang."], ["Apakah jumlah port PON membuktikan bandwidth per pengguna?", "Tidak. Jumlah port memakai split, tingkat pemasangan, dan cadangan. Bandwidth per pengguna membagi laju satu port ke rumah terpasang dan jam sibuk."]],
      "pt-br": [["Uma margem GPON aprovada prova a atualização para XGS-PON?", "Não. As classes B+/C+ do GPON e N1/N2/E1 do XGS-PON são orçamentos diferentes. Leia a margem restante nos dois conjuntos de comprimentos."], ["A contagem de portas PON prova a banda por usuário?", "Não. A contagem usa divisão, ocupação e reserva. A banda por usuário divide a taxa de uma porta entre lares ligados e da hora de pico."]]
    },
    directory: {
      after: "optical-fiber-testing-diagnostics",
      tag: L("FTTH", "FTTH", "FTTH", "FTTH", "FTTH"),
      name: L("FTTH gigabit to 10G upgrade", "FTTH 千兆到 10G 升级", "Actualización FTTH de gigabit a 10G", "Peningkatan FTTH gigabit ke 10G", "Atualização FTTH de gigabit para 10G"),
      blurb: L("WDM1r coexistence, class margin, cascade split, PON ports and ODF.", "WDM1r 共存、等级余量、级联分光、PON 口和 ODF。", "Coexistencia WDM1r, margen de clase, cascada, puertos PON y ODF.", "Koeksistensi WDM1r, margin kelas, kaskade, port PON, dan ODF.", "Coexistência WDM1r, margem de classe, cascata, portas PON e ODF.")
    },
    associationTools: [
      { id: "pon-coexistence-wdm-budget-calculator", anchors: A("Add WDM1r loss on both wavelength sets", "两套波长都要加上 WDM1r 插损", "Sume la pérdida WDM1r en ambos juegos", "Jumlahkan rugi WDM1r pada kedua set", "Some a perda WDM1r nos dois conjuntos") },
      { id: "ftth-cascade-splitter-topology-calculator", anchors: A("Read ONU power after the cascade", "级联之后再读 ONU 光功率", "Lea la potencia de la ONU después de la cascada", "Baca daya ONU setelah kaskade", "Leia a potência da ONU depois da cascata") },
      { id: "olt-pon-port-capacity-planner", anchors: A("Count PON ports from split and take rate", "按分光比和实装率统计 PON 口", "Cuente puertos PON desde la división y la ocupación", "Hitung port PON dari split dan tingkat pemasangan", "Conte portas PON a partir da divisão e da ocupação") },
      { id: "pon-port-user-bandwidth-calculator", anchors: A("Share one PON port across busy-hour homes", "把一个 PON 口分给忙时用户", "Reparta un puerto PON entre hogares de hora punta", "Bagi satu port PON ke rumah jam sibuk", "Divida uma porta PON entre lares da hora de pico") },
      { id: "odf-odn-resource-planner", anchors: A("Close fiber cores and ODF capacity", "收口纤芯和 ODF 容量", "Cierre fibras y capacidad de ODF", "Tutup inti serat dan kapasitas ODF", "Feche fibras e capacidade de ODF") }
    ],
    associationGuides: [
      { slug: "pon-splitter-loss-guide", anchors: A("Keep ideal split loss separate from insertion loss", "理想分光损耗和插入损耗要分开", "Deje la pérdida ideal aparte de la inserción", "Pisahkan rugi split ideal dari rugi sisipan", "Deixe a perda ideal separada da inserção") },
      { slug: "pon-port-bandwidth-and-olt-capacity", anchors: A("Read 64.8 Mbps apart from the busy-hour share", "64.8 Mbps 和忙时份额要分开读", "Lea 64.8 Mbps aparte del reparto de hora punta", "Baca 64.8 Mbps terpisah dari bagian jam sibuk", "Leia 64.8 Mbps separado da parte da hora de pico") }
    ]
  },
  {
    slug: "server-storage-compute-sizing",
    relatedTopics: ["memory-planning", "data-center-capacity", "ai-gpu-networking"],
    tools: [
      "server-hardware-planner",
      "server-vcpu-oversubscription-planner",
      "server-nic-port-bandwidth-planner",
      "raid-storage-capacity-calculator",
      "server-memory-planner"
    ],
    title: L(
      "Server Sizing | vCPU, NIC, RAID, memory | NetEngineerLab",
      "服务器规划｜vCPU、网卡、RAID、内存 | NetEngineerLab",
      "Dimensionado de servidor | vCPU, NIC, RAID | NetEngineerLab",
      "Ukuran server | vCPU, NIC, RAID, memori | NetEngineerLab",
      "Dimensionamento de servidor | vCPU, NIC, RAID | NetEngineerLab"
    ),
    description: L(
      "Size vCPU oversubscription, NIC uplinks, RAID usable capacity and DIMM channels, then close a balanced server bill of materials.",
      "先核 vCPU 超分比、网卡上联、RAID 可用容量和内存通道，再收口一份平衡的服务器物料清单。",
      "Dimensione la sobreasignación de vCPU, los uplinks NIC, la capacidad RAID y los canales DIMM, y cierre una lista de materiales equilibrada.",
      "Ukur oversubscription vCPU, uplink NIC, kapasitas RAID, dan kanal DIMM, lalu tutup daftar material server yang seimbang.",
      "Dimensione a oversubscription de vCPU, os uplinks de NIC, a capacidade RAID e os canais DIMM, e feche uma lista de materiais equilibrada."
    ),
    h1: L("Server Compute, NIC Bandwidth and RAID Storage", "服务器算力、网卡带宽与 RAID 存储", "Cómputo de servidor, ancho de NIC y almacenamiento RAID", "Komputasi server, bandwidth NIC, dan penyimpanan RAID", "Computação de servidor, banda de NIC e armazenamento RAID"),
    eyebrow: L("SERVER", "服务器", "SERVIDOR", "SERVER", "SERVIDOR"),
    lead: L(
      "Size CPU, NIC, RAID and memory as separate checks, then close the hardware bill. Installed RAM on the memory-planning topic stays a DIMM and channel check.",
      "把 CPU、网卡、RAID 和内存分开核对，再收口硬件清单。内存规划专题上的已装内存，仍是插法和通道核对。",
      "Dimensione CPU, NIC, RAID y memoria como comprobaciones distintas y cierre la lista de hardware. La RAM instalada del tema de memoria sigue siendo una comprobación de DIMM y canales.",
      "Ukur CPU, NIC, RAID, dan memori sebagai pemeriksaan terpisah, lalu tutup daftar perangkat keras. RAM terpasang di topik memori tetap pemeriksaan DIMM dan kanal.",
      "Dimensione CPU, NIC, RAID e memória como checagens distintas e feche a lista de hardware. A RAM instalada do tópico de memória continua uma checagem de DIMM e canais."
    ),
    meta: L(["vCPU", "NIC", "RAID", "Memory"], ["vCPU", "网卡", "RAID", "内存"], ["vCPU", "NIC", "RAID", "Memoria"], ["vCPU", "NIC", "RAID", "Memori"], ["vCPU", "NIC", "RAID", "Memória"]),
    start: {
      en: (h) => `Count virtual machines from sockets, cores, threads, a host reserve and the vCPU ratio in <a href="${h.tool("server-vcpu-oversubscription-planner")}">Server Virtualization CPU and vCPU Planner</a>. Add NIC ports and a utilization cap in <a href="${h.tool("server-nic-port-bandwidth-planner")}">Server NIC Port Bandwidth Planner</a>. Size RAID 0/1/5/6/10 usable capacity and rebuild risk in <a href="${h.tool("raid-storage-capacity-calculator")}">RAID Storage Capacity Calculator</a>. Check DIMM population and usable memory in <a href="${h.tool("server-memory-planner")}">Server Memory Planner</a>. Close sockets, memory, disks and IT load in <a href="${h.tool("server-hardware-planner")}">Server Hardware Planner</a>.`,
      zh: (h) => `在 <a href="${h.tool("server-vcpu-oversubscription-planner")}">服务器虚拟化 CPU 与 vCPU 规划计算器</a> 里按插槽、核心、线程、宿主机预留和 vCPU 超分比看能放多少虚拟机。网卡端口和利用率上限用 <a href="${h.tool("server-nic-port-bandwidth-planner")}">服务器网卡端口带宽规划计算器</a>。RAID 0/1/5/6/10 可用容量和重建风险用 <a href="${h.tool("raid-storage-capacity-calculator")}">RAID 存储容量计算器</a>。内存条插法和可用内存用 <a href="${h.tool("server-memory-planner")}">服务器内存规划</a>。插槽、内存、硬盘和 IT 负载用 <a href="${h.tool("server-hardware-planner")}">服务器硬件规划</a> 收口。`,
      es: (h) => `Cuente máquinas virtuales a partir de zócalos, núcleos, hilos, reserva y relación de vCPU en <a href="${h.tool("server-vcpu-oversubscription-planner")}">Planificador de CPU y vCPU para virtualización de servidores</a>. Sume puertos NIC y un tope de utilización en <a href="${h.tool("server-nic-port-bandwidth-planner")}">Planificador de ancho de banda de puertos NIC</a>. Dimensione la capacidad útil RAID 0/1/5/6/10 y el riesgo de reconstrucción en <a href="${h.tool("raid-storage-capacity-calculator")}">Calculadora de capacidad RAID</a>. Revise DIMM y memoria usable en <a href="${h.tool("server-memory-planner")}">Planificador de memoria de servidor</a>. Cierre zócalos, memoria, discos y carga de TI en <a href="${h.tool("server-hardware-planner")}">Planificador de hardware de servidor</a>.`,
      id: (h) => `Hitung mesin virtual dari soket, inti, thread, cadangan host, dan rasio vCPU di <a href="${h.tool("server-vcpu-oversubscription-planner")}">Perencana CPU dan vCPU virtualisasi server</a>. Jumlahkan port NIC dan batas utilisasi di <a href="${h.tool("server-nic-port-bandwidth-planner")}">Perencana bandwidth port NIC server</a>. Ukur kapasitas berguna RAID 0/1/5/6/10 dan risiko rebuild di <a href="${h.tool("raid-storage-capacity-calculator")}">Kalkulator kapasitas penyimpanan RAID</a>. Periksa populasi DIMM dan memori terpakai di <a href="${h.tool("server-memory-planner")}">Perencana memori server</a>. Tutup soket, memori, disk, dan beban TI di <a href="${h.tool("server-hardware-planner")}">Perencana perangkat keras server</a>.`,
      "pt-br": (h) => `Conte máquinas virtuais a partir de soquetes, núcleos, threads, reserva e razão de vCPU em <a href="${h.tool("server-vcpu-oversubscription-planner")}">Planejador de CPU e vCPU para virtualização de servidores</a>. Some portas de NIC e um teto de utilização em <a href="${h.tool("server-nic-port-bandwidth-planner")}">Planejador de banda das portas de NIC</a>. Dimensione a capacidade útil RAID 0/1/5/6/10 e o risco de reconstrução em <a href="${h.tool("raid-storage-capacity-calculator")}">Calculadora de capacidade de armazenamento RAID</a>. Confira DIMM e memória utilizável em <a href="${h.tool("server-memory-planner")}">Planejador de memória de servidor</a>. Feche soquetes, memória, discos e carga de TI em <a href="${h.tool("server-hardware-planner")}">Planejador de hardware de servidor</a>.`
    },
    checks: {
      en: () => `vCPU oversubscription turns physical threads into a virtual-machine count after the host reserve. NIC sizing adds port rates, applies a utilization cap and rounds up the ports a demand needs. RAID 0 stripes, RAID 1 mirrors, RAID 5 and RAID 6 keep parity, and RAID 10 mirrors stripes; usable capacity and rebuild risk are different for each. Memory planning checks installed capacity, free slots and channel balance. A hardware bill is balanced only after those four checks agree.`,
      zh: () => `vCPU 超分比在扣除宿主机预留后，把物理线程换成虚拟机数量。网卡核算把端口速率加总，套上利用率上限，再向上取整得到业务所需端口数。RAID 0 条带、RAID 1 镜像、RAID 5 和 RAID 6 保留校验、RAID 10 先镜像再条带；每种的可用容量和重建风险都不一样。内存规划核对已装容量、空闲插槽和通道是否均匀。这四项对上之后，硬件清单才算平衡。`,
      es: () => `La sobreasignación de vCPU convierte los hilos físicos en un recuento de máquinas virtuales después de la reserva. El dimensionado NIC suma tasas, aplica un tope y redondea los puertos. RAID 0 reparte, RAID 1 espeja, RAID 5 y 6 guardan paridad y RAID 10 espeja franjas; la capacidad útil y el riesgo de reconstrucción cambian. La memoria revisa capacidad, ranuras libres y equilibrio de canales. La lista queda equilibrada cuando esas cuatro comprobaciones coinciden.`,
      id: () => `Oversubscription vCPU mengubah thread fisik menjadi jumlah mesin virtual setelah cadangan host. Ukuran NIC menjumlahkan laju port, menerapkan batas utilisasi, dan membulatkan port yang dibutuhkan. RAID 0 men-stripe, RAID 1 mencermin, RAID 5 dan 6 menyimpan paritas, dan RAID 10 mencermin stripe; kapasitas berguna dan risiko rebuild berbeda. Perencanaan memori memeriksa kapasitas, slot kosong, dan keseimbangan kanal. Daftar perangkat keras seimbang setelah keempat pemeriksaan itu selaras.`,
      "pt-br": () => `A oversubscription de vCPU converte threads físicos em uma contagem de máquinas virtuais depois da reserva. O dimensionamento de NIC soma taxas, aplica um teto e arredonda as portas. RAID 0 reparte, RAID 1 espelha, RAID 5 e 6 guardam paridade e RAID 10 espelha faixas; a capacidade útil e o risco de reconstrução mudam. A memória confere capacidade, soquetes livres e equilíbrio de canais. A lista fica equilibrada quando essas quatro checagens coincidem.`
    },
    sequence: {
      en: ["Write sockets, cores, threads, NIC ports, disk count and DIMM size.", "Read the virtual-machine count from the vCPU ratio.", "Read how many NIC ports the traffic demand needs.", "Read RAID usable capacity and rebuild risk.", "Check DIMM channels, then close the hardware bill."],
      zh: ["写下插槽、核心、线程、网卡端口、硬盘数量和单条容量。", "按 vCPU 超分比读取虚拟机数量。", "读取业务需要多少个网卡端口。", "读取 RAID 可用容量和重建风险。", "核对内存通道，再收口硬件清单。"],
      es: ["Anote zócalos, núcleos, hilos, puertos NIC, discos y tamaño de DIMM.", "Lea el recuento de máquinas virtuales desde la relación de vCPU.", "Lea cuántos puertos NIC pide la demanda.", "Lea la capacidad útil RAID y el riesgo de reconstrucción.", "Revise los canales DIMM y cierre la lista de hardware."],
      id: ["Tulis soket, inti, thread, port NIC, jumlah disk, dan ukuran DIMM.", "Baca jumlah mesin virtual dari rasio vCPU.", "Baca berapa port NIC yang diminta kebutuhan trafik.", "Baca kapasitas berguna RAID dan risiko rebuild.", "Periksa kanal DIMM, lalu tutup daftar perangkat keras."],
      "pt-br": ["Anote soquetes, núcleos, threads, portas de NIC, discos e tamanho do DIMM.", "Leia a contagem de máquinas virtuais a partir da razão de vCPU.", "Leia quantas portas de NIC a demanda pede.", "Leia a capacidade útil RAID e o risco de reconstrução.", "Confira os canais DIMM e feche a lista de hardware."]
    },
    tasks: {
      en: (h) => [
        ["Count virtual machines", `Use <a href="${h.tool("server-vcpu-oversubscription-planner")}">Server Virtualization CPU and vCPU Planner</a> for the host reserve and the vCPU ratio.`],
        ["Size NIC ports", `Use <a href="${h.tool("server-nic-port-bandwidth-planner")}">Server NIC Port Bandwidth Planner</a> for port rate and utilization cap.`],
        ["Size RAID capacity", `Use <a href="${h.tool("raid-storage-capacity-calculator")}">RAID Storage Capacity Calculator</a> for usable capacity and rebuild risk.`],
        ["Close memory and the bill", `Use <a href="${h.tool("server-memory-planner")}">Server Memory Planner</a>, then <a href="${h.tool("server-hardware-planner")}">Server Hardware Planner</a>.`]
      ],
      zh: (h) => [
        ["统计虚拟机", `用 <a href="${h.tool("server-vcpu-oversubscription-planner")}">服务器虚拟化 CPU 与 vCPU 规划计算器</a> 看宿主机预留和 vCPU 超分比。`],
        ["核算网卡端口", `用 <a href="${h.tool("server-nic-port-bandwidth-planner")}">服务器网卡端口带宽规划计算器</a> 看端口速率和利用率上限。`],
        ["核算 RAID 容量", `用 <a href="${h.tool("raid-storage-capacity-calculator")}">RAID 存储容量计算器</a> 看可用容量和重建风险。`],
        ["收口内存和清单", `先用 <a href="${h.tool("server-memory-planner")}">服务器内存规划</a>，再用 <a href="${h.tool("server-hardware-planner")}">服务器硬件规划</a>。`]
      ],
      es: (h) => [
        ["Contar máquinas virtuales", `Use <a href="${h.tool("server-vcpu-oversubscription-planner")}">Planificador de CPU y vCPU para virtualización de servidores</a> para la reserva y la relación de vCPU.`],
        ["Dimensionar puertos NIC", `Use <a href="${h.tool("server-nic-port-bandwidth-planner")}">Planificador de ancho de banda de puertos NIC</a> para la tasa y el tope de utilización.`],
        ["Dimensionar RAID", `Use <a href="${h.tool("raid-storage-capacity-calculator")}">Calculadora de capacidad RAID</a> para capacidad útil y riesgo de reconstrucción.`],
        ["Cerrar memoria y la lista", `Use <a href="${h.tool("server-memory-planner")}">Planificador de memoria de servidor</a> y después <a href="${h.tool("server-hardware-planner")}">Planificador de hardware de servidor</a>.`]
      ],
      id: (h) => [
        ["Hitung mesin virtual", `Pakai <a href="${h.tool("server-vcpu-oversubscription-planner")}">Perencana CPU dan vCPU virtualisasi server</a> untuk cadangan host dan rasio vCPU.`],
        ["Ukur port NIC", `Pakai <a href="${h.tool("server-nic-port-bandwidth-planner")}">Perencana bandwidth port NIC server</a> untuk laju port dan batas utilisasi.`],
        ["Ukur kapasitas RAID", `Pakai <a href="${h.tool("raid-storage-capacity-calculator")}">Kalkulator kapasitas penyimpanan RAID</a> untuk kapasitas berguna dan risiko rebuild.`],
        ["Tutup memori dan daftar", `Pakai <a href="${h.tool("server-memory-planner")}">Perencana memori server</a>, lalu <a href="${h.tool("server-hardware-planner")}">Perencana perangkat keras server</a>.`]
      ],
      "pt-br": (h) => [
        ["Contar máquinas virtuais", `Use <a href="${h.tool("server-vcpu-oversubscription-planner")}">Planejador de CPU e vCPU para virtualização de servidores</a> para a reserva e a razão de vCPU.`],
        ["Dimensionar portas de NIC", `Use <a href="${h.tool("server-nic-port-bandwidth-planner")}">Planejador de banda das portas de NIC</a> para a taxa e o teto de utilização.`],
        ["Dimensionar RAID", `Use <a href="${h.tool("raid-storage-capacity-calculator")}">Calculadora de capacidade de armazenamento RAID</a> para capacidade útil e risco de reconstrução.`],
        ["Fechar memória e a lista", `Use <a href="${h.tool("server-memory-planner")}">Planejador de memória de servidor</a> e depois <a href="${h.tool("server-hardware-planner")}">Planejador de hardware de servidor</a>.`]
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
      ["https://www.snia.org/education/storage_networking_primer", "SNIA storage primer", L("RAID usable-capacity terms used after the disk count is known.", "硬盘数量确定之后使用的 RAID 可用容量术语。", "Términos de capacidad útil RAID usados cuando ya se conoce el número de discos.", "Istilah kapasitas berguna RAID setelah jumlah disk diketahui.", "Termos de capacidade útil RAID usados depois que a quantidade de discos é conhecida.")],
      ["https://www.dmtf.org/standards/redfish", "DMTF Redfish", L("Server inventory terms for sockets, memory and adapters.", "插槽、内存和适配器的服务器清单术语。", "Términos de inventario de servidor para zócalos, memoria y adaptadores.", "Istilah inventaris server untuk soket, memori, dan adaptor.", "Termos de inventário de servidor para soquetes, memória e adaptadores.")]
    ],
    boundary: {
      en: (h) => `DIMM population and DDR latency stay on <a href="${h.topic("memory-planning")}">server and memory planning</a>. Rack space, power and cooling stay on <a href="${h.topic("data-center-capacity")}">data center capacity</a>. GPU NIC line rate stays on <a href="${h.topic("ai-gpu-networking")}">AI and GPU networking</a>. This hub sizes one server's CPU, NIC, RAID and memory bill.`,
      zh: (h) => `内存条插法和 DDR 时延留在 <a href="${h.topic("memory-planning")}">服务器与内存规划</a>。机架空间、供电和制冷留在 <a href="${h.topic("data-center-capacity")}">数据中心整体容量</a>。GPU 网卡线速留在 <a href="${h.topic("ai-gpu-networking")}">AI 与 GPU 网络</a>。本专题核算一台服务器的 CPU、网卡、RAID 和内存清单。`,
      es: (h) => `La población de DIMM y la latencia DDR quedan en <a href="${h.topic("memory-planning")}">planificación de servidores y memoria</a>. El espacio, la potencia y la refrigeración quedan en <a href="${h.topic("data-center-capacity")}">capacidad del centro de datos</a>. La tasa de NIC de GPU queda en <a href="${h.topic("ai-gpu-networking")}">redes de IA y GPU</a>. Este tema dimensiona la lista de CPU, NIC, RAID y memoria de un servidor.`,
      id: (h) => `Populasi DIMM dan latensi DDR tetap di <a href="${h.topic("memory-planning")}">perencanaan memori dan server</a>. Ruang rak, daya, dan pendinginan tetap di <a href="${h.topic("data-center-capacity")}">kapasitas pusat data</a>. Laju NIC GPU tetap di <a href="${h.topic("ai-gpu-networking")}">jaringan AI dan GPU</a>. Topik ini mengukur daftar CPU, NIC, RAID, dan memori satu server.`,
      "pt-br": (h) => `A população de DIMM e a latência DDR ficam em <a href="${h.topic("memory-planning")}">planejamento de memória e servidores</a>. Espaço, energia e refrigeração ficam em <a href="${h.topic("data-center-capacity")}">capacidade do data center</a>. A taxa da NIC de GPU fica em <a href="${h.topic("ai-gpu-networking")}">redes de IA e GPU</a>. Este tópico dimensiona a lista de CPU, NIC, RAID e memória de um servidor.`
    },
    faq: {
      en: [["Does a vCPU machine count prove the NIC ports are enough?", "No. The machine count is a CPU plan. NIC ports are a separate bandwidth check."], ["Does RAID usable capacity prove rebuild risk is acceptable?", "No. Usable capacity and rebuild URE risk are two results. Read both before you order disks."]],
      zh: [["虚拟机数量能否证明网卡端口够用？", "不能。虚拟机数量是 CPU 规划。网卡端口是另一项带宽核对。"], ["RAID 可用容量能否证明重建风险可以接受？", "不能。可用容量和重建 URE 风险是两个结果。下单前两个都要读。"]],
      es: [["¿El recuento de máquinas vCPU demuestra que bastan los puertos NIC?", "No. El recuento es un plan de CPU. Los puertos NIC son otra comprobación de ancho de banda."], ["¿La capacidad útil RAID demuestra que el riesgo de reconstrucción es aceptable?", "No. La capacidad útil y el riesgo URE de reconstrucción son dos resultados. Lea ambos antes de pedir discos."]],
      id: [["Apakah jumlah mesin vCPU membuktikan port NIC cukup?", "Tidak. Jumlah mesin adalah rencana CPU. Port NIC adalah pemeriksaan bandwidth yang terpisah."], ["Apakah kapasitas berguna RAID membuktikan risiko rebuild dapat diterima?", "Tidak. Kapasitas berguna dan risiko URE rebuild adalah dua hasil. Baca keduanya sebelum memesan disk."]],
      "pt-br": [["A contagem de máquinas vCPU prova que as portas de NIC bastam?", "Não. A contagem é um plano de CPU. As portas de NIC são outra checagem de banda."], ["A capacidade útil RAID prova que o risco de reconstrução é aceitável?", "Não. A capacidade útil e o risco URE de reconstrução são dois resultados. Leia os dois antes de pedir discos."]]
    },
    directory: {
      after: "memory-planning",
      tag: L("Server hardware", "服务器硬件", "Hardware de servidor", "Perangkat keras server", "Hardware de servidor"),
      name: L("Server compute and RAID sizing", "服务器算力与 RAID 规划", "Cómputo de servidor y RAID", "Komputasi server dan RAID", "Computação de servidor e RAID"),
      blurb: L("vCPU ratio, NIC ports, RAID usable capacity and DIMM channels.", "vCPU 超分比、网卡端口、RAID 可用容量和内存通道。", "Relación de vCPU, puertos NIC, capacidad RAID y canales DIMM.", "Rasio vCPU, port NIC, kapasitas RAID, dan kanal DIMM.", "Razão de vCPU, portas de NIC, capacidade RAID e canais DIMM.")
    },
    associationTools: [
      { id: "server-vcpu-oversubscription-planner", anchors: A("Count virtual machines from the vCPU ratio", "按 vCPU 超分比统计虚拟机", "Cuente máquinas virtuales desde la relación de vCPU", "Hitung mesin virtual dari rasio vCPU", "Conte máquinas virtuais a partir da razão de vCPU") },
      { id: "server-nic-port-bandwidth-planner", anchors: A("Count NIC ports after the utilization cap", "套上利用率上限后再统计网卡端口", "Cuente puertos NIC después del tope de utilización", "Hitung port NIC setelah batas utilisasi", "Conte portas de NIC depois do teto de utilização") },
      { id: "raid-storage-capacity-calculator", anchors: A("Read RAID usable capacity and rebuild risk", "读取 RAID 可用容量和重建风险", "Lea la capacidad útil RAID y el riesgo de reconstrucción", "Baca kapasitas berguna RAID dan risiko rebuild", "Leia a capacidade útil RAID e o risco de reconstrução") },
      { id: "server-memory-planner", anchors: A("Check DIMM slots and channel balance", "核对内存插槽和通道是否均匀", "Revise ranuras DIMM y equilibrio de canales", "Periksa slot DIMM dan keseimbangan kanal", "Confira soquetes DIMM e equilíbrio de canais") },
      { id: "server-hardware-planner", anchors: A("Close sockets, disks and IT load together", "把插槽、硬盘和 IT 负载一起收口", "Cierre zócalos, discos y carga de TI juntos", "Tutup soket, disk, dan beban TI bersama", "Feche soquetes, discos e carga de TI juntos") }
    ],
    associationGuides: [
      { slug: "server-vcpu-and-nic-ports", anchors: A("Keep the 92-machine CPU plan apart from the NIC ports", "92 台虚拟机的 CPU 规划和网卡端口要分开", "Deje el plan de 92 máquinas aparte de los puertos NIC", "Pisahkan rencana CPU 92 mesin dari port NIC", "Deixe o plano de 92 máquinas separado das portas de NIC") }
    ],
    articleException: "Only one published guide sizes host vCPU count and NIC ports together. A second server-sizing article is not invented for this hub."
  }
];
