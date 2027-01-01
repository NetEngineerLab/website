"use strict";

function L(en, zh, es, id, pt) {
  return { en, zh, es, id, "pt-br": pt };
}

const STATUS = {
  en: { pass: "Pass", warn: "Warn", fail: "Fail", ul: "UL-limited", dl: "DL-limited", balanced: "Balanced", gpon: "GPON", xgs: "XGS-PON", na: "n/a" },
  zh: { pass: "通过", warn: "告警", fail: "失败", ul: "上行受限", dl: "下行受限", balanced: "上下行接近", gpon: "GPON", xgs: "XGS-PON", na: "不适用" },
  es: { pass: "Aprobado", warn: "Aviso", fail: "Fallo", ul: "Limitado en UL", dl: "Limitado en DL", balanced: "Equilibrado", gpon: "GPON", xgs: "XGS-PON", na: "n/d" },
  id: { pass: "Lulus", warn: "Peringatan", fail: "Gagal", ul: "Terbatas UL", dl: "Terbatas DL", balanced: "Seimbang", gpon: "GPON", xgs: "XGS-PON", na: "t/a" },
  "pt-br": { pass: "Aprovado", warn: "Alerta", fail: "Falha", ul: "Limitado no UL", dl: "Limitado no DL", balanced: "Equilibrado", gpon: "GPON", xgs: "XGS-PON", na: "n/d" }
};

function opt(value, en, zh, es, id, pt) {
  return { value, label: L(en, zh, es, id, pt) };
}

module.exports = {
  id: "rf-fresnel-zone-fspl-calculator",
  order: 106,
  category: "wireless",
  domain: "wireless",
  icon: "FZ",
  engine: "NEL_RfFresnel",
  primary: "fspl",
  partner: "wireless-link-budget-calculator",
  related: ["wireless-link-budget-calculator", "5g-nr-link-budget-coverage-calculator", "shannon-capacity-calculator"],
  workflow: "fresnel-clearance-and-link-budget",
  hero: L("FRESNEL AND FSPL", "菲涅尔区与 FSPL", "FRESNEL Y FSPL", "FRESNEL DAN FSPL", "FRESNEL E FSPL"),
  name: L("RF Fresnel Zone and FSPL Calculator", "射频菲涅尔区与自由空间损耗计算器", "Calculadora de zona de Fresnel y FSPL", "Kalkulator zona Fresnel RF dan FSPL", "Calculadora de zona de Fresnel e FSPL"),
  seo: L(
    "RF Fresnel Zone and FSPL Calculator | NetEngineerLab",
    "射频菲涅尔区与自由空间损耗计算器 | NetEngineerLab",
    "Calculadora de Fresnel y FSPL | NetEngineerLab",
    "Kalkulator Fresnel dan FSPL | NetEngineerLab",
    "Calculadora de Fresnel e FSPL | NetEngineerLab"
  ),
  description: L(
    "Compute FSPL, first Fresnel radius, 60 percent clearance, Earth bulge and obstacle clearance for a radio hop.",
    "计算一跳无线链路的自由空间损耗 FSPL、第一菲涅尔区半径、60% 净空、地球凸起和障碍物净空。",
    "Calcule FSPL, radio de la primera zona de Fresnel, holgura del 60 por ciento, abultamiento terrestre y holgura del obstáculo.",
    "Hitung FSPL, radius Fresnel pertama, kelonggaran 60 persen, tonjolan Bumi, dan kelonggaran rintangan untuk satu hop radio.",
    "Calcule FSPL, raio da primeira zona de Fresnel, folga de 60 por cento, abaulamento da Terra e folga do obstáculo."
  ),
  tags: {
    en: ["FSPL", "Fresnel", "Clearance", "K-factor"],
    zh: ["FSPL", "菲涅尔区", "净空", "K 因子"],
    es: ["FSPL", "Fresnel", "Holgura", "Factor K"],
    id: ["FSPL", "Fresnel", "Kelonggaran", "Faktor K"],
    "pt-br": ["FSPL", "Fresnel", "Folga", "Fator K"]
  },
  formula: L(
    "FSPL dB = 20 log10(d km) + 20 log10(f MHz) + 32.44. F1 m = 17.32 × sqrt(d1 × d2 / (f GHz × D)). Earth bulge m = d1 × d2 / (12.75 × K).",
    "FSPL dB = 20 log10(d km) + 20 log10(f MHz) + 32.44。F1 m = 17.32 × sqrt(d1 × d2 / (f GHz × D))。地球凸起 m = d1 × d2 / (12.75 × K)。",
    "FSPL dB = 20 log10(d km) + 20 log10(f MHz) + 32,44. F1 m = 17,32 × sqrt(d1 × d2 / (f GHz × D)). Abultamiento m = d1 × d2 / (12,75 × K).",
    "FSPL dB = 20 log10(d km) + 20 log10(f MHz) + 32,44. F1 m = 17,32 × sqrt(d1 × d2 / (f GHz × D)). Tonjolan Bumi m = d1 × d2 / (12,75 × K).",
    "FSPL dB = 20 log10(d km) + 20 log10(f MHz) + 32,44. F1 m = 17,32 × sqrt(d1 × d2 / (f GHz × D)). Abaulamento m = d1 × d2 / (12,75 × K)."
  ),
  about: L(
    "A 10 km hop at 5 GHz has about 126.4 dB of FSPL. At mid-path the first Fresnel radius is about 12.3 m, so the 60 percent clearance target is about 7.4 m. With 30 m antennas, a 10 m obstacle and K = 4/3, the default hop still clears. After clearance, open the wireless link budget calculator for fade margin.",
    "10 km、5 GHz 的跳距，自由空间损耗约 126.4 dB。路径中点第一菲涅尔区半径约 12.3 m，60% 净空目标约 7.4 m。两端天线 30 m、障碍物 10 m、K 取 4/3 时，默认跳距仍能通过。净空核对之后，再用无线链路预算计算器看衰落余量。",
    "Un vano de 10 km a 5 GHz tiene unos 126,4 dB de FSPL. En el centro, el radio de la primera zona de Fresnel es unos 12,3 m, así que la holgura del 60 por ciento es unos 7,4 m. Con antenas de 30 m, un obstáculo de 10 m y K = 4/3, el vano por defecto aún libra. Después de la holgura, abra la calculadora de presupuesto de enlace inalámbrico para el margen de desvanecimiento.",
    "Hop 10 km pada 5 GHz punya FSPL sekitar 126,4 dB. Di tengah lintasan, radius Fresnel pertama sekitar 12,3 m, jadi target kelonggaran 60 persen sekitar 7,4 m. Dengan antena 30 m, rintangan 10 m, dan K = 4/3, hop bawaan masih lolos. Setelah kelonggaran, buka kalkulator anggaran tautan nirkabel untuk margin fading.",
    "Um salto de 10 km a 5 GHz tem cerca de 126,4 dB de FSPL. No meio do percurso, o raio da primeira zona de Fresnel é cerca de 12,3 m, então a folga de 60 por cento é cerca de 7,4 m. Com antenas de 30 m, um obstáculo de 10 m e K = 4/3, o salto padrão ainda passa. Depois da folga, abra a calculadora de orçamento de enlace sem fio para a margem de desvanecimento."
  ),
  method: L(
    "Frequency may be entered in MHz or GHz. Presets fill 900 MHz and 2.4, 5, 6, 18, 23 or 80 GHz. FSPL uses the kilometre and megahertz form. The first Fresnel radius is evaluated at the path midpoint and at the obstacle. Earth bulge uses the entered K-factor, default 4/3. Line-of-sight height at the obstacle is the straight antenna line minus Earth bulge. Net clearance is that height minus obstacle height. Pass means clearance is at least 60 percent of the first Fresnel radius. Warn means the path is above the obstacle but below that 60 percent target. Fail means the obstacle cuts the line of sight.",
    "频率可用 MHz 或 GHz 输入。预设会填入 900 MHz 以及 2.4、5、6、18、23、80 GHz。FSPL 采用千米和兆赫形式。第一菲涅尔区半径分别在路径中点和障碍物处计算。地球凸起使用所填 K 因子，默认 4/3。障碍物处的视距高度等于天线连线减去地球凸起。净空等于该高度减去障碍物高度。净空达到第一菲涅尔区半径的 60% 为通过；高于障碍物但低于该目标为告警；障碍物切断视距为失败。",
    "La frecuencia puede ir en MHz o GHz. Los preajustes rellenan 900 MHz y 2,4, 5, 6, 18, 23 u 80 GHz. FSPL usa la forma en kilómetros y megahercios. El radio de Fresnel se evalúa en el centro y en el obstáculo. El abultamiento usa el factor K, por defecto 4/3. La altura de visión en el obstáculo es la línea de antenas menos el abultamiento. La holgura neta es esa altura menos la del obstáculo. Aprobado significa al menos el 60 por ciento del primer radio de Fresnel. Aviso significa que el camino queda sobre el obstáculo pero bajo ese objetivo. Fallo significa que el obstáculo corta la visión.",
    "Frekuensi boleh diisi dalam MHz atau GHz. Prasetel mengisi 900 MHz serta 2,4, 5, 6, 18, 23, atau 80 GHz. FSPL memakai bentuk kilometer dan megahertz. Radius Fresnel pertama dihitung di titik tengah dan di rintangan. Tonjolan Bumi memakai faktor K, bawaan 4/3. Tinggi garis pandang di rintangan adalah garis antena dikurangi tonjolan Bumi. Kelonggaran bersih adalah tinggi itu dikurangi tinggi rintangan. Lulus berarti kelonggaran paling sedikit 60 persen radius Fresnel pertama. Peringatan berarti lintasan di atas rintangan tetapi di bawah target itu. Gagal berarti rintangan memotong garis pandang.",
    "A frequência pode ser informada em MHz ou GHz. Os predefinidos preenchem 900 MHz e 2,4, 5, 6, 18, 23 ou 80 GHz. O FSPL usa a forma em quilômetros e megahertz. O raio de Fresnel é avaliado no meio e no obstáculo. O abaulamento usa o fator K, padrão 4/3. A altura de visada no obstáculo é a linha das antenas menos o abaulamento. A folga líquida é essa altura menos a do obstáculo. Aprovado significa pelo menos 60 por cento do primeiro raio de Fresnel. Alerta significa que o caminho fica acima do obstáculo, mas abaixo desse alvo. Falha significa que o obstáculo corta a visada."
  ),
  fields: [
    { id: "freqPreset", select: true, label: L("Frequency preset", "频率预设", "Preajuste de frecuencia", "Prasetel frekuensi", "Predefinição de frequência"), value: "5ghz", example: "5ghz", options: [opt("900mhz", "900 MHz", "900 MHz", "900 MHz", "900 MHz", "900 MHz"), opt("2.4ghz", "2.4 GHz", "2.4 GHz", "2,4 GHz", "2,4 GHz", "2,4 GHz"), opt("5ghz", "5 GHz", "5 GHz", "5 GHz", "5 GHz", "5 GHz"), opt("6ghz", "6 GHz", "6 GHz", "6 GHz", "6 GHz", "6 GHz"), opt("18ghz", "18 GHz", "18 GHz", "18 GHz", "18 GHz", "18 GHz"), opt("23ghz", "23 GHz", "23 GHz", "23 GHz", "23 GHz", "23 GHz"), opt("80ghz", "80 GHz", "80 GHz", "80 GHz", "80 GHz", "80 GHz"), opt("custom", "Custom", "自定义", "Personalizado", "Kustom", "Personalizado")] },
    { id: "frequency", label: L("Operating frequency", "工作频率", "Frecuencia de trabajo", "Frekuensi kerja", "Frequência de operação"), value: "5", example: "5", unit: L("MHz or GHz", "MHz 或 GHz", "MHz o GHz", "MHz atau GHz", "MHz ou GHz") },
    { id: "freqUnit", select: true, label: L("Frequency unit", "频率单位", "Unidad de frecuencia", "Satuan frekuensi", "Unidade de frequência"), value: "ghz", example: "ghz", options: [opt("ghz", "GHz", "GHz", "GHz", "GHz", "GHz"), opt("mhz", "MHz", "MHz", "MHz", "MHz", "MHz")] },
    { id: "distanceKm", label: L("Link distance", "链路距离", "Distancia del enlace", "Jarak tautan", "Distância do enlace"), value: "10", example: "10", unit: L("km", "km", "km", "km", "km") },
    { id: "txHeightM", label: L("TX antenna height", "发射天线高度", "Altura de antena TX", "Tinggi antena TX", "Altura da antena TX"), value: "30", example: "30", unit: L("m", "m", "m", "m", "m") },
    { id: "rxHeightM", label: L("RX antenna height", "接收天线高度", "Altura de antena RX", "Tinggi antena RX", "Altura da antena RX"), value: "30", example: "30", unit: L("m", "m", "m", "m", "m") },
    { id: "obstacleKm", label: L("Obstacle distance from TX", "障碍物距发射端", "Distancia del obstáculo desde TX", "Jarak rintangan dari TX", "Distância do obstáculo a partir do TX"), value: "5", example: "5", unit: L("km", "km", "km", "km", "km") },
    { id: "obstacleHeightM", label: L("Obstacle height", "障碍物高度", "Altura del obstáculo", "Tinggi rintangan", "Altura do obstáculo"), value: "10", example: "10", unit: L("m", "m", "m", "m", "m") },
    { id: "kFactor", label: L("Earth K-factor", "地球等效半径因子 K", "Factor K terrestre", "Faktor K Bumi", "Fator K da Terra"), value: "1.333", example: "1.333" }
  ],
  outputs: [
    { id: "fspl", label: L("Free-space path loss", "自由空间损耗 FSPL", "Pérdida de espacio libre", "Rugi ruang bebas FSPL", "Perda de espaço livre"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "fresnelMid", label: L("F1 radius at midpoint", "中点第一菲涅尔半径", "Radio F1 en el centro", "Radius F1 di titik tengah", "Raio F1 no meio"), unit: L("m", "m", "m", "m", "m") },
    { id: "fresnelObs", label: L("F1 radius at obstacle", "障碍物处第一菲涅尔半径", "Radio F1 en el obstáculo", "Radius F1 di rintangan", "Raio F1 no obstáculo"), unit: L("m", "m", "m", "m", "m") },
    { id: "clear60", label: L("60 percent clearance target", "60% 净空目标", "Holgura objetivo del 60 por ciento", "Target kelonggaran 60 persen", "Folga alvo de 60 por cento"), unit: L("m", "m", "m", "m", "m") },
    { id: "bulge", label: L("Earth bulge", "地球凸起", "Abultamiento terrestre", "Tonjolan Bumi", "Abaulamento da Terra"), unit: L("m", "m", "m", "m", "m") },
    { id: "los", label: L("LOS height at obstacle", "障碍物处视距高度", "Altura LOS en el obstáculo", "Tinggi LOS di rintangan", "Altura LOS no obstáculo"), unit: L("m", "m", "m", "m", "m") },
    { id: "clearance", label: L("Net clearance", "净空", "Holgura neta", "Kelonggaran bersih", "Folga líquida"), unit: L("m", "m", "m", "m", "m") },
    { id: "marginM", label: L("Clearance margin", "净空余量", "Margen de holgura", "Margin kelonggaran", "Margem de folga"), unit: L("m", "m", "m", "m", "m") },
    { id: "marginPct", label: L("Clearance of F1", "相对 F1 的净空", "Holgura respecto de F1", "Kelonggaran terhadap F1", "Folga em relação a F1"), unit: L("%", "%", "%", "%", "%") },
    { id: "verdict", label: L("Clearance verdict", "净空结论", "Veredicto de holgura", "Putusan kelonggaran", "Veredito de folga"), unit: L("", "", "", "", "") }
  ],
  faq: {
    en: [["Why use 60 percent of the first Fresnel zone?", "A common planning rule keeps at least 0.6 F1 clear so the hop does not pay a large diffraction loss."], ["Does K = 4/3 hide Earth curvature?", "It is the standard effective-Earth factor for a well-mixed atmosphere. A smaller K raises the bulge."], ["Can I enter 5000 MHz instead of 5 GHz?", "Yes. Set the unit to MHz. The FSPL and Fresnel results stay the same."], ["Does a Pass here mean the hop has fade margin?", "No. Clearance is only the path geometry. Open the wireless link budget calculator for EIRP, FSPL and fade margin."]],
    zh: [["为什么用第一菲涅尔区的 60%？", "常见规划规则要求至少留出 0.6 F1，避免跳距付出较大绕射损耗。"], ["K 取 4/3 是在忽略地球曲率吗？", "这是均匀大气下的标准等效地球因子。K 更小时地球凸起更大。"], ["能否填 5000 MHz 而不是 5 GHz？", "可以。把单位设为 MHz，FSPL 和菲涅尔结果不变。"], ["这里通过是否等于有衰落余量？", "不是。净空只核对路径几何。EIRP、FSPL 和衰落余量请打开无线链路预算计算器。"]],
    es: [["¿Por qué usar el 60 por ciento de la primera zona de Fresnel?", "Una regla habitual deja al menos 0,6 F1 libre para no pagar una gran pérdida por difracción."], ["¿K = 4/3 oculta la curvatura terrestre?", "Es el factor de Tierra efectiva habitual para una atmósfera bien mezclada. Un K menor aumenta el abultamiento."], ["¿Puedo poner 5000 MHz en vez de 5 GHz?", "Sí. Ponga la unidad en MHz. FSPL y Fresnel no cambian."], ["¿Un aprobado significa que hay margen de desvanecimiento?", "No. La holgura solo mira la geometría. Abra la calculadora de presupuesto de enlace inalámbrico para EIRP, FSPL y margen."]],
    id: [["Mengapa memakai 60 persen zona Fresnel pertama?", "Aturan perencanaan yang umum menyisakan paling sedikit 0,6 F1 agar hop tidak membayar rugi difraksi besar."], ["Apakah K = 4/3 menyembunyikan kelengkungan Bumi?", "Itu faktor Bumi efektif baku untuk atmosfer yang tercampur baik. K yang lebih kecil menaikkan tonjolan."], ["Bisakah saya mengisi 5000 MHz, bukan 5 GHz?", "Bisa. Setel satuan ke MHz. Hasil FSPL dan Fresnel tetap sama."], ["Apakah Lulus di sini berarti hop punya margin fading?", "Tidak. Kelonggaran hanya geometri lintasan. Buka kalkulator anggaran tautan nirkabel untuk EIRP, FSPL, dan margin fading."]],
    "pt-br": [["Por que usar 60 por cento da primeira zona de Fresnel?", "Uma regra comum de planejamento deixa pelo menos 0,6 F1 livre para o salto não pagar uma grande perda por difração."], ["K = 4/3 esconde a curvatura da Terra?", "É o fator de Terra efetiva padrão para uma atmosfera bem misturada. Um K menor aumenta o abaulamento."], ["Posso informar 5000 MHz em vez de 5 GHz?", "Sim. Defina a unidade como MHz. FSPL e Fresnel permanecem iguais."], ["Um aprovado aqui significa que o salto tem margem de desvanecimento?", "Não. A folga é só a geometria do percurso. Abra a calculadora de orçamento de enlace sem fio para EIRP, FSPL e margem."]]
  },
  errors: {
    en: { "freq-range": "Frequency must be from 0.1 GHz to 100 GHz.", "dist-range": "Link distance must be greater than 0 and at most 200 km.", "height-range": "Antenna height must be from 0 m to 500 m.", "obs-dist": "Obstacle distance must sit strictly between the two ends.", "obs-height": "Obstacle height must be from 0 m to 2000 m.", "k-range": "K-factor must be greater than 0 and at most 5." },
    zh: { "freq-range": "频率须在 0.1 GHz 到 100 GHz。", "dist-range": "链路距离须大于 0 且不超过 200 km。", "height-range": "天线高度须在 0 m 到 500 m。", "obs-dist": "障碍物距离必须严格位于两端之间。", "obs-height": "障碍物高度须在 0 m 到 2000 m。", "k-range": "K 因子须大于 0 且不超过 5。" },
    es: { "freq-range": "La frecuencia debe estar entre 0,1 GHz y 100 GHz.", "dist-range": "La distancia debe ser mayor que 0 y como máximo 200 km.", "height-range": "La altura de antena debe estar entre 0 m y 500 m.", "obs-dist": "El obstáculo debe quedar estrictamente entre los dos extremos.", "obs-height": "La altura del obstáculo debe estar entre 0 m y 2000 m.", "k-range": "El factor K debe ser mayor que 0 y como máximo 5." },
    id: { "freq-range": "Frekuensi harus dari 0,1 GHz sampai 100 GHz.", "dist-range": "Jarak tautan harus lebih dari 0 dan paling banyak 200 km.", "height-range": "Tinggi antena harus dari 0 m sampai 500 m.", "obs-dist": "Jarak rintangan harus benar-benar di antara kedua ujung.", "obs-height": "Tinggi rintangan harus dari 0 m sampai 2000 m.", "k-range": "Faktor K harus lebih dari 0 dan paling banyak 5." },
    "pt-br": { "freq-range": "A frequência deve ficar entre 0,1 GHz e 100 GHz.", "dist-range": "A distância deve ser maior que 0 e no máximo 200 km.", "height-range": "A altura da antena deve ficar entre 0 m e 500 m.", "obs-dist": "O obstáculo deve ficar estritamente entre as duas pontas.", "obs-height": "A altura do obstáculo deve ficar entre 0 m e 2000 m.", "k-range": "O fator K deve ser maior que 0 e no máximo 5." }
  },
  sources: [
    "https://www.itu.int/rec/R-REC-P.525/",
    "https://www.itu.int/rec/R-REC-P.526/",
    "https://www.itu.int/rec/R-REC-P.530/"
  ],
  flowName: L("Check Fresnel clearance, then the hop budget", "先核菲涅尔净空，再核跳距预算", "Revise la holgura de Fresnel y después el presupuesto del vano", "Periksa kelonggaran Fresnel, lalu anggaran hop", "Confira a folga de Fresnel e depois o orçamento do salto"),
  flowDesc: L("Clear the first Fresnel zone, then size EIRP and fade margin.", "先保证第一菲涅尔区净空，再估算 EIRP 和衰落余量。", "Libre la primera zona de Fresnel y dimensione EIRP y margen de desvanecimiento.", "Bebaskan zona Fresnel pertama, lalu ukur EIRP dan margin fading.", "Libere a primeira zona de Fresnel e dimensione EIRP e margem de desvanecimento."),
  stepAction: L("Read FSPL, Fresnel radius and clearance verdict", "查看 FSPL、菲涅尔半径和净空结论", "Lea FSPL, el radio de Fresnel y el veredicto", "Baca FSPL, radius Fresnel, dan putusan kelonggaran", "Leia FSPL, o raio de Fresnel e o veredito"),
  partnerAction: L("Turn FSPL into received level and fade margin", "把 FSPL 换成接收电平和衰落余量", "Convierta FSPL en nivel recibido y margen", "Ubah FSPL menjadi tingkat terima dan margin fading", "Converta FSPL em nível recebido e margem"),
  status: STATUS,
  breakdown: L("Calculation breakdown", "计算明细", "Desglose del cálculo", "Rincian perhitungan", "Detalhamento do cálculo"),
  cross: [
    { id: "wireless-link-budget-calculator", label: L("Open the wireless link budget calculator", "打开无线链路预算计算器", "Abrir la calculadora de presupuesto de enlace inalámbrico", "Buka kalkulator anggaran tautan nirkabel", "Abrir a calculadora de orçamento de enlace sem fio") }
  ]
};
