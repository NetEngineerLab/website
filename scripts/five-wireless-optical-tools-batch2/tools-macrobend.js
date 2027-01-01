"use strict";
const { L, STATUS, opt } = require("./shared");

module.exports = {
  id: "fiber-macrobend-loss-radius-calculator",
  order: 112,
  category: "optical",
  domain: "optical",
  icon: "MB",
  engine: "NEL_Macrobend",
  primary: "totalDb",
  partner: "fiber-loss",
  related: ["fiber-loss", "optical-power-budget", "otdr-event"],
  workflow: "macrobend-and-fiber-loss",
  hero: L("FIBER MACROBEND", "光纤宏弯", "MACROCURVATURA", "MACROBEND SERAT", "MACROCURVATURA"),
  name: L("Fiber Macrobend Loss Calculator", "光纤宏弯损耗与最小弯曲半径计算器", "Calculadora de pérdida por macrocurvatura", "Kalkulator rugi macrobend dan radius tekuk", "Calculadora de perda por macrocurvatura"),
  seo: L(
    "Fiber Macrobend Loss Calculator | NetEngineerLab",
    "光纤宏弯损耗与最小弯曲半径计算器 | NetEngineerLab",
    "Calculadora de macrocurvatura de fibra | NetEngineerLab",
    "Kalkulator macrobend serat | NetEngineerLab",
    "Calculadora de macrocurvatura da fibra | NetEngineerLab"
  ),
  description: L(
    "Estimate G.652.D or G.657 macrobend loss from bend radius, turns and wavelength, then compare remaining budget with the ITU minimum radius.",
    "按弯曲半径、圈数和波长估算 G.652.D 或 G.657 宏弯损耗，再对照 ITU 最小半径核剩余预算。",
    "Estime la pérdida por macrocurvatura G.652.D o G.657 a partir del radio, las vueltas y la longitud de onda, y compare el margen con el radio mínimo UIT.",
    "Perkirakan rugi macrobend G.652.D atau G.657 dari radius, jumlah lilitan, dan panjang gelombang, lalu bandingkan sisa anggaran dengan radius minimum ITU.",
    "Estime a perda por macrocurvatura G.652.D ou G.657 a partir do raio, das voltas e do comprimento de onda e compare a margem com o raio mínimo da UIT."
  ),
  tags: {
    en: ["G.652.D", "G.657", "Macrobend", "Bend radius"],
    zh: ["G.652.D", "G.657", "宏弯", "弯曲半径"],
    es: ["G.652.D", "G.657", "Macrocurvatura", "Radio"],
    id: ["G.652.D", "G.657", "Macrobend", "Radius tekuk"],
    "pt-br": ["G.652.D", "G.657", "Macrocurvatura", "Raio"]
  },
  formula: L(
    "Per-turn loss follows an exponential fit to the ITU-T macrobend maxima. Total loss = per-turn loss × turns. Margin = budget − total loss.",
    "单圈损耗按 ITU-T 宏弯上限做指数拟合。总损耗 = 单圈损耗 × 圈数。余量 = 预算 − 总损耗。",
    "La pérdida por vuelta sigue un ajuste exponencial a los máximos de macrocurvatura UIT-T. Pérdida total = pérdida por vuelta × vueltas. Margen = presupuesto − pérdida total.",
    "Rugi per lilitan mengikuti penyesuaian eksponensial terhadap batas macrobend ITU-T. Rugi total = rugi per lilitan × lilitan. Margin = anggaran − rugi total.",
    "A perda por volta segue um ajuste exponencial aos máximos de macrocurvatura da UIT-T. Perda total = perda por volta × voltas. Margem = orçamento − perda total."
  ),
  about: L(
    "G.657.A2 at 7.5 mm and 1550 nm is specified near 0.5 dB for one turn. G.652.D wants a 30 mm static radius. G.657.A1, A2 and B3 allow 10 mm, 7.5 mm and 5 mm. Fractional turns such as 0.25 or 0.5 are supported. This is a planning fit to the ITU maxima, not a measured OTDR bend event.",
    "G.657.A2 在 7.5 mm、1550 nm、1 圈时的规范上限约 0.5 dB。G.652.D 静态最小半径为 30 mm。G.657.A1、A2、B3 分别允许 10 mm、7.5 mm、5 mm。支持 0.25、0.5 这类非整圈。这是对 ITU 上限的规划拟合，不是 OTDR 实测弯折事件。",
    "G.657.A2 a 7,5 mm y 1550 nm se especifica cerca de 0,5 dB por una vuelta. G.652.D pide 30 mm de radio estático. G.657.A1, A2 y B3 permiten 10 mm, 7,5 mm y 5 mm. Se admiten vueltas fraccionarias como 0,25 o 0,5. Es un ajuste de planificación a los máximos UIT.",
    "G.657.A2 pada 7,5 mm dan 1550 nm ditetapkan sekitar 0,5 dB untuk satu lilitan. G.652.D meminta radius statis 30 mm. G.657.A1, A2, dan B3 mengizinkan 10 mm, 7,5 mm, dan 5 mm. Lilitan pecahan seperti 0,25 atau 0,5 didukung. Ini penyesuaian perencanaan terhadap batas ITU.",
    "G.657.A2 a 7,5 mm e 1550 nm é especificado perto de 0,5 dB por uma volta. G.652.D pede 30 mm de raio estático. G.657.A1, A2 e B3 permitem 10 mm, 7,5 mm e 5 mm. Voltas fracionárias como 0,25 ou 0,5 são aceitas. É um ajuste de planejamento aos máximos da UIT."
  ),
  method: L(
    "Each grade is calibrated so the ITU reference radius, turn count and wavelength reproduce the published macrobend maximum. Other radii scale with exp(β × (R_ref − R)). Longer wavelengths bend more. Fail means the radius is below the static minimum or the total loss exceeds the budget. Warn means the radius is below the dynamic minimum or the remaining margin is under 0.2 dB. Pass means both the radius and the budget hold.",
    "每个光纤等级按 ITU 参考半径、圈数和波长校准，使结果回到公布的宏弯上限。其他半径按 exp(β × (R_ref − R)) 缩放。波长越长，宏弯越大。半径低于静态最小值，或总损耗超过预算为失败。半径低于动态最小值，或剩余余量不足 0.2 dB 为告警。半径和预算都满足为通过。",
    "Cada grado se calibra para que el radio, las vueltas y la longitud de referencia UIT reproduzcan el máximo publicado. Otros radios escalan con exp(β × (R_ref − R)). Las longitudes largas se curvan más. Fallo significa radio bajo el mínimo estático o pérdida sobre el presupuesto. Aviso significa radio bajo el mínimo dinámico o margen bajo 0,2 dB.",
    "Setiap grade dikalibrasi agar radius, lilitan, dan panjang gelombang acuan ITU mengembalikan batas macrobend yang diterbitkan. Radius lain diskalakan dengan exp(β × (R_ref − R)). Panjang gelombang lebih panjang lebih mudah bengkok. Gagal berarti radius di bawah minimum statis atau rugi melebihi anggaran. Peringatan berarti radius di bawah minimum dinamis atau sisa margin di bawah 0,2 dB.",
    "Cada grau é calibrado para que o raio, as voltas e o comprimento de referência da UIT reproduzam o máximo publicado. Outros raios escalam com exp(β × (R_ref − R)). Comprimentos maiores curvam mais. Falha significa raio abaixo do mínimo estático ou perda acima do orçamento. Alerta significa raio abaixo do mínimo dinâmico ou margem abaixo de 0,2 dB."
  ),
  fields: [
    { id: "fiberGrade", select: true, label: L("Fiber grade", "光纤等级", "Grado de fibra", "Grade serat", "Grau da fibra"), value: "g657a2", example: "g657b3", options: [opt("g652d", "G.652.D", "G.652.D", "G.652.D", "G.652.D", "G.652.D"), opt("g657a1", "G.657.A1", "G.657.A1", "G.657.A1", "G.657.A1", "G.657.A1"), opt("g657a2", "G.657.A2", "G.657.A2", "G.657.A2", "G.657.A2", "G.657.A2"), opt("g657b3", "G.657.B3", "G.657.B3", "G.657.B3", "G.657.B3", "G.657.B3")] },
    { id: "wavelengthNm", select: true, label: L("Wavelength", "波长", "Longitud de onda", "Panjang gelombang", "Comprimento de onda"), value: "1550", example: "1625", options: [opt("1310", "1310 nm", "1310 nm", "1310 nm", "1310 nm", "1310 nm"), opt("1550", "1550 nm", "1550 nm", "1550 nm", "1550 nm", "1550 nm"), opt("1625", "1625 nm", "1625 nm", "1625 nm", "1625 nm", "1625 nm")] },
    { id: "bendRadiusMm", label: L("Bend radius", "弯曲半径", "Radio de curvatura", "Radius tekuk", "Raio de curvatura"), value: "10", example: "7.5", unit: L("mm", "mm", "mm", "mm", "mm") },
    { id: "turns", label: L("Number of turns", "弯曲圈数", "Número de vueltas", "Jumlah lilitan", "Número de voltas"), value: "1", example: "0.5" },
    { id: "lossBudgetDb", label: L("Allowable bend-loss budget", "允许宏弯损耗预算", "Presupuesto de pérdida", "Anggaran rugi tekuk", "Orçamento de perda"), value: "0.5", example: "0.3", unit: L("dB", "dB", "dB", "dB", "dB") }
  ],
  outputs: [
    { id: "perTurnDb", label: L("Loss per turn", "单圈损耗", "Pérdida por vuelta", "Rugi per lilitan", "Perda por volta"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "totalDb", label: L("Total macrobend loss", "宏弯总损耗", "Pérdida total", "Rugi macrobend total", "Perda total"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "staticMm", label: L("Static minimum radius", "静态最小半径", "Radio mínimo estático", "Radius minimum statis", "Raio mínimo estático"), unit: L("mm", "mm", "mm", "mm", "mm") },
    { id: "dynamicMm", label: L("Dynamic minimum radius", "动态最小半径", "Radio mínimo dinámico", "Radius minimum dinamis", "Raio mínimo dinâmico"), unit: L("mm", "mm", "mm", "mm", "mm") },
    { id: "marginDb", label: L("Remaining loss margin", "剩余损耗余量", "Margen restante", "Sisa margin rugi", "Margem restante"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "verdict", label: L("Compliance verdict", "符合性结论", "Veredicto de cumplimiento", "Putusan kepatuhan", "Veredito de conformidade"), unit: L("", "", "", "", "") }
  ],
  faq: {
    en: [["Why does G.652.D fail at 10 mm?", "G.652.D is not a bend-insensitive fiber. Its static minimum is 30 mm."], ["Can I enter half a turn?", "Yes. Loss scales with the turn count, including 0.25 and 0.5."], ["Why is 1625 nm worse than 1310 nm?", "Macrobend leakage grows with wavelength, so the same radius loses more at 1625 nm."], ["Does a Pass replace an OTDR shot?", "No. After the planning check, measure the installed bend."]],
    zh: [["为什么 G.652.D 在 10 mm 会失败？", "G.652.D 不是耐弯光纤，静态最小半径是 30 mm。"], ["能否填半圈？", "能。损耗随圈数线性增加，支持 0.25 和 0.5。"], ["为什么 1625 nm 比 1310 nm 更差？", "宏弯泄漏随波长增大，同一半径在 1625 nm 损耗更大。"], ["这里通过能否代替 OTDR？", "不能。规划核对之后，仍需测量已安装的弯曲。"]],
    es: [["¿Por qué G.652.D falla a 10 mm?", "G.652.D no es una fibra insensible a curvatura. Su mínimo estático es 30 mm."], ["¿Puedo poner media vuelta?", "Sí. La pérdida escala con las vueltas, incluidas 0,25 y 0,5."], ["¿Por qué 1625 nm es peor que 1310 nm?", "La fuga por macrocurvatura crece con la longitud de onda."], ["¿Un aprobado sustituye un OTDR?", "No. Después de la comprobación, mida la curvatura instalada."]],
    id: [["Mengapa G.652.D gagal pada 10 mm?", "G.652.D bukan serat tahan tekuk. Minimum statisnya 30 mm."], ["Bisakah saya mengisi setengah lilitan?", "Bisa. Rugi berskala dengan jumlah lilitan, termasuk 0,25 dan 0,5."], ["Mengapa 1625 nm lebih buruk dari 1310 nm?", "Kebocoran macrobend naik dengan panjang gelombang."], ["Apakah Lulus mengganti OTDR?", "Tidak. Setelah pemeriksaan perencanaan, ukur tekukan yang terpasang."]],
    "pt-br": [["Por que G.652.D falha a 10 mm?", "G.652.D não é uma fibra insensível a curvatura. O mínimo estático é 30 mm."], ["Posso informar meia volta?", "Sim. A perda escala com as voltas, inclusive 0,25 e 0,5."], ["Por que 1625 nm é pior que 1310 nm?", "O vazamento por macrocurvatura cresce com o comprimento de onda."], ["Um aprovado substitui um OTDR?", "Não. Depois da checagem, meça a curvatura instalada."]]
  },
  errors: {
    en: { "bad-grade": "Choose G.652.D, G.657.A1, G.657.A2 or G.657.B3.", "bad-wl": "Choose 1310, 1550 or 1625 nm.", "radius-range": "Bend radius must be greater than 0 mm and at most 150 mm.", "turns-range": "Turns must be greater than 0 and at most 200.", "budget-range": "Bend-loss budget must be greater than 0 dB and at most 20 dB." },
    zh: { "bad-grade": "请选择 G.652.D、G.657.A1、G.657.A2 或 G.657.B3。", "bad-wl": "请选择 1310、1550 或 1625 nm。", "radius-range": "弯曲半径须大于 0 mm 且不超过 150 mm。", "turns-range": "圈数须大于 0 且不超过 200。", "budget-range": "宏弯预算须大于 0 dB 且不超过 20 dB。" },
    es: { "bad-grade": "Elija G.652.D, G.657.A1, G.657.A2 o G.657.B3.", "bad-wl": "Elija 1310, 1550 o 1625 nm.", "radius-range": "El radio debe ser mayor que 0 mm y como máximo 150 mm.", "turns-range": "Las vueltas deben ser mayores que 0 y como máximo 200.", "budget-range": "El presupuesto debe ser mayor que 0 dB y como máximo 20 dB." },
    id: { "bad-grade": "Pilih G.652.D, G.657.A1, G.657.A2, atau G.657.B3.", "bad-wl": "Pilih 1310, 1550, atau 1625 nm.", "radius-range": "Radius tekuk harus lebih dari 0 mm dan paling banyak 150 mm.", "turns-range": "Lilitan harus lebih dari 0 dan paling banyak 200.", "budget-range": "Anggaran rugi tekuk harus lebih dari 0 dB dan paling banyak 20 dB." },
    "pt-br": { "bad-grade": "Escolha G.652.D, G.657.A1, G.657.A2 ou G.657.B3.", "bad-wl": "Escolha 1310, 1550 ou 1625 nm.", "radius-range": "O raio deve ser maior que 0 mm e no máximo 150 mm.", "turns-range": "As voltas devem ser maiores que 0 e no máximo 200.", "budget-range": "O orçamento deve ser maior que 0 dB e no máximo 20 dB." }
  },
  sources: [
    "https://www.itu.int/rec/T-REC-G.652/",
    "https://www.itu.int/rec/T-REC-G.657/",
    "https://www.itu.int/rec/T-REC-G.657.1/"
  ],
  flowName: L("Check the bend, then the fiber loss", "先核弯曲，再核光纤损耗", "Revise la curvatura y después la pérdida de fibra", "Periksa tekukan, lalu rugi serat", "Confira a curvatura e depois a perda da fibra"),
  flowDesc: L("Estimate macrobend loss, then add fiber, splice and connector loss.", "先估算宏弯损耗，再计入光纤、熔接和连接器损耗。", "Estime la macrocurvatura y sume pérdida de fibra, empalme y conector.", "Perkirakan rugi macrobend, lalu jumlahkan rugi serat, sambungan, dan konektor.", "Estime a macrocurvatura e some perda de fibra, emenda e conector."),
  stepAction: L("Read per-turn loss, total loss and minimum radius", "查看单圈损耗、总损耗和最小半径", "Lea la pérdida por vuelta, la pérdida total y el radio mínimo", "Baca rugi per lilitan, rugi total, dan radius minimum", "Leia a perda por volta, a perda total e o raio mínimo"),
  partnerAction: L("Add fiber, splice and connector losses", "计入光纤、熔接和连接器损耗", "Sume pérdidas de fibra, empalme y conector", "Jumlahkan rugi serat, sambungan, dan konektor", "Some perdas de fibra, emenda e conector"),
  status: STATUS,
  breakdown: L("Calculation breakdown", "计算明细", "Desglose del cálculo", "Rincian perhitungan", "Detalhamento do cálculo"),
  cross: [
    { id: "fiber-loss", label: L("Open the fiber loss calculator", "打开光纤链路损耗计算器", "Abrir la calculadora de pérdidas de fibra", "Buka kalkulator rugi serat", "Abrir a calculadora de perda de fibra") },
    { id: "optical-power-budget", label: L("Open the optical power budget calculator", "打开光功率预算计算器", "Abrir la calculadora de presupuesto óptico", "Buka kalkulator anggaran daya optik", "Abrir a calculadora de orçamento de potência óptica") }
  ]
};
