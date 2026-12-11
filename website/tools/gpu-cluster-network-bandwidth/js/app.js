(function () {
  "use strict";
  var engine = window.NELGpuClusterBandwidth;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var FIELDS = ["gpuCount", "gpusPerServer", "nicsPerServer", "nicGbps", "railCount", "efficiencyPct"];
  var comma = locale === "es" || locale === "id" || locale === "pt-BR";

  function num(value, digits) {
    if (!Number.isFinite(value)) return "—";
    var text = digits == null ? String(value) : value.toFixed(digits).replace(/\.?0+$/, "");
    if (comma) text = text.replace(".", ",");
    return text;
  }

  var COPY = {
    en: {
      dash: "—",
      formula: "Servers = ceil({gpus} / {per}) = {servers}. NICs = {servers} × {nics} = {nicCount}. Aggregate = {nicCount} × {rate} Gbps = {agg} Gbps = {gbps} GB/s. Per GPU = {agg} / {gpus} = {each} Gbps. Effective = {agg} × {eff}% / 100 = {effective} Gbps.",
      rails: "Balanced NICs per rail = floor({nicCount} / {rails}) = {balanced}. Remainder NICs = {rem}. Per-rail line rate = {balanced} × {rate} = {railGbps} Gbps.",
      partial: "GPU count is not a multiple of GPUs per server. The last server is partial and is still counted with the full NIC count.",
      even: "GPU count divides evenly by GPUs per server.",
      remainder: "NIC count does not divide evenly by the rail count. The remainder NICs are not assigned to a balanced rail.",
      noRemainder: "NIC count divides evenly by the rail count.",
      ok: "Aggregate line rate is the NIC count times the rate you entered.",
      errors: {
        gpus: "GPU count must be a whole number from 1 to 1000000.",
        perServer: "GPUs per server must be a whole number from 1 to 1024.",
        nics: "NICs per server must be a whole number from 1 to 64.",
        rate: "NIC rate must be greater than 0 and at most 100000 Gbps.",
        rails: "Rail count must be a whole number from 1 to 256.",
        efficiency: "Efficiency must be greater than 0 and at most 100.",
        overflow: "That product is too large to calculate."
      }
    },
    zh: {
      dash: "—",
      formula: "服务器数 = ceil({gpus} / {per}) = {servers}。网卡数 = {servers} × {nics} = {nicCount}。合计 = {nicCount} × {rate} Gbps = {agg} Gbps = {gbps} GB/s。每 GPU = {agg} / {gpus} = {each} Gbps。有效速率 = {agg} × {eff}% / 100 = {effective} Gbps。",
      rails: "每轨均衡网卡 = floor({nicCount} / {rails}) = {balanced}。余下网卡 = {rem}。每轨线速 = {balanced} × {rate} = {railGbps} Gbps。",
      partial: "GPU 数量不能被每台服务器的 GPU 数整除。最后一台是不满配，仍按你填入的整台网卡数计算。",
      even: "GPU 数量可以被每台服务器的 GPU 数整除。",
      remainder: "网卡数不能被轨数整除。余下的网卡没有分进均衡的轨。",
      noRemainder: "网卡数可以被轨数整除。",
      ok: "合计线速是网卡数乘以你填入的速率。",
      errors: {
        gpus: "GPU 数量必须是 1 到 1000000 的整数。",
        perServer: "每台服务器的 GPU 数必须是 1 到 1024 的整数。",
        nics: "每台服务器的网卡数必须是 1 到 64 的整数。",
        rate: "网卡速率必须大于 0，且不超过 100000 Gbps。",
        rails: "轨数必须是 1 到 256 的整数。",
        efficiency: "效率必须大于 0，且不超过 100。",
        overflow: "这个乘积太大，无法计算。"
      }
    },
    es: {
      dash: "—",
      formula: "Servidores = ceil({gpus} / {per}) = {servers}. NIC = {servers} × {nics} = {nicCount}. Agregado = {nicCount} × {rate} Gbps = {agg} Gbps = {gbps} GB/s. Por GPU = {agg} / {gpus} = {each} Gbps. Efectivo = {agg} × {eff}% / 100 = {effective} Gbps.",
      rails: "NIC equilibradas por rail = floor({nicCount} / {rails}) = {balanced}. NIC restantes = {rem}. Tasa por rail = {balanced} × {rate} = {railGbps} Gbps.",
      partial: "La cantidad de GPU no es múltiplo de las GPU por servidor. El último servidor queda parcial y aun así usa la cantidad completa de NIC.",
      even: "La cantidad de GPU se divide de forma exacta entre las GPU por servidor.",
      remainder: "La cantidad de NIC no se divide de forma exacta entre los rails. Las NIC restantes no entran en un rail equilibrado.",
      noRemainder: "La cantidad de NIC se divide de forma exacta entre los rails.",
      ok: "La tasa agregada es la cantidad de NIC por la tasa que usted escribió.",
      errors: {
        gpus: "La cantidad de GPU debe ser un entero de 1 a 1000000.",
        perServer: "Las GPU por servidor deben ser un entero de 1 a 1024.",
        nics: "Las NIC por servidor deben ser un entero de 1 a 64.",
        rate: "La tasa de la NIC debe ser mayor que 0 y como máximo 100000 Gbps.",
        rails: "La cantidad de rails debe ser un entero de 1 a 256.",
        efficiency: "La eficiencia debe ser mayor que 0 y como máximo 100.",
        overflow: "Ese producto es demasiado grande para calcularlo."
      }
    },
    id: {
      dash: "—",
      formula: "Server = ceil({gpus} / {per}) = {servers}. NIC = {servers} × {nics} = {nicCount}. Agregat = {nicCount} × {rate} Gbps = {agg} Gbps = {gbps} GB/s. Per GPU = {agg} / {gpus} = {each} Gbps. Efektif = {agg} × {eff}% / 100 = {effective} Gbps.",
      rails: "NIC seimbang per rail = floor({nicCount} / {rails}) = {balanced}. Sisa NIC = {rem}. Laju per rail = {balanced} × {rate} = {railGbps} Gbps.",
      partial: "Jumlah GPU tidak habis dibagi GPU per server. Server terakhir tidak penuh dan tetap dihitung dengan jumlah NIC penuh.",
      even: "Jumlah GPU habis dibagi GPU per server.",
      remainder: "Jumlah NIC tidak habis dibagi jumlah rail. Sisa NIC tidak masuk rail yang seimbang.",
      noRemainder: "Jumlah NIC habis dibagi jumlah rail.",
      ok: "Laju agregat adalah jumlah NIC kali laju yang Anda isi.",
      errors: {
        gpus: "Jumlah GPU harus bilangan bulat dari 1 sampai 1000000.",
        perServer: "GPU per server harus bilangan bulat dari 1 sampai 1024.",
        nics: "NIC per server harus bilangan bulat dari 1 sampai 64.",
        rate: "Laju NIC harus lebih dari 0 dan paling tinggi 100000 Gbps.",
        rails: "Jumlah rail harus bilangan bulat dari 1 sampai 256.",
        efficiency: "Efisiensi harus lebih dari 0 dan paling tinggi 100.",
        overflow: "Hasil kali itu terlalu besar untuk dihitung."
      }
    },
    "pt-BR": {
      dash: "—",
      formula: "Servidores = ceil({gpus} / {per}) = {servers}. NICs = {servers} × {nics} = {nicCount}. Agregado = {nicCount} × {rate} Gbps = {agg} Gbps = {gbps} GB/s. Por GPU = {agg} / {gpus} = {each} Gbps. Efetivo = {agg} × {eff}% / 100 = {effective} Gbps.",
      rails: "NICs equilibradas por rail = floor({nicCount} / {rails}) = {balanced}. NICs restantes = {rem}. Taxa por rail = {balanced} × {rate} = {railGbps} Gbps.",
      partial: "A quantidade de GPUs não é múltipla das GPUs por servidor. O último servidor fica parcial e ainda usa a quantidade completa de NICs.",
      even: "A quantidade de GPUs divide exatamente pelas GPUs por servidor.",
      remainder: "A quantidade de NICs não divide exatamente pela quantidade de rails. As NICs restantes não entram em um rail equilibrado.",
      noRemainder: "A quantidade de NICs divide exatamente pela quantidade de rails.",
      ok: "A taxa agregada é a quantidade de NICs vezes a taxa que você informou.",
      errors: {
        gpus: "A quantidade de GPUs deve ser um inteiro de 1 a 1000000.",
        perServer: "GPUs por servidor devem ser um inteiro de 1 a 1024.",
        nics: "NICs por servidor devem ser um inteiro de 1 a 64.",
        rate: "A taxa da NIC deve ser maior que 0 e no máximo 100000 Gbps.",
        rails: "A quantidade de rails deve ser um inteiro de 1 a 256.",
        efficiency: "A eficiência deve ser maior que 0 e no máximo 100.",
        overflow: "Esse produto é grande demais para calcular."
      }
    }
  };

  function fill(template, map) {
    return template.replace(/\{(\w+)\}/g, function (_, key) { return map[key]; });
  }

  function read() {
    var input = {};
    FIELDS.forEach(function (id) { input[id] = $(id).value; });
    return input;
  }

  function text(id, value) { $(id).textContent = value; }

  function render() {
    var copy = COPY[locale] || COPY.en;
    var result = engine.calculate(read());
    $("formError").textContent = "";
    if (!result.ok) {
      lastOk = false;
      ["servers", "nicsOut", "aggregate", "perGpu", "effective", "perRail"].forEach(function (id) { text(id, copy.dash); });
      text("formulaLine", "");
      text("statusBadge", copy.dash);
      $("statusBadge").className = "status-badge";
      $("flagList").textContent = "";
      $("formError").textContent = copy.errors[result.error] || copy.errors.overflow;
      return;
    }
    lastOk = true;
    var map = {
      gpus: num(result.gpus),
      per: num(result.perServer),
      servers: num(result.servers),
      nics: num(result.nicsPerServer),
      nicCount: num(result.nics),
      rate: num(result.nicGbps, 4),
      agg: num(result.aggregateGbps, 4),
      gbps: num(result.decimalGBps, 4),
      each: num(result.perGpuGbps, 4),
      eff: num(result.efficiency, 4),
      effective: num(result.effectiveGbps, 4),
      rails: num(result.rails),
      balanced: num(result.balancedPerRail),
      rem: num(result.remainderNics),
      railGbps: num(result.perRailGbps, 4)
    };
    text("servers", num(result.servers));
    text("nicsOut", num(result.nics));
    text("aggregate", num(result.aggregateGbps, 4) + " Gbps · " + num(result.decimalGBps, 4) + " GB/s");
    text("perGpu", num(result.perGpuGbps, 4) + " Gbps");
    text("effective", num(result.effectiveGbps, 4) + " Gbps");
    text("perRail", num(result.perRailGbps, 4) + " Gbps");
    text("formulaLine", fill(copy.formula, map) + " " + fill(copy.rails, map));
    text("statusBadge", copy.ok);
    $("statusBadge").className = "status-badge status-ok";
    var flags = [result.partial ? copy.partial : copy.even, result.remainderNics ? copy.remainder : copy.noRemainder];
    $("flagList").innerHTML = "<ul><li>" + flags.join("</li><li>") + "</li></ul>";
  }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    FIELDS.forEach(function (id) { $(id).value = preset[id]; });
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
  FIELDS.forEach(function (id) { $(id).addEventListener("input", render); });
  render();
})();
