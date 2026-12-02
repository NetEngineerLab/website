(function () {
  "use strict";
  var currentValid = false;
  window.NELToolInputController = {
    calculate: calc,
    managesValidation: true,
    isValid: function () { return currentValid; },
    invalidate: function () { currentValid = false; },
    resultActions: "",
    resultValues: "#onuCount,#worstPower,#marginDb,#marginBadge",
    resultDetails: "#stageTable,#cascadeDiagram",
    validation: "#ftthError",
    inputControls: "#preset,#topology,#txPower,#rxSensitivity,#feederKm,#distributionKm,#wavelength,#attenuation,#spliceCount,#spliceLoss,#connectorCount,#connectorLoss,#stage1,#stage2,#hubs,#tapRatio,#localSplit,#engineeringMargin"
  };

  var htmlLang = (document.documentElement.lang || "en").toLowerCase();
  var lang = htmlLang.indexOf("zh") === 0 ? "zh" : htmlLang.indexOf("es") === 0 ? "es" : htmlLang === "id" || htmlLang.indexOf("id-") === 0 ? "id" : htmlLang.indexOf("pt") === 0 ? "pt" : "en";
  var copy = {
    en: {
      invalid: "Check the cascade inputs. Lengths, loss values and the engineering margin cannot be negative, and each splitter stage has to stay inside its ratio list.",
      pass: "Pass", warn: "Warn", fail: "Fail",
      stages: { feeder: "Feeder fiber", stage1: "Stage 1 splitter", distribution: "Distribution fiber", stage2: "Stage 2 splitter", splices: "Splices", connectors: "Connectors", through: "Tap through path", drop: "Tap drop port", local: "Local splitter" },
      nodes: { olt: "OLT", stage1In: "Stage 1 in", stage1Out: "Stage 1 out", stage2In: "Stage 2 in", onu: "ONU", hub: "FAT" },
      cols: ["Stage", "Loss (dB)", "Cumulative (dB)", "Power (dBm)"],
      onu: "ONUs", margin: "Worst-case margin"
    },
    zh: {
      invalid: "请检查级联输入。长度、损耗和工程余量不能为负，每一级分光比必须留在可选范围内。",
      pass: "通过", warn: "预警", fail: "不足",
      stages: { feeder: "馈线光纤", stage1: "一级分光器", distribution: "配线光纤", stage2: "二级分光器", splices: "熔接点", connectors: "连接器", through: "分路器直通", drop: "分路器下路", local: "本地分光器" },
      nodes: { olt: "OLT", stage1In: "一级入口", stage1Out: "一级出口", stage2In: "二级入口", onu: "ONU", hub: "分纤箱" },
      cols: ["区段", "损耗 (dB)", "累计 (dB)", "光功率 (dBm)"],
      onu: "ONU", margin: "最差余量"
    },
    es: {
      invalid: "Revise la cascada. Las longitudes, las pérdidas y el margen de ingeniería no pueden ser negativos, y cada etapa debe permanecer en su lista de relaciones.",
      pass: "Pasa", warn: "Aviso", fail: "Falla",
      stages: { feeder: "Fibra de alimentación", stage1: "Divisor de etapa 1", distribution: "Fibra de distribución", stage2: "Divisor de etapa 2", splices: "Empalmes", connectors: "Conectores", through: "Paso directo del tap", drop: "Puerto de derivación", local: "Divisor local" },
      nodes: { olt: "OLT", stage1In: "Entrada 1", stage1Out: "Salida 1", stage2In: "Entrada 2", onu: "ONU", hub: "FAT" },
      cols: ["Etapa", "Pérdida (dB)", "Acumulada (dB)", "Potencia (dBm)"],
      onu: "ONU", margin: "Margen peor"
    },
    id: {
      invalid: "Periksa masukan kaskade. Panjang, rugi, dan margin rekayasa tidak boleh negatif, dan setiap tahap harus tetap pada daftar rasionya.",
      pass: "Lolos", warn: "Waspada", fail: "Gagal",
      stages: { feeder: "Serat feeder", stage1: "Splitter tahap 1", distribution: "Serat distribusi", stage2: "Splitter tahap 2", splices: "Sambungan", connectors: "Konektor", through: "Jalur terus tap", drop: "Port drop tap", local: "Splitter lokal" },
      nodes: { olt: "OLT", stage1In: "Masuk 1", stage1Out: "Keluar 1", stage2In: "Masuk 2", onu: "ONU", hub: "FAT" },
      cols: ["Tahap", "Rugi (dB)", "Kumulatif (dB)", "Daya (dBm)"],
      onu: "ONU", margin: "Margin terburuk"
    },
    pt: {
      invalid: "Confira a cascata. Comprimentos, perdas e a margem de engenharia não podem ser negativos, e cada estágio precisa permanecer na lista de razões.",
      pass: "Aprovado", warn: "Alerta", fail: "Reprovado",
      stages: { feeder: "Fibra alimentadora", stage1: "Divisor do estágio 1", distribution: "Fibra de distribuição", stage2: "Divisor do estágio 2", splices: "Emendas", connectors: "Conectores", through: "Passagem do tap", drop: "Porta de derivação", local: "Divisor local" },
      nodes: { olt: "OLT", stage1In: "Entrada 1", stage1Out: "Saída 1", stage2In: "Entrada 2", onu: "ONU", hub: "FAT" },
      cols: ["Estágio", "Perda (dB)", "Acumulada (dB)", "Potência (dBm)"],
      onu: "ONUs", margin: "Margem pior"
    }
  }[lang];

  function $(id) { return document.getElementById(id); }
  function n(id) { return Number($(id).value); }
  function db(value) { return Number(value).toFixed(2); }
  function esc(value) {
    return String(value).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[ch];
    });
  }

  function collect() {
    return {
      preset: $("preset").value,
      topology: $("topology").value,
      txPower: n("txPower"),
      rxSensitivity: n("rxSensitivity"),
      feederKm: n("feederKm"),
      distributionKm: n("distributionKm"),
      wavelength: $("wavelength").value,
      attenuation: n("attenuation"),
      spliceCount: n("spliceCount"),
      spliceLoss: n("spliceLoss"),
      connectorCount: n("connectorCount"),
      connectorLoss: n("connectorLoss"),
      stage1: n("stage1"),
      stage2: n("stage2"),
      hubs: n("hubs"),
      tapRatio: $("tapRatio").value,
      localSplit: n("localSplit"),
      engineeringMargin: n("engineeringMargin")
    };
  }

  function applyPreset() {
    var preset = window.NELFtthCascadeEngine.PRESETS[$("preset").value];
    if (!preset) return;
    $("txPower").value = String(preset.txPower);
    $("rxSensitivity").value = String(preset.rxSensitivity);
    $("wavelength").value = preset.wavelength;
    $("attenuation").value = String(preset.attenuation);
  }

  function syncTopology() {
    var tap = $("topology").value === "tap";
    document.querySelectorAll("[data-topology='balanced']").forEach(function (node) { node.hidden = tap; });
    document.querySelectorAll("[data-topology='tap']").forEach(function (node) { node.hidden = !tap; });
  }

  function badge(status) {
    var node = $("marginBadge");
    node.textContent = copy[status];
    node.className = "ftth-badge ftth-" + status;
  }

  function table(result) {
    var head = "<tr>" + copy.cols.map(function (label) { return "<th scope=\"col\">" + esc(label) + "</th>"; }).join("") + "</tr>";
    var body = result.rows.map(function (item) {
      return "<tr><th scope=\"row\">" + esc(copy.stages[item.key]) + "</th><td class=\"num\">" + db(item.loss) + "</td><td class=\"num\">" + db(item.cumulative) + "</td><td class=\"num\">" + db(item.power) + "</td></tr>";
    }).join("");
    $("stageTable").innerHTML = "<thead>" + head + "</thead><tbody>" + body + "</tbody>";
  }

  var narrowDrawn = null;

  function schematic(result) {
    var items;
    if (result.topology === "balanced") {
      items = [
        { label: copy.nodes.olt, power: result.nodes[0].power },
        { label: copy.nodes.stage1In, power: result.nodes[1].power },
        { label: copy.nodes.stage1Out, power: result.nodes[2].power },
        { label: copy.nodes.stage2In, power: result.nodes[3].power },
        { label: copy.nodes.onu + " × " + result.onuCount, power: result.nodes[4].power, tone: result.status }
      ];
    } else {
      items = [{ label: copy.nodes.olt, power: result.nodes[0].power }];
      result.hubs.forEach(function (hub, index) {
        items.push({
          label: copy.nodes.hub + " " + (index + 1),
          power: hub.power,
          tone: index === result.worstHub ? result.status : ""
        });
      });
    }
    var narrow = window.matchMedia("(max-width: 800px)").matches;
    var cols = narrow ? 1 : Math.min(items.length > 4 ? 3 : 2, items.length);
    var cardW = narrow ? 312 : 196;
    var cardH = 86;
    var gapX = narrow ? 0 : 28;
    var gapY = 22;
    var rows = Math.ceil(items.length / cols);
    var width = cols * cardW + Math.max(0, cols - 1) * gapX + 8;
    var height = rows * cardH + Math.max(0, rows - 1) * gapY + 8;
    var parts = ["<svg viewBox=\"0 0 " + width + " " + height + "\" role=\"img\" class=\"ftth-svg\">"];
    items.forEach(function (item, index) {
      var col = index % cols;
      var row = Math.floor(index / cols);
      var x = 4 + col * (cardW + gapX);
      var y = 4 + row * (cardH + gapY);
      if (index > 0) {
        var prevCol = (index - 1) % cols;
        var prevRow = Math.floor((index - 1) / cols);
        var px = 4 + prevCol * (cardW + gapX);
        var py = 4 + prevRow * (cardH + gapY);
        if (prevRow === row) {
          parts.push("<path d=\"M" + (px + cardW) + " " + (py + cardH / 2) + " H" + x + "\"></path>");
        } else {
          var midY = py + cardH + gapY / 2;
          parts.push("<path d=\"M" + (px + cardW / 2) + " " + (py + cardH) + " V" + midY + " H" + (x + cardW / 2) + " V" + y + "\"></path>");
        }
      }
      parts.push("<g class=\"ftth-node" + (item.tone ? " is-" + item.tone : "") + "\"><rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + cardW + "\" height=\"" + cardH + "\" rx=\"14\"></rect>");
      parts.push("<text class=\"ftth-node-title\" x=\"" + (x + cardW / 2) + "\" y=\"" + (y + 32) + "\">" + esc(item.label) + "</text>");
      parts.push("<text class=\"ftth-node-power\" x=\"" + (x + cardW / 2) + "\" y=\"" + (y + 60) + "\">" + esc(db(item.power) + " dBm") + "</text></g>");
    });
    parts.push("</svg>");
    $("cascadeDiagram").innerHTML = parts.join("");
    narrowDrawn = window.matchMedia("(max-width: 800px)").matches;
  }

  function calc() {
    try {
      currentValid = false;
      syncTopology();
      var result = window.NELFtthCascadeEngine.calculate(collect());
      if (!result.ok) {
        $("ftthError").hidden = false;
        $("ftthError").textContent = copy.invalid;
        $("cascadeResult").hidden = true;
        return;
      }
      currentValid = true;
      $("ftthError").hidden = true;
      $("cascadeResult").hidden = false;
      $("onuCount").textContent = String(result.onuCount);
      $("worstPower").textContent = db(result.worstPower) + " dBm";
      $("marginDb").textContent = db(result.margin) + " dB";
      $("distance").value = String(result.handoff.distance);
      $("otherLoss").value = String(result.handoff.otherLoss);
      badge(result.status);
      table(result);
      schematic(result);
    } finally {
      if (window.NELToolInputController.sync) window.NELToolInputController.sync();
    }
  }

  $("preset").addEventListener("change", function () { applyPreset(); calc(); });
  document.querySelectorAll("#calculator input, #calculator select").forEach(function (control) {
    if (control.id === "preset") return;
    control.addEventListener("input", calc);
    control.addEventListener("change", calc);
  });
  $("resetBtn").addEventListener("click", function () {
    document.querySelectorAll("#calculator input, #calculator select").forEach(function (control) {
      if (control.type === "hidden") return;
      if (control.tagName === "SELECT") control.value = control.querySelector("[selected]") ? control.querySelector("[selected]").value : control.options[0].value;
      else control.value = control.defaultValue;
    });
    applyPreset();
    calc();
  });
  window.addEventListener("resize", function () {
    var narrow = window.matchMedia("(max-width: 800px)").matches;
    if (narrow !== narrowDrawn) calc();
  });
  applyPreset();
  calc();
})();
