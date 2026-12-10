(function () {
  "use strict";

  var engine = window.NELMemoryCost;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var GB = engine.GB;
  var GIB = engine.GIB;
  var TB = 1e12;
  var TIB = 1099511627776;
  var A_FIELDS = ["capacityMode", "moduleCount", "moduleCapacity", "totalCapacity", "capacityUnit", "priceBasis", "unitPrice", "priceLabel"];
  var B_FIELDS = A_FIELDS.map(function (name) { return "b" + name.charAt(0).toUpperCase() + name.slice(1); });

  var COPY = {
    en: {
      dash: "—",
      unitFormula: "Cost = total capacity × unit price = {qty} {unit} × {price} = {cost}. {pair}. Decimal GB and binary GiB are both shown for that same byte count.",
      moduleFormula: "Cost = module count × price per module = {count} × {price} = {cost}. Total capacity = {count} × {each} {unit} = {qty} {unit}. {pair}.",
      compare: "Configuration B = {cost}. Difference (A − B) = {diff}.",
      clear: "No tax, discount, or currency conversion is applied.",
      zero: "The unit price is zero, so the cost is zero.",
      zeroB: "Configuration B has a unit price of zero.",
      errors: {
        mode: "Choose how capacity is entered.",
        unit: "Choose a capacity unit.",
        basis: "Choose whether the price is per capacity unit or per module.",
        basisModule: "A price per module needs module count × capacity per module.",
        modules: "Module count must be a whole number from 1 to 1000000.",
        capacity: "Capacity per module must be greater than zero.",
        total: "Total capacity must be greater than zero.",
        price: "Unit price must be zero or greater.",
        label: "The price label can be at most 16 characters.",
        overflow: "That capacity and price are too large to multiply.",
        bMode: "Choose how configuration B enters capacity.",
        bUnit: "Choose a capacity unit for configuration B.",
        bBasis: "Choose the price basis for configuration B.",
        bBasisModule: "Configuration B can use a price per module only when its capacity is module count × capacity per module.",
        bModules: "Configuration B needs a whole module count from 1 to 1000000.",
        bCapacity: "Configuration B needs a capacity per module greater than zero.",
        bTotal: "Configuration B needs a total capacity greater than zero.",
        bPrice: "Configuration B needs a unit price of zero or greater.",
        bLabel: "Configuration B's price label can be at most 16 characters.",
        bOverflow: "Configuration B is too large to multiply."
      }
    },
    zh: {
      dash: "—",
      unitFormula: "成本 = 总容量 × 单价 = {qty} {unit} × {price} = {cost}。{pair}。十进制 GB 和二进制 GiB 是同一字节数的两种写法。",
      moduleFormula: "成本 = 条数 × 每条单价 = {count} × {price} = {cost}。总容量 = {count} × {each} {unit} = {qty} {unit}。{pair}。",
      compare: "配置 B = {cost}。差额（A − B）= {diff}。",
      clear: "不计入税、折扣或货币换算。",
      zero: "单价为 0，所以成本为 0。",
      zeroB: "配置 B 的单价为 0。",
      errors: {
        mode: "请选择容量的填法。",
        unit: "请选择容量单位。",
        basis: "请选择按容量单位计价，还是按内存条计价。",
        basisModule: "按内存条计价时，容量要用条数乘以单条容量。",
        modules: "内存条数量必须是 1 到 1000000 的整数。",
        capacity: "单条容量必须大于 0。",
        total: "总容量必须大于 0。",
        price: "单价必须大于或等于 0。",
        label: "价格标签最多 16 个字符。",
        overflow: "容量和单价的乘积过大。",
        bMode: "请选择配置 B 的容量填法。",
        bUnit: "请选择配置 B 的容量单位。",
        bBasis: "请选择配置 B 的计价方式。",
        bBasisModule: "配置 B 只有在容量是条数乘以单条容量时，才能按内存条计价。",
        bModules: "配置 B 的内存条数量必须是 1 到 1000000 的整数。",
        bCapacity: "配置 B 的单条容量必须大于 0。",
        bTotal: "配置 B 的总容量必须大于 0。",
        bPrice: "配置 B 的单价必须大于或等于 0。",
        bLabel: "配置 B 的价格标签最多 16 个字符。",
        bOverflow: "配置 B 的乘积过大。"
      }
    },
    es: {
      dash: "—",
      unitFormula: "Coste = capacidad total × precio unitario = {qty} {unit} × {price} = {cost}. {pair}. GB decimal y GiB binario son el mismo número de bytes.",
      moduleFormula: "Coste = número de módulos × precio por módulo = {count} × {price} = {cost}. Capacidad total = {count} × {each} {unit} = {qty} {unit}. {pair}.",
      compare: "Configuración B = {cost}. Diferencia (A − B) = {diff}.",
      clear: "No se aplica impuesto, descuento ni conversión de moneda.",
      zero: "El precio unitario es cero, así que el coste es cero.",
      zeroB: "La configuración B tiene un precio unitario de cero.",
      errors: {
        mode: "Elija cómo se introduce la capacidad.",
        unit: "Elija una unidad de capacidad.",
        basis: "Elija si el precio es por unidad de capacidad o por módulo.",
        basisModule: "Un precio por módulo necesita número de módulos × capacidad por módulo.",
        modules: "El número de módulos debe ser un entero de 1 a 1000000.",
        capacity: "La capacidad por módulo debe ser mayor que cero.",
        total: "La capacidad total debe ser mayor que cero.",
        price: "El precio unitario debe ser cero o mayor.",
        label: "La etiqueta de precio admite como máximo 16 caracteres.",
        overflow: "Esa capacidad y ese precio son demasiado grandes para multiplicarlos.",
        bMode: "Elija cómo la configuración B introduce la capacidad.",
        bUnit: "Elija una unidad de capacidad para la configuración B.",
        bBasis: "Elija la base del precio de la configuración B.",
        bBasisModule: "La configuración B solo puede usar un precio por módulo si su capacidad es número de módulos × capacidad por módulo.",
        bModules: "La configuración B necesita un número entero de módulos de 1 a 1000000.",
        bCapacity: "La configuración B necesita una capacidad por módulo mayor que cero.",
        bTotal: "La configuración B necesita una capacidad total mayor que cero.",
        bPrice: "La configuración B necesita un precio unitario de cero o mayor.",
        bLabel: "La etiqueta de precio de la configuración B admite como máximo 16 caracteres.",
        bOverflow: "La configuración B es demasiado grande para multiplicarla."
      }
    },
    id: {
      dash: "—",
      unitFormula: "Biaya = kapasitas total × harga satuan = {qty} {unit} × {price} = {cost}. {pair}. GB desimal dan GiB biner adalah jumlah byte yang sama.",
      moduleFormula: "Biaya = jumlah modul × harga per modul = {count} × {price} = {cost}. Kapasitas total = {count} × {each} {unit} = {qty} {unit}. {pair}.",
      compare: "Konfigurasi B = {cost}. Selisih (A − B) = {diff}.",
      clear: "Pajak, diskon, dan konversi mata uang tidak diterapkan.",
      zero: "Harga satuan nol, jadi biayanya nol.",
      zeroB: "Konfigurasi B memiliki harga satuan nol.",
      errors: {
        mode: "Pilih cara kapasitas diisi.",
        unit: "Pilih satuan kapasitas.",
        basis: "Pilih harga per satuan kapasitas atau per modul.",
        basisModule: "Harga per modul membutuhkan jumlah modul × kapasitas per modul.",
        modules: "Jumlah modul harus bilangan bulat dari 1 sampai 1000000.",
        capacity: "Kapasitas per modul harus lebih besar dari nol.",
        total: "Kapasitas total harus lebih besar dari nol.",
        price: "Harga satuan harus nol atau lebih.",
        label: "Label harga paling banyak 16 karakter.",
        overflow: "Kapasitas dan harga itu terlalu besar untuk dikalikan.",
        bMode: "Pilih cara konfigurasi B mengisi kapasitas.",
        bUnit: "Pilih satuan kapasitas untuk konfigurasi B.",
        bBasis: "Pilih dasar harga konfigurasi B.",
        bBasisModule: "Konfigurasi B hanya bisa memakai harga per modul jika kapasitasnya jumlah modul × kapasitas per modul.",
        bModules: "Konfigurasi B membutuhkan jumlah modul bulat dari 1 sampai 1000000.",
        bCapacity: "Konfigurasi B membutuhkan kapasitas per modul yang lebih besar dari nol.",
        bTotal: "Konfigurasi B membutuhkan kapasitas total yang lebih besar dari nol.",
        bPrice: "Konfigurasi B membutuhkan harga satuan nol atau lebih.",
        bLabel: "Label harga konfigurasi B paling banyak 16 karakter.",
        bOverflow: "Konfigurasi B terlalu besar untuk dikalikan."
      }
    },
    "pt-BR": {
      dash: "—",
      unitFormula: "Custo = capacidade total × preço unitário = {qty} {unit} × {price} = {cost}. {pair}. GB decimal e GiB binário são a mesma quantidade de bytes.",
      moduleFormula: "Custo = quantidade de módulos × preço por módulo = {count} × {price} = {cost}. Capacidade total = {count} × {each} {unit} = {qty} {unit}. {pair}.",
      compare: "Configuração B = {cost}. Diferença (A − B) = {diff}.",
      clear: "Não se aplica imposto, desconto nem conversão de moeda.",
      zero: "O preço unitário é zero, então o custo é zero.",
      zeroB: "A configuração B tem preço unitário zero.",
      errors: {
        mode: "Escolha como a capacidade é informada.",
        unit: "Escolha uma unidade de capacidade.",
        basis: "Escolha se o preço é por unidade de capacidade ou por módulo.",
        basisModule: "Um preço por módulo precisa de quantidade de módulos × capacidade por módulo.",
        modules: "A quantidade de módulos deve ser um inteiro de 1 a 1000000.",
        capacity: "A capacidade por módulo deve ser maior que zero.",
        total: "A capacidade total deve ser maior que zero.",
        price: "O preço unitário deve ser zero ou maior.",
        label: "O rótulo do preço pode ter no máximo 16 caracteres.",
        overflow: "Essa capacidade e esse preço são grandes demais para multiplicar.",
        bMode: "Escolha como a configuração B informa a capacidade.",
        bUnit: "Escolha uma unidade de capacidade para a configuração B.",
        bBasis: "Escolha a base do preço da configuração B.",
        bBasisModule: "A configuração B só pode usar preço por módulo quando a capacidade é quantidade de módulos × capacidade por módulo.",
        bModules: "A configuração B precisa de uma quantidade inteira de módulos de 1 a 1000000.",
        bCapacity: "A configuração B precisa de uma capacidade por módulo maior que zero.",
        bTotal: "A configuração B precisa de uma capacidade total maior que zero.",
        bPrice: "A configuração B precisa de um preço unitário zero ou maior.",
        bLabel: "O rótulo do preço da configuração B pode ter no máximo 16 caracteres.",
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

  function trim(n, digits) {
    var text = Number(n).toFixed(digits);
    return text.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }

  function money(amount, label) {
    var text = trim(amount, 4);
    return label ? text + "\u00a0" + label : text;
  }

  function pair(bytes) {
    if (!Number.isFinite(bytes)) return copy.dash;
    var html = trim(bytes / GB, 4) + "\u00a0GB (decimal) · " + trim(bytes / GIB, 4) + "\u00a0GiB (binary)";
    if (Math.abs(bytes) >= TB) {
      html += " · " + trim(bytes / TB, 4) + "\u00a0TB (decimal) · " + trim(bytes / TIB, 4) + "\u00a0TiB (binary)";
    }
    return html;
  }

  function pairHtml(bytes) {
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

  function unitLabel(selectId) {
    var node = $(selectId);
    return node ? node.options[node.selectedIndex].textContent.replace(/\s*[(（][^)）]*[)）]\s*$/, "") : "";
  }

  function read() {
    var input = { compareOn: $("compareOn").checked };
    A_FIELDS.concat(B_FIELDS).forEach(function (id) {
      input[id] = $(id).value;
    });
    return input;
  }

  function sync() {
    document.querySelectorAll("[data-side]").forEach(function (node) {
      var side = node.getAttribute("data-side");
      var when = node.getAttribute("data-when");
      var mode = $(side === "b" ? "bCapacityMode" : "capacityMode").value;
      if (node.id === "compareCard") {
        node.hidden = !$("compareOn").checked;
        return;
      }
      if (when) node.hidden = when !== mode;
    });
    var card = $("compareCard");
    if (card) card.hidden = !$("compareOn").checked;
  }

  function clearResults() {
    ["cost", "capacityReadout", "pricePerGb", "pricePerGib", "costB", "difference"].forEach(function (id) {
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

  function render() {
    sync();
    var result = engine.calculate(read());
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      clearResults();
      return;
    }
    var a = result.a;
    var unit = unitLabel("capacityUnit");
    var formula = a.basis === "module"
      ? fill(copy.moduleFormula, {
        count: String(a.moduleCount),
        each: trim(a.perModule, 4),
        qty: trim(a.quantity, 4),
        unit: unit,
        price: money(a.price, a.label),
        cost: money(a.cost, a.label),
        pair: pair(a.bytes)
      })
      : fill(copy.unitFormula, {
        qty: trim(a.quantity, 4),
        unit: unit,
        price: money(a.price, a.label),
        cost: money(a.cost, a.label),
        pair: pair(a.bytes)
      });
    if (result.compare) {
      formula += " " + fill(copy.compare, {
        cost: money(result.b.cost, result.b.label),
        diff: money(result.difference, a.label)
      });
    }
    text("formulaLine", formula);
    text("cost", money(a.cost, a.label));
    text("capacityReadout", pairHtml(a.bytes));
    text("pricePerGb", money(a.pricePerGb, a.label));
    text("pricePerGib", money(a.pricePerGib, a.label));
    text("costB", result.compare ? money(result.b.cost, result.b.label) : copy.dash);
    text("difference", result.compare ? money(result.difference, a.label) : copy.dash);
    var flags = [];
    if (a.price === 0) flags.push(copy.zero);
    if (result.compare && result.b.price === 0) flags.push(copy.zeroB);
    var badge = $("statusBadge");
    badge.textContent = copy.clear;
    badge.className = "status-badge status-ok";
    text("flagList", flags.length ? "<ul><li>" + flags.join("</li><li>") + "</li></ul>" : "");
  }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    A_FIELDS.concat(B_FIELDS).forEach(function (id) {
      if (Object.prototype.hasOwnProperty.call(preset, id)) $(id).value = preset[id];
    });
    $("compareOn").checked = !!preset.compareOn;
    if (!preset.compareOn) {
      B_FIELDS.forEach(function (id) { $(id).value = id.indexOf("Mode") >= 0 || id.indexOf("Basis") >= 0 || id.indexOf("Unit") >= 0 ? $(id).value : ""; });
      $("bCapacityMode").value = "modules";
      $("bCapacityUnit").value = "gb";
      $("bPriceBasis").value = "unit";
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
    control.addEventListener("input", render);
    control.addEventListener("change", render);
  });
  $("compareOn").addEventListener("change", render);
  var reset = $("resetBtn");
  if (reset) reset.addEventListener("click", function () { applyPreset("kit"); });
  render();
})();
