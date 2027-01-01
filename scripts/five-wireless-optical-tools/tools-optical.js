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
  id: "optical-dbm-mw-return-loss-calculator",
  order: 107,
  category: "optical",
  domain: "optical",
  icon: "dB",
  engine: "NEL_OpticalDbmRl",
  primary: "dbm",
  partner: "optical-power-budget",
  related: ["optical-power-budget", "onu-rx-power", "pon-splitter-loss"],
  workflow: "optical-power-and-budget",
  hero: L("OPTICAL POWER AND RL", "光功率与回损", "POTENCIA ÓPTICA Y RL", "DAYA OPTIK DAN RL", "POTÊNCIA ÓPTICA E RL"),
  name: L("Optical Power Return Loss Calculator", "光功率、回损与衰减器计算器", "Calculadora de potencia óptica y pérdida de retorno", "Kalkulator daya optik dan rugi balik", "Calculadora de potência óptica e perda de retorno"),
  seo: L(
    "Optical Power Return Loss Calculator | NetEngineerLab",
    "光功率、回损与衰减器计算器 | NetEngineerLab",
    "Calculadora de potencia óptica y RL | NetEngineerLab",
    "Kalkulator daya optik dan RL | NetEngineerLab",
    "Calculadora de potência óptica e RL | NetEngineerLab"
  ),
  description: L(
    "Convert dBm and mW, sum channel powers, check return loss against UPC or APC, and size a fixed optical attenuator.",
    "完成 dBm 与 mW 互换、多通道功率线性相加，按 UPC 或 APC 核对回损，并估算固定光衰减器。",
    "Convierta dBm y mW, sume potencias de canal, revise la pérdida de retorno frente a UPC o APC y dimensione un atenuador fijo.",
    "Ubah dBm dan mW, jumlahkan daya kanal, periksa rugi balik terhadap UPC atau APC, dan ukur atenuator optik tetap.",
    "Converta dBm e mW, some potências de canal, confira a perda de retorno contra UPC ou APC e dimensione um atenuador óptico fixo."
  ),
  tags: {
    en: ["dBm", "Return loss", "VSWR", "Attenuator"],
    zh: ["dBm", "回波损耗", "VSWR", "衰减器"],
    es: ["dBm", "Pérdida de retorno", "VSWR", "Atenuador"],
    id: ["dBm", "Rugi balik", "VSWR", "Atenuator"],
    "pt-br": ["dBm", "Perda de retorno", "VSWR", "Atenuador"]
  },
  formula: L(
    "mW = 10^(dBm/10). Channel sum is the linear sum of milliwatts. RL dB = −10 log10(reflectance). VSWR = (1+ρ)/(1−ρ) with ρ = sqrt(reflectance).",
    "mW = 10^(dBm/10)。通道合计是毫瓦的线性相加。回损 dB = −10 log10(反射率)。VSWR = (1+ρ)/(1−ρ)，其中 ρ = sqrt(反射率)。",
    "mW = 10^(dBm/10). La suma de canales es la suma lineal en milivatios. RL dB = −10 log10(reflectancia). VSWR = (1+ρ)/(1−ρ) con ρ = sqrt(reflectancia).",
    "mW = 10^(dBm/10). Jumlah kanal adalah jumlah linear dalam miliwatt. RL dB = −10 log10(pantulan). VSWR = (1+ρ)/(1−ρ) dengan ρ = sqrt(pantulan).",
    "mW = 10^(dBm/10). A soma dos canais é a soma linear em miliwatts. RL dB = −10 log10(refletância). VSWR = (1+ρ)/(1−ρ) com ρ = sqrt(refletância)."
  ),
  about: L(
    "0 dBm is 1 mW. Two 0 dBm channels add to 3.01 dBm, not 0 dBm. A 50 dB return loss is 0.001 percent reflectance and meets a UPC 50 dB check. An APC check wants at least 60 dB. After the conversion, open the optical power budget or ONU receive-power pages for a full link.",
    "0 dBm 等于 1 mW。两路 0 dBm 相加是 3.01 dBm，不是 0 dBm。回损 50 dB 对应反射率 0.001%，满足 UPC 不低于 50 dB 的核对。APC 核对要求至少 60 dB。换算完成后，完整链路请打开光功率预算或 ONU 接收光功率页面。",
    "0 dBm son 1 mW. Dos canales de 0 dBm suman 3,01 dBm, no 0 dBm. Una pérdida de retorno de 50 dB es 0,001 por ciento de reflectancia y cumple una comprobación UPC de 50 dB. APC pide al menos 60 dB. Después de la conversión, abra el presupuesto de potencia óptica o la potencia de recepción de la ONU.",
    "0 dBm sama dengan 1 mW. Dua kanal 0 dBm berjumlah 3,01 dBm, bukan 0 dBm. Rugi balik 50 dB adalah pantulan 0,001 persen dan memenuhi pemeriksaan UPC 50 dB. APC meminta paling sedikit 60 dB. Setelah konversi, buka anggaran daya optik atau daya terima ONU untuk tautan lengkap.",
    "0 dBm são 1 mW. Dois canais de 0 dBm somam 3,01 dBm, não 0 dBm. Uma perda de retorno de 50 dB é 0,001 por cento de refletância e atende uma checagem UPC de 50 dB. APC pede pelo menos 60 dB. Depois da conversão, abra o orçamento de potência óptica ou a potência de recepção da ONU."
  ),
  method: L(
    "Convert mode changes dBm to mW and µW, or mW back to dBm, and adds up to four channel powers in the linear domain. Return-loss mode converts RL, reflectance and VSWR, then checks UPC at 50 dB or APC at 60 dB. Attenuator mode computes receive power as TX minus link loss, finds the attenuation needed to stay at or below the receiver overload, and recommends the next standard pad of 3, 5, 7, 10 or 15 dB. Pass means the padded receive level stays between sensitivity and overload. Warn means the sensitivity margin is under 2 dB or more than 15 dB of pad is needed. Fail means the padded level still overloads or falls below sensitivity.",
    "换算模式把 dBm 换成 mW 和 µW，或把 mW 换回 dBm，并在线性域最多相加四路通道功率。回损模式在回损、反射率和 VSWR 之间换算，并按 UPC 50 dB 或 APC 60 dB 核对。衰减器模式用发射功率减链路损耗得到接收功率，求出不超过接收过载所需的衰减，并推荐 3、5、7、10 或 15 dB 的下一档标准衰减器。加垫后的接收电平落在灵敏度和过载之间为通过；灵敏度余量不足 2 dB 或需要超过 15 dB 为告警；加垫后仍过载或低于灵敏度为失败。",
    "El modo de conversión pasa dBm a mW y µW, o mW a dBm, y suma hasta cuatro potencias de canal en el dominio lineal. El modo de pérdida de retorno convierte RL, reflectancia y VSWR, y comprueba UPC a 50 dB o APC a 60 dB. El modo atenuador calcula la potencia de recepción como TX menos pérdida, halla la atenuación para no superar la sobrecarga y recomienda el siguiente pad de 3, 5, 7, 10 o 15 dB. Aprobado significa que el nivel queda entre sensibilidad y sobrecarga. Aviso significa margen de sensibilidad bajo 2 dB o más de 15 dB de pad. Fallo significa que aún hay sobrecarga o el nivel queda bajo la sensibilidad.",
    "Mode konversi mengubah dBm ke mW dan µW, atau mW kembali ke dBm, dan menjumlahkan sampai empat daya kanal di ranah linear. Mode rugi balik mengubah RL, pantulan, dan VSWR, lalu memeriksa UPC pada 50 dB atau APC pada 60 dB. Mode atenuator menghitung daya terima sebagai TX dikurangi rugi tautan, mencari redaman agar tidak melebihi beban lebih penerima, dan menyarankan pad standar 3, 5, 7, 10, atau 15 dB berikutnya. Lulus berarti tingkat setelah pad berada di antara sensitivitas dan beban lebih. Peringatan berarti margin sensitivitas di bawah 2 dB atau pad lebih dari 15 dB. Gagal berarti masih beban lebih atau di bawah sensitivitas.",
    "O modo de conversão passa dBm para mW e µW, ou mW de volta para dBm, e soma até quatro potências de canal no domínio linear. O modo de perda de retorno converte RL, refletância e VSWR e confere UPC a 50 dB ou APC a 60 dB. O modo atenuador calcula a potência de recepção como TX menos a perda, acha a atenuação para não passar da sobrecarga e recomenda o próximo pad de 3, 5, 7, 10 ou 15 dB. Aprovado significa que o nível fica entre sensibilidade e sobrecarga. Alerta significa margem de sensibilidade abaixo de 2 dB ou mais de 15 dB de pad. Falha significa sobrecarga restante ou nível abaixo da sensibilidade."
  ),
  fields: [
    { id: "mode", select: true, label: L("Calculation mode", "计算模式", "Modo de cálculo", "Mode perhitungan", "Modo de cálculo"), value: "convert", example: "attenuator", options: [opt("convert", "dBm and mW", "dBm 与 mW", "dBm y mW", "dBm dan mW", "dBm e mW"), opt("return-loss", "Return loss", "回波损耗", "Pérdida de retorno", "Rugi balik", "Perda de retorno"), opt("attenuator", "Attenuator", "衰减器", "Atenuador", "Atenuator", "Atenuador")] },
    { id: "convertDir", modes: "convert", select: true, label: L("Conversion direction", "换算方向", "Sentido de conversión", "Arah konversi", "Sentido da conversão"), value: "dbm-to-mw", example: "dbm-to-mw", options: [opt("dbm-to-mw", "dBm to mW", "dBm 转 mW", "dBm a mW", "dBm ke mW", "dBm para mW"), opt("mw-to-dbm", "mW to dBm", "mW 转 dBm", "mW a dBm", "mW ke dBm", "mW para dBm")] },
    { id: "powerDbm", modes: "convert", label: L("Optical power", "光功率", "Potencia óptica", "Daya optik", "Potência óptica"), value: "0", example: "0", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "powerMw", modes: "convert", label: L("Optical power", "光功率", "Potencia óptica", "Daya optik", "Potência óptica"), value: "1", example: "1", unit: L("mW", "mW", "mW", "mW", "mW") },
    { id: "ch1Dbm", modes: "convert", label: L("Channel 1 power", "通道 1 功率", "Potencia del canal 1", "Daya kanal 1", "Potência do canal 1"), value: "0", example: "0", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "ch2Dbm", modes: "convert", label: L("Channel 2 power", "通道 2 功率", "Potencia del canal 2", "Daya kanal 2", "Potência do canal 2"), value: "0", example: "0", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "ch3Dbm", modes: "convert", label: L("Channel 3 power", "通道 3 功率", "Potencia del canal 3", "Daya kanal 3", "Potência do canal 3"), value: "", example: "", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "ch4Dbm", modes: "convert", label: L("Channel 4 power", "通道 4 功率", "Potencia del canal 4", "Daya kanal 4", "Potência do canal 4"), value: "", example: "", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "rlSource", modes: "return-loss", select: true, label: L("Return-loss input", "回损输入", "Entrada de pérdida de retorno", "Masukan rugi balik", "Entrada de perda de retorno"), value: "rl", example: "rl", options: [opt("rl", "Return loss", "回波损耗", "Pérdida de retorno", "Rugi balik", "Perda de retorno"), opt("reflectance", "Reflectance", "反射率", "Reflectancia", "Pantulan", "Refletância")] },
    { id: "returnLossDb", modes: "return-loss", label: L("Return loss", "回波损耗", "Pérdida de retorno", "Rugi balik", "Perda de retorno"), value: "50", example: "50", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "reflectancePct", modes: "return-loss", label: L("Reflectance", "反射率", "Reflectancia", "Pantulan", "Refletância"), value: "0.001", example: "0.001", unit: L("%", "%", "%", "%", "%") },
    { id: "connector", modes: "return-loss", select: true, label: L("Connector check", "连接器核对", "Comprobación de conector", "Pemeriksaan konektor", "Checagem do conector"), value: "upc", example: "apc", options: [opt("upc", "UPC ≥ 50 dB", "UPC ≥ 50 dB", "UPC ≥ 50 dB", "UPC ≥ 50 dB", "UPC ≥ 50 dB"), opt("apc", "APC ≥ 60 dB", "APC ≥ 60 dB", "APC ≥ 60 dB", "APC ≥ 60 dB", "APC ≥ 60 dB"), opt("none", "No connector check", "不做连接器核对", "Sin comprobación", "Tanpa pemeriksaan", "Sem checagem")] },
    { id: "txDbm", modes: "attenuator", label: L("TX power", "发射功率", "Potencia TX", "Daya TX", "Potência TX"), value: "3", example: "3", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "linkLossDb", modes: "attenuator", label: L("Link loss", "链路损耗", "Pérdida del enlace", "Rugi tautan", "Perda do enlace"), value: "4", example: "4", unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "rxOverloadDbm", modes: "attenuator", label: L("RX overload", "接收过载点", "Sobrecarga RX", "Beban lebih RX", "Sobrecarga RX"), value: "-3", example: "-3", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "rxSensDbm", modes: "attenuator", label: L("RX sensitivity", "接收灵敏度", "Sensibilidad RX", "Sensitivitas RX", "Sensibilidade RX"), value: "-18", example: "-18", unit: L("dBm", "dBm", "dBm", "dBm", "dBm") }
  ],
  outputs: [
    { id: "dbm", label: L("Power", "功率", "Potencia", "Daya", "Potência"), unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "mw", label: L("Power", "功率", "Potencia", "Daya", "Potência"), unit: L("mW", "mW", "mW", "mW", "mW") },
    { id: "uw", label: L("Power", "功率", "Potencia", "Daya", "Potência"), unit: L("µW", "µW", "µW", "µW", "µW") },
    { id: "sumDbm", label: L("Channel sum", "通道合计", "Suma de canales", "Jumlah kanal", "Soma dos canais"), unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "rl", label: L("Return loss", "回波损耗", "Pérdida de retorno", "Rugi balik", "Perda de retorno"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "reflectancePct", label: L("Reflectance", "反射率", "Reflectancia", "Pantulan", "Refletância"), unit: L("%", "%", "%", "%", "%") },
    { id: "vswr", label: L("VSWR", "驻波比 VSWR", "VSWR", "VSWR", "VSWR"), unit: L("", "", "", "", "") },
    { id: "compliance", label: L("Connector check", "连接器核对", "Comprobación de conector", "Pemeriksaan konektor", "Checagem do conector"), unit: L("", "", "", "", "") },
    { id: "neededAttDb", label: L("Attenuation needed", "所需衰减", "Atenuación necesaria", "Redaman yang dibutuhkan", "Atenuação necessária"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "recommendedAttDb", label: L("Recommended pad", "推荐衰减器", "Pad recomendado", "Pad yang disarankan", "Pad recomendado"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "rxAfterDbm", label: L("RX after pad", "加垫后接收功率", "RX después del pad", "RX setelah pad", "RX depois do pad"), unit: L("dBm", "dBm", "dBm", "dBm", "dBm") },
    { id: "sensMarginDb", label: L("Sensitivity margin", "灵敏度余量", "Margen de sensibilidad", "Margin sensitivitas", "Margem de sensibilidade"), unit: L("dB", "dB", "dB", "dB", "dB") },
    { id: "verdict", label: L("Sanity status", "核对状态", "Estado de revisión", "Status pemeriksaan", "Estado da conferência"), unit: L("", "", "", "", "") }
  ],
  faq: {
    en: [["Can I add two dBm values directly?", "No. Convert each channel to milliwatts, add, then convert the sum back to dBm."], ["Is 50 dB enough for APC?", "No. This page treats UPC as at least 50 dB and APC as at least 60 dB."], ["Why recommend 3 dB when only 2 dB is needed?", "Fixed pads are stocked as 3, 5, 7, 10 and 15 dB. The page picks the smallest pad that covers the needed attenuation."], ["Does this replace a full optical budget?", "No. After the pad and receive level, open the optical power budget or ONU receive-power calculator."]],
    zh: [["两个 dBm 能直接相加吗？", "不能。先把各通道换成毫瓦，相加后再换回 dBm。"], ["50 dB 对 APC 够吗？", "不够。本页把 UPC 按不低于 50 dB、APC 按不低于 60 dB 核对。"], ["只需 2 dB 时为什么推荐 3 dB？", "固定衰减器常备 3、5、7、10、15 dB。页面选取能覆盖所需衰减的最小一档。"], ["这能替代完整光预算吗？", "不能。得到衰减器和接收电平后，请打开光功率预算或 ONU 接收光功率计算器。"]],
    es: [["¿Puedo sumar dos valores en dBm?", "No. Convierta cada canal a milivatios, sume y vuelva a dBm."], ["¿50 dB basta para APC?", "No. Esta página trata UPC como al menos 50 dB y APC como al menos 60 dB."], ["¿Por qué recomendar 3 dB si solo hacen falta 2 dB?", "Los pads fijos se tienen en 3, 5, 7, 10 y 15 dB. La página elige el menor que cubre la atenuación necesaria."], ["¿Esto sustituye un presupuesto óptico completo?", "No. Después del pad y el nivel de recepción, abra el presupuesto óptico o la potencia de recepción de la ONU."]],
    id: [["Bisakah dua nilai dBm dijumlahkan langsung?", "Tidak. Ubah tiap kanal ke miliwatt, jumlahkan, lalu kembalikan ke dBm."], ["Apakah 50 dB cukup untuk APC?", "Tidak. Halaman ini memperlakukan UPC paling sedikit 50 dB dan APC paling sedikit 60 dB."], ["Mengapa menyarankan 3 dB jika hanya perlu 2 dB?", "Pad tetap tersedia sebagai 3, 5, 7, 10, dan 15 dB. Halaman memilih pad terkecil yang menutup redaman yang dibutuhkan."], ["Apakah ini mengganti anggaran optik lengkap?", "Tidak. Setelah pad dan tingkat terima, buka anggaran daya optik atau kalkulator daya terima ONU."]],
    "pt-br": [["Posso somar dois valores em dBm direto?", "Não. Converta cada canal para miliwatts, some e volte para dBm."], ["50 dB basta para APC?", "Não. Esta página trata UPC como pelo menos 50 dB e APC como pelo menos 60 dB."], ["Por que recomendar 3 dB se só faltam 2 dB?", "Pads fixos existem em 3, 5, 7, 10 e 15 dB. A página escolhe o menor que cobre a atenuação necessária."], ["Isto substitui um orçamento óptico completo?", "Não. Depois do pad e do nível de recepção, abra o orçamento óptico ou a potência de recepção da ONU."]]
  },
  errors: {
    en: { "bad-mode": "Choose convert, return loss or attenuator.", "bad-dir": "Choose dBm to mW or mW to dBm.", "power-range": "Optical power must be from -60 dBm to 30 dBm.", "mw-range": "Power in mW must be greater than 0 and at most 1000.", "rl-range": "Return loss must be from 0 dB to 80 dB.", "refl-range": "Reflectance must be greater than 0 and less than 100 percent.", "bad-rl-source": "Choose return loss or reflectance.", "bad-connector": "Choose UPC, APC or no connector check.", "tx-range": "TX power must be from -10 dBm to 20 dBm.", "link-range": "Link loss must be from 0 dB to 40 dB.", "overload-range": "RX overload must be from -20 dBm to 10 dBm.", "sens-range": "RX sensitivity must be from -40 dBm to -5 dBm.", "rx-order": "RX overload must be higher than RX sensitivity." },
    zh: { "bad-mode": "请选择换算、回损或衰减器。", "bad-dir": "请选择 dBm 转 mW 或 mW 转 dBm。", "power-range": "光功率须在 -60 dBm 到 30 dBm。", "mw-range": "毫瓦功率须大于 0 且不超过 1000。", "rl-range": "回损须在 0 dB 到 80 dB。", "refl-range": "反射率须大于 0 且小于 100%。", "bad-rl-source": "请选择回损或反射率。", "bad-connector": "请选择 UPC、APC 或不做连接器核对。", "tx-range": "发射功率须在 -10 dBm 到 20 dBm。", "link-range": "链路损耗须在 0 dB 到 40 dB。", "overload-range": "接收过载须在 -20 dBm 到 10 dBm。", "sens-range": "接收灵敏度须在 -40 dBm 到 -5 dBm。", "rx-order": "接收过载必须高于接收灵敏度。" },
    es: { "bad-mode": "Elija conversión, pérdida de retorno o atenuador.", "bad-dir": "Elija dBm a mW o mW a dBm.", "power-range": "La potencia debe estar entre -60 dBm y 30 dBm.", "mw-range": "La potencia en mW debe ser mayor que 0 y como máximo 1000.", "rl-range": "La pérdida de retorno debe estar entre 0 dB y 80 dB.", "refl-range": "La reflectancia debe ser mayor que 0 y menor que 100 por ciento.", "bad-rl-source": "Elija pérdida de retorno o reflectancia.", "bad-connector": "Elija UPC, APC o ninguna comprobación.", "tx-range": "La potencia TX debe estar entre -10 dBm y 20 dBm.", "link-range": "La pérdida debe estar entre 0 dB y 40 dB.", "overload-range": "La sobrecarga RX debe estar entre -20 dBm y 10 dBm.", "sens-range": "La sensibilidad RX debe estar entre -40 dBm y -5 dBm.", "rx-order": "La sobrecarga RX debe ser mayor que la sensibilidad." },
    id: { "bad-mode": "Pilih konversi, rugi balik, atau atenuator.", "bad-dir": "Pilih dBm ke mW atau mW ke dBm.", "power-range": "Daya optik harus dari -60 dBm sampai 30 dBm.", "mw-range": "Daya dalam mW harus lebih dari 0 dan paling banyak 1000.", "rl-range": "Rugi balik harus dari 0 dB sampai 80 dB.", "refl-range": "Pantulan harus lebih dari 0 dan kurang dari 100 persen.", "bad-rl-source": "Pilih rugi balik atau pantulan.", "bad-connector": "Pilih UPC, APC, atau tanpa pemeriksaan konektor.", "tx-range": "Daya TX harus dari -10 dBm sampai 20 dBm.", "link-range": "Rugi tautan harus dari 0 dB sampai 40 dB.", "overload-range": "Beban lebih RX harus dari -20 dBm sampai 10 dBm.", "sens-range": "Sensitivitas RX harus dari -40 dBm sampai -5 dBm.", "rx-order": "Beban lebih RX harus lebih tinggi dari sensitivitas RX." },
    "pt-br": { "bad-mode": "Escolha conversão, perda de retorno ou atenuador.", "bad-dir": "Escolha dBm para mW ou mW para dBm.", "power-range": "A potência deve ficar entre -60 dBm e 30 dBm.", "mw-range": "A potência em mW deve ser maior que 0 e no máximo 1000.", "rl-range": "A perda de retorno deve ficar entre 0 dB e 80 dB.", "refl-range": "A refletância deve ser maior que 0 e menor que 100 por cento.", "bad-rl-source": "Escolha perda de retorno ou refletância.", "bad-connector": "Escolha UPC, APC ou nenhuma checagem.", "tx-range": "A potência TX deve ficar entre -10 dBm e 20 dBm.", "link-range": "A perda deve ficar entre 0 dB e 40 dB.", "overload-range": "A sobrecarga RX deve ficar entre -20 dBm e 10 dBm.", "sens-range": "A sensibilidade RX deve ficar entre -40 dBm e -5 dBm.", "rx-order": "A sobrecarga RX deve ser maior que a sensibilidade." }
  },
  sources: [
    "https://www.itu.int/rec/T-REC-G.957/",
    "https://www.itu.int/rec/T-REC-G.671/",
    "https://www.thefoa.org/tech/ref/basic/test.html"
  ],
  flowName: L("Convert optical power, then the link budget", "先换算光功率，再核链路预算", "Convierta la potencia óptica y después el presupuesto", "Ubah daya optik, lalu anggaran tautan", "Converta a potência óptica e depois o orçamento"),
  flowDesc: L("Read dBm, return loss or a pad, then check the fiber budget.", "先看 dBm、回损或衰减器，再核光纤预算。", "Lea dBm, pérdida de retorno o un pad, y revise el presupuesto de fibra.", "Baca dBm, rugi balik, atau pad, lalu periksa anggaran serat.", "Leia dBm, perda de retorno ou um pad e confira o orçamento da fibra."),
  stepAction: L("Convert power, check return loss or size a pad", "换算功率、核对回损或估算衰减器", "Convierta potencia, revise RL o dimensione un pad", "Ubah daya, periksa rugi balik, atau ukur pad", "Converta potência, confira RL ou dimensione um pad"),
  partnerAction: L("Check remaining optical budget on the link", "核对链路上的剩余光预算", "Revise el presupuesto óptico restante", "Periksa sisa anggaran optik pada tautan", "Confira o orçamento óptico restante no enlace"),
  status: STATUS,
  breakdown: L("Calculation breakdown", "计算明细", "Desglose del cálculo", "Rincian perhitungan", "Detalhamento do cálculo"),
  cross: [
    { id: "optical-power-budget", label: L("Open the optical power budget calculator", "打开光功率预算计算器", "Abrir la calculadora de presupuesto de potencia óptica", "Buka kalkulator anggaran daya optik", "Abrir a calculadora de orçamento de potência óptica") },
    { id: "onu-rx-power", label: L("Open the ONU receive-power calculator", "打开 ONU 接收光功率计算器", "Abrir la calculadora de potencia de recepción de la ONU", "Buka kalkulator daya terima ONU", "Abrir a calculadora de potência de recepção da ONU") }
  ]
};
