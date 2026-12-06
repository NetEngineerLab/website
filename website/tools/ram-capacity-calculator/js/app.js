(function () {
  "use strict";

  var engine = window.NELRamCapacity;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var GB = 1e9;
  var GIB = 1073741824;
  var TB = 1e12;
  var TIB = 1099511627776;

  var COPY = {
    en: {
      dash: "—",
      pairGb: "{gb}\u00a0GB · {gib}\u00a0GiB",
      pairTb: "{tb}\u00a0TB · {tib}\u00a0TiB",
      pct: "{n}%",
      formula: "Installed = {n} × {c} {unit}. Board max = {slots} × {max} {unit}. Used / installed = {pct}. Remaining = installed − used. Fleet = this server + extra nodes. VM demand = {vms} × {each} {unit}.",
      flags: {
        slots: "Module count is higher than the slot count, so this kit does not fit the board.",
        module: "Each module is larger than the board’s maximum module size.",
        board: "Installed capacity is above the slot × maximum-module ceiling.",
        used: "Used capacity is above the installed total.",
        vm: "VM allocation is above usable RAM (installed − reserved). This is a planning flag, not an overcommit model.",
        channels: "Module count does not divide evenly across the selected channels."
      },
      clear: "No planning flags on this kit.",
      errors: {
        unit: "Choose a capacity unit.",
        modules: "Module count must be a whole number from 1 to 64.",
        capacity: "Enter a module capacity greater than zero.",
        slots: "Slot count must be a whole number from 1 to 64.",
        max: "Enter a maximum module size greater than zero.",
        used: "Used capacity must be zero or greater.",
        reserved: "Reserved capacity must be zero or greater, and not larger than installed RAM.",
        channels: "Choose 1, 2, 4, 8 or 12 channels.",
        vm: "VM count must be a whole number from 0 to 10000, and memory per VM must be greater than zero when the count is not zero.",
        server: "Each extra server must be blank or a capacity greater than zero."
      }
    },
    zh: {
      dash: "—",
      pairGb: "{gb}\u00a0GB · {gib}\u00a0GiB",
      pairTb: "{tb}\u00a0TB · {tib}\u00a0TiB",
      pct: "{n}%",
      formula: "已装容量 = {n} × {c} {unit}。主板上限 = {slots} × {max} {unit}。利用率 = 已用 / 已装。剩余 = 已装 − 已用。集群 = 本机 + 其余节点。虚拟机需求 = {vms} × {each} {unit}。",
      flags: {
        slots: "内存条数量超过插槽数，这套条插不进这块主板。",
        module: "单条容量大于主板允许的最大单条容量。",
        board: "已装容量高于“插槽数 × 最大单条”的上限。",
        used: "已用容量高于已装总量。",
        vm: "虚拟机分配超过可用内存（已装 − 预留）。这只是规划提示，不是超分模型。",
        channels: "内存条数量不能被所选通道数整除。"
      },
      clear: "这套配置没有规划提示。",
      errors: {
        unit: "请选择容量单位。",
        modules: "内存条数量必须是 1 到 64 的整数。",
        capacity: "请输入大于 0 的单条容量。",
        slots: "插槽数量必须是 1 到 64 的整数。",
        max: "请输入大于 0 的最大单条容量。",
        used: "已用容量必须大于或等于 0。",
        reserved: "预留容量必须大于或等于 0，并且不能大于已装容量。",
        channels: "请选择 1、2、4、8 或 12 通道。",
        vm: "虚拟机数量必须是 0 到 10000 的整数；数量不为 0 时，每台内存必须大于 0。",
        server: "每台额外服务器留空，或填写大于 0 的容量。"
      }
    },
    es: {
      dash: "—",
      pairGb: "{gb}\u00a0GB · {gib}\u00a0GiB",
      pairTb: "{tb}\u00a0TB · {tib}\u00a0TiB",
      pct: "{n}%",
      formula: "Instalada = {n} × {c} {unit}. Máximo de placa = {slots} × {max} {unit}. Uso = usada / instalada. Resto = instalada − usada. Flota = este servidor + nodos extra. Demanda de VM = {vms} × {each} {unit}.",
      flags: {
        slots: "Hay más módulos que ranuras, así que el kit no cabe en la placa.",
        module: "Cada módulo supera el tamaño máximo que admite la placa.",
        board: "La capacidad instalada supera el techo de ranuras × módulo máximo.",
        used: "La capacidad usada supera el total instalado.",
        vm: "La asignación de VM supera la RAM usable (instalada − reservada). Es un aviso de planificación, no un modelo de sobreasignación.",
        channels: "El número de módulos no se reparte en partes iguales entre los canales."
      },
      clear: "Este kit no tiene avisos de planificación.",
      errors: {
        unit: "Elija una unidad de capacidad.",
        modules: "El número de módulos debe ser entero, de 1 a 64.",
        capacity: "Introduzca una capacidad por módulo mayor que cero.",
        slots: "El número de ranuras debe ser entero, de 1 a 64.",
        max: "Introduzca un tamaño máximo de módulo mayor que cero.",
        used: "La capacidad usada debe ser cero o mayor.",
        reserved: "La reserva debe ser cero o mayor, y no puede superar la RAM instalada.",
        channels: "Elija 1, 2, 4, 8 o 12 canales.",
        vm: "El número de VM debe ser entero, de 0 a 10000, y la memoria por VM debe ser mayor que cero si hay VM.",
        server: "Cada servidor extra se deja vacío o lleva una capacidad mayor que cero."
      }
    },
    id: {
      dash: "—",
      pairGb: "{gb}\u00a0GB · {gib}\u00a0GiB",
      pairTb: "{tb}\u00a0TB · {tib}\u00a0TiB",
      pct: "{n}%",
      formula: "Terpasang = {n} × {c} {unit}. Batas papan = {slots} × {max} {unit}. Utilisasi = terpakai / terpasang. Sisa = terpasang − terpakai. Armada = server ini + simpul lain. Kebutuhan VM = {vms} × {each} {unit}.",
      flags: {
        slots: "Jumlah modul melebihi jumlah slot, jadi kit ini tidak muat di papan.",
        module: "Setiap modul lebih besar daripada ukuran modul maksimum papan.",
        board: "Kapasitas terpasang di atas batas slot × modul maksimum.",
        used: "Kapasitas terpakai di atas total terpasang.",
        vm: "Alokasi VM melebihi RAM yang dapat dipakai (terpasang − cadangan). Ini tanda perencanaan, bukan model overcommit.",
        channels: "Jumlah modul tidak habis dibagi jumlah kanal."
      },
      clear: "Kit ini tidak punya tanda perencanaan.",
      errors: {
        unit: "Pilih satuan kapasitas.",
        modules: "Jumlah modul harus bilangan bulat dari 1 sampai 64.",
        capacity: "Masukkan kapasitas per modul yang lebih besar dari nol.",
        slots: "Jumlah slot harus bilangan bulat dari 1 sampai 64.",
        max: "Masukkan ukuran modul maksimum yang lebih besar dari nol.",
        used: "Kapasitas terpakai harus nol atau lebih.",
        reserved: "Cadangan harus nol atau lebih, dan tidak boleh lebih besar dari RAM terpasang.",
        channels: "Pilih 1, 2, 4, 8, atau 12 kanal.",
        vm: "Jumlah VM harus bilangan bulat dari 0 sampai 10000, dan memori per VM harus lebih besar dari nol jika ada VM.",
        server: "Setiap server tambahan dikosongkan atau diisi kapasitas yang lebih besar dari nol."
      }
    },
    "pt-BR": {
      dash: "—",
      pairGb: "{gb}\u00a0GB · {gib}\u00a0GiB",
      pairTb: "{tb}\u00a0TB · {tib}\u00a0TiB",
      pct: "{n}%",
      formula: "Instalada = {n} × {c} {unit}. Máximo da placa = {slots} × {max} {unit}. Uso = usada / instalada. Restante = instalada − usada. Frota = este servidor + nós extras. Demanda de VM = {vms} × {each} {unit}.",
      flags: {
        slots: "Há mais módulos do que soquetes, então o kit não cabe na placa.",
        module: "Cada módulo é maior do que o tamanho máximo aceito pela placa.",
        board: "A capacidade instalada passa do teto soquetes × módulo máximo.",
        used: "A capacidade usada passa do total instalado.",
        vm: "A alocação de VM passa da RAM utilizável (instalada − reservada). É um aviso de planejamento, não um modelo de overcommit.",
        channels: "A quantidade de módulos não se divide por igual entre os canais."
      },
      clear: "Este kit não tem avisos de planejamento.",
      errors: {
        unit: "Escolha uma unidade de capacidade.",
        modules: "A quantidade de módulos deve ser inteira, de 1 a 64.",
        capacity: "Informe uma capacidade por módulo maior que zero.",
        slots: "A quantidade de soquetes deve ser inteira, de 1 a 64.",
        max: "Informe um tamanho máximo de módulo maior que zero.",
        used: "A capacidade usada deve ser zero ou maior.",
        reserved: "A reserva deve ser zero ou maior e não pode passar da RAM instalada.",
        channels: "Escolha 1, 2, 4, 8 ou 12 canais.",
        vm: "A quantidade de VMs deve ser inteira, de 0 a 10000, e a memória por VM deve ser maior que zero quando houver VMs.",
        server: "Cada servidor extra fica em branco ou recebe uma capacidade maior que zero."
      }
    }
  };

  var copy = COPY[locale] || COPY.en;

  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] == null ? "" : String(values[key]);
    });
  }

  function trim(n, digits) {
    var text = Number(n).toFixed(digits);
    return text.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }

  function pair(bytes) {
    if (!Number.isFinite(bytes)) return copy.dash;
    var gb = '<span class="unit-pair">' + trim(bytes / GB, 4) + "\u00a0GB</span>";
    var gib = '<span class="unit-pair">' + trim(bytes / GIB, 4) + "\u00a0GiB</span>";
    var html = gb + " · " + gib;
    if (Math.abs(bytes) >= TB) {
      html += "<br>" + '<span class="unit-pair">' + trim(bytes / TB, 4) + "\u00a0TB</span> · " + '<span class="unit-pair">' + trim(bytes / TIB, 4) + "\u00a0TiB</span>";
    }
    return html;
  }

  function text(id, html) {
    var node = $(id);
    if (node) node.innerHTML = html;
  }

  function unitLabel() {
    var node = $("capacityUnit");
    return node ? node.options[node.selectedIndex].textContent.replace(/\s*[(（][^)）]*[)）]\s*$/, "") : "";
  }

  function read() {
    return {
      moduleCount: $("moduleCount").value,
      moduleCapacity: $("moduleCapacity").value,
      capacityUnit: $("capacityUnit").value,
      slotCount: $("slotCount").value,
      maxModule: $("maxModule").value,
      usedCapacity: $("usedCapacity").value,
      reservedCapacity: $("reservedCapacity").value,
      channels: $("channels").value,
      vmCount: $("vmCount").value,
      vmMemory: $("vmMemory").value,
      server2: $("server2").value,
      server3: $("server3").value,
      server4: $("server4").value
    };
  }

  function render() {
    var input = read();
    var result = engine.calculate(input);
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      ["totalCapacity", "boardMax", "usedOut", "utilization", "remaining", "usable", "fleet", "vmDemand", "vmHeadroom"].forEach(function (id) {
        text(id, copy.dash);
      });
      text("formulaLine", "");
      text("flagList", "");
      return;
    }
    text("formulaLine", fill(copy.formula, {
      n: result.modules,
      c: trim(Number(input.moduleCapacity), 4),
      unit: unitLabel(),
      slots: result.slots,
      max: trim(Number(input.maxModule), 4),
      pct: (result.utilization * 100).toFixed(2) + "%",
      vms: result.vmCount,
      each: result.vmCount ? trim(Number(input.vmMemory), 4) : "0"
    }));
    text("totalCapacity", pair(result.installed));
    text("boardMax", pair(result.boardMax));
    text("usedOut", pair(result.used));
    text("utilization", fill(copy.pct, { n: (result.utilization * 100).toFixed(2) }));
    text("remaining", pair(result.remaining));
    text("usable", pair(result.usable));
    text("fleet", pair(result.fleet));
    text("vmDemand", pair(result.vmDemand));
    text("vmHeadroom", pair(result.vmHeadroom));
    var flags = [];
    if (result.exceedsSlots) flags.push(copy.flags.slots);
    if (result.moduleOversize) flags.push(copy.flags.module);
    if (result.installedOverBoard) flags.push(copy.flags.board);
    if (result.usedOver) flags.push(copy.flags.used);
    if (result.vmCount > 0 && result.vmExceedsUsable) flags.push(copy.flags.vm);
    if (!result.balanced) flags.push(copy.flags.channels);
    var badge = $("statusBadge");
    if (!flags.length) {
      badge.textContent = copy.clear;
      badge.className = "status-badge status-ok";
      text("flagList", "");
    } else {
      badge.textContent = String(flags.length);
      badge.className = "status-badge status-check";
      text("flagList", "<ul><li>" + flags.join("</li><li>") + "</li></ul>");
    }
  }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    Object.keys(preset).forEach(function (key) {
      var control = $(key);
      if (control) control.value = String(preset[key]);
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
  ["moduleCount", "moduleCapacity", "capacityUnit", "slotCount", "maxModule", "usedCapacity", "reservedCapacity", "channels", "vmCount", "vmMemory", "server2", "server3", "server4"].forEach(function (id) {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });
  var reset = $("resetBtn");
  if (reset) reset.addEventListener("click", function () { applyPreset("desktop"); });
  render();
})();
