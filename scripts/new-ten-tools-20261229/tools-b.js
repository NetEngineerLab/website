"use strict";
const { L } = require("./locale");

module.exports = [
  {
    id: "satellite-doppler-shift-calculator",
    order: 91,
    category: "wireless",
    domain: "wireless",
    icon: "DP",
    engine: "NEL_SatDoppler",
    engineFile: "satellite-doppler-shift-calculator.js",
    primary: "shiftHz",
    partner: "wireless-link-budget-calculator",
    related: ["wireless-link-budget-calculator", "shannon-capacity-calculator", "fiber-latency-calculator"],
    workflow: "satellite-doppler-and-link-budget",
    intent: "calculation",
    hero: L("SATELLITE DOPPLER", "卫星多普勒", "DOPPLER DE SATÉLITE", "DOPPLER SATELIT", "DOPPLER DE SATÉLITE"),
    name: L("Satellite Doppler Shift Calculator", "卫星多普勒频移计算器", "Calculadora de desplazamiento Doppler de satélite", "Kalkulator geseran Doppler satelit", "Calculadora de desvio Doppler de satélite"),
    seo: L("Satellite Doppler Shift Calculator: Δf = f × vr / c | NetEngineerLab", "卫星多普勒频移：Δf = f × vr / c | NetEngineerLab", "Desplazamiento Doppler de satélite: Δf = f × vr / c | NetEngineerLab", "Geseran Doppler satelit: Δf = f × vr / c | NetEngineerLab", "Desvio Doppler de satélite: Δf = f × vr / c | NetEngineerLab"),
    description: L("Turn carrier frequency and radial speed into Doppler shift and received frequency.", "用载波频率和径向速度算出多普勒频移和接收频率。", "Pase la frecuencia portadora y la velocidad radial a desplazamiento Doppler y frecuencia recibida.", "Ubah frekuensi pembawa dan kecepatan radial menjadi geseran Doppler dan frekuensi terima.", "Transforme a frequência da portadora e a velocidade radial em desvio Doppler e frequência recebida."),
    tags: { en: ["Doppler", "LEO", "Carrier"], zh: ["多普勒", "LEO", "载波"], es: ["Doppler", "LEO", "Portadora"], id: ["Doppler", "LEO", "Pembawa"], "pt-br": ["Doppler", "LEO", "Portadora"] },
    formula: L("Shift Δf = f × vr / c. Approaching raises the received frequency by Δf. Receding lowers it by Δf. c = 299792458 m/s.", "频移 Δf = f × vr / c。靠近时接收频率升高 Δf。远离时降低 Δf。c = 299792458 m/s。", "Desplazamiento Δf = f × vr / c. Al acercarse, la frecuencia recibida sube Δf. Al alejarse, baja Δf. c = 299792458 m/s.", "Geseran Δf = f × vr / c. Mendekat menaikkan frekuensi terima sebesar Δf. Menjauh menurunkannya sebesar Δf. c = 299792458 m/s.", "Desvio Δf = f × vr / c. Ao aproximar, a frequência recebida sobe Δf. Ao afastar, desce Δf. c = 299792458 m/s."),
    about: L("A 2000 MHz carrier and 7.5 km/s radial speed give Δf = 2000e6 × 7500 / 299792458 ≈ 50034.6 Hz. GEO Doppler is near zero because the radial speed is near zero. This is the first-order radio Doppler formula. Relativistic correction is negligible at these speeds.", "2000 MHz 载波、径向速度 7.5 km/s 时，Δf = 2000e6 × 7500 / 299792458 ≈ 50034.6 Hz。GEO 径向速度接近 0，多普勒也接近 0。这是一阶无线电多普勒公式。这些速度下相对论修正可以忽略。", "Una portadora de 2000 MHz y 7,5 km/s dan Δf = 2000e6 × 7500 / 299792458 ≈ 50034,6 Hz. El Doppler GEO es casi nulo porque la velocidad radial es casi nula. Es la fórmula Doppler de primer orden. La corrección relativista es despreciable a estas velocidades.", "Pembawa 2000 MHz dan kecepatan radial 7,5 km/s memberi Δf = 2000e6 × 7500 / 299792458 ≈ 50034,6 Hz. Doppler GEO mendekati nol karena kecepatan radial mendekati nol. Ini rumus Doppler radio orde pertama. Koreksi relativistik dapat diabaikan pada kecepatan ini.", "Uma portadora de 2000 MHz e 7,5 km/s dão Δf = 2000e6 × 7500 / 299792458 ≈ 50034,6 Hz. O Doppler GEO é quase nulo porque a velocidade radial é quase nula. É a fórmula Doppler de primeira ordem. A correção relativística é desprezível nestas velocidades."),
    method: L("Enter the radial speed as a positive number and choose approaching or receding. The signed shift is positive when approaching. ppm is Δf / f × 1,000,000, which equals vr / c × 1,000,000 and does not depend on the carrier.", "径向速度填正数，再选靠近或远离。靠近时带符号频移为正。ppm 是 Δf / f × 1,000,000，等于 vr / c × 1,000,000，与载波无关。", "Introduzca la velocidad radial como número positivo y elija acercamiento o alejamiento. El desplazamiento con signo es positivo al acercarse. ppm es Δf / f × 1.000.000, igual a vr / c × 1.000.000, y no depende de la portadora.", "Isi kecepatan radial sebagai bilangan positif dan pilih mendekat atau menjauh. Geseran bertanda positif saat mendekat. ppm adalah Δf / f × 1.000.000, sama dengan vr / c × 1.000.000, dan tidak bergantung pada pembawa.", "Informe a velocidade radial como número positivo e escolha aproximação ou afastamento. O desvio com sinal é positivo na aproximação. ppm é Δf / f × 1.000.000, igual a vr / c × 1.000.000, e não depende da portadora."),
    fields: [
      { id: "carrierMHz", label: L("Carrier frequency", "载波频率", "Frecuencia portadora", "Frekuensi pembawa", "Frequência da portadora"), value: "2000", example: "12000", step: "0.001", unit: L("MHz", "MHz", "MHz", "MHz", "MHz") },
      { id: "radialSpeedKmS", label: L("Radial speed", "径向速度", "Velocidad radial", "Kecepatan radial", "Velocidade radial"), value: "7.5", example: "0.1", step: "0.001", unit: L("km/s", "km/s", "km/s", "km/s", "km/s") },
      { id: "sense", select: true, label: L("Relative motion", "相对运动", "Movimiento relativo", "Gerak relatif", "Movimento relativo"), value: "approaching", example: "receding", options: [
        { value: "approaching", label: L("Approaching", "靠近", "Acercándose", "Mendekat", "Aproximando") },
        { value: "receding", label: L("Receding", "远离", "Alejándose", "Menjauh", "Afastando") }
      ] }
    ],
    outputs: [
      { id: "shiftHz", label: L("Doppler shift magnitude", "多普勒频移大小", "Magnitud del desplazamiento Doppler", "Besar geseran Doppler", "Magnitude do desvio Doppler"), unit: L("Hz", "Hz", "Hz", "Hz", "Hz") },
      { id: "signedHz", label: L("Signed frequency shift", "带符号频移", "Desplazamiento con signo", "Geseran bertanda", "Desvio com sinal"), unit: L("Hz", "Hz", "Hz", "Hz", "Hz") },
      { id: "rxHz", label: L("Received frequency", "接收频率", "Frecuencia recibida", "Frekuensi terima", "Frequência recebida"), unit: L("Hz", "Hz", "Hz", "Hz", "Hz") },
      { id: "shiftPpm", label: L("Shift", "频移", "Desplazamiento", "Geseran", "Desvio"), unit: L("ppm", "ppm", "ppm", "ppm", "ppm") }
    ],
    faq: {
      en: [["Why is the 2000 MHz example about 50 kHz?", "7.5 / 299792.458 × 2000 MHz is about 50.035 kHz."], ["Does a higher carrier make a larger shift?", "Yes. Δf grows in proportion to the carrier. The ppm figure stays vr / c."], ["Is GEO Doppler zero?", "Nearly. A geostationary satellite has almost no radial speed relative to a fixed terminal."], ["Does this replace a link budget?", "No. Doppler is a frequency offset. Power, fade margin and noise stay on the wireless link budget."]],
      zh: [["2000 MHz 的例子为什么大约 50 kHz？", "7.5 / 299792.458 × 2000 MHz 大约是 50.035 kHz。"], ["载波更高，频移会更大吗？", "会。Δf 与载波成正比。ppm 仍是 vr / c。"], ["GEO 多普勒是 0 吗？", "接近 0。静止卫星相对固定终端几乎没有径向速度。"], ["这能代替链路预算吗？", "不能。多普勒是频率偏移。功率、衰落余量和噪声仍看无线链路预算。"]],
      es: [["¿Por qué el ejemplo de 2000 MHz ronda 50 kHz?", "7,5 / 299792,458 × 2000 MHz son unos 50,035 kHz."], ["¿Una portadora más alta da más desplazamiento?", "Sí. Δf crece con la portadora. El valor en ppm sigue siendo vr / c."], ["¿El Doppler GEO es cero?", "Casi. Un satélite geoestacionario casi no tiene velocidad radial respecto a un terminal fijo."], ["¿Esto sustituye un presupuesto de enlace?", "No. El Doppler es un desplazamiento de frecuencia. Potencia, margen y ruido siguen en el presupuesto inalámbrico."]],
      id: [["Mengapa contoh 2000 MHz sekitar 50 kHz?", "7,5 / 299792,458 × 2000 MHz sekitar 50,035 kHz."], ["Apakah pembawa lebih tinggi membuat geseran lebih besar?", "Ya. Δf tumbuh sebanding dengan pembawa. Angka ppm tetap vr / c."], ["Apakah Doppler GEO nol?", "Hampir. Satelit geostasioner hampir tidak punya kecepatan radial terhadap terminal tetap."], ["Apakah ini mengganti anggaran tautan?", "Tidak. Doppler adalah ofset frekuensi. Daya, margin fading, dan derau tetap pada anggaran tautan nirkabel."]],
      "pt-br": [["Por que o exemplo de 2000 MHz fica perto de 50 kHz?", "7,5 / 299792,458 × 2000 MHz são cerca de 50,035 kHz."], ["Uma portadora mais alta dá desvio maior?", "Sim. Δf cresce com a portadora. O valor em ppm continua vr / c."], ["O Doppler GEO é zero?", "Quase. Um satélite geoestacionário quase não tem velocidade radial em relação a um terminal fixo."], ["Isto substitui um orçamento de enlace?", "Não. O Doppler é um desvio de frequência. Potência, margem e ruído continuam no orçamento sem fio."]]
    },
    errors: {
      en: { "carrier-range": "Carrier must be greater than 0 and at most 100000 MHz.", "speed-range": "Radial speed must be 0 or a positive speed up to 20 km/s.", "bad-sense": "Choose approaching or receding." },
      zh: { "carrier-range": "载波要大于 0，并且不超过 100000 MHz。", "speed-range": "径向速度从 0 起，不超过 20 km/s。", "bad-sense": "请选择靠近或远离。" },
      es: { "carrier-range": "La portadora debe ser mayor que 0 y como máximo 100000 MHz.", "speed-range": "La velocidad radial es 0 o una velocidad positiva de hasta 20 km/s.", "bad-sense": "Elija acercamiento o alejamiento." },
      id: { "carrier-range": "Pembawa harus lebih dari 0 dan paling banyak 100000 MHz.", "speed-range": "Kecepatan radial mulai dari 0 sampai 20 km/s.", "bad-sense": "Pilih mendekat atau menjauh." },
      "pt-br": { "carrier-range": "A portadora deve ser maior que 0 e no máximo 100000 MHz.", "speed-range": "A velocidade radial é 0 ou uma velocidade positiva de até 20 km/s.", "bad-sense": "Escolha aproximação ou afastamento." }
    },
    sources: ["https://www.itu.int/rec/R-REC-S.1528", "https://www.itu.int/rec/R-REC-P.618"],
    flowName: L("Doppler offset first, then the radio link budget", "先算多普勒偏移，再看无线链路预算", "Primero el desplazamiento Doppler y después el presupuesto del radioenlace", "Ofset Doppler dulu, lalu anggaran tautan radio", "Primeiro o desvio Doppler e depois o orçamento do enlace de rádio"),
    flowDesc: L("Read the carrier shift, then open the wireless link budget when the question is power and fade margin.", "先看载波频移。问题变成功率和衰落余量时，再打开无线链路预算。", "Lea el desplazamiento de la portadora y abra el presupuesto inalámbrico cuando la pregunta sea potencia y margen.", "Baca geseran pembawa, lalu buka anggaran tautan nirkabel ketika pertanyaannya daya dan margin fading.", "Leia o desvio da portadora e abra o orçamento sem fio quando a pergunta for potência e margem."),
    stepAction: L("Read Doppler shift, signed offset and received frequency", "查看多普勒频移、带符号偏移和接收频率", "Lea el desplazamiento Doppler, el offset con signo y la frecuencia recibida", "Baca geseran Doppler, ofset bertanda, dan frekuensi terima", "Leia o desvio Doppler, o deslocamento com sinal e a frequência recebida"),
    partnerAction: L("Read EIRP, free-space loss, fade margin and Fresnel clearance", "查看 EIRP、自由空间损耗、衰落余量和菲涅尔间隙", "Lea EIRP, pérdida en espacio libre, margen de desvanecimiento y despeje de Fresnel", "Baca EIRP, rugi ruang bebas, margin fading, dan kelonggaran Fresnel", "Leia EIRP, perda no espaço livre, margem de desvanecimento e folga de Fresnel")
  },
  {
    id: "itu-e-model-mos-calculator",
    order: 92,
    category: "network",
    domain: "ip-networking",
    icon: "EM",
    engine: "NEL_EModelMos",
    engineFile: "itu-e-model-mos-calculator.js",
    primary: "mos",
    partner: "voip-delay-budget-calculator",
    related: ["voip-delay-budget-calculator", "fiber-latency-calculator", "mm1-queue-delay-calculator"],
    workflow: "e-model-and-voip-delay",
    intent: "calculation",
    hero: L("ITU-T G.107", "ITU-T G.107", "ITU-T G.107", "ITU-T G.107", "ITU-T G.107"),
    name: L("ITU-T E-model MOS Calculator", "ITU-T E 模型 MOS 计算器", "Calculadora MOS del modelo E ITU-T", "Kalkulator MOS model E ITU-T", "Calculadora MOS do modelo E ITU-T"),
    seo: L("ITU-T E-model MOS Calculator: R-factor and MOS | NetEngineerLab", "ITU-T E 模型 MOS：R 因子与 MOS | NetEngineerLab", "MOS del modelo E: factor R y MOS | NetEngineerLab", "MOS model E: faktor R dan MOS | NetEngineerLab", "MOS do modelo E: fator R e MOS | NetEngineerLab"),
    description: L("Turn one-way delay, packet loss and codec impairment into an ITU-T G.107 R-factor and MOS.", "用单向时延、丢包和编解码损伤算出 ITU-T G.107 的 R 因子和 MOS。", "Pase el retardo de ida, la pérdida y el deterioro del códec a factor R y MOS de ITU-T G.107.", "Ubah tunda satu arah, kehilangan paket, dan cacat codec menjadi faktor R dan MOS ITU-T G.107.", "Transforme o atraso de ida, a perda e o prejuízo do codec em fator R e MOS da ITU-T G.107."),
    tags: { en: ["G.107", "MOS", "R-factor"], zh: ["G.107", "MOS", "R 因子"], es: ["G.107", "MOS", "Factor R"], id: ["G.107", "MOS", "Faktor R"], "pt-br": ["G.107", "MOS", "Fator R"] },
    formula: L("Idd is 0 when one-way delay Ta is at most 100 ms. Above 100 ms, X = log2(Ta/100) and Idd = 25×((1+X^6)^(1/6) − 3×(1+(X/3)^6)^(1/6) + 2). Ie,eff = Ie + (95 − Ie)×Ppl/(Ppl/BurstR + Bpl). R = 93.2 − Idd − Ie,eff + A, then clamped to 0…100. MOS = 1 + 0.035 R + R(R−60)(100−R)×7×10^−6.", "单向时延 Ta 不超过 100 ms 时 Idd 为 0。超过 100 ms 时，X = log2(Ta/100)，Idd = 25×((1+X^6)^(1/6) − 3×(1+(X/3)^6)^(1/6) + 2)。Ie,eff = Ie + (95 − Ie)×Ppl/(Ppl/BurstR + Bpl)。R = 93.2 − Idd − Ie,eff + A，再限制在 0 到 100。MOS = 1 + 0.035 R + R(R−60)(100−R)×7×10^−6。", "Idd es 0 si el retardo Ta no supera 100 ms. Por encima, X = log2(Ta/100) e Idd = 25×((1+X^6)^(1/6) − 3×(1+(X/3)^6)^(1/6) + 2). Ie,eff = Ie + (95 − Ie)×Ppl/(Ppl/BurstR + Bpl). R = 93.2 − Idd − Ie,eff + A, limitado a 0…100. MOS = 1 + 0.035 R + R(R−60)(100−R)×7×10^−6.", "Idd 0 jika tunda Ta paling banyak 100 ms. Di atas itu, X = log2(Ta/100) dan Idd = 25×((1+X^6)^(1/6) − 3×(1+(X/3)^6)^(1/6) + 2). Ie,eff = Ie + (95 − Ie)×Ppl/(Ppl/BurstR + Bpl). R = 93.2 − Idd − Ie,eff + A, dibatasi 0…100. MOS = 1 + 0.035 R + R(R−60)(100−R)×7×10^−6.", "Idd é 0 se o atraso Ta não passa de 100 ms. Acima disso, X = log2(Ta/100) e Idd = 25×((1+X^6)^(1/6) − 3×(1+(X/3)^6)^(1/6) + 2). Ie,eff = Ie + (95 − Ie)×Ppl/(Ppl/BurstR + Bpl). R = 93.2 − Idd − Ie,eff + A, limitado a 0…100. MOS = 1 + 0.035 R + R(R−60)(100−R)×7×10^−6."),
    about: L("ITU-T G.107 estimates conversational speech quality from delay and equipment impairment. With 150 ms one-way delay, 0% loss, G.711 with PLC, burst ratio 1 and advantage 0, Idd is about 0.164, R is about 93.04 and MOS is about 4.41. This is the narrowband E-model. It does not measure a live call.", "ITU-T G.107 用时延和设备损伤估计会话语音质量。单向时延 150 ms、丢包 0%、带 PLC 的 G.711、突发比 1、优势因子 0 时，Idd 约 0.164，R 约 93.04，MOS 约 4.41。这是窄带 E 模型，不测量现网通话。", "ITU-T G.107 estima la calidad de voz conversacional con retardo y deterioro del equipo. Con 150 ms, 0% de pérdida, G.711 con PLC, ráfaga 1 y ventaja 0, Idd ronda 0,164, R 93,04 y MOS 4,41. Es el modelo E de banda estrecha y no mide una llamada real.", "ITU-T G.107 menaksir mutu suara percakapan dari tunda dan cacat perangkat. Dengan tunda 150 ms, kehilangan 0%, G.711 dengan PLC, rasio burst 1, dan keunggulan 0, Idd sekitar 0,164, R sekitar 93,04, dan MOS sekitar 4,41. Ini model E pita sempit dan tidak mengukur panggilan hidup.", "A ITU-T G.107 estima a qualidade da voz conversacional com atraso e prejuízo do equipamento. Com 150 ms, 0% de perda, G.711 com PLC, rajada 1 e vantagem 0, Idd fica perto de 0,164, R perto de 93,04 e MOS perto de 4,41. É o modelo E de banda estreita e não mede uma chamada real."),
    method: L("Choose the codec preset for Ie and Bpl. Packet loss is a percentage. Burst ratio 1 means random loss. The advantage factor A is 0 for a wired desk phone and can be raised for a mobile user who accepts lower quality. The delay budget itself stays on the VoIP delay calculator.", "编解码预设给出 Ie 和 Bpl。丢包按百分比填写。突发比 1 表示随机丢包。有线桌面电话的优势因子 A 为 0；能接受较低质量的移动用户可以提高 A。时延预算本身仍看 VoIP 时延计算器。", "El códec fija Ie y Bpl. La pérdida es un porcentaje. La ráfaga 1 es pérdida aleatoria. A vale 0 en un teléfono fijo y puede subir en un móvil que acepta menos calidad. El presupuesto de retardo sigue en la calculadora de retardo VoIP.", "Prasetel codec memberi Ie dan Bpl. Kehilangan paket dalam persen. Rasio burst 1 berarti kehilangan acak. Faktor keunggulan A adalah 0 untuk telepon kabel dan dapat dinaikkan untuk pengguna bergerak. Anggaran tunda tetap pada kalkulator tunda VoIP.", "O codec define Ie e Bpl. A perda é um percentual. A rajada 1 é perda aleatória. A vale 0 num telefone fixo e pode subir num móvel que aceita menos qualidade. O orçamento de atraso continua na calculadora de atraso VoIP."),
    fields: [
      { id: "oneWayDelayMs", label: L("One-way delay", "单向时延", "Retardo de ida", "Tunda satu arah", "Atraso de ida"), value: "150", example: "80", step: "0.1", unit: L("ms", "ms", "ms", "ms", "ms") },
      { id: "packetLossPercent", label: L("Packet loss", "丢包率", "Pérdida de paquetes", "Kehilangan paket", "Perda de pacotes"), value: "0", example: "1", step: "0.01", unit: L("%", "%", "%", "%", "%") },
      { id: "burstRatio", label: L("Burst ratio", "突发比", "Relación de ráfaga", "Rasio burst", "Razão de rajada"), value: "1", example: "2", step: "0.1", unit: L("", "", "", "", "") },
      { id: "advantageFactor", label: L("Advantage factor A", "优势因子 A", "Factor de ventaja A", "Faktor keunggulan A", "Fator de vantagem A"), value: "0", example: "5", step: "0.1", unit: L("", "", "", "", "") },
      { id: "codec", select: true, label: L("Codec", "编解码", "Códec", "Codec", "Codec"), value: "g711-plc", example: "g729a", options: [
        { value: "g711-plc", label: L("G.711 with PLC", "带 PLC 的 G.711", "G.711 con PLC", "G.711 dengan PLC", "G.711 com PLC") },
        { value: "g711-noplc", label: L("G.711 without PLC", "不带 PLC 的 G.711", "G.711 sin PLC", "G.711 tanpa PLC", "G.711 sem PLC") },
        { value: "g729a", label: L("G.729A", "G.729A", "G.729A", "G.729A", "G.729A") },
        { value: "g723-63", label: L("G.723.1 6.3 kbit/s", "G.723.1 6.3 kbit/s", "G.723.1 6,3 kbit/s", "G.723.1 6,3 kbit/d", "G.723.1 6,3 kbit/s") }
      ] }
    ],
    outputs: [
      { id: "delayImpairment", label: L("Delay impairment Idd", "时延损伤 Idd", "Deterioro de retardo Idd", "Cacat tunda Idd", "Prejuízo de atraso Idd"), unit: L("", "", "", "", "") },
      { id: "equipmentImpairment", label: L("Equipment impairment Ie,eff", "设备损伤 Ie,eff", "Deterioro de equipo Ie,eff", "Cacat perangkat Ie,eff", "Prejuízo de equipamento Ie,eff"), unit: L("", "", "", "", "") },
      { id: "rFactor", label: L("R-factor", "R 因子", "Factor R", "Faktor R", "Fator R"), unit: L("", "", "", "", "") },
      { id: "mos", label: L("MOS", "MOS", "MOS", "MOS", "MOS"), unit: L("", "", "", "", "") },
      { id: "codecIe", label: L("Codec Ie", "编解码 Ie", "Ie del códec", "Ie codec", "Ie do codec"), unit: L("", "", "", "", "") },
      { id: "qualityGrade", label: L("Quality band", "质量档", "Banda de calidad", "Pita mutu", "Faixa de qualidade"), unit: L("", "", "", "", "") }
    ],
    status: {
      en: { good: "R-factor at least 80", acceptable: "R-factor from 70 to below 80", poor: "R-factor below 70" },
      zh: { good: "R 因子至少 80", acceptable: "R 因子从 70 到不足 80", poor: "R 因子低于 70" },
      es: { good: "Factor R de al menos 80", acceptable: "Factor R de 70 a menos de 80", poor: "Factor R por debajo de 70" },
      id: { good: "Faktor R paling sedikit 80", acceptable: "Faktor R dari 70 sampai di bawah 80", poor: "Faktor R di bawah 70" },
      "pt-br": { good: "Fator R de pelo menos 80", acceptable: "Fator R de 70 até abaixo de 80", poor: "Fator R abaixo de 70" }
    },
    faq: {
      en: [["Why is Idd zero at 80 ms?", "G.107 sets the delay impairment to 0 when one-way delay is at most 100 ms."], ["What does BurstR = 1 mean?", "Burst ratio 1 is random packet loss. A larger ratio models clustered loss and raises Ie,eff."], ["Does MOS replace the G.114 delay budget?", "No. G.114 judges mouth-to-ear delay. This page turns delay and loss into R and MOS."], ["Why can R stay high with G.729A and no loss?", "G.729A starts with Ie = 11, so R falls even when delay and loss are small."]],
      zh: [["80 ms 时 Idd 为什么是 0？", "G.107 规定单向时延不超过 100 ms 时时延损伤为 0。"], ["BurstR = 1 是什么意思？", "突发比 1 表示随机丢包。比值更大表示成串丢包，Ie,eff 会升高。"], ["MOS 能代替 G.114 时延预算吗？", "不能。G.114 判断口到耳时延。本页把时延和丢包变成 R 和 MOS。"], ["没有丢包时 G.729A 的 R 为什么仍会下降？", "G.729A 的 Ie 是 11，所以时延和丢包都小时 R 也会下降。"]],
      es: [["¿Por qué Idd es 0 a 80 ms?", "G.107 pone el deterioro de retardo en 0 cuando el retardo de ida no supera 100 ms."], ["¿Qué significa BurstR = 1?", "La ráfaga 1 es pérdida aleatoria. Un valor mayor modela pérdida agrupada y sube Ie,eff."], ["¿El MOS sustituye el presupuesto G.114?", "No. G.114 juzga el retardo boca-oído. Esta página pasa retardo y pérdida a R y MOS."], ["¿Por qué R baja con G.729A y sin pérdida?", "G.729A parte de Ie = 11, así que R baja aunque el retardo y la pérdida sean pequeños."]],
      id: [["Mengapa Idd nol pada 80 ms?", "G.107 menetapkan cacat tunda 0 jika tunda satu arah paling banyak 100 ms."], ["Apa arti BurstR = 1?", "Rasio burst 1 adalah kehilangan acak. Nilai lebih besar memodelkan kehilangan berkelompok dan menaikkan Ie,eff."], ["Apakah MOS mengganti anggaran tunda G.114?", "Tidak. G.114 menilai tunda mulut ke telinga. Halaman ini mengubah tunda dan kehilangan menjadi R dan MOS."], ["Mengapa R turun pada G.729A tanpa kehilangan?", "G.729A mulai dari Ie = 11, jadi R turun meski tunda dan kehilangan kecil."]],
      "pt-br": [["Por que Idd é 0 em 80 ms?", "A G.107 zera o prejuízo de atraso quando o atraso de ida não passa de 100 ms."], ["O que significa BurstR = 1?", "A rajada 1 é perda aleatória. Um valor maior modela perda agrupada e sobe Ie,eff."], ["O MOS substitui o orçamento G.114?", "Não. A G.114 julga o atraso boca-orelha. Esta página transforma atraso e perda em R e MOS."], ["Por que R cai com G.729A e sem perda?", "O G.729A começa com Ie = 11, então R cai mesmo com atraso e perda pequenos."]]
    },
    errors: {
      en: { "delay-range": "One-way delay must be from 0 to 500 ms.", "loss-range": "Packet loss must be from 0 to 20 percent.", "burst-range": "Burst ratio must be from 1 to 8.", "advantage-range": "Advantage factor must be from 0 to 20.", "bad-codec": "Choose a supported codec." },
      zh: { "delay-range": "单向时延请填 0 到 500 ms。", "loss-range": "丢包率请填 0 到 20%。", "burst-range": "突发比请填 1 到 8。", "advantage-range": "优势因子请填 0 到 20。", "bad-codec": "请选择支持的编解码。" },
      es: { "delay-range": "El retardo de ida debe estar entre 0 y 500 ms.", "loss-range": "La pérdida debe estar entre 0 y 20 por ciento.", "burst-range": "La ráfaga debe estar entre 1 y 8.", "advantage-range": "El factor de ventaja debe estar entre 0 y 20.", "bad-codec": "Elija un códec admitido." },
      id: { "delay-range": "Tunda satu arah harus dari 0 sampai 500 ms.", "loss-range": "Kehilangan paket harus dari 0 sampai 20 persen.", "burst-range": "Rasio burst harus dari 1 sampai 8.", "advantage-range": "Faktor keunggulan harus dari 0 sampai 20.", "bad-codec": "Pilih codec yang didukung." },
      "pt-br": { "delay-range": "O atraso de ida deve ficar entre 0 e 500 ms.", "loss-range": "A perda deve ficar entre 0 e 20 por cento.", "burst-range": "A rajada deve ficar entre 1 e 8.", "advantage-range": "O fator de vantagem deve ficar entre 0 e 20.", "bad-codec": "Escolha um codec suportado." }
    },
    sources: ["https://www.itu.int/rec/T-REC-G.107", "https://www.itu.int/rec/T-REC-G.113"],
    flowName: L("E-model quality first, then the mouth-to-ear delay budget", "先算 E 模型质量，再看口到耳时延预算", "Primero la calidad del modelo E y después el presupuesto boca-oído", "Mutu model E dulu, lalu anggaran tunda mulut ke telinga", "Primeiro a qualidade do modelo E e depois o orçamento boca-orelha"),
    flowDesc: L("Read R and MOS, then open the VoIP delay budget when the question is whether the summed delay stays inside G.114.", "先看 R 和 MOS。问题变成加总时延是否落在 G.114 内时，再打开 VoIP 时延预算。", "Lea R y MOS y abra el presupuesto de retardo VoIP cuando la pregunta sea si la suma cabe en G.114.", "Baca R dan MOS, lalu buka anggaran tunda VoIP ketika pertanyaannya apakah jumlah tunda masih di dalam G.114.", "Leia R e MOS e abra o orçamento de atraso VoIP quando a pergunta for se a soma cabe na G.114."),
    stepAction: L("Read delay impairment, R-factor and MOS", "查看时延损伤、R 因子和 MOS", "Lea el deterioro de retardo, el factor R y el MOS", "Baca cacat tunda, faktor R, dan MOS", "Leia o prejuízo de atraso, o fator R e o MOS"),
    partnerAction: L("Add codec, packetization, network and jitter-buffer delay", "加总编解码、打包、网络和抖动缓冲时延", "Sume el retardo de códec, paquetización, red y búfer de jitter", "Jumlahkan tunda codec, paketisasi, jaringan, dan buffer jitter", "Some o atraso de codec, empacotamento, rede e buffer de jitter")
  },
  {
    id: "rfc2697-srtcm-policer-calculator",
    order: 93,
    category: "network",
    domain: "switching",
    icon: "TB",
    engine: "NEL_Srtcm",
    engineFile: "rfc2697-srtcm-policer-calculator.js",
    primary: "packetColor",
    partner: "ethernet-serialization-delay-calculator",
    related: ["ethernet-serialization-delay-calculator", "qos-queue-bandwidth-allocator", "bandwidth-calculator"],
    workflow: "srtcm-policer-and-serialization",
    intent: "calculation",
    hero: L("RFC 2697", "RFC 2697", "RFC 2697", "RFC 2697", "RFC 2697"),
    name: L("RFC 2697 srTCM Policer Calculator", "RFC 2697 单速率三色标记计算器", "Calculadora de marcador srTCM RFC 2697", "Kalkulator penanda srTCM RFC 2697", "Calculadora de marcador srTCM RFC 2697"),
    seo: L("RFC 2697 srTCM Policer: CIR, CBS, EBS Color | NetEngineerLab", "RFC 2697 单速率三色：CIR、CBS、EBS 颜色 | NetEngineerLab", "Marcador srTCM RFC 2697: color CIR, CBS y EBS | NetEngineerLab", "Penanda srTCM RFC 2697: warna CIR, CBS, EBS | NetEngineerLab", "Marcador srTCM RFC 2697: cor CIR, CBS e EBS | NetEngineerLab"),
    description: L("Classify one packet as green, yellow or red from CIR, CBS, EBS, packet size and idle time.", "用 CIR、CBS、EBS、报文长度和空闲时间，把一个报文标成绿、黄或红。", "Clasifique un paquete como verde, amarillo o rojo a partir de CIR, CBS, EBS, tamaño y tiempo ocioso.", "Klasifikasikan satu paket sebagai hijau, kuning, atau merah dari CIR, CBS, EBS, ukuran, dan waktu diam.", "Classifique um pacote como verde, amarelo ou vermelho a partir de CIR, CBS, EBS, tamanho e tempo ocioso."),
    tags: { en: ["RFC 2697", "srTCM", "Policer"], zh: ["RFC 2697", "srTCM", "监管"], es: ["RFC 2697", "srTCM", "Policer"], id: ["RFC 2697", "srTCM", "Policer"], "pt-br": ["RFC 2697", "srTCM", "Policer"] },
    formula: L("CIR bytes/s = CIR Mbit/s × 10^6 / 8. Buckets start full. After idle time t, Tc = min(CBS, CBS + CIR×t). If Tc ≥ B the packet is green and Tc decreases by B. Otherwise Te = min(EBS, EBS + CIR×t). If Te ≥ B the packet is yellow and Te decreases by B. Otherwise the packet is red.", "CIR 字节/秒 = CIR Mbit/s × 10^6 / 8。令牌桶初始为满。空闲 t 之后，Tc = min(CBS, CBS + CIR×t)。若 Tc ≥ B，报文为绿，Tc 减去 B。否则 Te = min(EBS, EBS + CIR×t)。若 Te ≥ B，报文为黄，Te 减去 B。否则报文为红。", "Bytes/s de CIR = CIR Mbit/s × 10^6 / 8. Los cubos empiezan llenos. Tras un ocio t, Tc = min(CBS, CBS + CIR×t). Si Tc ≥ B el paquete es verde y Tc baja B. Si no, Te = min(EBS, EBS + CIR×t). Si Te ≥ B el paquete es amarillo y Te baja B. Si no, es rojo.", "Byte/d CIR = CIR Mbit/d × 10^6 / 8. Ember mulai penuh. Setelah diam t, Tc = min(CBS, CBS + CIR×t). Jika Tc ≥ B paket hijau dan Tc berkurang B. Jika tidak, Te = min(EBS, EBS + CIR×t). Jika Te ≥ B paket kuning dan Te berkurang B. Jika tidak, paket merah.", "Bytes/s de CIR = CIR Mbit/s × 10^6 / 8. Os baldes começam cheios. Após ócio t, Tc = min(CBS, CBS + CIR×t). Se Tc ≥ B o pacote é verde e Tc diminui B. Senão, Te = min(EBS, EBS + CIR×t). Se Te ≥ B o pacote é amarelo e Te diminui B. Senão, é vermelho."),
    about: L("RFC 2697 defines the single-rate three-color marker. CIR 8 Mbit/s, CBS 2000 bytes, EBS 2000 bytes, a 1500-byte packet and 0 idle time start with full buckets, so the packet is green and 500 committed bytes remain. This classifies one packet. It does not program a device policer.", "RFC 2697 定义单速率三色标记。CIR 8 Mbit/s、CBS 2000 字节、EBS 2000 字节、1500 字节报文、空闲 0，令牌桶初始为满，所以报文为绿，还剩 500 个承诺字节。这里只给一个报文着色，不会去配置设备监管器。", "RFC 2697 define el marcador de tres colores a una tasa. CIR 8 Mbit/s, CBS 2000, EBS 2000, un paquete de 1500 bytes y ocio 0 empiezan con cubos llenos: el paquete es verde y quedan 500 bytes comprometidos. Clasifica un paquete y no programa un policer.", "RFC 2697 mendefinisikan penanda tiga warna satu laju. CIR 8 Mbit/d, CBS 2000 byte, EBS 2000 byte, paket 1500 byte, dan diam 0 mulai dengan ember penuh, jadi paket hijau dan tersisa 500 byte komitmen. Ini mewarnai satu paket dan tidak memprogram policer perangkat.", "A RFC 2697 define o marcador de três cores a uma taxa. CIR 8 Mbit/s, CBS 2000, EBS 2000, um pacote de 1500 bytes e ócio 0 começam com baldes cheios: o pacote é verde e restam 500 bytes comprometidos. Classifica um pacote e não programa um policer."),
    method: L("CBS and EBS are byte depths. A packet larger than both full buckets is red. Idle time refills tokens at CIR, and neither bucket grows past its depth. Color-blind mode is assumed: the arriving packet has no prior color.", "CBS 和 EBS 是字节深度。报文大于两个满桶时为红。空闲时间按 CIR 补充令牌，两个桶都不会超过各自深度。这里按色盲模式：到达的报文没有先前颜色。", "CBS y EBS son profundidades en bytes. Un paquete mayor que ambos cubos llenos es rojo. El ocio rellena a CIR y ningún cubo supera su profundidad. Se asume modo ciego al color.", "CBS dan EBS adalah kedalaman byte. Paket yang lebih besar dari kedua ember penuh berwarna merah. Waktu diam mengisi token pada CIR, dan ember tidak melebihi kedalamannya. Mode buta warna diasumsikan.", "CBS e EBS são profundidades em bytes. Um pacote maior que os dois baldes cheios é vermelho. O ócio reenche na CIR e nenhum balde passa da profundidade. Assume-se o modo cego à cor."),
    fields: [
      { id: "cirMbps", label: L("Committed information rate", "承诺信息速率", "Tasa de información comprometida", "Laju informasi komitmen", "Taxa de informação comprometida"), value: "8", example: "20", step: "0.001", unit: L("Mbit/s", "Mbit/s", "Mbit/s", "Mbit/d", "Mbit/s") },
      { id: "cbsBytes", label: L("Committed burst size", "承诺突发长度", "Tamaño de ráfaga comprometida", "Ukuran burst komitmen", "Tamanho de rajada comprometida"), value: "2000", example: "4000", unit: L("bytes", "字节", "bytes", "bita", "bytes") },
      { id: "ebsBytes", label: L("Excess burst size", "超额突发长度", "Tamaño de ráfaga en exceso", "Ukuran burst berlebih", "Tamanho de rajada excedente"), value: "2000", example: "4000", unit: L("bytes", "字节", "bytes", "bita", "bytes") },
      { id: "packetBytes", label: L("Packet size", "报文长度", "Tamaño del paquete", "Ukuran paket", "Tamanho do pacote"), value: "1500", example: "2500", unit: L("bytes", "字节", "bytes", "bita", "bytes") },
      { id: "idleSeconds", label: L("Idle time before the packet", "报文前的空闲时间", "Tiempo ocioso antes del paquete", "Waktu diam sebelum paket", "Tempo ocioso antes do pacote"), value: "0", example: "0.001", step: "0.000001", unit: L("s", "秒", "s", "d", "s") }
    ],
    outputs: [
      { id: "cirBytesPerSec", label: L("CIR in bytes per second", "CIR 的每秒字节", "CIR en bytes por segundo", "CIR dalam byte per detik", "CIR em bytes por segundo"), unit: L("B/s", "字节/秒", "B/s", "bita/d", "B/s") },
      { id: "refillBytes", label: L("Tokens added during idle time", "空闲期间补充的令牌", "Tokens añadidos en el ocio", "Token yang ditambah saat diam", "Tokens acrescentados no ócio"), unit: L("bytes", "字节", "bytes", "bita", "bytes") },
      { id: "tcAfter", label: L("Committed tokens after the packet", "报文之后的承诺令牌", "Tokens comprometidos después del paquete", "Token komitmen setelah paket", "Tokens comprometidos depois do pacote"), unit: L("bytes", "字节", "bytes", "bita", "bytes") },
      { id: "teAfter", label: L("Excess tokens after the packet", "报文之后的超额令牌", "Tokens en exceso después del paquete", "Token berlebih setelah paket", "Tokens excedentes depois do pacote"), unit: L("bytes", "字节", "bytes", "bita", "bytes") },
      { id: "cbsFillSeconds", label: L("Time to fill CBS from empty", "从空桶填满 CBS 的时间", "Tiempo para llenar CBS desde vacío", "Waktu mengisi CBS dari kosong", "Tempo para encher CBS a partir de vazio"), unit: L("s", "秒", "s", "d", "s") },
      { id: "packetColor", label: L("Packet color", "报文颜色", "Color del paquete", "Warna paket", "Cor do pacote"), unit: L("", "", "", "", "") }
    ],
    status: {
      en: { green: "Green: the packet fits the committed bucket", yellow: "Yellow: the packet uses the excess bucket", red: "Red: the packet exceeds both buckets" },
      zh: { green: "绿色：报文能放进承诺桶", yellow: "黄色：报文使用超额桶", red: "红色：报文超过两个桶" },
      es: { green: "Verde: el paquete cabe en el cubo comprometido", yellow: "Amarillo: el paquete usa el cubo en exceso", red: "Rojo: el paquete supera ambos cubos" },
      id: { green: "Hijau: paket muat di ember komitmen", yellow: "Kuning: paket memakai ember berlebih", red: "Merah: paket melebihi kedua ember" },
      "pt-br": { green: "Verde: o pacote cabe no balde comprometido", yellow: "Amarelo: o pacote usa o balde excedente", red: "Vermelho: o pacote ultrapassa os dois baldes" }
    },
    faq: {
      en: [["Why is the 1500-byte packet green?", "Full buckets hold 2000 committed bytes, and 1500 is smaller than 2000."], ["When does a packet become yellow?", "When committed tokens are short and excess tokens still cover the packet."], ["What does idle time change?", "Idle time adds CIR × time tokens, up to CBS or EBS."], ["Is this a queue bandwidth split?", "No. This marks one packet. Queue shares stay on the QoS queue allocator."]],
      zh: [["1500 字节报文为什么是绿？", "满桶有 2000 个承诺字节，1500 小于 2000。"], ["报文什么时候变黄？", "承诺令牌不够、超额令牌仍够覆盖这个报文时。"], ["空闲时间改变什么？", "空闲时间按 CIR × 时间补充令牌，最多补到 CBS 或 EBS。"], ["这是队列带宽划分吗？", "不是。这里给一个报文着色。队列份额仍看 QoS 队列分配。"]],
      es: [["¿Por qué el paquete de 1500 bytes es verde?", "Los cubos llenos tienen 2000 bytes comprometidos y 1500 es menor."], ["¿Cuándo un paquete pasa a amarillo?", "Cuando faltan tokens comprometidos y los de exceso aún cubren el paquete."], ["¿Qué cambia el tiempo ocioso?", "Añade tokens CIR × tiempo, hasta CBS o EBS."], ["¿Esto reparte el ancho de las colas?", "No. Aquí se marca un paquete. Las partes de cola siguen en el asignador QoS."]],
      id: [["Mengapa paket 1500 byte hijau?", "Ember penuh berisi 2000 byte komitmen, dan 1500 lebih kecil."], ["Kapan paket menjadi kuning?", "Ketika token komitmen kurang dan token berlebih masih menutupi paket."], ["Apa yang diubah waktu diam?", "Waktu diam menambah token CIR × waktu, sampai CBS atau EBS."], ["Apakah ini pembagian bandwidth antrean?", "Bukan. Ini menandai satu paket. Bagian antrean tetap pada pengalokasi QoS."]],
      "pt-br": [["Por que o pacote de 1500 bytes é verde?", "Os baldes cheios têm 2000 bytes comprometidos e 1500 é menor."], ["Quando um pacote fica amarelo?", "Quando faltam tokens comprometidos e os excedentes ainda cobrem o pacote."], ["O que o tempo ocioso muda?", "Acrescenta tokens CIR × tempo, até CBS ou EBS."], ["Isto reparte a banda das filas?", "Não. Aqui se marca um pacote. As partes de fila continuam no alocador QoS."]]
    },
    errors: {
      en: { "cir-range": "CIR must be greater than 0 and at most 400000 Mbit/s.", "cbs-range": "CBS must be a whole number from 1 to 1073741824 bytes.", "ebs-range": "EBS must be a whole number from 0 to 1073741824 bytes.", "packet-range": "Packet size must be a whole number from 1 to 65535 bytes.", "idle-range": "Idle time must be from 0 to 3600 seconds." },
      zh: { "cir-range": "CIR 要大于 0，并且不超过 400000 Mbit/s。", "cbs-range": "CBS 必须是 1 到 1073741824 字节的整数。", "ebs-range": "EBS 必须是 0 到 1073741824 字节的整数。", "packet-range": "报文长度必须是 1 到 65535 字节的整数。", "idle-range": "空闲时间请填 0 到 3600 秒。" },
      es: { "cir-range": "CIR debe ser mayor que 0 y como máximo 400000 Mbit/s.", "cbs-range": "CBS debe ser un entero de 1 a 1073741824 bytes.", "ebs-range": "EBS debe ser un entero de 0 a 1073741824 bytes.", "packet-range": "El paquete debe ser un entero de 1 a 65535 bytes.", "idle-range": "El ocio debe estar entre 0 y 3600 segundos." },
      id: { "cir-range": "CIR harus lebih dari 0 dan paling banyak 400000 Mbit/d.", "cbs-range": "CBS harus bilangan bulat dari 1 sampai 1073741824 bita.", "ebs-range": "EBS harus bilangan bulat dari 0 sampai 1073741824 bita.", "packet-range": "Ukuran paket harus bilangan bulat dari 1 sampai 65535 bita.", "idle-range": "Waktu diam harus dari 0 sampai 3600 detik." },
      "pt-br": { "cir-range": "CIR deve ser maior que 0 e no máximo 400000 Mbit/s.", "cbs-range": "CBS deve ser um inteiro de 1 a 1073741824 bytes.", "ebs-range": "EBS deve ser um inteiro de 0 a 1073741824 bytes.", "packet-range": "O pacote deve ser um inteiro de 1 a 65535 bytes.", "idle-range": "O ócio deve ficar entre 0 e 3600 segundos." }
    },
    sources: ["https://www.rfc-editor.org/rfc/rfc2697", "https://www.rfc-editor.org/rfc/rfc2698"],
    flowName: L("Policer color first, then serialization delay", "先看监管着色，再看串行化时延", "Primero el color del policer y después el retardo de serialización", "Warna policer dulu, lalu tunda serialisasi", "Primeiro a cor do policer e depois o atraso de serialização"),
    flowDesc: L("Classify the packet, then open the serialization calculator when the question is how long that packet occupies the link.", "先给报文着色。问题变成这个报文占用链路多久时，再打开串行化时延计算器。", "Clasifique el paquete y abra la calculadora de serialización cuando la pregunta sea cuánto ocupa el enlace.", "Warnai paket, lalu buka kalkulator serialisasi ketika pertanyaannya berapa lama paket itu memakai tautan.", "Classifique o pacote e abra a calculadora de serialização quando a pergunta for quanto tempo ele ocupa o enlace."),
    stepAction: L("Read packet color and the tokens left in each bucket", "查看报文颜色和两个桶里剩下的令牌", "Lea el color del paquete y los tokens que quedan en cada cubo", "Baca warna paket dan token yang tersisa di setiap ember", "Leia a cor do pacote e os tokens que restam em cada balde"),
    partnerAction: L("Turn packet size and link rate into serialization delay", "用报文长度和链路速率计算串行化时延", "Pase el tamaño del paquete y la tasa del enlace a retardo de serialización", "Ubah ukuran paket dan laju tautan menjadi tunda serialisasi", "Transforme o tamanho do pacote e a taxa do enlace em atraso de serialização")
  }
];
