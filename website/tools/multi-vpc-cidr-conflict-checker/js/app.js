(function () {
  "use strict";
  var engine = window.NELCidrConflict;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;

  function esc(value) {
    return String(value).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
    });
  }

  var COPY = {
    en: {
      dash: "—",
      formula: "{count} prefixes were masked and compared in pairs. Overlapping pairs: {conflicts}.",
      clear: "No pair overlaps.",
      conflict: "At least one pair overlaps.",
      equal: "equal ranges",
      contains: "the first range contains the second",
      inside: "the first range is inside the second",
      partial: "the ranges overlap in part",
      masked: "At least one address was masked to its prefix.",
      ok: "A conflict is any overlapping inclusive range.",
      errors: {
        empty: "Enter at least one IPv4 prefix.",
        limit: "Enter at most 64 prefixes.",
        line: "Line {line} is not an IPv4 prefix: {raw}"
      }
    },
    zh: {
      dash: "—",
      formula: "已对 {count} 个前缀做掩码并两两比较。重叠的配对：{conflicts}。",
      clear: "没有重叠的配对。",
      conflict: "至少有一对重叠。",
      equal: "范围相同",
      contains: "第一个范围包含第二个",
      inside: "第一个范围在第二个里面",
      partial: "两个范围部分重叠",
      masked: "至少有一个地址已按前缀做了掩码。",
      ok: "冲突是指闭区间有重叠。",
      errors: {
        empty: "请至少填写一个 IPv4 前缀。",
        limit: "最多填写 64 个前缀。",
        line: "第 {line} 行不是 IPv4 前缀：{raw}"
      }
    },
    es: {
      dash: "—",
      formula: "Se enmascararon {count} prefijos y se compararon por pares. Pares que se solapan: {conflicts}.",
      clear: "Ningún par se solapa.",
      conflict: "Al menos un par se solapa.",
      equal: "rangos iguales",
      contains: "el primer rango contiene al segundo",
      inside: "el primer rango está dentro del segundo",
      partial: "los rangos se solapan en parte",
      masked: "Al menos una dirección se enmascaró a su prefijo.",
      ok: "Un conflicto es cualquier rango inclusivo que se solapa.",
      errors: {
        empty: "Escriba al menos un prefijo IPv4.",
        limit: "Escriba como máximo 64 prefijos.",
        line: "La línea {line} no es un prefijo IPv4: {raw}"
      }
    },
    id: {
      dash: "—",
      formula: "{count} prefiks dimask dan dibandingkan berpasangan. Pasangan yang tumpang tindih: {conflicts}.",
      clear: "Tidak ada pasangan yang tumpang tindih.",
      conflict: "Setidaknya satu pasangan tumpang tindih.",
      equal: "rentang sama",
      contains: "rentang pertama memuat rentang kedua",
      inside: "rentang pertama berada di dalam rentang kedua",
      partial: "rentang saling tumpang tindih sebagian",
      masked: "Setidaknya satu alamat dimask ke prefiksnya.",
      ok: "Konflik adalah rentang inklusif yang saling tumpang tindih.",
      errors: {
        empty: "Isi setidaknya satu prefiks IPv4.",
        limit: "Isi paling banyak 64 prefiks.",
        line: "Baris {line} bukan prefiks IPv4: {raw}"
      }
    },
    "pt-BR": {
      dash: "—",
      formula: "{count} prefixos foram mascarados e comparados em pares. Pares que se sobrepõem: {conflicts}.",
      clear: "Nenhum par se sobrepõe.",
      conflict: "Pelo menos um par se sobrepõe.",
      equal: "faixas iguais",
      contains: "a primeira faixa contém a segunda",
      inside: "a primeira faixa está dentro da segunda",
      partial: "as faixas se sobrepõem em parte",
      masked: "Pelo menos um endereço foi mascarado no prefixo.",
      ok: "Um conflito é qualquer faixa inclusiva que se sobrepõe.",
      errors: {
        empty: "Informe pelo menos um prefixo IPv4.",
        limit: "Informe no máximo 64 prefixos.",
        line: "A linha {line} não é um prefixo IPv4: {raw}"
      }
    }
  };

  function fill(template, map) {
    return template.replace(/\{(\w+)\}/g, function (_, key) { return map[key]; });
  }

  function render() {
    var copy = COPY[locale] || COPY.en;
    var result = engine.calculate({ list: $("cidrList").value });
    $("formError").textContent = "";
    if (!result.ok) {
      lastOk = false;
      text("prefixCount", copy.dash);
      text("conflictCount", copy.dash);
      text("pairList", copy.dash);
      text("formulaLine", "");
      text("statusBadge", copy.dash);
      $("statusBadge").className = "status-badge";
      $("flagList").textContent = "";
      $("formError").textContent = fill(copy.errors[result.error] || copy.errors.line, { line: String(result.line || ""), raw: result.raw || "" });
      return;
    }
    lastOk = true;
    text("prefixCount", String(result.entries.length));
    text("conflictCount", String(result.conflicts.length));
    var rows = result.conflicts.map(function (item) {
      return esc(item.a.name) + " " + esc(item.a.cidr.network) + " · " + esc(item.b.name) + " " + esc(item.b.cidr.network) + " — " + esc(copy[item.relation]);
    });
    text("pairList", rows.length ? rows.join(" | ") : copy.clear);
    text("formulaLine", fill(copy.formula, { count: String(result.entries.length), conflicts: String(result.conflicts.length) }));
    text("statusBadge", result.clear ? copy.clear : copy.conflict);
    $("statusBadge").className = result.clear ? "status-badge status-ok" : "status-badge status-check";
    var flags = [copy.ok];
    if (result.entries.some(function (entry) { return entry.cidr.masked; })) flags.push(copy.masked);
    $("flagList").innerHTML = "<ul><li>" + flags.map(esc).join("</li><li>") + "</li></ul>";
  }

  function text(id, value) { $(id).textContent = value; }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    $("cidrList").value = preset.list;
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
  $("calculate").addEventListener("click", render);
  $("resetBtn").addEventListener("click", function () { applyPreset("example"); });
  $("cidrList").addEventListener("input", render);
  render();
})();
