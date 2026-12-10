(function () {
  "use strict";

  var engine = window.NELVmMemory;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var GB = 1e9;
  var GIB = 1073741824;
  var TB = 1e12;
  var TIB = 1099511627776;
  var FIELDS = ["physical", "systemReserve", "workloadReserve", "capacityUnit", "vmCount", "vmMemory"];

  var COPY = {
    en: {
      dash: "—",
      formula: "Usable = physical − system reserve − workload reserve. Allocated = {vms} × {each} {unit}. Overcommit ratio = allocated / physical memory = {ratio}. Density without overcommit = floor(usable / memory per VM) = {density}.",
      fitYes: "Allocated VM memory fits in usable memory without overcommit.",
      fitNo: "Allocated VM memory is above usable memory, so this plan does not fit without overcommit.",
      risk: "Overcommit ratio is above 1. More memory is promised to VMs than the physical memory. That is a risk, not automatically a failure.",
      errors: {
        unit: "Choose a capacity unit.",
        physical: "Enter a physical memory greater than zero.",
        system: "Enter the system reserve. Use 0 when none is kept.",
        workload: "Enter the workload or hypervisor reserve. Use 0 when none is kept.",
        reserves: "The two reserves together are larger than physical memory.",
        vm: "VM count must be a whole number from 0 to 10000.",
        each: "Enter a memory per VM greater than zero."
      }
    },
    zh: {
      dash: "—",
      formula: "可用 = 物理内存 − 系统预留 − 业务或虚拟化预留。已分配 = {vms} × {each} {unit}。超分比 = 已分配 / 物理内存 = {ratio}。不超分时的密度 = floor(可用 / 每台内存) = {density}。",
      fitYes: "已分配的虚拟机内存可以放进可用内存，不需要超分。",
      fitNo: "已分配的虚拟机内存高于可用内存，所以这份规划在不超分时装不下。",
      risk: "超分比大于 1。承诺给虚拟机的内存多于物理内存。这是风险，不是自动判定失败。",
      errors: {
        unit: "请选择容量单位。",
        physical: "请输入大于 0 的物理内存。",
        system: "请填写系统预留。不预留时填 0。",
        workload: "请填写业务或虚拟化预留。不预留时填 0。",
        reserves: "两项预留合计大于物理内存。",
        vm: "虚拟机数量必须是 0 到 10000 的整数。",
        each: "请输入大于 0 的每台虚拟机内存。"
      }
    },
    es: {
      dash: "—",
      formula: "Usable = física − reserva del sistema − reserva de carga o hipervisor. Asignada = {vms} × {each} {unit}. Relación de sobreasignación = asignada / memoria física = {ratio}. Densidad sin sobreasignación = floor(usable / memoria por VM) = {density}.",
      fitYes: "La memoria asignada a las VM cabe en la usable sin sobreasignación.",
      fitNo: "La memoria asignada a las VM supera la usable, así que este plan no cabe sin sobreasignación.",
      risk: "La relación de sobreasignación es mayor que 1. Se promete a las VM más memoria que la física. Es un riesgo, no un fallo automático.",
      errors: {
        unit: "Elija una unidad de capacidad.",
        physical: "Introduzca una memoria física mayor que cero.",
        system: "Introduzca la reserva del sistema. Use 0 si no reserva nada.",
        workload: "Introduzca la reserva de carga o del hipervisor. Use 0 si no reserva nada.",
        reserves: "Las dos reservas juntas superan la memoria física.",
        vm: "El número de VM debe ser entero, de 0 a 10000.",
        each: "Introduzca una memoria por VM mayor que cero."
      }
    },
    id: {
      dash: "—",
      formula: "Dapat dipakai = fisik − cadangan sistem − cadangan beban atau hypervisor. Teralokasi = {vms} × {each} {unit}. Rasio overcommit = teralokasi / memori fisik = {ratio}. Kepadatan tanpa overcommit = floor(dapat dipakai / memori per VM) = {density}.",
      fitYes: "Memori VM yang dialokasikan muat di memori yang dapat dipakai tanpa overcommit.",
      fitNo: "Memori VM yang dialokasikan melebihi memori yang dapat dipakai, jadi rencana ini tidak muat tanpa overcommit.",
      risk: "Rasio overcommit di atas 1. Memori yang dijanjikan ke VM lebih besar daripada memori fisik. Itu risiko, bukan kegagalan otomatis.",
      errors: {
        unit: "Pilih satuan kapasitas.",
        physical: "Masukkan memori fisik yang lebih besar dari nol.",
        system: "Isi cadangan sistem. Gunakan 0 jika tidak ada cadangan.",
        workload: "Isi cadangan beban atau hypervisor. Gunakan 0 jika tidak ada cadangan.",
        reserves: "Jumlah dua cadangan lebih besar daripada memori fisik.",
        vm: "Jumlah VM harus bilangan bulat dari 0 sampai 10000.",
        each: "Masukkan memori per VM yang lebih besar dari nol."
      }
    },
    "pt-BR": {
      dash: "—",
      formula: "Utilizável = física − reserva do sistema − reserva de carga ou hipervisor. Alocada = {vms} × {each} {unit}. Razão de overcommit = alocada / memória física = {ratio}. Densidade sem overcommit = floor(utilizável / memória por VM) = {density}.",
      fitYes: "A memória alocada às VMs cabe na utilizável sem overcommit.",
      fitNo: "A memória alocada às VMs passa da utilizável, então este plano não cabe sem overcommit.",
      risk: "A razão de overcommit está acima de 1. Promete-se às VMs mais memória do que a física. Isso é um risco, não uma falha automática.",
      errors: {
        unit: "Escolha uma unidade de capacidade.",
        physical: "Informe uma memória física maior que zero.",
        system: "Informe a reserva do sistema. Use 0 se não houver reserva.",
        workload: "Informe a reserva de carga ou do hipervisor. Use 0 se não houver reserva.",
        reserves: "As duas reservas juntas passam da memória física.",
        vm: "A quantidade de VMs deve ser inteira, de 0 a 10000.",
        each: "Informe uma memória por VM maior que zero."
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
      physical: $("physical").value,
      systemReserve: $("systemReserve").value,
      workloadReserve: $("workloadReserve").value,
      capacityUnit: $("capacityUnit").value,
      vmCount: $("vmCount").value,
      vmMemory: $("vmMemory").value
    };
  }

  function clearResults() {
    ["overcommitRatio", "usable", "allocated", "density", "fitLine"].forEach(function (id) { text(id, copy.dash); });
    text("formulaLine", "");
    text("flagList", "");
    var badge = $("statusBadge");
    if (badge) {
      badge.textContent = copy.dash;
      badge.className = "status-badge";
    }
  }

  function render() {
    var input = read();
    var result = engine.calculate(input);
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      clearResults();
      return;
    }
    var ratio = trim(result.overcommitRatio, 4);
    text("formulaLine", fill(copy.formula, {
      vms: result.vmCount,
      each: trim(Number(input.vmMemory), 4),
      unit: unitLabel(),
      ratio: ratio,
      density: result.density
    }));
    text("overcommitRatio", ratio);
    text("usable", pair(result.usable));
    text("allocated", pair(result.allocated));
    text("density", String(result.density));
    text("fitLine", result.fitsWithoutOvercommit ? copy.fitYes : copy.fitNo);
    var flags = [];
    if (result.ratioAboveOne) flags.push(copy.risk);
    if (!result.fitsWithoutOvercommit) flags.push(copy.fitNo);
    var badge = $("statusBadge");
    if (!flags.length) {
      badge.textContent = copy.fitYes;
      badge.className = "status-badge status-ok";
      text("flagList", "");
    } else {
      badge.textContent = ratio;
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
  if (reset) reset.addEventListener("click", function () { applyPreset("overcommit"); });
  render();
})();
