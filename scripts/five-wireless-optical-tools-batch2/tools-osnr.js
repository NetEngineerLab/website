"use strict";
const { L, STATUS, opt } = require("./shared");

module.exports = {
  id: "optical-osnr-q-factor-ber-calculator",
  order: 113,
  category: "optical",
  domain: "optical",
  icon: "Q",
  engine: "NEL_OsnrQBer",
  primary: "qDb",
  partner: "edfa-ase-osnr-estimator",
  related: ["edfa-ase-osnr-estimator", "dwdm-channel-capacity-planner", "optical-power-budget"],
  workflow: "osnr-q-and-edfa",
  hero: L("OSNR Q AND BER", "OSNR、Q 与误码", "OSNR, Q Y BER", "OSNR, Q, DAN BER", "OSNR, Q E BER"),
  name: L("Optical Q-Factor OSNR BER Calculator", "光 Q 因子、OSNR 与 FEC 前误码计算器", "Calculadora de factor Q, OSNR y BER ópticos", "Kalkulator faktor Q, OSNR, dan BER optik", "Calculadora de fator Q, OSNR e BER ópticos"),
  seo: L(
    "Optical Q-Factor OSNR BER Calculator | NetEngineerLab",
    "光 Q 因子、OSNR 与 FEC 前误码计算器 | NetEngineerLab",
    "Calculadora de Q, OSNR y BER | NetEngineerLab",
    "Kalkulator Q, OSNR, dan BER | NetEngineerLab",
    "Calculadora de Q, OSNR e BER | NetEngineerLab"
  ),
  description: L(
    "Convert measured OSNR, Q-factor and pre-FEC BER for NRZ and coherent formats, then compare the result with a no-FEC, HD-FEC or SD-FEC threshold.",
    "在 NRZ 与相干调制之间换算实测光信噪比 OSNR、Q 因子和 FEC 前误码，并对照无 FEC、硬判决 HD-FEC 或软判决 SD-FEC 门限。",
    "Convierta OSNR medido, factor Q y BER pre-FEC para NRZ y formatos coherentes, y compare con un umbral sin FEC, HD-FEC o SD-FEC.",
    "Ubah OSNR terukur, faktor Q, dan BER pra-FEC untuk NRZ dan format koheren, lalu bandingkan dengan ambang tanpa FEC, HD-FEC, atau SD-FEC.",
    "Converta OSNR medido, fator Q e BER pré-FEC para NRZ e formatos coerentes e compare com um limiar sem FEC, HD-FEC ou SD-FEC."
  ),
  tags: {
    en: ["OSNR", "Q-factor", "Pre-FEC BER", "SD-FEC"],
    zh: ["OSNR", "Q 因子", "FEC 前误码", "SD-FEC"],
    es: ["OSNR", "Factor Q", "BER pre-FEC", "SD-FEC"],
    id: ["OSNR", "Faktor Q", "BER pra-FEC", "SD-FEC"],
    "pt-br": ["OSNR", "Fator Q", "BER pré-FEC", "SD-FEC"]
  },
  formula: L(
    "BER = 0.5 × erfc(Q / √2). Q_dB = 20 log10(Q). Planning OSNR uses a 0.1 nm / 12.5 GHz reference, the symbol rate and a 4 dB implementation allowance.",
    "BER = 0.5 × erfc(Q / √2)。Q_dB = 20 log10(Q)。规划 OSNR 以 0.1 nm / 12.5 GHz 为参考带宽，计入符号率，并预留 4 dB 实现余量。",
    "BER = 0,5 × erfc(Q / √2). Q_dB = 20 log10(Q). El OSNR de planificación usa una referencia de 0,1 nm / 12,5 GHz, la tasa de símbolo y 4 dB de margen de implementación.",
    "BER = 0,5 × erfc(Q / √2). Q_dB = 20 log10(Q). OSNR perencanaan memakai acuan 0,1 nm / 12,5 GHz, laju simbol, dan cadangan implementasi 4 dB.",
    "BER = 0,5 × erfc(Q / √2). Q_dB = 20 log10(Q). O OSNR de planejamento usa referência de 0,1 nm / 12,5 GHz, a taxa de símbolo e 4 dB de folga de implementação."
  ),
  about: L(
    "A 100G DP-QPSK carrier at 32 GBaud and 16 dB OSNR in 0.1 nm is a common SD-FEC planning point. No FEC uses 1e-12, HD-FEC uses 3.8e-3 and SD-FEC uses 2.0e-2. Higher-order formats such as DP-8QAM and DP-16QAM need more OSNR for the same Q. This is a Gaussian planning conversion, not a measured line-card BER.",
    "100G DP-QPSK、32 GBaud、0.1 nm 带宽下 OSNR 16 dB，是软判决 SD-FEC 的常见规划点。无 FEC 门限为 1e-12，硬判决 HD-FEC 为 3.8e-3，软判决 SD-FEC 为 2.0e-2。DP-8QAM、DP-16QAM 在相同 Q 下需要更高 OSNR。这是高斯规划换算，不是板卡实测误码。",
    "Una portadora 100G DP-QPSK a 32 GBaud y 16 dB de OSNR en 0,1 nm es un punto habitual de SD-FEC. Sin FEC se usa 1e-12, HD-FEC 3,8e-3 y SD-FEC 2,0e-2. DP-8QAM y DP-16QAM piden más OSNR para el mismo Q. Es una conversión gaussiana de planificación.",
    "Pembawa 100G DP-QPSK pada 32 GBaud dan OSNR 16 dB di 0,1 nm adalah titik perencanaan SD-FEC yang lazim. Tanpa FEC memakai 1e-12, HD-FEC 3,8e-3, dan SD-FEC 2,0e-2. DP-8QAM dan DP-16QAM meminta OSNR lebih tinggi untuk Q yang sama. Ini konversi perencanaan Gaussian.",
    "Uma portadora 100G DP-QPSK a 32 GBaud e 16 dB de OSNR em 0,1 nm é um ponto comum de SD-FEC. Sem FEC usa 1e-12, HD-FEC 3,8e-3 e SD-FEC 2,0e-2. DP-8QAM e DP-16QAM pedem mais OSNR para o mesmo Q. É uma conversão gaussiana de planejamento."
  ),
  method: L(
    "Q and BER convert with BER = 0.5 × erfc(Q / √2). OSNR in 0.1 nm maps to Q with the symbol rate and a format scale: DP-QPSK and 10G NRZ use the coherent planning scale, DP-8QAM and DP-16QAM use a smaller scale so the same OSNR yields a lower Q. Required OSNR is the OSNR that meets the selected FEC BER. In OSNR-to-Q mode, Pass means pre-FEC BER is within the FEC threshold and the OSNR margin is at least 1 dB. Warn means the BER still meets the threshold but the margin is under 1 dB. Fail means the BER exceeds the threshold.",
    "Q 与误码按 BER = 0.5 × erfc(Q / √2) 互换。0.1 nm 带宽 OSNR 再按符号率和调制尺度换成 Q：DP-QPSK 与 10G NRZ 用相干规划尺度，DP-8QAM 与 DP-16QAM 尺度更小，同一 OSNR 得到更低的 Q。所需 OSNR 是刚好满足所选 FEC 误码门限的值。OSNR 转 Q 模式下，FEC 前误码不超过门限且 OSNR 余量至少 1 dB 为通过；误码仍达标但余量不足 1 dB 为告警；误码超过门限为失败。",
    "Q y BER se convierten con BER = 0,5 × erfc(Q / √2). El OSNR en 0,1 nm pasa a Q con la tasa de símbolo y una escala de formato. El OSNR requerido es el que cumple el BER del FEC elegido. En modo OSNR a Q, Aprobado significa BER dentro del umbral y margen de al menos 1 dB.",
    "Q dan BER diubah dengan BER = 0,5 × erfc(Q / √2). OSNR pada 0,1 nm dipetakan ke Q dengan laju simbol dan skala format. OSNR yang dibutuhkan adalah nilai yang memenuhi BER FEC terpilih. Pada mode OSNR ke Q, Lulus berarti BER di dalam ambang dan margin paling sedikit 1 dB.",
    "Q e BER convertem com BER = 0,5 × erfc(Q / √2). O OSNR em 0,1 nm vira Q com a taxa de símbolo e uma escala de formato. O OSNR exigido é o que cumpre o BER do FEC escolhido. No modo OSNR para Q, Aprovado significa BER dentro do limiar e margem de pelo menos 1 dB."
  ),
  fields: [
    { id: "mode", select: true, label: L("Conversion mode", "换算模式", "Modo de conversión", "Mode konversi", "Modo de conversão"), value: "osnr-to-q", example: "q-to-osnr", options: [opt("osnr-to-q", "OSNR to Q and BER", "OSNR 转 Q 与误码", "OSNR a Q y BER", "OSNR ke Q dan BER", "OSNR para Q e BER"), opt("q-to-osnr", "Q-factor to OSNR", "Q 因子转 OSNR", "Factor Q a OSNR", "Faktor Q ke OSNR", "Fator Q para OSNR"), opt("ber-to-osnr", "Pre-FEC BER to OSNR", "FEC 前误码转 OSNR", "BER pre-FEC a OSNR", "BER pra-FEC ke OSNR", "BER pré-FEC para OSNR")] },
    { id: "modulation", select: true, label: L("Modulation format", "调制格式", "Formato de modulación", "Format modulasi", "Formato de modulação"), value: "dp-qpsk-100g", example: "dp-16qam-400g", options: [opt("nrz-10g", "10G NRZ", "10G NRZ", "10G NRZ", "10G NRZ", "10G NRZ"), opt("dp-qpsk-100g", "100G DP-QPSK", "100G DP-QPSK", "100G DP-QPSK", "100G DP-QPSK", "100G DP-QPSK"), opt("dp-8qam-200g", "200G DP-8QAM", "200G DP-8QAM", "200G DP-8QAM", "200G DP-8QAM", "200G DP-8QAM"), opt("dp-16qam-200g", "200G DP-16QAM", "200G DP-16QAM", "200G DP-16QAM", "200G DP-16QAM", "200G DP-16QAM"), opt("dp-16qam-400g", "400G DP-16QAM", "400G DP-16QAM", "400G DP-16QAM", "400G DP-16QAM", "400G DP-16QAM")] },
    { id: "fec", select: true, label: L("FEC threshold", "FEC 门限", "Umbral FEC", "Ambang FEC", "Limiar FEC"), value: "sd", example: "hd", options: [opt("none", "No FEC 1e-12", "无 FEC 1e-12", "Sin FEC 1e-12", "Tanpa FEC 1e-12", "Sem FEC 1e-12"), opt("hd", "HD-FEC 3.8e-3", "HD-FEC 3.8e-3", "HD-FEC 3,8e-3", "HD-FEC 3,8e-3", "HD-FEC 3,8e-3"), opt("sd", "SD-FEC 2.0e-2", "SD-FEC 2.0e-2", "SD-FEC 2,0e-2", "SD-FEC 2,0e-2", "SD-FEC 2,0e-2")] },
    { id: "symbolRateGbaud", label: L("Symbol rate", "符号率", "Tasa de símbolo", "Laju simbol", "Taxa de símbolo"), value: "32", example: "64", unit: L("GBaud", "GBaud", "GBaud", "GBaud", "GBaud") },
    { id: "osnrDb", modes: "osnr-to-q", label: L("Measured OSNR", "实测 OSNR", "OSNR medido", "OSNR terukur", "OSNR medido"), value: "16", example: "18", unit: L("dB/0.1 nm", "dB/0.1 nm", "dB/0,1 nm", "dB/0,1 nm", "dB/0,1 nm") },
    { id: "qFactorDb", modes: "q-to-osnr", label: L("Target Q-factor", "目标 Q 因子", "Factor Q objetivo", "Faktor Q target", "Fator Q alvo"), value: "9", example: "8.5", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "preFecBer", modes: "ber-to-osnr", label: L("Target pre-FEC BER", "目标 FEC 前误码", "BER pre-FEC objetivo", "BER pra-FEC target", "BER pré-FEC alvo"), value: "1e-3", example: "2e-2" }
  ],
  outputs: [
    { id: "qLin", label: L("Q-factor linear", "Q 因子线性值", "Factor Q lineal", "Faktor Q linear", "Fator Q linear"), unit: L("", "", "", "", "") },
    { id: "qDb", label: L("Q-factor", "Q 因子", "Factor Q", "Faktor Q", "Fator Q"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "ber", label: L("Pre-FEC BER", "FEC 前误码 BER", "BER pre-FEC", "BER pra-FEC", "BER pré-FEC"), unit: L("", "", "", "", "") },
    { id: "osnrDb", label: L("OSNR", "光信噪比 OSNR", "OSNR", "OSNR", "OSNR"), unit: L("dB/0.1 nm", "dB/0.1 nm", "dB/0,1 nm", "dB/0,1 nm", "dB/0,1 nm") },
    { id: "requiredOsnr", label: L("Required OSNR", "所需 OSNR", "OSNR requerido", "OSNR yang dibutuhkan", "OSNR exigido"), unit: L("dB/0.1 nm", "dB/0.1 nm", "dB/0,1 nm", "dB/0,1 nm", "dB/0,1 nm") },
    { id: "marginDb", label: L("OSNR margin", "OSNR 余量", "Margen de OSNR", "Margin OSNR", "Margem de OSNR"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "fecBer", label: L("FEC threshold", "FEC 门限", "Umbral FEC", "Ambang FEC", "Limiar FEC"), unit: L("", "", "", "", "") },
    { id: "verdict", label: L("FEC margin verdict", "FEC 余量结论", "Veredicto de margen FEC", "Putusan margin FEC", "Veredito da margem FEC"), unit: L("", "", "", "", "") }
  ],
  faq: {
    en: [["Is Q_dB the same as OSNR?", "No. Q_dB is 20 log10 of the linear Q used in BER = 0.5 × erfc(Q / √2). OSNR is an optical noise ratio in 0.1 nm."], ["Why does 400G need more OSNR?", "DP-16QAM packs more bits per symbol, so the same OSNR yields a lower Q than DP-QPSK."], ["What BER should I use for SD-FEC?", "This page uses 2.0e-2 as the SD-FEC pre-FEC threshold."], ["Does a Pass replace a line-card BER test?", "No. After the planning conversion, measure pre-FEC BER on the live channel."]],
    zh: [["Q_dB 就是 OSNR 吗？", "不是。Q_dB 是线性 Q 的 20 log10，用于 BER = 0.5 × erfc(Q / √2)。OSNR 是 0.1 nm 带宽下的光信噪比。"], ["为什么 400G 需要更高 OSNR？", "DP-16QAM 每符号比特更多，同一 OSNR 得到的 Q 低于 DP-QPSK。"], ["SD-FEC 用哪个误码门限？", "本页软判决 SD-FEC 的 FEC 前误码门限取 2.0e-2。"], ["这里通过能否代替板卡误码测试？", "不能。规划换算之后，仍需在现网通道上测 FEC 前误码。"]],
    es: [["¿Q_dB es lo mismo que OSNR?", "No. Q_dB es 20 log10 del Q lineal usado en BER = 0,5 × erfc(Q / √2). OSNR es una relación de ruido óptico en 0,1 nm."], ["¿Por qué 400G pide más OSNR?", "DP-16QAM lleva más bits por símbolo, así que el mismo OSNR da un Q menor que DP-QPSK."], ["¿Qué BER uso para SD-FEC?", "Esta página usa 2,0e-2 como umbral pre-FEC de SD-FEC."], ["¿Un aprobado sustituye una prueba de BER?", "No. Después de la conversión, mida el BER pre-FEC en el canal real."]],
    id: [["Apakah Q_dB sama dengan OSNR?", "Bukan. Q_dB adalah 20 log10 dari Q linear pada BER = 0,5 × erfc(Q / √2). OSNR adalah rasio derau optik pada 0,1 nm."], ["Mengapa 400G meminta OSNR lebih tinggi?", "DP-16QAM membawa lebih banyak bit per simbol, jadi OSNR yang sama memberi Q lebih rendah daripada DP-QPSK."], ["BER mana untuk SD-FEC?", "Halaman ini memakai 2,0e-2 sebagai ambang pra-FEC SD-FEC."], ["Apakah Lulus mengganti uji BER kartu?", "Tidak. Setelah konversi perencanaan, ukur BER pra-FEC pada kanal yang berjalan."]],
    "pt-br": [["Q_dB é o mesmo que OSNR?", "Não. Q_dB é 20 log10 do Q linear usado em BER = 0,5 × erfc(Q / √2). OSNR é uma relação de ruído óptico em 0,1 nm."], ["Por que 400G pede mais OSNR?", "DP-16QAM leva mais bits por símbolo, então o mesmo OSNR dá um Q menor que DP-QPSK."], ["Qual BER usar para SD-FEC?", "Esta página usa 2,0e-2 como limiar pré-FEC de SD-FEC."], ["Um aprovado substitui um teste de BER?", "Não. Depois da conversão, meça o BER pré-FEC no canal real."]]
  },
  errors: {
    en: { "bad-mode": "Choose OSNR to Q, Q to OSNR or BER to OSNR.", "bad-mod": "Choose 10G NRZ, 100G DP-QPSK, 200G DP-8QAM, 200G DP-16QAM or 400G DP-16QAM.", "bad-fec": "Choose no FEC, HD-FEC or SD-FEC.", "baud-range": "Symbol rate must be greater than 0 GBaud and at most 150 GBaud.", "osnr-range": "OSNR must be from 0 dB to 40 dB.", "q-range": "Q-factor must be from 0 dB to 25 dB.", "ber-range": "Pre-FEC BER must be greater than 0 and less than 0.5." },
    zh: { "bad-mode": "请选择 OSNR 转 Q、Q 转 OSNR，或误码转 OSNR。", "bad-mod": "请选择 10G NRZ、100G DP-QPSK、200G DP-8QAM、200G DP-16QAM 或 400G DP-16QAM。", "bad-fec": "请选择无 FEC、HD-FEC 或 SD-FEC。", "baud-range": "符号率须大于 0 GBaud 且不超过 150 GBaud。", "osnr-range": "OSNR 须在 0 dB 到 40 dB。", "q-range": "Q 因子须在 0 dB 到 25 dB。", "ber-range": "FEC 前误码须大于 0 且小于 0.5。" },
    es: { "bad-mode": "Elija OSNR a Q, Q a OSNR o BER a OSNR.", "bad-mod": "Elija 10G NRZ, 100G DP-QPSK, 200G DP-8QAM, 200G DP-16QAM o 400G DP-16QAM.", "bad-fec": "Elija sin FEC, HD-FEC o SD-FEC.", "baud-range": "La tasa de símbolo debe ser mayor que 0 GBaud y como máximo 150 GBaud.", "osnr-range": "El OSNR debe estar entre 0 dB y 40 dB.", "q-range": "El factor Q debe estar entre 0 dB y 25 dB.", "ber-range": "El BER pre-FEC debe ser mayor que 0 y menor que 0,5." },
    id: { "bad-mode": "Pilih OSNR ke Q, Q ke OSNR, atau BER ke OSNR.", "bad-mod": "Pilih 10G NRZ, 100G DP-QPSK, 200G DP-8QAM, 200G DP-16QAM, atau 400G DP-16QAM.", "bad-fec": "Pilih tanpa FEC, HD-FEC, atau SD-FEC.", "baud-range": "Laju simbol harus lebih dari 0 GBaud dan paling banyak 150 GBaud.", "osnr-range": "OSNR harus dari 0 dB sampai 40 dB.", "q-range": "Faktor Q harus dari 0 dB sampai 25 dB.", "ber-range": "BER pra-FEC harus lebih dari 0 dan kurang dari 0,5." },
    "pt-br": { "bad-mode": "Escolha OSNR para Q, Q para OSNR ou BER para OSNR.", "bad-mod": "Escolha 10G NRZ, 100G DP-QPSK, 200G DP-8QAM, 200G DP-16QAM ou 400G DP-16QAM.", "bad-fec": "Escolha sem FEC, HD-FEC ou SD-FEC.", "baud-range": "A taxa de símbolo deve ser maior que 0 GBaud e no máximo 150 GBaud.", "osnr-range": "O OSNR deve ficar entre 0 dB e 40 dB.", "q-range": "O fator Q deve ficar entre 0 dB e 25 dB.", "ber-range": "O BER pré-FEC deve ser maior que 0 e menor que 0,5." }
  },
  sources: [
    "https://www.itu.int/rec/T-REC-G.697/",
    "https://www.itu.int/rec/T-REC-G.975.1/",
    "https://www.itu.int/rec/T-REC-G.709/"
  ],
  flowName: L("Read Q and BER, then the EDFA OSNR", "先看 Q 与误码，再看 EDFA 的 OSNR", "Lea Q y BER, después el OSNR del EDFA", "Baca Q dan BER, lalu OSNR EDFA", "Leia Q e BER e depois o OSNR do EDFA"),
  flowDesc: L("Convert OSNR, Q and pre-FEC BER, then estimate EDFA ASE OSNR.", "先换算 OSNR、Q 和 FEC 前误码，再估算 EDFA 放大自发辐射 ASE 的 OSNR。", "Convierta OSNR, Q y BER pre-FEC, luego estime el OSNR de ASE del EDFA.", "Ubah OSNR, Q, dan BER pra-FEC, lalu perkirakan OSNR ASE EDFA.", "Converta OSNR, Q e BER pré-FEC e depois estime o OSNR de ASE do EDFA."),
  stepAction: L("Read Q, pre-FEC BER and OSNR margin", "查看 Q、FEC 前误码和 OSNR 余量", "Lea Q, BER pre-FEC y margen de OSNR", "Baca Q, BER pra-FEC, dan margin OSNR", "Leia Q, BER pré-FEC e margem de OSNR"),
  partnerAction: L("Estimate EDFA ASE and span OSNR", "估算 EDFA 的 ASE 和跨段 OSNR", "Estime el ASE del EDFA y el OSNR del tramo", "Perkirakan ASE EDFA dan OSNR span", "Estime o ASE do EDFA e o OSNR do trecho"),
  status: STATUS,
  breakdown: L("Calculation breakdown", "计算明细", "Desglose del cálculo", "Rincian perhitungan", "Detalhamento do cálculo"),
  cross: [
    { id: "edfa-ase-osnr-estimator", label: L("Open the EDFA ASE OSNR estimator", "打开 EDFA ASE 与 OSNR 估算器", "Abrir el estimador de OSNR ASE del EDFA", "Buka estimator OSNR ASE EDFA", "Abrir o estimador de OSNR ASE do EDFA") },
    { id: "dwdm-channel-capacity-planner", label: L("Open the DWDM channel capacity planner", "打开 DWDM 通道容量规划器", "Abrir el planificador de capacidad DWDM", "Buka perencana kapasitas kanal DWDM", "Abrir o planejador de capacidade DWDM") }
  ]
};
