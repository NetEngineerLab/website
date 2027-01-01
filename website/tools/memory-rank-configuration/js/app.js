(function () {
  "use strict";

  var engine = window.NELMemoryRank;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var A_FIELDS = ["slotCount", "moduleCount", "ranksPerModule", "channelCount"];
  var B_FIELDS = A_FIELDS.map(function (name) { return "b" + name.charAt(0).toUpperCase() + name.slice(1); });

  var COPY = {
    en: {
      dash: "—",
      notWhole: "not a whole number",
      free: "Free slots = slot count − installed modules = {slots} − {modules} = {free}.",
      ranks: "Total ranks = installed modules × ranks per module = {modules} × {ranks} = {total}.",
      slotsEven: "Slots per channel = {slots} / {channels} = {value}.",
      slotsOdd: "{slots} slots do not divide evenly by {channels} channels, so slots per channel is not a whole number.",
      modulesEven: "Modules per channel = {modules} / {channels} = {value}.",
      modulesOdd: "{modules} installed modules do not divide evenly by {channels} channels, so modules per channel is not a whole number.",
      ranksEven: "Ranks per channel = {total} / {channels} = {value}.",
      ranksOdd: "{total} ranks do not divide evenly by {channels} channels, so ranks per channel is not a whole number.",
      balanced: "Installed modules divide evenly across the channel count.",
      unbalanced: "Installed modules are not balanced across the channel count.",
      exceeds: "Installed modules are more than the slot count.",
      compare: "Configuration B free slots = {free}. Difference in free slots (A − B) = {diff}.",
      errors: {
        slots: "DIMM slot count must be a whole number from 1 to 64.",
        modules: "Installed module count must be a whole number from 0 to 64.",
        ranks: "Ranks per module must be a whole number from 1 to 8.",
        channels: "Channel count must be a whole number from 1 to 64.",
        overflow: "Those counts are too large to multiply.",
        bSlots: "Configuration B needs a whole slot count from 1 to 64.",
        bModules: "Configuration B needs a whole installed module count from 0 to 64.",
        bRanks: "Configuration B needs a whole rank count per module from 1 to 8.",
        bChannels: "Configuration B needs a whole channel count from 1 to 64.",
        bOverflow: "Configuration B is too large to multiply."
      }
    },
    zh: {
      dash: "—",
      notWhole: "不是整数",
      free: "空闲插槽 = 插槽数 − 已装内存条 = {slots} − {modules} = {free}。",
      ranks: "总 rank = 已装内存条 × 每条 rank = {modules} × {ranks} = {total}。",
      slotsEven: "每通道插槽 = {slots} / {channels} = {value}。",
      slotsOdd: "{slots} 个插槽不能被 {channels} 个通道整除，所以每通道插槽不是整数。",
      modulesEven: "每通道内存条 = {modules} / {channels} = {value}。",
      modulesOdd: "{modules} 条已装内存不能被 {channels} 个通道整除，所以每通道内存条不是整数。",
      ranksEven: "每通道 rank = {total} / {channels} = {value}。",
      ranksOdd: "{total} 个 rank 不能被 {channels} 个通道整除，所以每通道 rank 不是整数。",
      balanced: "已装内存条可以在所选通道数上整除。",
      unbalanced: "已装内存条在所选通道数上不均匀。",
      exceeds: "已装内存条多于插槽数。",
      compare: "配置 B 的空闲插槽 = {free}。空闲插槽差额（A − B）= {diff}。",
      errors: {
        slots: "DIMM 插槽数必须是 1 到 64 的整数。",
        modules: "已装内存条数必须是 0 到 64 的整数。",
        ranks: "每条 rank 数必须是 1 到 8 的整数。",
        channels: "通道数必须是 1 到 64 的整数。",
        overflow: "这些数量的乘积过大。",
        bSlots: "配置 B 的插槽数必须是 1 到 64 的整数。",
        bModules: "配置 B 的已装内存条数必须是 0 到 64 的整数。",
        bRanks: "配置 B 的每条 rank 数必须是 1 到 8 的整数。",
        bChannels: "配置 B 的通道数必须是 1 到 64 的整数。",
        bOverflow: "配置 B 的乘积过大。"
      }
    },
    es: {
      dash: "—",
      notWhole: "no es un entero",
      free: "Ranuras libres = ranuras − módulos instalados = {slots} − {modules} = {free}.",
      ranks: "Ranks totales = módulos instalados × ranks por módulo = {modules} × {ranks} = {total}.",
      slotsEven: "Ranuras por canal = {slots} / {channels} = {value}.",
      slotsOdd: "{slots} ranuras no se dividen de forma exacta entre {channels} canales, así que las ranuras por canal no son un entero.",
      modulesEven: "Módulos por canal = {modules} / {channels} = {value}.",
      modulesOdd: "{modules} módulos instalados no se dividen de forma exacta entre {channels} canales, así que los módulos por canal no son un entero.",
      ranksEven: "Ranks por canal = {total} / {channels} = {value}.",
      ranksOdd: "{total} ranks no se dividen de forma exacta entre {channels} canales, así que los ranks por canal no son un entero.",
      balanced: "Los módulos instalados se dividen de forma exacta entre el número de canales.",
      unbalanced: "Los módulos instalados no están equilibrados entre el número de canales elegido.",
      exceeds: "Hay más módulos instalados que ranuras.",
      compare: "Ranuras libres de la configuración B = {free}. Diferencia de ranuras libres (A − B) = {diff}.",
      errors: {
        slots: "El número de ranuras DIMM debe ser un entero de 1 a 64.",
        modules: "El número de módulos instalados debe ser un entero de 0 a 64.",
        ranks: "Los ranks por módulo deben ser un entero de 1 a 8.",
        channels: "El número de canales debe ser un entero de 1 a 64.",
        overflow: "Esas cantidades son demasiado grandes para multiplicarlas.",
        bSlots: "La configuración B necesita un número entero de ranuras de 1 a 64.",
        bModules: "La configuración B necesita un número entero de módulos instalados de 0 a 64.",
        bRanks: "La configuración B necesita un número entero de ranks por módulo de 1 a 8.",
        bChannels: "La configuración B necesita un número entero de canales de 1 a 64.",
        bOverflow: "La configuración B es demasiado grande para multiplicarla."
      }
    },
    id: {
      dash: "—",
      notWhole: "bukan bilangan bulat",
      free: "Slot kosong = jumlah slot − modul terpasang = {slots} − {modules} = {free}.",
      ranks: "Total rank = modul terpasang × rank per modul = {modules} × {ranks} = {total}.",
      slotsEven: "Slot per kanal = {slots} / {channels} = {value}.",
      slotsOdd: "{slots} slot tidak habis dibagi {channels} kanal, jadi slot per kanal bukan bilangan bulat.",
      modulesEven: "Modul per kanal = {modules} / {channels} = {value}.",
      modulesOdd: "{modules} modul terpasang tidak habis dibagi {channels} kanal, jadi modul per kanal bukan bilangan bulat.",
      ranksEven: "Rank per kanal = {total} / {channels} = {value}.",
      ranksOdd: "{total} rank tidak habis dibagi {channels} kanal, jadi rank per kanal bukan bilangan bulat.",
      balanced: "Modul terpasang habis dibagi jumlah kanal.",
      unbalanced: "Modul terpasang tidak seimbang pada jumlah kanal yang dipilih.",
      exceeds: "Modul terpasang lebih banyak daripada jumlah slot.",
      compare: "Slot kosong konfigurasi B = {free}. Selisih slot kosong (A − B) = {diff}.",
      errors: {
        slots: "Jumlah slot DIMM harus bilangan bulat dari 1 sampai 64.",
        modules: "Jumlah modul terpasang harus bilangan bulat dari 0 sampai 64.",
        ranks: "Rank per modul harus bilangan bulat dari 1 sampai 8.",
        channels: "Jumlah kanal harus bilangan bulat dari 1 sampai 64.",
        overflow: "Jumlah itu terlalu besar untuk dikalikan.",
        bSlots: "Konfigurasi B membutuhkan jumlah slot bulat dari 1 sampai 64.",
        bModules: "Konfigurasi B membutuhkan jumlah modul terpasang bulat dari 0 sampai 64.",
        bRanks: "Konfigurasi B membutuhkan rank per modul bulat dari 1 sampai 8.",
        bChannels: "Konfigurasi B membutuhkan jumlah kanal bulat dari 1 sampai 64.",
        bOverflow: "Konfigurasi B terlalu besar untuk dikalikan."
      }
    },
    "pt-BR": {
      dash: "—",
      notWhole: "não é um inteiro",
      free: "Soquetes livres = soquetes − módulos instalados = {slots} − {modules} = {free}.",
      ranks: "Ranks totais = módulos instalados × ranks por módulo = {modules} × {ranks} = {total}.",
      slotsEven: "Soquetes por canal = {slots} / {channels} = {value}.",
      slotsOdd: "{slots} soquetes não dividem exatamente por {channels} canais, então soquetes por canal não é um inteiro.",
      modulesEven: "Módulos por canal = {modules} / {channels} = {value}.",
      modulesOdd: "{modules} módulos instalados não dividem exatamente por {channels} canais, então módulos por canal não é um inteiro.",
      ranksEven: "Ranks por canal = {total} / {channels} = {value}.",
      ranksOdd: "{total} ranks não dividem exatamente por {channels} canais, então ranks por canal não é um inteiro.",
      balanced: "Os módulos instalados dividem exatamente pela quantidade de canais.",
      unbalanced: "Os módulos instalados não estão equilibrados na quantidade de canais escolhida.",
      exceeds: "Há mais módulos instalados do que soquetes.",
      compare: "Soquetes livres da configuração B = {free}. Diferença de soquetes livres (A − B) = {diff}.",
      errors: {
        slots: "A quantidade de soquetes DIMM deve ser um inteiro de 1 a 64.",
        modules: "A quantidade de módulos instalados deve ser um inteiro de 0 a 64.",
        ranks: "Ranks por módulo devem ser um inteiro de 1 a 8.",
        channels: "A quantidade de canais deve ser um inteiro de 1 a 64.",
        overflow: "Essas quantidades são grandes demais para multiplicar.",
        bSlots: "A configuração B precisa de uma quantidade inteira de soquetes de 1 a 64.",
        bModules: "A configuração B precisa de uma quantidade inteira de módulos instalados de 0 a 64.",
        bRanks: "A configuração B precisa de uma quantidade inteira de ranks por módulo de 1 a 8.",
        bChannels: "A configuração B precisa de uma quantidade inteira de canais de 1 a 64.",
        bOverflow: "A configuração B é grande demais para multiplicar."
      }
    }
  };

  var copy = COPY[locale] || COPY.en;

  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] == null ? "" : String(values[key]);
    });
  }

  function text(id, html) {
    var node = $(id);
    if (node) node.innerHTML = html;
  }

  function countText(value) {
    return value == null ? copy.dash : String(value);
  }

  function read() {
    var input = { compareOn: $("compareOn").checked };
    A_FIELDS.concat(B_FIELDS).forEach(function (id) {
      var node = $(id);
      input[id] = node ? node.value : "";
    });
    return input;
  }

  function clearResults() {
    ["freeSlots", "modulesPerChannel", "ranksPerChannel", "slotsPerChannel", "totalRanks", "freeSlotsB", "freeSlotDifference"].forEach(function (id) {
      text(id, copy.dash);
    });
    text("formulaLine", "");
    text("flagList", "");
    var badge = $("statusBadge");
    if (badge) {
      badge.textContent = copy.dash;
      badge.className = "status-badge";
    }
  }

  function explain(result) {
    var lines = [
      fill(copy.free, { slots: result.slots, modules: result.modules, free: result.freeSlots }),
      fill(copy.ranks, { modules: result.modules, ranks: result.ranksPerModule, total: result.totalRanks }),
      result.slotsPerChannel == null
        ? fill(copy.slotsOdd, { slots: result.slots, channels: result.channels })
        : fill(copy.slotsEven, { slots: result.slots, channels: result.channels, value: result.slotsPerChannel }),
      result.modulesPerChannel == null
        ? fill(copy.modulesOdd, { modules: result.modules, channels: result.channels })
        : fill(copy.modulesEven, { modules: result.modules, channels: result.channels, value: result.modulesPerChannel }),
      result.ranksPerChannel == null
        ? fill(copy.ranksOdd, { total: result.totalRanks, channels: result.channels })
        : fill(copy.ranksEven, { total: result.totalRanks, channels: result.channels, value: result.ranksPerChannel })
    ];
    return lines;
  }

  function render() {
    var result = engine.calculate(read());
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      clearResults();
      return;
    }
    var a = result.a;
    var lines = explain(a);
    if (result.compare) {
      lines.push(fill(copy.compare, { free: result.b.freeSlots, diff: result.freeSlotDifference }));
    }
    text("formulaLine", lines.join(" "));
    text("freeSlots", countText(a.freeSlots));
    text("modulesPerChannel", countText(a.modulesPerChannel));
    text("ranksPerChannel", countText(a.ranksPerChannel));
    text("slotsPerChannel", countText(a.slotsPerChannel));
    text("totalRanks", countText(a.totalRanks));
    text("freeSlotsB", result.compare ? countText(result.b.freeSlots) : copy.dash);
    text("freeSlotDifference", result.compare ? countText(result.freeSlotDifference) : copy.dash);
    var flags = [];
    if (!a.balanced) flags.push(copy.unbalanced);
    if (a.exceedsSlots) flags.push(copy.exceeds);
    var badge = $("statusBadge");
    if (a.balanced && !a.exceedsSlots) {
      badge.textContent = copy.balanced;
      badge.className = "status-badge status-ok";
    } else {
      badge.textContent = !a.balanced ? copy.unbalanced : copy.exceeds;
      badge.className = "status-badge status-check";
    }
    text("flagList", flags.length ? "<ul><li>" + flags.join("</li><li>") + "</li></ul>" : "");
  }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    A_FIELDS.concat(B_FIELDS).forEach(function (id) {
      if ($(id) && Object.prototype.hasOwnProperty.call(preset, id)) $(id).value = preset[id];
    });
    $("compareOn").checked = !!preset.compareOn;
    var card = $("compareCard");
    if (card) card.hidden = !$("compareOn").checked;
    if (!preset.compareOn) {
      B_FIELDS.forEach(function (id) { if ($(id)) $(id).value = ""; });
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
  A_FIELDS.concat(B_FIELDS).forEach(function (id) {
    var control = $(id);
    if (!control) return;
    control.addEventListener("input", render);
    control.addEventListener("change", render);
  });
  $("compareOn").addEventListener("change", function () {
    var card = $("compareCard");
    if (card) card.hidden = !$("compareOn").checked;
    render();
  });
  var reset = $("resetBtn");
  if (reset) reset.addEventListener("click", function () { applyPreset("uneven"); });
  var card = $("compareCard");
  if (card) card.hidden = true;
  render();
})();
