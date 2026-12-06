(function () {
  "use strict";

  var engine = window.NELServerHardware;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;

  var COPY = {
    en: {
      dash: "—",
      formula: "CPU {sockets} × {tdp} W. RAM {modules} × {mod}. Bandwidth {rate} MT/s × {width}-bit × {channels} / 8. RAID usable capacity uses the RAID calculator. Power adds the allowances below.",
      pairGb: "<span class=\"unit-pair\">{gb}\u00a0GB</span> · <span class=\"unit-pair\">{gib}\u00a0GiB</span>",
      pairTb: "<span class=\"unit-pair\">{tb}\u00a0TB</span> · <span class=\"unit-pair\">{tib}\u00a0TiB</span>",
      pairRate: "<span class=\"unit-pair\">{gb}\u00a0GB/s</span> · <span class=\"unit-pair\">{gib}\u00a0GiB/s</span>",
      watts: "{n}\u00a0W",
      assumption: "Estimate, not a measurement. CPU uses the TDP you enter ({cpu}\u00a0W). Memory allowance is {mod}\u00a0W per module. Each drive is {drive}\u00a0W{driveSource}. Board, BMC and NIC baseline is {board}\u00a0W. A PSU warning appears when this sum is above 80% of the rated wattage.",
      driveTable: " from the RAID drive class",
      driveTyped: " typed in",
      none: "None",
      notEntered: "Not entered",
      drives: "{n} drive",
      drivesPlural: "{n} drives",
      psuLine: "{load}\u00a0W of {psu}\u00a0W ({pct}%)",
      vmFit: "Fits",
      vmShort: "Short {gap}",
      vmOff: "Not planned",
      clear: "No planning warnings",
      risk: { low: "Low", moderate: "Moderate", high: "High", critical: "Critical" },
      flags: {
        slots: "More memory modules than DIMM slots.",
        channels: "Module count does not divide evenly across the selected channels.",
        vm: "VM count times RAM per VM is larger than usable RAM. This is a fit check, not overcommit or Kubernetes planning.",
        raid: "This drive count does not meet the minimum for the selected RAID level.",
        raid0: "RAID 0 has no drive fault tolerance.",
        rebuild: "The RAID calculator marks rebuild risk as high or critical for this drive class and level.",
        "psu-tight": "Estimated load is above 80% of the PSU rating.",
        "psu-over": "Estimated load is at or above the PSU rating."
      },
      legend: { usable: "Usable after reserve", parity: "Parity or mirror", spare: "Hot spare", fs: "Filesystem reserve" },
      errors: {
        sockets: "Socket count must be a whole number from 1 to 8.",
        cores: "Core count must be blank or a whole number from 1 to 1024. It is a label only.",
        tdp: "Enter a CPU TDP greater than 0 W. The example list only fills this field.",
        modules: "Module count must be a whole number from 1 to 64.",
        capacity: "Enter a module capacity greater than zero.",
        unit: "Choose a RAM unit.",
        slots: "DIMM slot count must be a whole number from 1 to 64.",
        channels: "Choose 1, 2, 4, 8 or 12 channels.",
        rate: "Transfer rate must be from 1 to 20000 MT/s.",
        width: "Choose a 32-bit or 64-bit bus.",
        reserved: "Reserved RAM must be zero or greater, and not larger than installed RAM.",
        vm: "VM count must be a whole number from 0 to 10000, and RAM per VM must be greater than zero when the count is not zero.",
        drives: "Active drive count must be a whole number from 1 to 512.",
        spares: "Hot spares must be a whole number from 0 to 64.",
        "drive-unit": "Choose a drive capacity unit.",
        "drive-capacity": "Enter a drive capacity greater than zero.",
        "module-watts": "Watts per memory module must be from 0 to 50.",
        "drive-watts": "Leave watts per drive blank to use the RAID class table, or enter 0 to 100.",
        "board-watts": "Board, BMC and NIC watts must be from 0 to 2000.",
        psu: "Leave PSU wattage blank, or enter a rating greater than zero.",
        filesystem: "Check the filesystem reserve.",
        "raid-engine": "The RAID calculator could not be loaded."
      }
    },
    zh: {
      dash: "—",
      formula: "CPU {sockets} × {tdp} W。内存 {modules} × {mod}。带宽 {rate} MT/s × {width} 位 × {channels} / 8。RAID 可用容量沿用 RAID 计算器。电力把下面的余量加进去。",
      pairGb: "<span class=\"unit-pair\">{gb}\u00a0GB</span> · <span class=\"unit-pair\">{gib}\u00a0GiB</span>",
      pairTb: "<span class=\"unit-pair\">{tb}\u00a0TB</span> · <span class=\"unit-pair\">{tib}\u00a0TiB</span>",
      pairRate: "<span class=\"unit-pair\">{gb}\u00a0GB/s</span> · <span class=\"unit-pair\">{gib}\u00a0GiB/s</span>",
      watts: "{n}\u00a0W",
      assumption: "这是估算，不是实测。CPU 用你填写的 TDP（{cpu}\u00a0W）。内存按每条 {mod}\u00a0W。每块硬盘 {drive}\u00a0W{driveSource}。主板、BMC 和网卡基线 {board}\u00a0W。合计超过电源额定值的 80% 时给出提示。",
      driveTable: "，取自 RAID 硬盘类别",
      driveTyped: "，为手填值",
      none: "无",
      notEntered: "未填写",
      drives: "{n} 块",
      drivesPlural: "{n} 块",
      psuLine: "{load}\u00a0W / {psu}\u00a0W（{pct}%）",
      vmFit: "放得下",
      vmShort: "还差 {gap}",
      vmOff: "未规划",
      clear: "没有规划提示",
      risk: { low: "低", moderate: "中等", high: "高", critical: "严重" },
      flags: {
        slots: "内存条数量多于 DIMM 插槽。",
        channels: "内存条数量不能被通道数整除。",
        vm: "虚拟机数量乘以每台内存，大于可用内存。这只判断放不放得下，不是超分，也不是 Kubernetes 规划。",
        raid: "硬盘数量达不到所选 RAID 级别的最低要求。",
        raid0: "RAID 0 不能容忍任何一块硬盘故障。",
        rebuild: "按 RAID 计算器的规则，这种盘和这种级别的重建风险为高或严重。",
        "psu-tight": "估算负载超过电源额定值的 80%。",
        "psu-over": "估算负载达到或超过电源额定值。"
      },
      legend: { usable: "预留后可用", parity: "校验或镜像", spare: "热备", fs: "文件系统预留" },
      errors: {
        sockets: "插槽数必须是 1 到 8 的整数。",
        cores: "核心数留空，或填 1 到 1024 的整数。它只作标注。",
        tdp: "请填写大于 0 W 的 CPU TDP。示例列表只是把瓦数填进这个框。",
        modules: "内存条数量必须是 1 到 64 的整数。",
        capacity: "请填写大于 0 的单条容量。",
        unit: "请选择内存单位。",
        slots: "DIMM 插槽数必须是 1 到 64 的整数。",
        channels: "请选择 1、2、4、8 或 12 通道。",
        rate: "传输速率必须在 1 到 20000 MT/s 之间。",
        width: "请选择 32 位或 64 位总线。",
        reserved: "预留内存必须大于或等于 0，并且不能大于已装内存。",
        vm: "虚拟机数量必须是 0 到 10000 的整数；数量不为 0 时，每台内存必须大于 0。",
        drives: "数据盘数量必须是 1 到 512 的整数。",
        spares: "热备盘必须是 0 到 64 的整数。",
        "drive-unit": "请选择硬盘容量单位。",
        "drive-capacity": "请填写大于 0 的单盘容量。",
        "module-watts": "每条内存的瓦数必须在 0 到 50 之间。",
        "drive-watts": "每盘瓦数留空则使用 RAID 类别表，或填写 0 到 100。",
        "board-watts": "主板、BMC 和网卡瓦数必须在 0 到 2000 之间。",
        psu: "电源额定值留空，或填写大于 0 的瓦数。",
        filesystem: "请检查文件系统预留。",
        "raid-engine": "未能加载 RAID 计算器。"
      }
    },
    es: {
      dash: "—",
      formula: "CPU {sockets} × {tdp} W. RAM {modules} × {mod}. Ancho de banda {rate} MT/s × {width} bits × {channels} / 8. La capacidad útil RAID usa la calculadora RAID. La potencia suma los márgenes de abajo.",
      pairGb: "<span class=\"unit-pair\">{gb}\u00a0GB</span> · <span class=\"unit-pair\">{gib}\u00a0GiB</span>",
      pairTb: "<span class=\"unit-pair\">{tb}\u00a0TB</span> · <span class=\"unit-pair\">{tib}\u00a0TiB</span>",
      pairRate: "<span class=\"unit-pair\">{gb}\u00a0GB/s</span> · <span class=\"unit-pair\">{gib}\u00a0GiB/s</span>",
      watts: "{n}\u00a0W",
      assumption: "Es una estimación, no una medición. La CPU usa el TDP que usted escribe ({cpu}\u00a0W). La memoria usa {mod}\u00a0W por módulo. Cada disco usa {drive}\u00a0W{driveSource}. La base de placa, BMC y NIC es {board}\u00a0W. El aviso de la fuente aparece cuando la suma supera el 80% de la potencia nominal.",
      driveTable: " de la clase de disco RAID",
      driveTyped: " escritos a mano",
      none: "Ninguno",
      notEntered: "Sin dato",
      drives: "{n} disco",
      drivesPlural: "{n} discos",
      psuLine: "{load}\u00a0W de {psu}\u00a0W ({pct}%)",
      vmFit: "Cabe",
      vmShort: "Faltan {gap}",
      vmOff: "Sin plan",
      clear: "Sin avisos de planificación",
      risk: { low: "Bajo", moderate: "Moderado", high: "Alto", critical: "Crítico" },
      flags: {
        slots: "Hay más módulos que ranuras DIMM.",
        channels: "El número de módulos no se reparte en partes iguales entre los canales.",
        vm: "El número de VM por la RAM de cada una supera la RAM útil. Solo dice si cabe. No es sobreasignación ni un plan de Kubernetes.",
        raid: "El número de discos no alcanza el mínimo del nivel RAID elegido.",
        raid0: "RAID 0 no tolera el fallo de ningún disco.",
        rebuild: "La calculadora RAID marca el riesgo de reconstrucción como alto o crítico para esta clase de disco y este nivel.",
        "psu-tight": "La carga estimada supera el 80% de la potencia de la fuente.",
        "psu-over": "La carga estimada alcanza o supera la potencia de la fuente."
      },
      legend: { usable: "Útil tras la reserva", parity: "Paridad o espejo", spare: "Repuesto", fs: "Reserva del sistema de archivos" },
      errors: {
        sockets: "El número de zócalos debe ser un entero de 1 a 8.",
        cores: "Los núcleos se dejan en blanco o son un entero de 1 a 1024. Solo son una etiqueta.",
        tdp: "Escriba un TDP de CPU mayor que 0 W. La lista de ejemplos solo rellena este campo.",
        modules: "El número de módulos debe ser un entero de 1 a 64.",
        capacity: "Escriba una capacidad por módulo mayor que cero.",
        unit: "Elija la unidad de RAM.",
        slots: "Las ranuras DIMM deben ser un entero de 1 a 64.",
        channels: "Elija 1, 2, 4, 8 o 12 canales.",
        rate: "La tasa debe estar entre 1 y 20000 MT/s.",
        width: "Elija un bus de 32 o 64 bits.",
        reserved: "La RAM reservada debe ser cero o mayor, y no puede superar la RAM instalada.",
        vm: "El número de VM debe ser un entero de 0 a 10000. Si no es cero, la RAM por VM debe ser mayor que cero.",
        drives: "Los discos activos deben ser un entero de 1 a 512.",
        spares: "Los repuestos deben ser un entero de 0 a 64.",
        "drive-unit": "Elija la unidad de capacidad del disco.",
        "drive-capacity": "Escriba una capacidad de disco mayor que cero.",
        "module-watts": "Los vatios por módulo deben estar entre 0 y 50.",
        "drive-watts": "Deje los vatios por disco en blanco para usar la tabla RAID, o escriba de 0 a 100.",
        "board-watts": "Los vatios de placa, BMC y NIC deben estar entre 0 y 2000.",
        psu: "Deje la potencia de la fuente en blanco, o escriba un valor mayor que cero.",
        filesystem: "Revise la reserva del sistema de archivos.",
        "raid-engine": "No se pudo cargar la calculadora RAID."
      }
    },
    id: {
      dash: "—",
      formula: "CPU {sockets} × {tdp} W. RAM {modules} × {mod}. Bandwidth {rate} MT/s × {width}-bit × {channels} / 8. Kapasitas berguna RAID memakai kalkulator RAID. Daya menjumlahkan tunjangan di bawah.",
      pairGb: "<span class=\"unit-pair\">{gb}\u00a0GB</span> · <span class=\"unit-pair\">{gib}\u00a0GiB</span>",
      pairTb: "<span class=\"unit-pair\">{tb}\u00a0TB</span> · <span class=\"unit-pair\">{tib}\u00a0TiB</span>",
      pairRate: "<span class=\"unit-pair\">{gb}\u00a0GB/s</span> · <span class=\"unit-pair\">{gib}\u00a0GiB/s</span>",
      watts: "{n}\u00a0W",
      assumption: "Ini perkiraan, bukan pengukuran. CPU memakai TDP yang Anda isi ({cpu}\u00a0W). Memori {mod}\u00a0W per modul. Setiap drive {drive}\u00a0W{driveSource}. Dasar papan, BMC, dan NIC {board}\u00a0W. Peringatan PSU muncul jika jumlah ini di atas 80% daya nominal.",
      driveTable: " dari kelas drive RAID",
      driveTyped: " yang diketik",
      none: "Tidak ada",
      notEntered: "Tidak diisi",
      drives: "{n} drive",
      drivesPlural: "{n} drive",
      psuLine: "{load}\u00a0W dari {psu}\u00a0W ({pct}%)",
      vmFit: "Muat",
      vmShort: "Kurang {gap}",
      vmOff: "Tidak direncanakan",
      clear: "Tidak ada peringatan perencanaan",
      risk: { low: "Rendah", moderate: "Sedang", high: "Tinggi", critical: "Kritis" },
      flags: {
        slots: "Jumlah modul memori lebih banyak daripada slot DIMM.",
        channels: "Jumlah modul tidak terbagi rata ke kanal yang dipilih.",
        vm: "Jumlah VM kali RAM per VM lebih besar daripada RAM yang dapat dipakai. Ini hanya cek muat, bukan overcommit atau rencana Kubernetes.",
        raid: "Jumlah drive belum memenuhi minimum level RAID yang dipilih.",
        raid0: "RAID 0 tidak menoleransi kegagalan drive.",
        rebuild: "Kalkulator RAID menandai risiko rebuild sebagai tinggi atau kritis untuk kelas drive dan level ini.",
        "psu-tight": "Beban perkiraan di atas 80% daya PSU.",
        "psu-over": "Beban perkiraan mencapai atau melebihi daya PSU."
      },
      legend: { usable: "Berguna setelah cadangan", parity: "Paritas atau mirror", spare: "Hot spare", fs: "Cadangan sistem berkas" },
      errors: {
        sockets: "Jumlah soket harus bilangan bulat 1 sampai 8.",
        cores: "Jumlah inti dikosongkan, atau bilangan bulat 1 sampai 1024. Ini hanya label.",
        tdp: "Isi TDP CPU yang lebih besar dari 0 W. Daftar contoh hanya mengisi kolom ini.",
        modules: "Jumlah modul harus bilangan bulat 1 sampai 64.",
        capacity: "Isi kapasitas per modul yang lebih besar dari nol.",
        unit: "Pilih satuan RAM.",
        slots: "Jumlah slot DIMM harus bilangan bulat 1 sampai 64.",
        channels: "Pilih 1, 2, 4, 8, atau 12 kanal.",
        rate: "Laju transfer harus 1 sampai 20000 MT/s.",
        width: "Pilih bus 32-bit atau 64-bit.",
        reserved: "RAM cadangan harus nol atau lebih, dan tidak boleh lebih besar dari RAM terpasang.",
        vm: "Jumlah VM harus bilangan bulat 0 sampai 10000. Jika bukan nol, RAM per VM harus lebih besar dari nol.",
        drives: "Jumlah drive aktif harus bilangan bulat 1 sampai 512.",
        spares: "Hot spare harus bilangan bulat 0 sampai 64.",
        "drive-unit": "Pilih satuan kapasitas drive.",
        "drive-capacity": "Isi kapasitas drive yang lebih besar dari nol.",
        "module-watts": "Watt per modul memori harus 0 sampai 50.",
        "drive-watts": "Kosongkan watt per drive untuk memakai tabel kelas RAID, atau isi 0 sampai 100.",
        "board-watts": "Watt papan, BMC, dan NIC harus 0 sampai 2000.",
        psu: "Kosongkan daya PSU, atau isi nilai yang lebih besar dari nol.",
        filesystem: "Periksa cadangan sistem berkas.",
        "raid-engine": "Kalkulator RAID tidak dapat dimuat."
      }
    },
    "pt-BR": {
      dash: "—",
      formula: "CPU {sockets} × {tdp} W. RAM {modules} × {mod}. Largura de banda {rate} MT/s × {width} bits × {channels} / 8. A capacidade útil de RAID usa a calculadora de RAID. A potência soma as folgas abaixo.",
      pairGb: "<span class=\"unit-pair\">{gb}\u00a0GB</span> · <span class=\"unit-pair\">{gib}\u00a0GiB</span>",
      pairTb: "<span class=\"unit-pair\">{tb}\u00a0TB</span> · <span class=\"unit-pair\">{tib}\u00a0TiB</span>",
      pairRate: "<span class=\"unit-pair\">{gb}\u00a0GB/s</span> · <span class=\"unit-pair\">{gib}\u00a0GiB/s</span>",
      watts: "{n}\u00a0W",
      assumption: "É uma estimativa, não uma medição. A CPU usa o TDP que você informa ({cpu}\u00a0W). A memória usa {mod}\u00a0W por módulo. Cada disco usa {drive}\u00a0W{driveSource}. A base da placa, do BMC e da NIC é {board}\u00a0W. O aviso da fonte aparece quando a soma passa de 80% da potência nominal.",
      driveTable: " da classe de disco do RAID",
      driveTyped: " digitados",
      none: "Nenhum",
      notEntered: "Não informado",
      drives: "{n} disco",
      drivesPlural: "{n} discos",
      psuLine: "{load}\u00a0W de {psu}\u00a0W ({pct}%)",
      vmFit: "Cabe",
      vmShort: "Faltam {gap}",
      vmOff: "Sem plano",
      clear: "Sem avisos de planejamento",
      risk: { low: "Baixo", moderate: "Moderado", high: "Alto", critical: "Crítico" },
      flags: {
        slots: "Há mais módulos de memória do que slots DIMM.",
        channels: "A quantidade de módulos não se divide por igual entre os canais.",
        vm: "A quantidade de VMs vezes a RAM de cada uma é maior que a RAM útil. Isso só diz se cabe. Não é superalocação nem um plano de Kubernetes.",
        raid: "A quantidade de discos não atinge o mínimo do nível de RAID escolhido.",
        raid0: "RAID 0 não tolera a falha de nenhum disco.",
        rebuild: "A calculadora de RAID marca o risco de reconstrução como alto ou crítico para esta classe de disco e este nível.",
        "psu-tight": "A carga estimada está acima de 80% da potência da fonte.",
        "psu-over": "A carga estimada atinge ou supera a potência da fonte."
      },
      legend: { usable: "Útil após a reserva", parity: "Paridade ou espelho", spare: "Hot spare", fs: "Reserva do sistema de arquivos" },
      errors: {
        sockets: "A quantidade de soquetes deve ser um inteiro de 1 a 8.",
        cores: "A quantidade de núcleos fica em branco ou é um inteiro de 1 a 1024. É só um rótulo.",
        tdp: "Informe um TDP de CPU maior que 0 W. A lista de exemplos só preenche este campo.",
        modules: "A quantidade de módulos deve ser um inteiro de 1 a 64.",
        capacity: "Informe uma capacidade por módulo maior que zero.",
        unit: "Escolha a unidade de RAM.",
        slots: "A quantidade de slots DIMM deve ser um inteiro de 1 a 64.",
        channels: "Escolha 1, 2, 4, 8 ou 12 canais.",
        rate: "A taxa deve ficar entre 1 e 20000 MT/s.",
        width: "Escolha um barramento de 32 ou 64 bits.",
        reserved: "A RAM reservada deve ser zero ou maior, e não pode passar da RAM instalada.",
        vm: "A quantidade de VMs deve ser um inteiro de 0 a 10000. Se não for zero, a RAM por VM deve ser maior que zero.",
        drives: "Os discos ativos devem ser um inteiro de 1 a 512.",
        spares: "Os hot spares devem ser um inteiro de 0 a 64.",
        "drive-unit": "Escolha a unidade de capacidade do disco.",
        "drive-capacity": "Informe uma capacidade de disco maior que zero.",
        "module-watts": "Os watts por módulo devem ficar entre 0 e 50.",
        "drive-watts": "Deixe os watts por disco em branco para usar a tabela de classe RAID, ou informe de 0 a 100.",
        "board-watts": "Os watts da placa, do BMC e da NIC devem ficar entre 0 e 2000.",
        psu: "Deixe a potência da fonte em branco, ou informe um valor maior que zero.",
        filesystem: "Confira a reserva do sistema de arquivos.",
        "raid-engine": "A calculadora de RAID não pôde ser carregada."
      }
    }
  };

  var copy = COPY[locale] || COPY.en;
  var FIELDS = ["socketCount", "coreCount", "cpuName", "tdpExample", "cpuTdp", "moduleCount", "moduleCapacity", "ramUnit", "slotCount", "channels", "transferRate", "busWidth", "reservedRam", "vmCount", "vmMemory", "raidLevel", "driveCount", "hotSpares", "spanCount", "driveCapacity", "driveUnit", "driveType", "fsPreset", "fsCustom", "moduleWatts", "driveWatts", "boardWatts", "psuWatts"];

  function fill(template, values) {
    return String(template || "").replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] == null ? "" : String(values[key]);
    });
  }

  function trim(value, digits) {
    if (!Number.isFinite(value)) return copy.dash;
    return String(Number(value.toFixed(digits)));
  }

  function html(id, value) {
    var node = $(id);
    if (node) node.innerHTML = value;
  }

  function text(id, value) {
    var node = $(id);
    if (node) node.textContent = value;
  }

  function pairGb(bytes) {
    return fill(copy.pairGb, { gb: trim(bytes / 1e9, 4), gib: trim(bytes / 1073741824, 4) });
  }

  function pairTb(bytes) {
    return fill(copy.pairTb, { tb: trim(bytes / 1e12, 4), tib: trim(bytes / 1099511627776, 4) });
  }

  function pairRate(mbps) {
    return fill(copy.pairRate, {
      gb: trim(mbps / 1000, 2),
      gib: trim((mbps * 1e6) / 1073741824, 2)
    });
  }

  function watts(value) {
    return fill(copy.watts, { n: trim(value, 2) });
  }

  function faultText(result) {
    if (!result.storageOk) return copy.dash;
    if (!result.guaranteed) return copy.none;
    var template = result.guaranteed === 1 ? copy.drives : copy.drivesPlural;
    return fill(template, { n: result.guaranteed });
  }

  function read() {
    var values = {};
    FIELDS.forEach(function (id) {
      values[id] = $(id).value;
    });
    values.zfsHeadroom = $("zfsHeadroom").checked;
    return values;
  }

  function setBar(result) {
    var bar = $("capacityBar");
    if (!bar) return;
    if (!result || !result.storageOk || !(result.raw > 0)) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    var parts = [
      ["barUsable", result.usableAfter],
      ["barFs", result.fsReserve],
      ["barParity", result.parity],
      ["barSpare", result.hotSpare]
    ];
    parts.forEach(function (part) {
      var node = $(part[0]);
      var share = part[1] > 0 ? (part[1] / result.raw) * 100 : 0;
      node.style.width = share + "%";
      node.hidden = share <= 0;
    });
  }

  function render() {
    var input = read();
    var result = engine.calculate(input);
    lastOk = !!result.ok;
    text("formError", result.ok ? "" : (copy.errors[result.error] || result.error));
    var spanField = $("spanField");
    var customField = $("customField");
    if (spanField) spanField.hidden = input.raidLevel !== "raid50" && input.raidLevel !== "raid60";
    if (customField) customField.hidden = input.fsPreset !== "custom";
    if (!result.ok) {
      ["ramOut", "storageOut", "bandwidthOut", "faultOut", "powerOut", "slotsOut", "vmOut", "psuOut", "riskOut"].forEach(function (id) {
        text(id, copy.dash);
      });
      text("formulaLine", "");
      text("assumptionNote", "");
      text("flagList", "");
      setBar(null);
      return;
    }
    html("formulaLine", fill(copy.formula, {
      sockets: result.sockets,
      tdp: trim(result.tdp, 2),
      modules: result.modules,
      mod: trim(Number(input.moduleCapacity), 4) + " " + input.ramUnit.toUpperCase(),
      rate: trim(result.transferRate, 2),
      width: result.busWidth,
      channels: result.channels
    }));
    text("assumptionNote", fill(copy.assumption, {
      cpu: trim(result.cpuWatts, 2),
      mod: trim(result.moduleWattsEach, 2),
      drive: trim(result.driveWattsEach, 2),
      driveSource: result.driveWattsFromTable ? copy.driveTable : copy.driveTyped,
      board: trim(result.boardWatts, 2)
    }));
    html("ramOut", pairGb(result.usableRam));
    html("storageOut", result.storageOk ? pairTb(result.usableAfter) : copy.dash);
    html("bandwidthOut", pairRate(result.megabytesPerSecond));
    text("faultOut", faultText(result));
    html("powerOut", watts(result.totalWatts));
    text("slotsOut", String(result.remainingSlots));
    if (!result.vmCount) text("vmOut", copy.vmOff);
    else if (result.vmExceedsUsable) html("vmOut", fill(copy.vmShort, { gap: pairGb(result.vmDemand - result.usableRam) }));
    else text("vmOut", copy.vmFit);
    if (!result.psuWatts) text("psuOut", copy.notEntered);
    else text("psuOut", fill(copy.psuLine, {
      load: trim(result.totalWatts, 2),
      psu: trim(result.psuWatts, 2),
      pct: trim(result.psuRatio * 100, 1)
    }));
    text("riskOut", result.risk ? (copy.risk[result.risk.level] || result.risk.level) : copy.dash);
    setBar(result);
    var flags = result.warnings.map(function (code) { return copy.flags[code]; }).filter(Boolean);
    var badge = $("statusBadge");
    if (!flags.length) {
      badge.textContent = copy.clear;
      badge.className = "status-badge status-ok";
      text("flagList", "");
    } else {
      badge.textContent = String(flags.length);
      badge.className = "status-badge status-check";
      html("flagList", "<ul><li>" + flags.join("</li><li>") + "</li></ul>");
    }
  }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    Object.keys(preset).forEach(function (key) {
      var control = $(key);
      if (!control) return;
      if (control.type === "checkbox") control.checked = !!preset[key];
      else control.value = String(preset[key]);
    });
    render();
  }

  window.NELToolInputController = {
    calculate: render,
    managesValidation: true,
    isValid: function () { return lastOk; },
    invalidate: function () { lastOk = false; }
  };

  document.querySelectorAll("[data-preset]").forEach(function (button) {
    button.addEventListener("click", function () { applyPreset(button.getAttribute("data-preset")); });
  });
  FIELDS.forEach(function (id) {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });
  $("zfsHeadroom").addEventListener("change", render);
  $("tdpExample").addEventListener("change", function () {
    if ($("tdpExample").value) $("cpuTdp").value = $("tdpExample").value;
    render();
  });
  $("cpuTdp").addEventListener("input", function () {
    var match = engine.TDP_EXAMPLES.some(function (item) { return item.id === $("cpuTdp").value; });
    if (!match) $("tdpExample").value = "";
  });
  var reset = $("resetBtn");
  if (reset) reset.addEventListener("click", function () { applyPreset("nas"); });
  render();
})();
