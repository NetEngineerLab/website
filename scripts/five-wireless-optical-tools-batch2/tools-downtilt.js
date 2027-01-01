"use strict";
const { L, STATUS, opt } = require("./shared");

module.exports = {
  id: "antenna-downtilt-coverage-calculator",
  order: 110,
  category: "wireless",
  domain: "wireless",
  icon: "DT",
  engine: "NEL_AntennaDowntilt",
  primary: "mainM",
  partner: "5g-nr-link-budget-coverage-calculator",
  related: ["5g-nr-link-budget-coverage-calculator", "wireless-link-budget-calculator", "rf-fresnel-zone-fspl-calculator"],
  workflow: "downtilt-and-nr-coverage",
  hero: L("ANTENNA DOWNTILT", "天线下倾角", "INCLINACIÓN DE ANTENA", "DOWNTILT ANTENA", "DOWNTILT DA ANTENA"),
  name: L("Antenna Downtilt Coverage Calculator", "基站天线下倾与覆盖距离计算器", "Calculadora de inclinación y cobertura de antena", "Kalkulator downtilt dan jarak cakupan antena", "Calculadora de downtilt e distância de cobertura"),
  seo: L(
    "Antenna Downtilt Coverage Calculator | NetEngineerLab",
    "基站天线下倾与覆盖距离计算器 | NetEngineerLab",
    "Calculadora de inclinación de antena | NetEngineerLab",
    "Kalkulator downtilt antena | NetEngineerLab",
    "Calculadora de downtilt da antena | NetEngineerLab"
  ),
  description: L(
    "Turn antenna height, vertical HPBW and mechanical plus electrical downtilt into main-beam landing distance and the -3 dB footprint.",
    "由天线挂高、垂直半功率波束宽度 HPBW、机械下倾和电子下倾，计算主瓣落地距离和 -3 dB 覆盖足迹。",
    "Convierta altura, HPBW vertical e inclinación mecánica más eléctrica en la distancia de aterrizaje del haz y la huella de -3 dB.",
    "Ubah tinggi antena, HPBW vertikal, serta downtilt mekanis dan elektrik menjadi jarak jatuh berkas utama dan tapak -3 dB.",
    "Converta altura, HPBW vertical e downtilt mecânico mais elétrico na distância de pouso do feixe e na pegada de -3 dB."
  ),
  tags: {
    en: ["Downtilt", "HPBW", "Coverage", "Footprint"],
    zh: ["下倾角", "HPBW", "覆盖距离", "足迹"],
    es: ["Inclinación", "HPBW", "Cobertura", "Huella"],
    id: ["Downtilt", "HPBW", "Cakupan", "Tapak"],
    "pt-br": ["Downtilt", "HPBW", "Cobertura", "Pegada"]
  },
  formula: L(
    "Total tilt = mechanical + electrical. Landing distance = (h_ant − h_UE) / tan(tilt). Inner and outer edges use tilt ± HPBW/2.",
    "总下倾 = 机械下倾 + 电子下倾。落地距离 = (天线高度 − 终端高度) / tan(下倾角)。内外边缘分别用 下倾 ± HPBW/2。",
    "Inclinación total = mecánica + eléctrica. Distancia = (h_ant − h_UE) / tan(inclinación). Los bordes usan inclinación ± HPBW/2.",
    "Kemiringan total = mekanis + elektrik. Jarak = (h_ant − h_UE) / tan(kemiringan). Tepi memakai kemiringan ± HPBW/2.",
    "Inclinação total = mecânica + elétrica. Distância = (h_ant − h_UE) / tan(inclinação). As bordas usam inclinação ± HPBW/2."
  ),
  about: L(
    "A 30 m site, 1.5 m UE, 4° total downtilt and 7° vertical HPBW land the main beam near 408 m. The inner -3 dB edge is closer and the outer edge is farther. An optional cell radius checks undershoot or overshoot. This is a flat-earth geometric estimate, not a drive-test map.",
    "挂高 30 m、终端 1.5 m、总下倾 4°、垂直 HPBW 7° 时，主瓣约落在 408 m。内侧 -3 dB 更近，外侧更远。可选小区半径用于判断覆盖偏近或偏远。这是平地几何估算，不是路测覆盖图。",
    "Un emplazamiento de 30 m, UE a 1,5 m, 4° de inclinación total y HPBW vertical de 7° deja el haz cerca de 408 m. El borde interior de -3 dB queda más cerca y el exterior más lejos. Un radio opcional revisa si queda corto o largo. Es una estimación geométrica en tierra plana.",
    "Situs 30 m, UE 1,5 m, downtilt total 4°, dan HPBW vertikal 7° menjatuhkan berkas dekat 408 m. Tepi dalam -3 dB lebih dekat dan tepi luar lebih jauh. Radius sel opsional memeriksa terlalu dekat atau terlalu jauh. Ini perkiraan geometri tanah datar.",
    "Um sítio de 30 m, UE a 1,5 m, 4° de downtilt total e HPBW vertical de 7° pousa o feixe perto de 408 m. A borda interna de -3 dB fica mais perto e a externa mais longe. Um raio opcional confere se ficou curto ou longo. É uma estimativa geométrica em terra plana."
  ),
  method: L(
    "Mechanical and electrical downtilt add. The main beam lands where the depression angle meets the UE height. The lower -3 dB edge uses total tilt plus half the vertical HPBW. The upper edge uses total tilt minus half HPBW; if that angle is at or above the horizon the outer distance is reported as horizon. With a target radius, Pass means the main beam lands between 0.8 and 1.2 times that radius. Warn is 0.5 to 0.8 or 1.2 to 1.5. Fail is outside that band.",
    "机械下倾与电子下倾相加。主瓣落在俯角与终端高度相交处。内侧 -3 dB 用总下倾加一半垂直 HPBW，外侧用总下倾减一半 HPBW；若该角到达或高于水平，外侧距离记为地平。给出目标半径时，主瓣落在半径的 0.8 到 1.2 倍为通过，0.5 到 0.8 或 1.2 到 1.5 为告警，超出该范围为失败。",
    "La inclinación mecánica y la eléctrica se suman. El haz principal aterriza donde el ángulo de depresión encuentra la altura del UE. El borde inferior de -3 dB usa la inclinación total más la mitad del HPBW vertical. El borde superior usa la inclinación menos la mitad; si ese ángulo queda en o sobre el horizonte, la distancia exterior se informa como horizonte. Con un radio objetivo, Aprobado es 0,8 a 1,2 veces ese radio.",
    "Downtilt mekanis dan elektrik dijumlahkan. Berkas utama jatuh saat sudut depresi bertemu tinggi UE. Tepi bawah -3 dB memakai kemiringan total plus setengah HPBW vertikal. Tepi atas memakai kemiringan dikurangi setengah HPBW; jika sudut itu di atau di atas horizon, jarak luar dilaporkan sebagai horizon. Dengan radius target, Lulus berarti berkas jatuh antara 0,8 dan 1,2 kali radius itu.",
    "O downtilt mecânico e o elétrico se somam. O feixe principal pousa onde o ângulo de depressão encontra a altura do UE. A borda inferior de -3 dB usa o downtilt total mais metade do HPBW vertical. A borda superior usa o downtilt menos metade; se esse ângulo ficar no horizonte ou acima, a distância externa sai como horizonte. Com um raio alvo, Aprovado é 0,8 a 1,2 vezes esse raio."
  ),
  fields: [
    { id: "antennaHeightM", label: L("Antenna height", "天线挂高", "Altura de antena", "Tinggi antena", "Altura da antena"), value: "30", example: "35", unit: L("m", "m", "m", "m", "m") },
    { id: "ueHeightM", label: L("UE or receiver height", "终端或接收高度", "Altura del UE o receptor", "Tinggi UE atau penerima", "Altura do UE ou receptor"), value: "1.5", example: "1.5", unit: L("m", "m", "m", "m", "m") },
    { id: "vHpbwDeg", label: L("Vertical 3 dB HPBW", "垂直 3 dB 波束宽度 HPBW", "HPBW vertical de 3 dB", "HPBW vertikal 3 dB", "HPBW vertical de 3 dB"), value: "7", example: "6.5", unit: L("°", "°", "°", "°", "°") },
    { id: "mechTiltDeg", label: L("Mechanical downtilt", "机械下倾", "Inclinación mecánica", "Downtilt mekanis", "Downtilt mecânico"), value: "1", example: "2", unit: L("°", "°", "°", "°", "°") },
    { id: "elecTiltDeg", label: L("Electrical downtilt", "电子下倾", "Inclinación eléctrica", "Downtilt elektrik", "Downtilt elétrico"), value: "3", example: "4", unit: L("°", "°", "°", "°", "°") },
    { id: "targetRadiusM", label: L("Target cell radius", "目标小区半径", "Radio de celda objetivo", "Radius sel target", "Raio de célula alvo"), value: "400", example: "500", unit: L("m", "m", "m", "m", "m") }
  ],
  outputs: [
    { id: "totalTiltDeg", label: L("Total downtilt", "总下倾角", "Inclinación total", "Downtilt total", "Downtilt total"), unit: L("°", "°", "°", "°", "°") },
    { id: "mainM", label: L("Main-beam landing", "主瓣落地距离", "Aterrizaje del haz", "Jatuh berkas utama", "Pouso do feixe"), unit: L("m", "m", "m", "m", "m") },
    { id: "mainKm", label: L("Main-beam landing", "主瓣落地距离", "Aterrizaje del haz", "Jatuh berkas utama", "Pouso do feixe"), unit: L("km", "km", "km", "km", "km") },
    { id: "innerM", label: L("Inner -3 dB edge", "内侧 -3 dB 边缘", "Borde interior -3 dB", "Tepi dalam -3 dB", "Borda interna -3 dB"), unit: L("m", "m", "m", "m", "m") },
    { id: "outerM", label: L("Outer -3 dB edge", "外侧 -3 dB 边缘", "Borde exterior -3 dB", "Tepi luar -3 dB", "Borda externa -3 dB"), unit: L("m", "m", "m", "m", "m") },
    { id: "stripM", label: L("Coverage strip width", "覆盖带宽度", "Ancho de la franja", "Lebar jalur cakupan", "Largura da faixa"), unit: L("m", "m", "m", "m", "m") },
    { id: "fit", label: L("Radius fit", "半径匹配", "Ajuste al radio", "Kesesuaian radius", "Ajuste ao raio"), unit: L("", "", "", "", "") },
    { id: "verdict", label: L("Coverage verdict", "覆盖结论", "Veredicto de cobertura", "Putusan cakupan", "Veredito de cobertura"), unit: L("", "", "", "", "") }
  ],
  faq: {
    en: [["Does electrical tilt add to mechanical tilt?", "Yes. Total downtilt is the sum of the two depression angles."], ["Why can the outer edge be the horizon?", "If total tilt minus half HPBW is zero or negative, the upper -3 dB ray does not meet the UE height."], ["Is this a path-loss coverage radius?", "No. It is the geometric landing of the vertical pattern. Use the NR link-budget page for MAPL radius."], ["What if I leave the target radius empty?", "The distances still compute. The radius fit stays n/a."]],
    zh: [["电子下倾要和机械下倾相加吗？", "要。总下倾是两个俯角之和。"], ["为什么外侧边缘会是地平？", "总下倾减去一半 HPBW 后若小于等于 0，上侧 -3 dB 射线碰不到终端高度。"], ["这是路径损耗覆盖半径吗？", "不是。这是垂直方向图的几何落地。MAPL 半径请用 NR 链路预算页。"], ["目标半径留空会怎样？", "距离仍会计算，半径匹配显示不适用。"]],
    es: [["¿La inclinación eléctrica se suma a la mecánica?", "Sí. La inclinación total es la suma de los dos ángulos de depresión."], ["¿Por qué el borde exterior puede ser el horizonte?", "Si la inclinación total menos la mitad del HPBW es cero o negativa, el rayo superior de -3 dB no encuentra la altura del UE."], ["¿Es un radio de cobertura por pérdida de trayecto?", "No. Es el aterrizaje geométrico del diagrama vertical. Use la página de presupuesto NR para el radio MAPL."], ["¿Qué pasa si dejo vacío el radio objetivo?", "Las distancias se calculan igual. El ajuste al radio queda n/d."]],
    id: [["Apakah downtilt elektrik ditambah ke mekanis?", "Ya. Downtilt total adalah jumlah kedua sudut depresi."], ["Mengapa tepi luar bisa menjadi horizon?", "Jika kemiringan total dikurangi setengah HPBW bernilai nol atau negatif, sinar -3 dB atas tidak bertemu tinggi UE."], ["Apakah ini radius cakupan rugi lintasan?", "Bukan. Ini jatuh geometris pola vertikal. Radius MAPL ada di halaman anggaran tautan NR."], ["Bagaimana jika radius target dikosongkan?", "Jarak tetap dihitung. Kesesuaian radius menjadi t/a."]],
    "pt-br": [["O downtilt elétrico soma ao mecânico?", "Sim. O downtilt total é a soma dos dois ângulos de depressão."], ["Por que a borda externa pode ser o horizonte?", "Se o downtilt total menos metade do HPBW for zero ou negativo, o raio superior de -3 dB não encontra a altura do UE."], ["Isto é um raio de cobertura por perda de percurso?", "Não. É o pouso geométrico do diagrama vertical. Use a página de orçamento NR para o raio MAPL."], ["E se eu deixar o raio alvo vazio?", "As distâncias ainda são calculadas. O ajuste ao raio fica n/d."]]
  },
  errors: {
    en: { "height-range": "Antenna height must be greater than 0 m and at most 300 m.", "ue-range": "UE height must be at least 0 m and below the antenna.", "hpbw-range": "Vertical HPBW must be greater than 0° and at most 40°.", "tilt-range": "Mechanical tilt must be from -15° to 30°.", "etilt-range": "Electrical tilt must be from 0° to 20°.", "radius-range": "Target radius must be greater than 0 m and at most 50 km.", "tilt-positive": "Total downtilt must be greater than 0° so the beam meets the ground." },
    zh: { "height-range": "天线挂高须大于 0 m 且不超过 300 m。", "ue-range": "终端高度须不小于 0 m 且低于天线。", "hpbw-range": "垂直 HPBW 须大于 0° 且不超过 40°。", "tilt-range": "机械下倾须在 -15° 到 30°。", "etilt-range": "电子下倾须在 0° 到 20°。", "radius-range": "目标半径须大于 0 m 且不超过 50 km。", "tilt-positive": "总下倾须大于 0°，主瓣才能落地。" },
    es: { "height-range": "La altura de antena debe ser mayor que 0 m y como máximo 300 m.", "ue-range": "La altura del UE debe ser al menos 0 m y menor que la antena.", "hpbw-range": "El HPBW vertical debe ser mayor que 0° y como máximo 40°.", "tilt-range": "La inclinación mecánica debe estar entre -15° y 30°.", "etilt-range": "La inclinación eléctrica debe estar entre 0° y 20°.", "radius-range": "El radio objetivo debe ser mayor que 0 m y como máximo 50 km.", "tilt-positive": "La inclinación total debe ser mayor que 0° para que el haz llegue al suelo." },
    id: { "height-range": "Tinggi antena harus lebih dari 0 m dan paling banyak 300 m.", "ue-range": "Tinggi UE harus paling sedikit 0 m dan di bawah antena.", "hpbw-range": "HPBW vertikal harus lebih dari 0° dan paling banyak 40°.", "tilt-range": "Kemiringan mekanis harus dari -15° sampai 30°.", "etilt-range": "Kemiringan elektrik harus dari 0° sampai 20°.", "radius-range": "Radius target harus lebih dari 0 m dan paling banyak 50 km.", "tilt-positive": "Downtilt total harus lebih dari 0° agar berkas menyentuh tanah." },
    "pt-br": { "height-range": "A altura da antena deve ser maior que 0 m e no máximo 300 m.", "ue-range": "A altura do UE deve ser pelo menos 0 m e abaixo da antena.", "hpbw-range": "O HPBW vertical deve ser maior que 0° e no máximo 40°.", "tilt-range": "O tilt mecânico deve ficar entre -15° e 30°.", "etilt-range": "O tilt elétrico deve ficar entre 0° e 20°.", "radius-range": "O raio alvo deve ser maior que 0 m e no máximo 50 km.", "tilt-positive": "O downtilt total deve ser maior que 0° para o feixe encontrar o solo." }
  },
  sources: [
    "https://www.3gpp.org/ftp/Specs/archive/38_series/38.901/",
    "https://www.itu.int/rec/R-REC-F.1336/",
    "https://www.3gpp.org/ftp/Specs/archive/37_series/37.840/"
  ],
  flowName: L("Land the vertical beam, then the MAPL radius", "先看主瓣落地，再看 MAPL 半径", "Aterrice el haz vertical y después el radio MAPL", "Jatuhkan berkas vertikal, lalu radius MAPL", "Pouse o feixe vertical e depois o raio MAPL"),
  flowDesc: L("Check downtilt geometry, then invert the NR link budget.", "先核下倾几何，再反推 NR 链路预算。", "Revise la geometría de inclinación y luego invierta el presupuesto NR.", "Periksa geometri downtilt, lalu balikkan anggaran tautan NR.", "Confira a geometria do downtilt e depois inverta o orçamento NR."),
  stepAction: L("Read total tilt, landing distance and the -3 dB footprint", "查看总下倾、落地距离和 -3 dB 足迹", "Lea la inclinación total, el aterrizaje y la huella de -3 dB", "Baca kemiringan total, jarak jatuh, dan tapak -3 dB", "Leia o downtilt total, o pouso e a pegada de -3 dB"),
  partnerAction: L("Invert MAPL into a cell radius", "把 MAPL 反推成小区半径", "Invierta el MAPL en un radio de celda", "Balikkan MAPL menjadi radius sel", "Inverta o MAPL num raio de célula"),
  status: STATUS,
  breakdown: L("Calculation breakdown", "计算明细", "Desglose del cálculo", "Rincian perhitungan", "Detalhamento do cálculo"),
  cross: [
    { id: "5g-nr-link-budget-coverage-calculator", label: L("Open the 5G NR coverage calculator", "打开 5G NR 覆盖计算器", "Abrir la calculadora de cobertura 5G NR", "Buka kalkulator cakupan 5G NR", "Abrir a calculadora de cobertura 5G NR") }
  ]
};
