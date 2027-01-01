(function () {
  "use strict";
  var engine = window.NELTrainingFabric;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var FIELDS = ["hostCount", "nicsPerHost", "nicGbps", "leafCount", "downlinksPerLeaf", "uplinksPerLeaf", "uplinkGbps", "spineCount"];
  var comma = locale === "es" || locale === "id" || locale === "pt-BR";

  function num(value, digits) {
    if (value == null || !Number.isFinite(value)) return "—";
    var text = digits == null ? String(value) : value.toFixed(digits).replace(/\.?0+$/, "");
    if (comma) text = text.replace(".", ",");
    return text;
  }

  var COPY = {
    en: {
      dash: "—",
      formula: "Demand = {hosts} × {nics} × {nic} = {demand} Gbps. Uplink capacity = {leaves} × {uplinks} × {up} = {uplinkCap} Gbps. Oversubscription = {demand} / {uplinkCap} = {over}. N-1 capacity = {leaves} × {n1} × {up} = {n1cap} Gbps.",
      ports: "Hosts that fit = floor({ports} / {nics}) = {fit}. Spine-facing ports = {spinePorts}. Ports per spine = {spinePorts} / {spines} = {each}.",
      noN1: "Each leaf has one uplink, so removing one uplink leaves no uplink capacity.",
      fit: "The host count fits in the downlink ports.",
      portShort: "The host count needs more downlink ports than the leaves provide.",
      downOk: "Host demand is within the downlink capacity at the NIC rate you entered.",
      downOver: "Host demand is larger than the downlink capacity at the NIC rate you entered.",
      even: "Spine-facing ports divide evenly by the spine count.",
      uneven: "Spine-facing ports do not divide evenly by the spine count.",
      ok: "Oversubscription is host demand divided by leaf uplink capacity.",
      errors: {
        hosts: "Host count must be a whole number from 1 to 1000000.",
        nics: "NICs per host must be a whole number from 1 to 64.",
        nicRate: "NIC rate must be greater than 0 and at most 100000 Gbps.",
        leaves: "Leaf count must be a whole number from 1 to 100000.",
        downlinks: "Downlinks per leaf must be a whole number from 1 to 100000.",
        uplinks: "Uplinks per leaf must be a whole number from 1 to 100000.",
        uplinkRate: "Uplink rate must be greater than 0 and at most 100000 Gbps.",
        spines: "Spine count must be a whole number from 1 to 100000.",
        overflow: "That product is too large to calculate."
      }
    },
    zh: {
      dash: "—",
      formula: "需求 = {hosts} × {nics} × {nic} = {demand} Gbps。上联容量 = {leaves} × {uplinks} × {up} = {uplinkCap} Gbps。超分比 = {demand} / {uplinkCap} = {over}。N-1 容量 = {leaves} × {n1} × {up} = {n1cap} Gbps。",
      ports: "放得下的主机数 = floor({ports} / {nics}) = {fit}。面向脊的端口 = {spinePorts}。每台脊的端口 = {spinePorts} / {spines} = {each}。",
      noN1: "每台叶只有一条上联，去掉一条后没有剩余上联容量。",
      fit: "主机数放得进下联端口。",
      portShort: "主机数需要的下联端口多于叶交换机提供的端口。",
      downOk: "按你填入的网卡速率，主机需求没有超过下联容量。",
      downOver: "按你填入的网卡速率，主机需求大于下联容量。",
      even: "面向脊的端口数可以被脊交换机数量整除。",
      uneven: "面向脊的端口数不能被脊交换机数量整除。",
      ok: "超分比是主机需求除以叶上联容量。",
      errors: {
        hosts: "主机数必须是 1 到 1000000 的整数。",
        nics: "每台主机的网卡数必须是 1 到 64 的整数。",
        nicRate: "网卡速率必须大于 0，且不超过 100000 Gbps。",
        leaves: "叶交换机数量必须是 1 到 100000 的整数。",
        downlinks: "每台叶的下联数必须是 1 到 100000 的整数。",
        uplinks: "每台叶的上联数必须是 1 到 100000 的整数。",
        uplinkRate: "上联速率必须大于 0，且不超过 100000 Gbps。",
        spines: "脊交换机数量必须是 1 到 100000 的整数。",
        overflow: "这个乘积太大，无法计算。"
      }
    },
    es: {
      dash: "—",
      formula: "Demanda = {hosts} × {nics} × {nic} = {demand} Gbps. Capacidad de uplink = {leaves} × {uplinks} × {up} = {uplinkCap} Gbps. Sobresuscripción = {demand} / {uplinkCap} = {over}. Capacidad N-1 = {leaves} × {n1} × {up} = {n1cap} Gbps.",
      ports: "Hosts que caben = floor({ports} / {nics}) = {fit}. Puertos hacia spine = {spinePorts}. Puertos por spine = {spinePorts} / {spines} = {each}.",
      noN1: "Cada leaf tiene un uplink, así que al quitar uno no queda capacidad de uplink.",
      fit: "La cantidad de hosts cabe en los puertos de downlink.",
      portShort: "Los hosts necesitan más puertos de downlink que los que dan los leaf.",
      downOk: "La demanda cabe en la capacidad de downlink a la tasa de NIC que usted escribió.",
      downOver: "La demanda es mayor que la capacidad de downlink a la tasa de NIC que usted escribió.",
      even: "Los puertos hacia spine se dividen de forma exacta entre los spine.",
      uneven: "Los puertos hacia spine no se dividen de forma exacta entre los spine.",
      ok: "La sobresuscripción es la demanda de hosts dividida por la capacidad de uplink de los leaf.",
      errors: {
        hosts: "La cantidad de hosts debe ser un entero de 1 a 1000000.",
        nics: "Las NIC por host deben ser un entero de 1 a 64.",
        nicRate: "La tasa de la NIC debe ser mayor que 0 y como máximo 100000 Gbps.",
        leaves: "La cantidad de leaf debe ser un entero de 1 a 100000.",
        downlinks: "Los downlinks por leaf deben ser un entero de 1 a 100000.",
        uplinks: "Los uplinks por leaf deben ser un entero de 1 a 100000.",
        uplinkRate: "La tasa de uplink debe ser mayor que 0 y como máximo 100000 Gbps.",
        spines: "La cantidad de spine debe ser un entero de 1 a 100000.",
        overflow: "Ese producto es demasiado grande para calcularlo."
      }
    },
    id: {
      dash: "—",
      formula: "Kebutuhan = {hosts} × {nics} × {nic} = {demand} Gbps. Kapasitas uplink = {leaves} × {uplinks} × {up} = {uplinkCap} Gbps. Oversubscription = {demand} / {uplinkCap} = {over}. Kapasitas N-1 = {leaves} × {n1} × {up} = {n1cap} Gbps.",
      ports: "Host yang muat = floor({ports} / {nics}) = {fit}. Port ke spine = {spinePorts}. Port per spine = {spinePorts} / {spines} = {each}.",
      noN1: "Setiap leaf hanya punya satu uplink, jadi menghapus satu uplink tidak menyisakan kapasitas uplink.",
      fit: "Jumlah host muat di port downlink.",
      portShort: "Jumlah host membutuhkan lebih banyak port downlink daripada yang disediakan leaf.",
      downOk: "Kebutuhan host masih di dalam kapasitas downlink pada laju NIC yang Anda isi.",
      downOver: "Kebutuhan host lebih besar daripada kapasitas downlink pada laju NIC yang Anda isi.",
      even: "Port ke spine habis dibagi jumlah spine.",
      uneven: "Port ke spine tidak habis dibagi jumlah spine.",
      ok: "Oversubscription adalah kebutuhan host dibagi kapasitas uplink leaf.",
      errors: {
        hosts: "Jumlah host harus bilangan bulat dari 1 sampai 1000000.",
        nics: "NIC per host harus bilangan bulat dari 1 sampai 64.",
        nicRate: "Laju NIC harus lebih dari 0 dan paling tinggi 100000 Gbps.",
        leaves: "Jumlah leaf harus bilangan bulat dari 1 sampai 100000.",
        downlinks: "Downlink per leaf harus bilangan bulat dari 1 sampai 100000.",
        uplinks: "Uplink per leaf harus bilangan bulat dari 1 sampai 100000.",
        uplinkRate: "Laju uplink harus lebih dari 0 dan paling tinggi 100000 Gbps.",
        spines: "Jumlah spine harus bilangan bulat dari 1 sampai 100000.",
        overflow: "Hasil kali itu terlalu besar untuk dihitung."
      }
    },
    "pt-BR": {
      dash: "—",
      formula: "Demanda = {hosts} × {nics} × {nic} = {demand} Gbps. Capacidade de uplink = {leaves} × {uplinks} × {up} = {uplinkCap} Gbps. Sobressubscrição = {demand} / {uplinkCap} = {over}. Capacidade N-1 = {leaves} × {n1} × {up} = {n1cap} Gbps.",
      ports: "Hosts que cabem = floor({ports} / {nics}) = {fit}. Portas para o spine = {spinePorts}. Portas por spine = {spinePorts} / {spines} = {each}.",
      noN1: "Cada leaf tem um uplink, então remover um uplink não deixa capacidade de uplink.",
      fit: "A quantidade de hosts cabe nas portas de downlink.",
      portShort: "Os hosts precisam de mais portas de downlink do que os leaves oferecem.",
      downOk: "A demanda cabe na capacidade de downlink na taxa de NIC que você informou.",
      downOver: "A demanda é maior que a capacidade de downlink na taxa de NIC que você informou.",
      even: "As portas para o spine dividem exatamente pela quantidade de spines.",
      uneven: "As portas para o spine não dividem exatamente pela quantidade de spines.",
      ok: "A sobressubscrição é a demanda dos hosts dividida pela capacidade de uplink dos leaves.",
      errors: {
        hosts: "A quantidade de hosts deve ser um inteiro de 1 a 1000000.",
        nics: "NICs por host devem ser um inteiro de 1 a 64.",
        nicRate: "A taxa da NIC deve ser maior que 0 e no máximo 100000 Gbps.",
        leaves: "A quantidade de leaves deve ser um inteiro de 1 a 100000.",
        downlinks: "Downlinks por leaf devem ser um inteiro de 1 a 100000.",
        uplinks: "Uplinks por leaf devem ser um inteiro de 1 a 100000.",
        uplinkRate: "A taxa de uplink deve ser maior que 0 e no máximo 100000 Gbps.",
        spines: "A quantidade de spines deve ser um inteiro de 1 a 100000.",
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
      ["demand", "uplinkCap", "oversub", "n1", "hostsFit", "perSpine"].forEach(function (id) { text(id, copy.dash); });
      text("formulaLine", "");
      text("statusBadge", copy.dash);
      $("statusBadge").className = "status-badge";
      $("flagList").textContent = "";
      $("formError").textContent = copy.errors[result.error] || copy.errors.overflow;
      return;
    }
    lastOk = true;
    var map = {
      hosts: num(result.hosts),
      nics: num(result.nics),
      nic: num(result.nicGbps, 4),
      demand: num(result.demand, 4),
      leaves: num(result.leaves),
      uplinks: num(result.uplinks),
      up: num(result.uplinkGbps, 4),
      uplinkCap: num(result.uplinkGbpsTotal, 4),
      over: num(result.oversubscription, 4),
      n1: num(result.n1Uplinks),
      n1cap: num(result.n1Gbps, 4),
      ports: num(result.downlinkPorts),
      fit: num(result.hostsFit),
      spinePorts: num(result.uplinkPorts),
      spines: num(result.spines),
      each: num(result.portsPerSpine, 4)
    };
    text("demand", num(result.demand, 4) + " Gbps");
    text("uplinkCap", num(result.uplinkGbpsTotal, 4) + " Gbps");
    text("oversub", num(result.oversubscription, 4));
    text("n1", result.n1Gbps > 0 ? num(result.n1Oversubscription, 4) : copy.dash);
    text("hostsFit", num(result.hostsFit));
    text("perSpine", num(result.portsPerSpine, 4));
    var formula = fill(copy.formula, map) + " " + fill(copy.ports, map);
    if (result.n1Gbps === 0) formula += " " + copy.noN1;
    text("formulaLine", formula);
    text("statusBadge", copy.ok);
    $("statusBadge").className = "status-badge status-ok";
    var flags = [
      result.hostsFitInPorts ? copy.fit : copy.portShort,
      result.demandFitsDownlinks ? copy.downOk : copy.downOver,
      result.spineEven ? copy.even : copy.uneven
    ];
    if (result.n1Gbps === 0) flags.push(copy.noN1);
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
