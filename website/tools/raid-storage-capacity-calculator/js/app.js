(function () {
  "use strict";

  var engine = window.NELRaidCapacity;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var lastReverse = null;

  var COPY = {
    en: {
      units: { tb: "TB", gb: "GB", tib: "TiB" },
      pair: "{tb}\u00a0TB · {tib}\u00a0TiB",
      pct: "{n}%",
      hours: "{n} h",
      dash: "—",
      risk: { low: "Low", moderate: "Moderate", high: "High", critical: "Critical" },
      errors: {
        level: "Choose a supported RAID level.",
        drives: "The drive count is below the minimum for this RAID level.",
        even: "RAID 10 needs an even number of active drives, at least 4.",
        "span-count": "RAID 50 and RAID 60 need at least two spans.",
        "span-div": "Active drives must divide evenly across the spans.",
        "span-min": "Each RAID 50 span needs at least 3 drives. Each RAID 60 span needs at least 4.",
        capacity: "Enter a drive capacity greater than zero.",
        filesystem: "Enter a filesystem reserve from 0% up to, but not including, 80%.",
        spares: "Hot spares must be a whole number from 0 to 64.",
        number: "Enter finite camera, bitrate, retention and duty-cycle values.",
        range: "Cameras and retention must be at least 1. Duty cycle must be from just above 0 to 24 hours.",
        "mirror-size": "RAID 1 keeps one drive of usable data. Choose a larger disk or another RAID level."
      },
      fault: {
        none: "No member failure is survivable. Any failed drive loses the stripe.",
        parity: "Guaranteed tolerance: {g} failed drive(s) anywhere in the array.",
        mirror: "Guaranteed tolerance: {g} failed drive(s). Usable data remains while one mirror copy is online.",
        pair: "Guaranteed tolerance: {g} failed drive. Up to {c} if each mirror pair loses only one member.",
        span5: "Guaranteed tolerance: {g} failed drive. Up to {c} if each RAID 5 span loses only one member.",
        span6: "Guaranteed tolerance: {g} failed drives. Up to {c} if each RAID 6 span loses only two members."
      },
      spare: " {h} dedicated hot spare(s) are outside the active array. They shorten the unprotected window after a failure. They do not add parity.",
      rebuildNone: "RAID 0 has no rebuild. Replace the set and restore from backup.",
      rebuild: "Planning rebuild time is about {hours} h at a {mbps} MB/s class rate for one member.",
      ure: "Unrecoverable-read probability during that rebuild is about {pct} (URE class 1 in 10^{exp} bits).",
      recommend: "This SATA HDD size in RAID 5 or RAID 50 can lose the array to one unrecoverable read during rebuild. Prefer RAID 6, RAID 10, or RAID 60.",
      ureNote: "URE rates here are specification classes: about 10^-14 for SATA HDDs and 10^-15 for enterprise SAS HDDs. SSDs are modeled much lower. Confirm the drive datasheet.",
      colLevel: "RAID level",
      colState: "Layout",
      colUsable: "Net usable",
      colEff: "Efficiency",
      colFault: "Guaranteed failures",
      colRisk: "Rebuild risk",
      colDrives: "Active + total",
      colHead: "Headroom",
      valid: "Valid",
      invalid: "Not valid",
      headroom: "{n}% free after the required video"
    },
    zh: {
      units: { tb: "TB", gb: "GB", tib: "TiB" },
      pair: "{tb}\u00a0TB · {tib}\u00a0TiB",
      pct: "{n}%",
      hours: "{n} 小时",
      dash: "—",
      risk: { low: "低", moderate: "中等", high: "高", critical: "严重" },
      errors: {
        level: "请选择支持的 RAID 级别。",
        drives: "当前 RAID 级别的活动盘数量不足。",
        even: "RAID 10 需要至少 4 块、且为偶数的活动盘。",
        "span-count": "RAID 50 和 RAID 60 至少需要两个子组。",
        "span-div": "活动盘数量必须能被子组数整除。",
        "span-min": "每个 RAID 50 子组至少 3 块盘，每个 RAID 60 子组至少 4 块盘。",
        capacity: "请输入大于 0 的单盘容量。",
        filesystem: "文件系统预留应在 0% 到 80% 之间，且不能等于 80%。",
        spares: "热备盘必须是 0 到 64 的整数。",
        number: "请输入有效的摄像机数量、码率、保留天数和每天录像小时。",
        range: "摄像机和保留天数至少为 1，每天录像小时须大于 0 且不超过 24。",
        "mirror-size": "RAID 1 的可用容量只有一块盘。请加大单盘容量或改用其他级别。"
      },
      fault: {
        none: "不能容忍任何成员盘故障，任意一块盘失效都会丢失条带。",
        parity: "保证容忍整组内任意 {g} 块盘故障。",
        mirror: "保证容忍 {g} 块盘故障。只要还有一份镜像在线，数据就还在。",
        pair: "保证容忍 {g} 块盘故障。若每个镜像对只损失一块，最多可到 {c} 块。",
        span5: "保证容忍 {g} 块盘故障。若每个 RAID 5 子组只损失一块，最多可到 {c} 块。",
        span6: "保证容忍 {g} 块盘故障。若每个 RAID 6 子组只损失两块，最多可到 {c} 块。"
      },
      spare: " {h} 块专用热备不计入活动阵列。它们缩短故障后的无保护时间，但不增加校验。",
      rebuildNone: "RAID 0 没有重建。需要更换整组并从备份恢复。",
      rebuild: "按单盘 {mbps} MB/s 这一档规划，重建时间约为 {hours} 小时。",
      ure: "该次重建期间不可恢复读错误的概率约为 {pct}（URE 等级为每 10^{exp} 比特 1 次）。",
      recommend: "这种大容量 SATA 机械盘放在 RAID 5 或 RAID 50 中，重建时一次不可恢复读错误就可能丢掉整组。更适合 RAID 6、RAID 10 或 RAID 60。",
      ureNote: "这里的 URE 是规格等级：SATA 机械盘约 10^-14，企业级 SAS 机械盘约 10^-15，SSD 按更低等级估算。以磁盘规格书为准。",
      colLevel: "RAID 级别",
      colState: "布局",
      colUsable: "净可用",
      colEff: "效率",
      colFault: "保证可失效盘数",
      colRisk: "重建风险",
      colDrives: "活动盘 + 总盘数",
      colHead: "余量",
      valid: "成立",
      invalid: "不成立",
      headroom: "满足录像需求后还剩 {n}%"
    },
    es: {
      units: { tb: "TB", gb: "GB", tib: "TiB" },
      pair: "{tb}\u00a0TB · {tib}\u00a0TiB",
      pct: "{n}%",
      hours: "{n} h",
      dash: "—",
      risk: { low: "Bajo", moderate: "Moderado", high: "Alto", critical: "Crítico" },
      errors: {
        level: "Elija un nivel RAID admitido.",
        drives: "El número de discos activos no alcanza el mínimo de este nivel.",
        even: "RAID 10 necesita un número par de discos activos, como mínimo 4.",
        "span-count": "RAID 50 y RAID 60 necesitan al menos dos grupos.",
        "span-div": "Los discos activos deben repartirse en partes iguales entre los grupos.",
        "span-min": "Cada grupo RAID 50 necesita al menos 3 discos. Cada grupo RAID 60 necesita al menos 4.",
        capacity: "Indique una capacidad de disco mayor que cero.",
        filesystem: "La reserva del sistema de archivos debe estar entre 0% y menos de 80%.",
        spares: "Los discos de repuesto deben ser un entero de 0 a 64.",
        number: "Indique valores finitos de cámaras, tasa, retención y ciclo diario.",
        range: "Cámaras y retención deben ser al menos 1. El ciclo diario va de más de 0 a 24 horas.",
        "mirror-size": "RAID 1 conserva la capacidad de un solo disco. Use un disco mayor u otro nivel."
      },
      fault: {
        none: "Ningún fallo de miembro es tolerable. Un disco caído pierde el stripe.",
        parity: "Tolerancia garantizada: {g} disco(s) en cualquier lugar del conjunto.",
        mirror: "Tolerancia garantizada: {g} disco(s). Los datos siguen mientras quede una copia en línea.",
        pair: "Tolerancia garantizada: {g} disco. Hasta {c} si cada pareja pierde solo un miembro.",
        span5: "Tolerancia garantizada: {g} disco. Hasta {c} si cada grupo RAID 5 pierde solo un miembro.",
        span6: "Tolerancia garantizada: {g} discos. Hasta {c} si cada grupo RAID 6 pierde solo dos miembros."
      },
      spare: " {h} repuesto(s) dedicado(s) quedan fuera del conjunto activo. Acortan la ventana sin protección y no suman paridad.",
      rebuildNone: "RAID 0 no se reconstruye. Hay que reponer el conjunto y restaurar la copia.",
      rebuild: "El tiempo de reconstrucción de planificación es de unos {hours} h a {mbps} MB/s por miembro.",
      ure: "La probabilidad de un error de lectura irrecuperable en esa reconstrucción es de cerca de {pct} (clase URE 1 entre 10^{exp} bits).",
      recommend: "Un HDD SATA de esta capacidad en RAID 5 o RAID 50 puede perder el conjunto por un solo error de lectura durante la reconstrucción. Conviene RAID 6, RAID 10 o RAID 60.",
      ureNote: "Las tasas URE son clases de especificación: cerca de 10^-14 en HDD SATA y 10^-15 en HDD SAS empresariales. Los SSD se modelan mucho más bajos. Confirme la hoja del disco.",
      colLevel: "Nivel RAID",
      colState: "Disposición",
      colUsable: "Útil neto",
      colEff: "Eficiencia",
      colFault: "Fallos garantizados",
      colRisk: "Riesgo de reconstrucción",
      colDrives: "Activos + total",
      colHead: "Margen",
      valid: "Válido",
      invalid: "No válido",
      headroom: "{n}% libre después del vídeo requerido"
    },
    id: {
      units: { tb: "TB", gb: "GB", tib: "TiB" },
      pair: "{tb}\u00a0TB · {tib}\u00a0TiB",
      pct: "{n}%",
      hours: "{n} jam",
      dash: "—",
      risk: { low: "Rendah", moderate: "Sedang", high: "Tinggi", critical: "Kritis" },
      errors: {
        level: "Pilih level RAID yang didukung.",
        drives: "Jumlah drive aktif di bawah minimum level ini.",
        even: "RAID 10 membutuhkan jumlah drive aktif genap, sedikitnya 4.",
        "span-count": "RAID 50 dan RAID 60 membutuhkan sedikitnya dua span.",
        "span-div": "Drive aktif harus terbagi rata ke setiap span.",
        "span-min": "Setiap span RAID 50 minimal 3 drive. Setiap span RAID 60 minimal 4 drive.",
        capacity: "Masukkan kapasitas drive yang lebih besar dari nol.",
        filesystem: "Cadangan sistem berkas harus dari 0% sampai di bawah 80%.",
        spares: "Hot spare harus bilangan bulat dari 0 sampai 64.",
        number: "Masukkan jumlah kamera, bitrate, retensi, dan jam rekam yang valid.",
        range: "Kamera dan retensi minimal 1. Jam rekam harian harus lebih dari 0 dan tidak melebihi 24.",
        "mirror-size": "RAID 1 hanya menyisakan kapasitas satu drive. Gunakan disk lebih besar atau level lain."
      },
      fault: {
        none: "Tidak ada kegagalan anggota yang dapat ditoleransi. Satu drive gagal berarti stripe hilang.",
        parity: "Toleransi terjamin: {g} drive gagal di mana saja dalam array.",
        mirror: "Toleransi terjamin: {g} drive gagal. Data tetap ada selama satu salinan mirror masih online.",
        pair: "Toleransi terjamin: {g} drive. Sampai {c} jika setiap pasangan mirror hanya kehilangan satu anggota.",
        span5: "Toleransi terjamin: {g} drive. Sampai {c} jika setiap span RAID 5 hanya kehilangan satu anggota.",
        span6: "Toleransi terjamin: {g} drive. Sampai {c} jika setiap span RAID 6 hanya kehilangan dua anggota."
      },
      spare: " {h} hot spare khusus berada di luar array aktif. Mereka memperpendek jendela tanpa proteksi dan tidak menambah paritas.",
      rebuildNone: "RAID 0 tidak membangun ulang. Ganti set dan pulihkan dari cadangan.",
      rebuild: "Perkiraan waktu rebuild sekitar {hours} jam pada laju kelas {mbps} MB/s untuk satu anggota.",
      ure: "Peluang kesalahan baca yang tidak dapat dipulihkan selama rebuild itu sekitar {pct} (kelas URE 1 dalam 10^{exp} bit).",
      recommend: "HDD SATA sebesar ini pada RAID 5 atau RAID 50 dapat kehilangan array karena satu kesalahan baca saat rebuild. Lebih sesuai memakai RAID 6, RAID 10, atau RAID 60.",
      ureNote: "Angka URE di sini adalah kelas spesifikasi: sekitar 10^-14 untuk HDD SATA dan 10^-15 untuk HDD SAS perusahaan. SSD dimodelkan jauh lebih rendah. Cocokkan dengan lembar data drive.",
      colLevel: "Level RAID",
      colState: "Tata letak",
      colUsable: "Bersih terpakai",
      colEff: "Efisiensi",
      colFault: "Kegagalan terjamin",
      colRisk: "Risiko rebuild",
      colDrives: "Aktif + total",
      colHead: "Cadangan sisa",
      valid: "Valid",
      invalid: "Tidak valid",
      headroom: "{n}% masih kosong setelah video yang dibutuhkan"
    },
    "pt-BR": {
      units: { tb: "TB", gb: "GB", tib: "TiB" },
      pair: "{tb}\u00a0TB · {tib}\u00a0TiB",
      pct: "{n}%",
      hours: "{n} h",
      dash: "—",
      risk: { low: "Baixo", moderate: "Moderado", high: "Alto", critical: "Crítico" },
      errors: {
        level: "Escolha um nível de RAID suportado.",
        drives: "A quantidade de discos ativos está abaixo do mínimo deste nível.",
        even: "RAID 10 precisa de um número par de discos ativos, no mínimo 4.",
        "span-count": "RAID 50 e RAID 60 precisam de pelo menos dois grupos.",
        "span-div": "Os discos ativos devem se dividir igualmente entre os grupos.",
        "span-min": "Cada grupo RAID 50 precisa de pelo menos 3 discos. Cada grupo RAID 60 precisa de pelo menos 4.",
        capacity: "Informe uma capacidade de disco maior que zero.",
        filesystem: "A reserva do sistema de arquivos deve ficar entre 0% e menos de 80%.",
        spares: "Os hot spares devem ser um inteiro de 0 a 64.",
        number: "Informe valores finitos de câmeras, taxa, retenção e ciclo diário.",
        range: "Câmeras e retenção devem ser pelo menos 1. O ciclo diário vai de pouco acima de 0 até 24 horas.",
        "mirror-size": "RAID 1 guarda a capacidade de um único disco. Use um disco maior ou outro nível."
      },
      fault: {
        none: "Nenhuma falha de membro é tolerável. Um disco perdido derruba o stripe.",
        parity: "Tolerância garantida: {g} disco(s) em qualquer ponto do conjunto.",
        mirror: "Tolerância garantida: {g} disco(s). Os dados permanecem enquanto uma cópia espelhada estiver online.",
        pair: "Tolerância garantida: {g} disco. Até {c} se cada par espelhado perder apenas um membro.",
        span5: "Tolerância garantida: {g} disco. Até {c} se cada grupo RAID 5 perder apenas um membro.",
        span6: "Tolerância garantida: {g} discos. Até {c} se cada grupo RAID 6 perder apenas dois membros."
      },
      spare: " {h} hot spare(s) dedicado(s) ficam fora do conjunto ativo. Eles encurtam a janela sem proteção e não entram na paridade.",
      rebuildNone: "RAID 0 não reconstrói. Substitua o conjunto e restaure o backup.",
      rebuild: "O tempo de reconstrução de planejamento fica em cerca de {hours} h a {mbps} MB/s por membro.",
      ure: "A probabilidade de erro de leitura irrecuperável nessa reconstrução fica em cerca de {pct} (classe URE de 1 em 10^{exp} bits).",
      recommend: "Um HDD SATA deste tamanho em RAID 5 ou RAID 50 pode perder o conjunto por um único erro de leitura na reconstrução. Prefira RAID 6, RAID 10 ou RAID 60.",
      ureNote: "As taxas de URE são classes de especificação: cerca de 10^-14 em HDD SATA e 10^-15 em HDD SAS empresarial. SSDs entram bem mais baixos. Confirme a folha do disco.",
      colLevel: "Nível RAID",
      colState: "Arranjo",
      colUsable: "Líquido útil",
      colEff: "Eficiência",
      colFault: "Falhas garantidas",
      colRisk: "Risco de reconstrução",
      colDrives: "Ativos + total",
      colHead: "Folga",
      valid: "Válido",
      invalid: "Inválido",
      headroom: "{n}% livres depois do vídeo exigido"
    }
  };

  var copy = COPY[locale] || COPY.en;

  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] == null ? "" : String(values[key]);
    });
  }

  function pair(bytes) {
    return fill(copy.pair, {
      tb: (bytes / engine.TB).toFixed(2),
      tib: (bytes / engine.TIB).toFixed(4)
    });
  }

  function pct(fraction) {
    return fill(copy.pct, { n: (fraction * 100).toFixed(1) });
  }

  function text(id, value) {
    var node = $(id);
    if (node) node.textContent = value;
  }

  function clearMetrics() {
    ["rawCapacity", "usableBefore", "usableAfter", "parityOverhead", "hotSpareCapacity", "fsOverhead", "efficiency", "faultTolerance", "rebuildTime", "requiredStorage", "recommendedActive", "recommendedTotal", "headroom"].forEach(function (id) {
      text(id, copy.dash);
    });
    text("statusBadge", copy.dash);
    $("statusBadge").className = "status-badge";
    $("capacityBar").innerHTML = "";
    $("levelBody").replaceChildren();
  }

  function read() {
    return {
      calcMode: $("calcMode").value,
      raidLevel: $("raidLevel").value,
      driveCount: $("driveCount").value,
      hotSpares: $("hotSpares").value,
      driveCapacity: $("driveCapacity").value,
      capacityUnit: $("capacityUnit").value,
      driveType: $("driveType").value,
      fsPreset: $("fsPreset").value,
      fsCustom: $("fsCustom").value,
      zfsHeadroom: $("zfsHeadroom").checked,
      spanCount: $("spanCount").value,
      cameraCount: $("cameraCount").value,
      bitrateMbps: $("bitrateMbps").value,
      retentionDays: $("retentionDays").value,
      dutyHours: $("dutyHours").value
    };
  }

  function syncChrome(input) {
    var reverse = input.calcMode === "reverse";
    $("forwardFields").hidden = reverse;
    $("reverseFields").hidden = !reverse;
    $("reverseMetrics").hidden = !reverse;
    document.querySelectorAll(".mode-tab").forEach(function (button) {
      var on = button.getAttribute("data-mode") === input.calcMode;
      button.classList.toggle("active", on);
      button.setAttribute("aria-selected", on ? "true" : "false");
    });
    var spanned = input.raidLevel === "raid50" || input.raidLevel === "raid60";
    $("spanField").hidden = !spanned;
    $("customField").hidden = input.fsPreset !== "custom";
    $("capacitySuffix").textContent = copy.units[input.capacityUnit] || "TB";
    document.querySelectorAll(".raid-fields").forEach(balance);
  }

  function balance(grid) {
    var fields = Array.prototype.filter.call(grid.children, function (node) {
      return node.classList && node.classList.contains("field") && !node.hidden;
    });
    fields.forEach(function (field) { field.classList.remove("span-2"); });
    if (fields.length % 2 === 1) fields[fields.length - 1].classList.add("span-2");
  }

  function faultText(result) {
    var plan = result.plan;
    var sentence = fill(copy.fault[plan.kind] || copy.fault.none, {
      g: plan.guaranteed,
      c: plan.conditional
    });
    if (result.hotSpares > 0) sentence += fill(copy.spare, { h: result.hotSpares });
    return sentence;
  }

  function riskText(result) {
    var risk = result.risk;
    var parts = [];
    if (risk.rebuildHours == null) parts.push(copy.rebuildNone);
    else {
      var spec = engine.DRIVES[read().driveType];
      parts.push(fill(copy.rebuild, {
        hours: risk.rebuildHours.toFixed(1),
        mbps: spec ? spec.mbps : ""
      }));
      var exp = spec && spec.ure >= 1e17 ? "17" : spec && spec.ure >= 1e15 ? "15" : "14";
      parts.push(fill(copy.ure, { pct: pct(Math.min(1, risk.ure)), exp: exp }));
    }
    if (risk.recommend) parts.push(copy.recommend);
    parts.push(copy.ureNote);
    return parts.join(" ");
  }

  function paintBar(result) {
    var raw = result.raw || 1;
    var parts = [
      ["usable", result.usableAfter],
      ["parity", result.parity],
      ["spare", result.hotSpare],
      ["fs", result.fsReserve]
    ];
    $("capacityBar").replaceChildren();
    parts.forEach(function (part) {
      if (!(part[1] > 0)) return;
      var segment = document.createElement("span");
      segment.className = "bar-seg " + part[0];
      segment.style.width = Math.max(0, part[1] / raw * 100) + "%";
      segment.title = pair(part[1]);
      $("capacityBar").appendChild(segment);
    });
  }

  function paintTable(result) {
    var reverse = result.mode === "reverse";
    var head = $("levelHead");
    head.replaceChildren();
    var titles = reverse
      ? [copy.colLevel, copy.colDrives, copy.colUsable, copy.colHead, copy.colFault, copy.colRisk]
      : [copy.colLevel, copy.colState, copy.colUsable, copy.colEff, copy.colFault, copy.colRisk];
    titles.forEach(function (title) {
      var cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = title;
      head.appendChild(cell);
    });
    var body = $("levelBody");
    body.replaceChildren();
    result.compare.forEach(function (row) {
      var tr = document.createElement("tr");
      function cell(value) {
        var td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      }
      cell(row.level.toUpperCase().replace("RAID", "RAID "));
      if (!row.ok) {
        cell(copy.invalid);
        cell(copy.dash);
        cell(copy.errors[row.error] || copy.invalid);
        cell(copy.dash);
        cell(copy.dash);
      } else if (reverse) {
        cell(row.drives + " + " + row.total);
        cell(pair(row.usableAfter));
        cell(fill(copy.headroom, { n: (row.headroom * 100).toFixed(1) }));
        cell(String(row.guaranteed));
        cell(copy.risk[row.risk] || row.risk);
      } else {
        cell(copy.valid);
        cell(pair(row.usableAfter));
        cell(pct(row.efficiency));
        cell(String(row.guaranteed));
        cell(copy.risk[row.risk] || row.risk);
      }
      body.appendChild(tr);
    });
  }

  function render() {
    var input = read();
    syncChrome(input);
    var result = engine.calculate(input);
    lastOk = !!result.ok;
    lastReverse = result.mode === "reverse" && result.ok ? result : null;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      clearMetrics();
      text("riskNote", "");
      return;
    }
    text("rawCapacity", pair(result.raw));
    text("usableBefore", pair(result.usable));
    text("usableAfter", pair(result.usableAfter));
    text("parityOverhead", pair(result.parity));
    text("hotSpareCapacity", pair(result.hotSpare));
    text("fsOverhead", pair(result.fsReserve));
    text("efficiency", pct(result.efficiency));
    text("faultTolerance", faultText(result));
    text("rebuildTime", result.risk.rebuildHours == null ? copy.dash : fill(copy.hours, { n: result.risk.rebuildHours.toFixed(1) }));
    text("statusBadge", copy.risk[result.risk.level] || result.risk.level);
    $("statusBadge").className = "status-badge risk-" + result.risk.level;
    text("requiredStorage", result.required != null ? pair(result.required) : copy.dash);
    text("recommendedActive", result.recommendedActive != null ? String(result.recommendedActive) : copy.dash);
    text("recommendedTotal", result.totalDrives != null && result.mode === "reverse" ? String(result.totalDrives) : copy.dash);
    text("headroom", result.headroom != null ? pct(result.headroom) : copy.dash);
    text("riskNote", riskText(result));
    paintBar(result);
    paintTable(result);
  }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    Object.keys(preset).forEach(function (key) {
      var control = $(key);
      if (!control || key === "zfsHeadroom") return;
      control.value = String(preset[key]);
    });
    $("zfsHeadroom").checked = !!preset.zfsHeadroom;
    render();
  }

  window.NELToolInputController = {
    calculate: render,
    managesValidation: true,
    isValid: function () { return lastOk; },
    invalidate: function () { lastOk = false; }
  };

  document.querySelectorAll(".mode-tab").forEach(function (button) {
    button.addEventListener("click", function () {
      $("calcMode").value = button.getAttribute("data-mode");
      render();
    });
  });
  document.querySelectorAll("[data-preset]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyPreset(button.getAttribute("data-preset"));
    });
  });
  ["calcMode", "raidLevel", "driveCount", "hotSpares", "driveCapacity", "capacityUnit", "driveType", "fsPreset", "fsCustom", "zfsHeadroom", "spanCount", "cameraCount", "bitrateMbps", "retentionDays", "dutyHours"].forEach(function (id) {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });
  $("loadForward").addEventListener("click", function () {
    if (!lastReverse) {
      render();
      return;
    }
    $("driveCount").value = String(lastReverse.recommendedActive);
    $("calcMode").value = "forward";
    render();
    $("driveCount").focus();
  });
  $("compareRaid").addEventListener("click", function () {
    render();
    var table = $("levelTable");
    if (table) table.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  var reset = $("resetBtn");
  if (reset) reset.addEventListener("click", function () { applyPreset("smb"); });
  render();
})();
