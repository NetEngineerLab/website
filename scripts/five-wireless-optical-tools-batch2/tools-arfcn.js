"use strict";
const { L, STATUS, opt } = require("./shared");

module.exports = {
  id: "5g-nr-arfcn-frequency-calculator",
  order: 109,
  category: "wireless",
  domain: "wireless",
  icon: "AF",
  engine: "NEL_NrArfcn",
  primary: "freqMhz",
  partner: "5g-nr-throughput-calculator",
  related: ["5g-nr-throughput-calculator", "5g-nr-link-budget-coverage-calculator", "ran-fronthaul-bandwidth-calculator"],
  workflow: "nr-arfcn-and-throughput",
  hero: L("NR ARFCN AND GSCN", "NR ARFCN 与 GSCN", "ARFCN Y GSCN NR", "ARFCN DAN GSCN NR", "ARFCN E GSCN NR"),
  name: L("5G NR ARFCN Frequency Calculator", "5G NR ARFCN 频点与 GSCN 计算器", "Calculadora de ARFCN y frecuencia 5G NR", "Kalkulator ARFCN dan frekuensi 5G NR", "Calculadora de ARFCN e frequência 5G NR"),
  seo: L(
    "5G NR ARFCN Frequency Calculator | NetEngineerLab",
    "5G NR ARFCN 频点与 GSCN 计算器 | NetEngineerLab",
    "Calculadora de ARFCN y frecuencia 5G NR | NetEngineerLab",
    "Kalkulator ARFCN 5G NR | NetEngineerLab",
    "Calculadora de ARFCN e frequência 5G NR | NetEngineerLab"
  ),
  description: L(
    "Convert NR-ARFCN and carrier frequency with the 3GPP TS 38.104 global raster, then read nearest GSCN, SS_REF and matching bands.",
    "按 3GPP TS 38.104 全球频率栅格换算 NR-ARFCN（新空口绝对射频信道号）与载波频率，并给出最近 GSCN、SS_REF 和匹配频段。",
    "Convierta NR-ARFCN y frecuencia con la trama global de 3GPP TS 38.104, y lea el GSCN, SS_REF y las bandas coincidentes.",
    "Ubah NR-ARFCN dan frekuensi dengan raster global 3GPP TS 38.104, lalu baca GSCN, SS_REF, dan pita yang cocok.",
    "Converta NR-ARFCN e frequência com a grade global da 3GPP TS 38.104 e leia o GSCN, SS_REF e as faixas correspondentes."
  ),
  tags: {
    en: ["NR-ARFCN", "GSCN", "TS 38.104", "SS_REF"],
    zh: ["NR-ARFCN", "GSCN", "TS 38.104", "SS_REF"],
    es: ["NR-ARFCN", "GSCN", "TS 38.104", "SS_REF"],
    id: ["NR-ARFCN", "GSCN", "TS 38.104", "SS_REF"],
    "pt-br": ["NR-ARFCN", "GSCN", "TS 38.104", "SS_REF"]
  },
  formula: L(
    "F_REF = F_REF-Offs + ΔF_Global × (N_REF − N_REF-Offs). ΔF_Global is 5 kHz below 3 GHz, 15 kHz to 24.25 GHz and 60 kHz in FR2.",
    "F_REF = F_REF-Offs + ΔF_Global × (N_REF − N_REF-Offs)。ΔF_Global 在 3 GHz 以下为 5 kHz，到 24.25 GHz 为 15 kHz，FR2 为 60 kHz。",
    "F_REF = F_REF-Offs + ΔF_Global × (N_REF − N_REF-Offs). ΔF_Global es 5 kHz bajo 3 GHz, 15 kHz hasta 24,25 GHz y 60 kHz en FR2.",
    "F_REF = F_REF-Offs + ΔF_Global × (N_REF − N_REF-Offs). ΔF_Global 5 kHz di bawah 3 GHz, 15 kHz sampai 24,25 GHz, dan 60 kHz di FR2.",
    "F_REF = F_REF-Offs + ΔF_Global × (N_REF − N_REF-Offs). ΔF_Global é 5 kHz abaixo de 3 GHz, 15 kHz até 24,25 GHz e 60 kHz em FR2."
  ),
  about: L(
    "NR-ARFCN 633334 is 3500.01 MHz on the 15 kHz raster and sits in n78 and n77. The nearest synchronization raster point is reported as GSCN and SS_REF. Band presets fill a common carrier for n1, n3, n5, n7, n8, n28, n41, n77, n78, n79, n257, n258, n260 and n261.",
    "NR-ARFCN 633334 对应 15 kHz 栅格上的 3500.01 MHz，落在 n78 与 n77。最近同步栅格点以 GSCN（全球同步信道号）和 SS_REF 给出。频段预置会填入 n1、n3、n5、n7、n8、n28、n41、n77、n78、n79、n257、n258、n260、n261 的常用载波。",
    "NR-ARFCN 633334 es 3500,01 MHz en la trama de 15 kHz y cae en n78 y n77. El punto de sincronización más cercano se informa como GSCN y SS_REF. Los preajustes rellenan una portadora habitual de n1, n3, n5, n7, n8, n28, n41, n77, n78, n79, n257, n258, n260 y n261.",
    "NR-ARFCN 633334 adalah 3500,01 MHz pada raster 15 kHz dan berada di n78 serta n77. Titik sinkronisasi terdekat dilaporkan sebagai GSCN dan SS_REF. Preset pita mengisi pembawa umum n1, n3, n5, n7, n8, n28, n41, n77, n78, n79, n257, n258, n260, dan n261.",
    "NR-ARFCN 633334 é 3500,01 MHz na grade de 15 kHz e cai em n78 e n77. O ponto de sincronização mais próximo sai como GSCN e SS_REF. Os presets preenchem uma portadora comum de n1, n3, n5, n7, n8, n28, n41, n77, n78, n79, n257, n258, n260 e n261."
  ),
  method: L(
    "The page uses the TS 38.104 global frequency raster, not the per-band channel raster. Frequency-to-ARFCN snaps to the nearest N_REF. A Warn appears when the typed frequency is off that raster or when no listed band contains F_REF. GSCN follows the TS 38.104 synchronization raster: 50/150 kHz steps below 3 GHz, 1.44 MHz from 3 to 24.25 GHz, and 17.28 MHz in FR2.",
    "本页使用 TS 38.104 全球频率栅格，不是各频段信道栅格。频率转 ARFCN 时对齐到最近的 N_REF。输入频率偏离该栅格，或 F_REF 不在所列频段内时给出告警。GSCN 按 TS 38.104 同步栅格：3 GHz 以下步长含 50/150 kHz，3 到 24.25 GHz 为 1.44 MHz，FR2 为 17.28 MHz。",
    "La página usa la trama global de TS 38.104, no la trama de canal de cada banda. Frecuencia a ARFCN se acerca al N_REF más próximo. Hay aviso si la frecuencia no cae en esa trama o si ninguna banda listada contiene F_REF. El GSCN sigue la trama de sincronización de TS 38.104.",
    "Halaman ini memakai raster frekuensi global TS 38.104, bukan raster kanal tiap pita. Frekuensi ke ARFCN dibulatkan ke N_REF terdekat. Peringatan muncul jika frekuensi di luar raster itu atau tidak ada pita terdaftar yang memuat F_REF. GSCN mengikuti raster sinkronisasi TS 38.104.",
    "A página usa a grade global da TS 38.104, não a grade de canal de cada faixa. Frequência para ARFCN aproxima o N_REF mais próximo. Há alerta se a frequência sai dessa grade ou se nenhuma faixa listada contém F_REF. O GSCN segue a grade de sincronização da TS 38.104."
  ),
  fields: [
    { id: "mode", select: true, label: L("Conversion mode", "换算模式", "Modo de conversión", "Mode konversi", "Modo de conversão"), value: "arfcn-to-freq", example: "freq-to-arfcn", options: [opt("arfcn-to-freq", "NR-ARFCN to frequency", "NR-ARFCN 转频率", "NR-ARFCN a frecuencia", "NR-ARFCN ke frekuensi", "NR-ARFCN para frequência"), opt("freq-to-arfcn", "Frequency to NR-ARFCN", "频率转 NR-ARFCN", "Frecuencia a NR-ARFCN", "Frekuensi ke NR-ARFCN", "Frequência para NR-ARFCN")] },
    { id: "bandPreset", select: true, label: L("Band preset", "频段预置", "Preajuste de banda", "Preset pita", "Preset de faixa"), value: "n78", example: "n41", options: [opt("custom", "Custom", "自定义", "Personalizado", "Kustom", "Personalizado"), opt("n1", "n1", "n1", "n1", "n1", "n1"), opt("n3", "n3", "n3", "n3", "n3", "n3"), opt("n5", "n5", "n5", "n5", "n5", "n5"), opt("n7", "n7", "n7", "n7", "n7", "n7"), opt("n8", "n8", "n8", "n8", "n8", "n8"), opt("n28", "n28", "n28", "n28", "n28", "n28"), opt("n41", "n41", "n41", "n41", "n41", "n41"), opt("n77", "n77", "n77", "n77", "n77", "n77"), opt("n78", "n78", "n78", "n78", "n78", "n78"), opt("n79", "n79", "n79", "n79", "n79", "n79"), opt("n257", "n257", "n257", "n257", "n257", "n257"), opt("n258", "n258", "n258", "n258", "n258", "n258"), opt("n260", "n260", "n260", "n260", "n260", "n260"), opt("n261", "n261", "n261", "n261", "n261", "n261")] },
    { id: "nrArfcn", modes: "arfcn-to-freq", label: L("NR-ARFCN N_REF", "NR-ARFCN 信道号 N_REF", "NR-ARFCN N_REF", "NR-ARFCN N_REF", "NR-ARFCN N_REF"), value: "633334", example: "518600" },
    { id: "frequencyMhz", modes: "freq-to-arfcn", label: L("Carrier frequency", "载波频率", "Frecuencia de portadora", "Frekuensi pembawa", "Frequência da portadora"), value: "3500.01", example: "2593", unit: L("MHz", "MHz", "MHz", "MHz", "MHz") }
  ],
  outputs: [
    { id: "freqMhz", label: L("F_REF frequency", "F_REF 频率", "Frecuencia F_REF", "Frekuensi F_REF", "Frequência F_REF"), unit: L("MHz", "MHz", "MHz", "MHz", "MHz") },
    { id: "nRef", label: L("NR-ARFCN N_REF", "NR-ARFCN 信道号 N_REF", "NR-ARFCN N_REF", "NR-ARFCN N_REF", "NR-ARFCN N_REF"), unit: L("", "", "", "", "") },
    { id: "gscn", label: L("Nearest GSCN", "最近 GSCN", "GSCN más cercano", "GSCN terdekat", "GSCN mais próximo"), unit: L("", "", "", "", "") },
    { id: "ssRefMhz", label: L("SS_REF", "SS_REF 同步频率", "SS_REF", "SS_REF", "SS_REF"), unit: L("MHz", "MHz", "MHz", "MHz", "MHz") },
    { id: "deltaKhz", label: L("ΔF_Global", "全球栅格 ΔF_Global", "ΔF_Global", "ΔF_Global", "ΔF_Global"), unit: L("kHz", "kHz", "kHz", "kHz", "kHz") },
    { id: "range", label: L("Frequency range", "频率范围", "Rango de frecuencia", "Rentang frekuensi", "Faixa de frequência"), unit: L("", "", "", "", "") },
    { id: "bands", label: L("Matching bands", "匹配频段", "Bandas coincidentes", "Pita yang cocok", "Faixas correspondentes"), unit: L("", "", "", "", "") },
    { id: "duplex", label: L("Duplex", "双工方式", "Dúplex", "Dupleks", "Duplex"), unit: L("", "", "", "", "") },
    { id: "verdict", label: L("Validity status", "有效性状态", "Estado de validez", "Status keabsahan", "Estado de validade"), unit: L("", "", "", "", "") }
  ],
  faq: {
    en: [["Is this the per-band channel raster?", "No. It uses the TS 38.104 global raster. A live carrier still has to sit on the band channel raster."], ["Why is n78 shown as 3500.01 MHz?", "3500 MHz is not on the 15 kHz global raster. 633334 maps to 3500.01 MHz."], ["Can one frequency match two bands?", "Yes. 3500.01 MHz is inside both n77 and n78."], ["Does GSCN have to equal the carrier ARFCN?", "No. GSCN is the synchronization raster. The page reports the nearest SS_REF."]],
    zh: [["这是各频段的信道栅格吗？", "不是。本页用 TS 38.104 全球栅格。现网载波仍须落在该频段的信道栅格上。"], ["为什么 n78 显示 3500.01 MHz？", "3500 MHz 不在 15 kHz 全球栅格上。633334 对应 3500.01 MHz。"], ["一个频率能匹配两个频段吗？", "能。3500.01 MHz 同时落在 n77 和 n78。"], ["GSCN 必须等于载波 ARFCN 吗？", "不必。GSCN 是同步栅格，本页给出最近的 SS_REF。"]],
    es: [["¿Es la trama de canal de cada banda?", "No. Usa la trama global de TS 38.104. Una portadora real aún debe caer en la trama de canal de la banda."], ["¿Por qué n78 sale como 3500,01 MHz?", "3500 MHz no está en la trama global de 15 kHz. 633334 corresponde a 3500,01 MHz."], ["¿Una frecuencia puede coincidir con dos bandas?", "Sí. 3500,01 MHz está dentro de n77 y n78."], ["¿El GSCN debe igualar el ARFCN de la portadora?", "No. El GSCN es la trama de sincronización. La página informa el SS_REF más cercano."]],
    id: [["Apakah ini raster kanal tiap pita?", "Bukan. Halaman ini memakai raster global TS 38.104. Pembawa di jaringan tetap harus berada di raster kanal pita itu."], ["Mengapa n78 tampil 3500,01 MHz?", "3500 MHz tidak ada di raster global 15 kHz. 633334 memetakan ke 3500,01 MHz."], ["Bisakah satu frekuensi cocok dengan dua pita?", "Bisa. 3500,01 MHz ada di n77 dan n78."], ["Apakah GSCN harus sama dengan ARFCN pembawa?", "Tidak. GSCN adalah raster sinkronisasi. Halaman ini melaporkan SS_REF terdekat."]],
    "pt-br": [["Isto é a grade de canal de cada faixa?", "Não. A página usa a grade global da TS 38.104. Uma portadora real ainda precisa cair na grade de canal da faixa."], ["Por que n78 aparece como 3500,01 MHz?", "3500 MHz não está na grade global de 15 kHz. 633334 corresponde a 3500,01 MHz."], ["Uma frequência pode coincidir com duas faixas?", "Sim. 3500,01 MHz está dentro de n77 e n78."], ["O GSCN precisa ser igual ao ARFCN da portadora?", "Não. O GSCN é a grade de sincronização. A página informa o SS_REF mais próximo."]]
  },
  errors: {
    en: { "bad-mode": "Choose NR-ARFCN to frequency or frequency to NR-ARFCN.", "arfcn-range": "NR-ARFCN must be a whole number from 0 to 3279165.", "freq-range": "Frequency must be from 0 MHz to 100000 MHz." },
    zh: { "bad-mode": "请选择 NR-ARFCN 转频率，或频率转 NR-ARFCN。", "arfcn-range": "NR-ARFCN 须为 0 到 3279165 的整数。", "freq-range": "频率须在 0 MHz 到 100000 MHz。" },
    es: { "bad-mode": "Elija NR-ARFCN a frecuencia o frecuencia a NR-ARFCN.", "arfcn-range": "NR-ARFCN debe ser un entero de 0 a 3279165.", "freq-range": "La frecuencia debe estar entre 0 MHz y 100000 MHz." },
    id: { "bad-mode": "Pilih NR-ARFCN ke frekuensi atau frekuensi ke NR-ARFCN.", "arfcn-range": "NR-ARFCN harus bilangan bulat 0 sampai 3279165.", "freq-range": "Frekuensi harus dari 0 MHz sampai 100000 MHz." },
    "pt-br": { "bad-mode": "Escolha NR-ARFCN para frequência ou frequência para NR-ARFCN.", "arfcn-range": "NR-ARFCN deve ser um inteiro de 0 a 3279165.", "freq-range": "A frequência deve ficar entre 0 MHz e 100000 MHz." }
  },
  sources: [
    "https://www.3gpp.org/ftp/Specs/archive/38_series/38.104/",
    "https://www.3gpp.org/ftp/Specs/archive/38_series/38.101-1/",
    "https://www.3gpp.org/ftp/Specs/archive/38_series/38.101-2/"
  ],
  flowName: L("Place the NR carrier, then read the peak rate", "先落 NR 载波，再看峰值速率", "Sitúe la portadora NR y lea la tasa pico", "Tempatkan pembawa NR, lalu baca laju puncak", "Posicione a portadora NR e leia a taxa de pico"),
  flowDesc: L("Convert ARFCN and GSCN, then estimate TS 38.306 throughput.", "先换算 ARFCN 与 GSCN，再估算 TS 38.306 吞吐。", "Convierta ARFCN y GSCN, luego estime el caudal TS 38.306.", "Ubah ARFCN dan GSCN, lalu perkirakan throughput TS 38.306.", "Converta ARFCN e GSCN e depois estime a vazão da TS 38.306."),
  stepAction: L("Read F_REF, GSCN and the matching bands", "查看 F_REF、GSCN 和匹配频段", "Lea F_REF, GSCN y las bandas coincidentes", "Baca F_REF, GSCN, dan pita yang cocok", "Leia F_REF, GSCN e as faixas correspondentes"),
  partnerAction: L("Estimate NPRB and peak NR throughput", "估算 NPRB 和 NR 峰值吞吐", "Estime NPRB y el caudal pico NR", "Perkirakan NPRB dan throughput puncak NR", "Estime NPRB e a vazão de pico NR"),
  status: STATUS,
  breakdown: L("Calculation breakdown", "计算明细", "Desglose del cálculo", "Rincian perhitungan", "Detalhamento do cálculo"),
  cross: [
    { id: "5g-nr-throughput-calculator", label: L("Open the 5G NR peak throughput calculator", "打开 5G NR 峰值吞吐计算器", "Abrir la calculadora de caudal pico 5G NR", "Buka kalkulator throughput puncak 5G NR", "Abrir a calculadora de vazão de pico 5G NR") }
  ]
};
