"use strict";
const { L, STATUS, opt } = require("./shared");

module.exports = {
  id: "microwave-rain-fade-availability-calculator",
  order: 111,
  category: "wireless",
  domain: "wireless",
  icon: "RF",
  engine: "NEL_RainFade",
  primary: "a001",
  partner: "rf-fresnel-zone-fspl-calculator",
  related: ["rf-fresnel-zone-fspl-calculator", "wireless-link-budget-calculator", "5g-nr-link-budget-coverage-calculator"],
  workflow: "rain-fade-and-fresnel",
  hero: L("RAIN FADE AVAILABILITY", "雨衰与可用度", "ATENUACIÓN POR LLUVIA", "REDAMAN HUJAN", "ATENUAÇÃO POR CHUVA"),
  name: L("Microwave Rain Fade Availability Calculator", "微波链路雨衰与年可用度计算器", "Calculadora de lluvia y disponibilidad de microondas", "Kalkulator redaman hujan dan ketersediaan gelombang mikro", "Calculadora de chuva e disponibilidade de micro-ondas"),
  seo: L(
    "Microwave Rain Fade Availability Calculator | NetEngineerLab",
    "微波链路雨衰与年可用度计算器 | NetEngineerLab",
    "Calculadora de lluvia en microondas | NetEngineerLab",
    "Kalkulator redaman hujan gelombang mikro | NetEngineerLab",
    "Calculadora de chuva em micro-ondas | NetEngineerLab"
  ),
  description: L(
    "Estimate ITU-R P.838 specific rain attenuation, P.530 path reduction, A_0.01 and annual rain availability for a 6–80 GHz hop.",
    "按 ITU-R P.838 估算雨衰减率、按 P.530 估算路径缩短因子，给出 6–80 GHz 跳距的 A_0.01 和年雨衰可用度。",
    "Estime la atenuación específica ITU-R P.838, la reducción de trayecto P.530, A_0.01 y la disponibilidad anual por lluvia en un vano de 6–80 GHz.",
    "Perkirakan redaman hujan spesifik ITU-R P.838, reduksi lintasan P.530, A_0.01, dan ketersediaan hujan tahunan untuk hop 6–80 GHz.",
    "Estime a atenuação específica ITU-R P.838, a redução de percurso P.530, A_0.01 e a disponibilidade anual por chuva num salto de 6–80 GHz."
  ),
  tags: {
    en: ["P.838", "P.530", "Rain fade", "Availability"],
    zh: ["P.838", "P.530", "雨衰", "可用度"],
    es: ["P.838", "P.530", "Lluvia", "Disponibilidad"],
    id: ["P.838", "P.530", "Redaman hujan", "Ketersediaan"],
    "pt-br": ["P.838", "P.530", "Chuva", "Disponibilidade"]
  },
  formula: L(
    "γ_R = k R^α. d_0 = 35 exp(−0.015 R_0.01). r = 1 / (1 + d/d_0). A_0.01 = γ_R × d × r. Other time percentages follow the P.530 A_p / A_0.01 curve.",
    "γ_R = k R^α。d_0 = 35 exp(−0.015 R_0.01)。r = 1 / (1 + d/d_0)。A_0.01 = γ_R × d × r。其他时间百分比按 P.530 的 A_p / A_0.01 曲线换算。",
    "γ_R = k R^α. d_0 = 35 exp(−0,015 R_0.01). r = 1 / (1 + d/d_0). A_0.01 = γ_R × d × r. Otros porcentajes siguen la curva A_p / A_0.01 de P.530.",
    "γ_R = k R^α. d_0 = 35 exp(−0,015 R_0.01). r = 1 / (1 + d/d_0). A_0.01 = γ_R × d × r. Persentase waktu lain mengikuti kurva A_p / A_0.01 P.530.",
    "γ_R = k R^α. d_0 = 35 exp(−0,015 R_0.01). r = 1 / (1 + d/d_0). A_0.01 = γ_R × d × r. Outros percentuais seguem a curva A_p / A_0.01 da P.530."
  ),
  about: L(
    "An 18 GHz, 5 km hop in ITU rain zone K with 28 dB of fade margin is a common planning check for 99.99 percent annual availability. Horizontal and vertical polarization use different k and α. Rain-zone presets fill a typical R_0.01. This is a rain-only estimate and does not replace a full hop design.",
    "18 GHz、5 km、ITU 雨区 K、衰落余量 28 dB，是核对 99.99% 年可用度的常见规划工况。水平与垂直极化的 k、α 不同。雨区预置会填入典型 R_0.01。本页只估算雨衰，不能替代完整跳距设计。",
    "Un vano de 18 GHz y 5 km en la zona de lluvia K de la UIT con 28 dB de margen es una comprobación habitual para 99,99 por ciento de disponibilidad anual. La polarización horizontal y vertical usan k y α distintos. Los preajustes de zona rellenan un R_0.01 típico. Es una estimación solo de lluvia.",
    "Hop 18 GHz sepanjang 5 km di zona hujan ITU K dengan margin 28 dB adalah pemeriksaan umum untuk ketersediaan tahunan 99,99 persen. Polarisasi horizontal dan vertikal memakai k dan α berbeda. Preset zona mengisi R_0.01 yang lazim. Ini perkiraan hujan saja.",
    "Um salto de 18 GHz e 5 km na zona de chuva K da UIT com 28 dB de margem é uma checagem comum para 99,99 por cento de disponibilidade anual. Polarização horizontal e vertical usam k e α diferentes. Os presets de zona preenchem um R_0.01 típico. É uma estimativa só de chuva."
  ),
  method: L(
    "k and α come from the ITU-R P.838-3 frequency fits for the chosen polarization. Specific attenuation is γ_R = k R_0.01^α. P.530 shortens the path with r = 1 / (1 + d/d_0). A_0.01 is the rain attenuation exceeded for 0.01 percent of the year. The fade margin is inverted on the P.530 A_p curve to an annual rain outage. Pass means estimated availability meets the target. Warn means the margin is below A_0.01 or the availability is within 0.002 percent of the target. Fail means the target is missed.",
    "k 与 α 取自 ITU-R P.838-3 在所选极化下的频率拟合。雨衰减率 γ_R = k R_0.01^α。P.530 用 r = 1 / (1 + d/d_0) 缩短路径。A_0.01 是一年中 0.01% 时间超过的雨衰。再用衰落余量在 P.530 的 A_p 曲线上反推年雨衰中断。估算可用度达到目标为通过；余量低于 A_0.01，或可用度距目标不足 0.002 个百分点为告警；达不到目标为失败。",
    "k y α salen de los ajustes de frecuencia ITU-R P.838-3 para la polarización elegida. La atenuación específica es γ_R = k R_0.01^α. P.530 acorta el trayecto con r = 1 / (1 + d/d_0). A_0.01 es la atenuación superada el 0,01 por ciento del año. El margen se invierte en la curva A_p de P.530. Aprobado significa que la disponibilidad estimada cumple el objetivo.",
    "k dan α diambil dari penyesuaian frekuensi ITU-R P.838-3 untuk polarisasi yang dipilih. Redaman spesifik γ_R = k R_0.01^α. P.530 memperpendek lintasan dengan r = 1 / (1 + d/d_0). A_0.01 adalah redaman yang dilampaui 0,01 persen setahun. Margin dibalik pada kurva A_p P.530. Lulus berarti ketersediaan perkiraan memenuhi target.",
    "k e α vêm dos ajustes de frequência da ITU-R P.838-3 para a polarização escolhida. A atenuação específica é γ_R = k R_0.01^α. A P.530 encurta o percurso com r = 1 / (1 + d/d_0). A_0.01 é a atenuação excedida em 0,01 por cento do ano. A margem é invertida na curva A_p da P.530. Aprovado significa que a disponibilidade estimada cumpre o alvo."
  ),
  fields: [
    { id: "freqPreset", select: true, label: L("Frequency preset", "频率预置", "Preajuste de frecuencia", "Preset frekuensi", "Preset de frequência"), value: "18", example: "23", options: [opt("custom", "Custom", "自定义", "Personalizado", "Kustom", "Personalizado"), opt("6", "6 GHz", "6 GHz", "6 GHz", "6 GHz", "6 GHz"), opt("11", "11 GHz", "11 GHz", "11 GHz", "11 GHz", "11 GHz"), opt("13", "13 GHz", "13 GHz", "13 GHz", "13 GHz", "13 GHz"), opt("15", "15 GHz", "15 GHz", "15 GHz", "15 GHz", "15 GHz"), opt("18", "18 GHz", "18 GHz", "18 GHz", "18 GHz", "18 GHz"), opt("23", "23 GHz", "23 GHz", "23 GHz", "23 GHz", "23 GHz"), opt("38", "38 GHz", "38 GHz", "38 GHz", "38 GHz", "38 GHz"), opt("80", "80 GHz", "80 GHz", "80 GHz", "80 GHz", "80 GHz")] },
    { id: "frequencyGhz", label: L("Operating frequency", "工作频率", "Frecuencia de trabajo", "Frekuensi kerja", "Frequência de operação"), value: "18", example: "23", unit: L("GHz", "GHz", "GHz", "GHz", "GHz") },
    { id: "pathKm", label: L("Path length", "路径长度", "Longitud del vano", "Panjang lintasan", "Comprimento do salto"), value: "5", example: "8", unit: L("km", "km", "km", "km", "km") },
    { id: "polarization", select: true, label: L("Polarization", "极化", "Polarización", "Polarisasi", "Polarização"), value: "vertical", example: "horizontal", options: [opt("horizontal", "Horizontal", "水平", "Horizontal", "Horizontal", "Horizontal"), opt("vertical", "Vertical", "垂直", "Vertical", "Vertikal", "Vertical")] },
    { id: "rainZone", select: true, label: L("ITU rain zone", "ITU 雨区", "Zona de lluvia UIT", "Zona hujan ITU", "Zona de chuva UIT"), value: "K", example: "N", options: [opt("custom", "Custom", "自定义", "Personalizado", "Kustom", "Personalizado"), opt("A", "A 8 mm/h", "A 8 mm/h", "A 8 mm/h", "A 8 mm/h", "A 8 mm/h"), opt("B", "B 12 mm/h", "B 12 mm/h", "B 12 mm/h", "B 12 mm/h", "B 12 mm/h"), opt("C", "C 15 mm/h", "C 15 mm/h", "C 15 mm/h", "C 15 mm/h", "C 15 mm/h"), opt("D", "D 19 mm/h", "D 19 mm/h", "D 19 mm/h", "D 19 mm/h", "D 19 mm/h"), opt("E", "E 22 mm/h", "E 22 mm/h", "E 22 mm/h", "E 22 mm/h", "E 22 mm/h"), opt("F", "F 28 mm/h", "F 28 mm/h", "F 28 mm/h", "F 28 mm/h", "F 28 mm/h"), opt("G", "G 30 mm/h", "G 30 mm/h", "G 30 mm/h", "G 30 mm/h", "G 30 mm/h"), opt("H", "H 32 mm/h", "H 32 mm/h", "H 32 mm/h", "H 32 mm/h", "H 32 mm/h"), opt("J", "J 35 mm/h", "J 35 mm/h", "J 35 mm/h", "J 35 mm/h", "J 35 mm/h"), opt("K", "K 42 mm/h", "K 42 mm/h", "K 42 mm/h", "K 42 mm/h", "K 42 mm/h"), opt("L", "L 60 mm/h", "L 60 mm/h", "L 60 mm/h", "L 60 mm/h", "L 60 mm/h"), opt("M", "M 63 mm/h", "M 63 mm/h", "M 63 mm/h", "M 63 mm/h", "M 63 mm/h"), opt("N", "N 95 mm/h", "N 95 mm/h", "N 95 mm/h", "N 95 mm/h", "N 95 mm/h"), opt("P", "P 145 mm/h", "P 145 mm/h", "P 145 mm/h", "P 145 mm/h", "P 145 mm/h")] },
    { id: "rainRate", label: L("Rain rate R_0.01", "降雨率 R_0.01", "Tasa de lluvia R_0.01", "Laju hujan R_0.01", "Taxa de chuva R_0.01"), value: "42", example: "95", unit: L("mm/h", "mm/h", "mm/h", "mm/h", "mm/h") },
    { id: "fadeMarginDb", label: L("Available fade margin", "可用衰落余量", "Margen de desvanecimiento", "Margin fading tersedia", "Margem de desvanecimento"), value: "28", example: "32", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "targetAvailability", label: L("Target annual availability", "目标年可用度", "Disponibilidad anual objetivo", "Ketersediaan tahunan target", "Disponibilidade anual alvo"), value: "99.99", example: "99.995", unit: L("%", "%", "%", "%", "%") }
  ],
  outputs: [
    { id: "gamma", label: L("Specific attenuation γ_R", "雨衰减率 γ_R", "Atenuación específica γ_R", "Redaman spesifik γ_R", "Atenuação específica γ_R"), unit: L("dB/km", "dB/km", "dB/km", "dB/km", "dB/km") },
    { id: "k", label: L("P.838 coefficient k", "P.838 系数 k", "Coeficiente k de P.838", "Koefisien k P.838", "Coeficiente k da P.838"), unit: L("", "", "", "", "") },
    { id: "alpha", label: L("P.838 exponent α", "P.838 指数 α", "Exponente α de P.838", "Eksponen α P.838", "Expoente α da P.838"), unit: L("", "", "", "", "") },
    { id: "pathReduction", label: L("Path reduction factor", "路径缩短因子", "Factor de reducción", "Faktor reduksi lintasan", "Fator de redução"), unit: L("", "", "", "", "") },
    { id: "deffKm", label: L("Effective path length", "等效路径长度", "Longitud efectiva", "Panjang lintasan efektif", "Comprimento efetivo"), unit: L("km", "km", "km", "km", "km") },
    { id: "a001", label: L("Rain attenuation A_0.01", "雨衰 A_0.01", "Atenuación A_0.01", "Redaman A_0.01", "Atenuação A_0.01"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "outagePercent", label: L("Annual rain outage", "年雨衰中断概率", "Corte anual por lluvia", "Padam hujan tahunan", "Indisponibilidade anual"), unit: L("%", "%", "%", "%", "%") },
    { id: "availability", label: L("Estimated availability", "估算可用度", "Disponibilidad estimada", "Ketersediaan perkiraan", "Disponibilidade estimada"), unit: L("%", "%", "%", "%", "%") },
    { id: "minutes", label: L("Rain outage minutes", "年雨衰中断分钟", "Minutos de corte", "Menit padam hujan", "Minutos de indisponibilidade"), unit: L("min/year", "分钟/年", "min/año", "menit/tahun", "min/ano") },
    { id: "verdict", label: L("Margin verdict", "余量结论", "Veredicto de margen", "Putusan margin", "Veredito da margem"), unit: L("", "", "", "", "") }
  ],
  faq: {
    en: [["Does this include multipath fade?", "No. It is a rain-only P.530 / P.838 estimate. Clear-air fade still needs its own margin."], ["Why is vertical polarization different?", "P.838 gives separate k and α for horizontal and vertical rain attenuation."], ["What does 99.99 percent mean?", "About 52.6 rain-outage minutes per year. 99.995 percent is about 26.3 minutes."], ["Can I type a local R_0.01?", "Yes. Set the rain zone to Custom and enter the local 0.01 percent rain rate."]],
    zh: [["这里包含多径衰落吗？", "不包含。这是仅计雨衰的 P.530 / P.838 估算。晴空衰落仍需单独留余量。"], ["为什么垂直极化结果不同？", "P.838 对水平和垂直雨衰分别给出 k 与 α。"], ["99.99% 是什么意思？", "大约相当于每年 52.6 分钟雨衰中断。99.995% 大约是 26.3 分钟。"], ["能否填本地 R_0.01？", "能。雨区选自定义，再填本地 0.01% 时间降雨率。"]],
    es: [["¿Incluye desvanecimiento multitrayecto?", "No. Es una estimación solo de lluvia P.530 / P.838. El desvanecimiento en aire claro necesita su propio margen."], ["¿Por qué cambia la polarización vertical?", "P.838 da k y α distintos para lluvia horizontal y vertical."], ["¿Qué significa 99,99 por ciento?", "Unos 52,6 minutos de corte por lluvia al año. 99,995 por ciento son unos 26,3 minutos."], ["¿Puedo escribir un R_0.01 local?", "Sí. Ponga la zona en Personalizado e introduzca la tasa local del 0,01 por ciento."]],
    id: [["Apakah ini mencakup fading multipath?", "Tidak. Ini perkiraan hujan saja menurut P.530 / P.838. Fading udara cerah tetap perlu margin sendiri."], ["Mengapa polarisasi vertikal berbeda?", "P.838 memberi k dan α terpisah untuk redaman hujan horizontal dan vertikal."], ["Apa arti 99,99 persen?", "Sekitar 52,6 menit padam hujan per tahun. 99,995 persen sekitar 26,3 menit."], ["Bisakah saya mengisi R_0.01 lokal?", "Bisa. Set zona hujan ke Kustom lalu isi laju hujan 0,01 persen setempat."]],
    "pt-br": [["Isto inclui desvanecimento multipercurso?", "Não. É uma estimativa só de chuva P.530 / P.838. O desvanecimento em ar claro ainda precisa da própria margem."], ["Por que a polarização vertical muda?", "A P.838 dá k e α separados para chuva horizontal e vertical."], ["O que significa 99,99 por cento?", "Cerca de 52,6 minutos de indisponibilidade por chuva ao ano. 99,995 por cento são cerca de 26,3 minutos."], ["Posso informar um R_0.01 local?", "Sim. Coloque a zona em Personalizado e informe a taxa local de 0,01 por cento."]]
  },
  errors: {
    en: { "freq-range": "Frequency must be from 6 GHz to 80 GHz.", "path-range": "Path length must be greater than 0 km and at most 80 km.", "bad-pol": "Choose horizontal or vertical polarization.", "rain-range": "Rain rate must be greater than 0 mm/h and at most 200 mm/h.", "margin-range": "Fade margin must be from 0 dB to 80 dB.", "avail-range": "Target availability must be greater than 99 percent and less than 100 percent." },
    zh: { "freq-range": "频率须在 6 GHz 到 80 GHz。", "path-range": "路径长度须大于 0 km 且不超过 80 km。", "bad-pol": "请选择水平或垂直极化。", "rain-range": "降雨率须大于 0 mm/h 且不超过 200 mm/h。", "margin-range": "衰落余量须在 0 dB 到 80 dB。", "avail-range": "目标可用度须大于 99% 且小于 100%。" },
    es: { "freq-range": "La frecuencia debe estar entre 6 GHz y 80 GHz.", "path-range": "La longitud debe ser mayor que 0 km y como máximo 80 km.", "bad-pol": "Elija polarización horizontal o vertical.", "rain-range": "La tasa de lluvia debe ser mayor que 0 mm/h y como máximo 200 mm/h.", "margin-range": "El margen debe estar entre 0 dB y 80 dB.", "avail-range": "La disponibilidad objetivo debe ser mayor que 99 por ciento y menor que 100 por ciento." },
    id: { "freq-range": "Frekuensi harus dari 6 GHz sampai 80 GHz.", "path-range": "Panjang lintasan harus lebih dari 0 km dan paling banyak 80 km.", "bad-pol": "Pilih polarisasi horizontal atau vertikal.", "rain-range": "Laju hujan harus lebih dari 0 mm/h dan paling banyak 200 mm/h.", "margin-range": "Margin fading harus dari 0 dB sampai 80 dB.", "avail-range": "Ketersediaan target harus lebih dari 99 persen dan kurang dari 100 persen." },
    "pt-br": { "freq-range": "A frequência deve ficar entre 6 GHz e 80 GHz.", "path-range": "O comprimento deve ser maior que 0 km e no máximo 80 km.", "bad-pol": "Escolha polarização horizontal ou vertical.", "rain-range": "A taxa de chuva deve ser maior que 0 mm/h e no máximo 200 mm/h.", "margin-range": "A margem deve ficar entre 0 dB e 80 dB.", "avail-range": "A disponibilidade alvo deve ser maior que 99 por cento e menor que 100 por cento." }
  },
  sources: [
    "https://www.itu.int/rec/R-REC-P.838/",
    "https://www.itu.int/rec/R-REC-P.530/",
    "https://www.itu.int/rec/R-REC-P.837/"
  ],
  flowName: L("Check rain fade, then Fresnel clearance", "先核雨衰，再核菲涅尔净空", "Revise la lluvia y después la holgura de Fresnel", "Periksa redaman hujan, lalu kelonggaran Fresnel", "Confira a chuva e depois a folga de Fresnel"),
  flowDesc: L("Estimate rain availability, then check FSPL and first-Fresnel clearance.", "先估算雨衰可用度，再核 FSPL 和第一菲涅尔区净空。", "Estime la disponibilidad por lluvia y revise FSPL y la holgura de la primera zona de Fresnel.", "Perkirakan ketersediaan hujan, lalu periksa FSPL dan kelonggaran Fresnel pertama.", "Estime a disponibilidade por chuva e confira FSPL e a folga da primeira zona de Fresnel."),
  stepAction: L("Read γ_R, A_0.01 and annual rain availability", "查看 γ_R、A_0.01 和年雨衰可用度", "Lea γ_R, A_0.01 y la disponibilidad anual", "Baca γ_R, A_0.01, dan ketersediaan hujan tahunan", "Leia γ_R, A_0.01 e a disponibilidade anual"),
  partnerAction: L("Check FSPL and Fresnel clearance on the hop", "核对该跳的 FSPL 和菲涅尔净空", "Revise FSPL y la holgura de Fresnel del vano", "Periksa FSPL dan kelonggaran Fresnel pada hop", "Confira FSPL e a folga de Fresnel do salto"),
  status: STATUS,
  breakdown: L("Calculation breakdown", "计算明细", "Desglose del cálculo", "Rincian perhitungan", "Detalhamento do cálculo"),
  cross: [
    { id: "rf-fresnel-zone-fspl-calculator", label: L("Open the RF Fresnel and FSPL calculator", "打开射频菲涅尔区与 FSPL 计算器", "Abrir la calculadora de Fresnel y FSPL", "Buka kalkulator Fresnel dan FSPL", "Abrir a calculadora de Fresnel e FSPL") },
    { id: "wireless-link-budget-calculator", label: L("Open the wireless link budget calculator", "打开无线链路预算计算器", "Abrir la calculadora de presupuesto de enlace inalámbrico", "Buka kalkulator anggaran tautan nirkabel", "Abrir a calculadora de orçamento de enlace sem fio") }
  ]
};
