(function () {
  "use strict";

  var engine = window.NELServerMemory;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var GB = 1e9;
  var GIB = 1073741824;
  var TB = 1e12;
  var TIB = 1099511627776;
  var FIELDS = ["slotCount", "moduleCount", "moduleCapacity", "capacityUnit", "channels", "systemReserve", "workloadReserve"];

  var COPY = {
    en: {
      dash: "—",
      formula: "Installed = {n} × {c} {unit}. Maximum = {slots} slots × the same module size. Free slots = {free}. Usable = installed − system reserve − business reserve. Labeled module capacity is not reduced for ECC.",
      clear: "No population warnings.",
      slots: "Installed module count is higher than the slot count.",
      channels: "Installed modules do not divide evenly across the selected channel count.",
      errors: {
        unit: "Choose a capacity unit.",
        slots: "Slot count must be a whole number from 1 to 64.",
        modules: "Installed module count must be a whole number from 0 to 64.",
        capacity: "Enter a capacity per module greater than zero.",
        channels: "Choose 1, 2, 4, 8 or 12 channels.",
        system: "Enter the system reserve. Use 0 when none is kept.",
        workload: "Enter the business or workload reserve. Use 0 when none is kept.",
        reserves: "The two reserves together are larger than the installed capacity."
      }
    },
    zh: {
      dash: "—",
      formula: "已装 = {n} × {c} {unit}。上限 = {slots} 个插槽 × 同一单条容量。空闲插槽 = {free}。可用 = 已装 − 系统预留 − 业务预留。不从标称容量里扣 ECC 开销。",
      clear: "这份插法没有提示。",
      slots: "已装内存条数量高于插槽数。",
      channels: "已装内存条不能被所选通道数整除。",
      errors: {
        unit: "请选择容量单位。",
        slots: "插槽数必须是 1 到 64 的整数。",
        modules: "已装条数必须是 0 到 64 的整数。",
        capacity: "请输入大于 0 的单条容量。",
        channels: "请选择 1、2、4、8 或 12 通道。",
        system: "请填写系统预留。不预留时填 0。",
        workload: "请填写业务预留。不预留时填 0。",
        reserves: "两项预留合计大于已装容量。"
      }
    },
    es: {
      dash: "—",
      formula: "Instalada = {n} × {c} {unit}. Máximo = {slots} ranuras × el mismo tamaño de módulo. Ranuras libres = {free}. Usable = instalada − reserva del sistema − reserva de negocio. La capacidad rotulada no se reduce por ECC.",
      clear: "Esta población no tiene avisos.",
      slots: "Hay más módulos instalados que ranuras.",
      channels: "Los módulos instalados no se reparten en partes iguales entre los canales elegidos.",
      errors: {
        unit: "Elija una unidad de capacidad.",
        slots: "El número de ranuras debe ser entero, de 1 a 64.",
        modules: "El número de módulos instalados debe ser entero, de 0 a 64.",
        capacity: "Introduzca una capacidad por módulo mayor que cero.",
        channels: "Elija 1, 2, 4, 8 o 12 canales.",
        system: "Introduzca la reserva del sistema. Use 0 si no reserva nada.",
        workload: "Introduzca la reserva de negocio o de carga. Use 0 si no reserva nada.",
        reserves: "Las dos reservas juntas superan la capacidad instalada."
      }
    },
    id: {
      dash: "—",
      formula: "Terpasang = {n} × {c} {unit}. Maksimum = {slots} slot × ukuran modul yang sama. Slot kosong = {free}. Dapat dipakai = terpasang − cadangan sistem − cadangan bisnis. Kapasitas pada label tidak dikurangi overhead ECC.",
      clear: "Populasi ini tidak punya peringatan.",
      slots: "Jumlah modul terpasang lebih tinggi daripada jumlah slot.",
      channels: "Modul terpasang tidak habis dibagi jumlah kanal yang dipilih.",
      errors: {
        unit: "Pilih satuan kapasitas.",
        slots: "Jumlah slot harus bilangan bulat dari 1 sampai 64.",
        modules: "Jumlah modul terpasang harus bilangan bulat dari 0 sampai 64.",
        capacity: "Masukkan kapasitas per modul yang lebih besar dari nol.",
        channels: "Pilih 1, 2, 4, 8, atau 12 kanal.",
        system: "Isi cadangan sistem. Gunakan 0 jika tidak ada cadangan.",
        workload: "Isi cadangan bisnis atau beban. Gunakan 0 jika tidak ada cadangan.",
        reserves: "Jumlah dua cadangan lebih besar daripada kapasitas terpasang."
      }
    },
    "pt-BR": {
      dash: "—",
      formula: "Instalada = {n} × {c} {unit}. Máximo = {slots} soquetes × o mesmo tamanho de módulo. Soquetes livres = {free}. Utilizável = instalada − reserva do sistema − reserva de negócio. A capacidade do rótulo não é reduzida por ECC.",
      clear: "Esta população não tem avisos.",
      slots: "A quantidade de módulos instalados é maior que a de soquetes.",
      channels: "Os módulos instalados não se dividem por igual entre os canais escolhidos.",
      errors: {
        unit: "Escolha uma unidade de capacidade.",
        slots: "A quantidade de soquetes deve ser inteira, de 1 a 64.",
        modules: "A quantidade de módulos instalados deve ser inteira, de 0 a 64.",
        capacity: "Informe uma capacidade por módulo maior que zero.",
        channels: "Escolha 1, 2, 4, 8 ou 12 canais.",
        system: "Informe a reserva do sistema. Use 0 se não houver reserva.",
        workload: "Informe a reserva de negócio ou de carga. Use 0 se não houver reserva.",
        reserves: "As duas reservas juntas passam da capacidade instalada."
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
    var html = '<span class="unit-pair">' + trim(bytes / GB, 4) + "\u00a0GB</span> · " + '<span class="unit-pair">' + trim(bytes / GIB, 4) + "\u00a0GiB</span>";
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
      slotCount: $("slotCount").value,
      moduleCount: $("moduleCount").value,
      moduleCapacity: $("moduleCapacity").value,
      capacityUnit: $("capacityUnit").value,
      channels: $("channels").value,
      systemReserve: $("systemReserve").value,
      workloadReserve: $("workloadReserve").value
    };
  }

  function render() {
    var input = read();
    var result = engine.calculate(input);
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      ["installed", "maximum", "freeSlots", "usable", "perChannel"].forEach(function (id) { text(id, copy.dash); });
      text("formulaLine", "");
      text("flagList", "");
      return;
    }
    text("formulaLine", fill(copy.formula, {
      n: result.modules,
      c: trim(Number(input.moduleCapacity), 4),
      unit: unitLabel(),
      slots: result.slots,
      free: result.freeSlots
    }));
    text("installed", pair(result.installed));
    text("maximum", pair(result.maximum));
    text("freeSlots", String(result.freeSlots));
    text("usable", pair(result.usable));
    text("perChannel", trim(result.modulesPerChannel, 4));
    var flags = [];
    if (result.exceedsSlots) flags.push(copy.slots);
    if (!result.balanced) flags.push(copy.channels);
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
    FIELDS.forEach(function (key) {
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
  FIELDS.forEach(function (id) {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });
  var reset = $("resetBtn");
  if (reset) reset.addEventListener("click", function () { applyPreset("partial"); });
  render();
})();
