(function () {
  "use strict";

  var engine = window.NELMemoryUtilization;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var GB = 1e9;
  var GIB = 1073741824;
  var TB = 1e12;
  var TIB = 1099511627776;
  var SLOTS = engine.NODE_SLOTS;

  var COPY = {
    en: {
      dash: "—",
      formula: "Cluster utilization = sum of used / sum of total = {used} / {total} {unit} = {pct}. Blank rows are left out. This is memory already in use, not a VM overcommit ratio.",
      clear: "No node reports used memory above its total.",
      over: "{name} reports used memory above its total.",
      nodeLabel: "{name} utilization",
      errors: {
        unit: "Choose a capacity unit.",
        partial: "Each node needs both a total and a used value, or leave the row blank.",
        total: "Each total must be greater than zero.",
        used: "Each used value must be zero or greater.",
        nodes: "Enter at least one node."
      }
    },
    zh: {
      dash: "—",
      formula: "集群利用率 = 已用合计 / 总量合计 = {used} / {total} {unit} = {pct}。空白行不计入。这是已经在用的内存，不是虚拟机超分比。",
      clear: "没有节点的已用内存高于本机总量。",
      over: "{name} 的已用内存高于本机总量。",
      nodeLabel: "{name} 利用率",
      errors: {
        unit: "请选择容量单位。",
        partial: "每个节点都要同时填写总量和已用，或者整行留空。",
        total: "每台总量必须大于 0。",
        used: "每台已用必须大于或等于 0。",
        nodes: "至少填写一个节点。"
      }
    },
    es: {
      dash: "—",
      formula: "Utilización del clúster = suma de usada / suma de total = {used} / {total} {unit} = {pct}. Las filas en blanco no entran. Es memoria ya en uso, no una relación de sobreasignación de VM.",
      clear: "Ningún nodo declara usada por encima de su total.",
      over: "{name} declara usada por encima de su total.",
      nodeLabel: "Utilización de {name}",
      errors: {
        unit: "Elija una unidad de capacidad.",
        partial: "Cada nodo necesita total y usada, o deje la fila en blanco.",
        total: "Cada total debe ser mayor que cero.",
        used: "Cada usada debe ser cero o mayor.",
        nodes: "Introduzca al menos un nodo."
      }
    },
    id: {
      dash: "—",
      formula: "Utilisasi klaster = jumlah terpakai / jumlah total = {used} / {total} {unit} = {pct}. Baris kosong tidak dihitung. Ini memori yang sudah terpakai, bukan rasio overcommit VM.",
      clear: "Tidak ada node yang melaporkan terpakai di atas totalnya.",
      over: "{name} melaporkan terpakai di atas totalnya.",
      nodeLabel: "Utilisasi {name}",
      errors: {
        unit: "Pilih satuan kapasitas.",
        partial: "Setiap node perlu total dan terpakai, atau biarkan baris kosong.",
        total: "Setiap total harus lebih besar dari nol.",
        used: "Setiap nilai terpakai harus nol atau lebih.",
        nodes: "Isi sedikitnya satu node."
      }
    },
    "pt-BR": {
      dash: "—",
      formula: "Utilização do cluster = soma da usada / soma do total = {used} / {total} {unit} = {pct}. Linhas em branco ficam de fora. É memória já em uso, não uma razão de overcommit de VM.",
      clear: "Nenhum nó informa usada acima do próprio total.",
      over: "{name} informa usada acima do próprio total.",
      nodeLabel: "Utilização de {name}",
      errors: {
        unit: "Escolha uma unidade de capacidade.",
        partial: "Cada nó precisa de total e usada, ou deixe a linha em branco.",
        total: "Cada total deve ser maior que zero.",
        used: "Cada usada deve ser zero ou maior.",
        nodes: "Informe pelo menos um nó."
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

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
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
    var nodes = [];
    for (var i = 1; i <= SLOTS; i++) {
      nodes.push({
        name: $("node" + i + "Name").value,
        total: $("node" + i + "Total").value,
        used: $("node" + i + "Used").value
      });
    }
    return { capacityUnit: $("capacityUnit").value, nodes: nodes };
  }

  function render() {
    var input = read();
    var result = engine.calculate(input);
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      ["clusterUtilization", "clusterUsed", "clusterTotal", "remaining"].forEach(function (id) { text(id, copy.dash); });
      text("formulaLine", "");
      text("flagList", "");
      text("nodeMetrics", "");
      return;
    }
    var pct = (result.utilization * 100).toFixed(2) + "%";
    var scale = engine.UNITS[input.capacityUnit];
    text("formulaLine", fill(copy.formula, {
      used: trim(result.clusterUsed / scale, 4),
      total: trim(result.clusterTotal / scale, 4),
      unit: unitLabel(),
      pct: pct
    }));
    text("clusterUtilization", pct);
    text("clusterUsed", pair(result.clusterUsed));
    text("clusterTotal", pair(result.clusterTotal));
    text("remaining", pair(result.remaining));
    var cards = result.nodes.map(function (node) {
      var label = fill(copy.nodeLabel, { name: escapeHtml(node.name) });
      return '<article class="metric"><small>' + label + "</small><strong>" + (node.utilization * 100).toFixed(2) + "%</strong></article>";
    }).join("");
    text("nodeMetrics", cards);
    var flags = result.nodes.filter(function (node) { return node.overTotal; }).map(function (node) {
      return fill(copy.over, { name: escapeHtml(node.name) });
    });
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
    $("capacityUnit").value = preset.capacityUnit;
    for (var i = 1; i <= SLOTS; i++) {
      var row = preset.nodes[i - 1] || { name: "", total: "", used: "" };
      $("node" + i + "Name").value = row.name;
      $("node" + i + "Total").value = row.total;
      $("node" + i + "Used").value = row.used;
    }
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
  var controls = [$("capacityUnit")];
  for (var n = 1; n <= SLOTS; n++) {
    controls.push($("node" + n + "Name"), $("node" + n + "Total"), $("node" + n + "Used"));
  }
  controls.forEach(function (control) {
    control.addEventListener("input", render);
    control.addEventListener("change", render);
  });
  var reset = $("resetBtn");
  if (reset) reset.addEventListener("click", function () { applyPreset("cluster"); });
  render();
})();
