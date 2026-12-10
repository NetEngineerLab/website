/* Memory cost = total capacity × unit price.
   Capacity is module count × capacity per module, or one total.
   The unit price is the number the user enters, per the selected capacity
   unit or per module. Decimal GB/MB/TB are SI. Binary GiB/MiB/TiB are IEC.
   No market price, tax, discount, or currency conversion is applied. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELMemoryCost = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var UNITS = {
    mb: 1e6,
    gb: 1e9,
    tb: 1e12,
    mib: 1048576,
    gib: 1073741824,
    tib: 1099511627776
  };
  var GB = 1e9;
  var GIB = 1073741824;
  var MAX_MODULES = 1000000;
  var MAX_LABEL = 16;

  var PRESETS = {
    kit: sidePreset("modules", "12", "32", "", "gb", "unit", "25", ""),
    perModule: sidePreset("modules", "12", "32", "", "gb", "module", "800", ""),
    totalGib: sidePreset("total", "", "", "256", "gib", "unit", "4", "")
  };
  PRESETS.compare = Object.assign(sidePreset("modules", "12", "32", "", "gb", "unit", "25", ""), {
    compareOn: true
  }, prefixPreset("b", sidePreset("total", "", "", "256", "gb", "unit", "20", "")));

  function sidePreset(mode, count, each, total, unit, basis, price, label) {
    return {
      capacityMode: mode,
      moduleCount: count,
      moduleCapacity: each,
      totalCapacity: total,
      capacityUnit: unit,
      priceBasis: basis,
      unitPrice: price,
      priceLabel: label,
      compareOn: false
    };
  }

  function prefixPreset(prefix, preset) {
    var out = {};
    Object.keys(preset).forEach(function (key) {
      if (key === "compareOn") return;
      out[prefix + key.charAt(0).toUpperCase() + key.slice(1)] = preset[key];
    });
    return out;
  }

  function fail(code) {
    return { ok: false, error: code };
  }

  function num(value) {
    if (value == null || String(value).trim() === "") return NaN;
    var n = Number(value);
    return Number.isFinite(n) ? n : NaN;
  }

  function integer(value, min, max) {
    var n = num(value);
    if (!Number.isFinite(n) || Math.floor(n) !== n || n < min || n > max) return NaN;
    return n;
  }

  function labelOf(value) {
    var text = value == null ? "" : String(value).trim();
    if (!text) return "";
    if (text.length > MAX_LABEL) return null;
    if (/[\u0000-\u001f\u007f]/.test(text)) return null;
    return text;
  }

  function side(input, prefix) {
    var p = prefix || "";
    function read(key) {
      var name = p ? p + key.charAt(0).toUpperCase() + key.slice(1) : key;
      return input[name];
    }
    var mode = read("capacityMode");
    if (mode !== "modules" && mode !== "total") return fail("mode");
    var unit = read("capacityUnit");
    var scale = UNITS[unit];
    if (!scale) return fail("unit");
    var basis = read("priceBasis");
    if (basis !== "unit" && basis !== "module") return fail("basis");
    if (basis === "module" && mode !== "modules") return fail("basisModule");
    var moduleCount = null;
    var perModule = null;
    var quantity;
    if (mode === "modules") {
      moduleCount = integer(read("moduleCount"), 1, MAX_MODULES);
      if (!Number.isFinite(moduleCount)) return fail("modules");
      perModule = num(read("moduleCapacity"));
      if (!Number.isFinite(perModule) || perModule <= 0) return fail("capacity");
      quantity = moduleCount * perModule;
    } else {
      quantity = num(read("totalCapacity"));
      if (!Number.isFinite(quantity) || quantity <= 0) return fail("total");
    }
    var price = num(read("unitPrice"));
    if (!Number.isFinite(price) || price < 0) return fail("price");
    var label = labelOf(read("priceLabel"));
    if (label == null) return fail("label");
    var bytes = quantity * scale;
    var cost = basis === "module" ? moduleCount * price : quantity * price;
    if (!Number.isFinite(quantity) || !Number.isFinite(bytes) || bytes <= 0 || !Number.isFinite(cost)) return fail("overflow");
    return {
      ok: true,
      mode: mode,
      unit: unit,
      scale: scale,
      basis: basis,
      moduleCount: moduleCount,
      perModule: perModule,
      quantity: quantity,
      bytes: bytes,
      price: price,
      label: label,
      cost: cost,
      pricePerByte: cost / bytes,
      pricePerGb: cost / bytes * GB,
      pricePerGib: cost / bytes * GIB
    };
  }

  function calculate(input) {
    input = input || {};
    var a = side(input, "");
    if (!a.ok) return a;
    var compare = input.compareOn === true || input.compareOn === "1" || input.compareOn === 1;
    if (!compare) {
      return { ok: true, error: null, compare: false, a: a, b: null, difference: null };
    }
    var b = side(input, "b");
    if (!b.ok) return fail("b" + b.error.charAt(0).toUpperCase() + b.error.slice(1));
    var difference = a.cost - b.cost;
    if (!Number.isFinite(difference)) return fail("overflow");
    return { ok: true, error: null, compare: true, a: a, b: b, difference: difference };
  }

  return {
    UNITS: UNITS,
    GB: GB,
    GIB: GIB,
    MAX_MODULES: MAX_MODULES,
    MAX_LABEL: MAX_LABEL,
    PRESETS: PRESETS,
    calculate: calculate
  };
});
