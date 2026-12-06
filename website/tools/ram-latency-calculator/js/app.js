(function () {
  "use strict";

  var engine = window.NELRamLatency;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;

  var COPY = {
    en: {
      dash: "—",
      ns: "{n}\u00a0ns",
      mhz: "{n}\u00a0MHz",
      formula: "CAS = {cl} × 2000 / {rate} = {ns} ns. Clock = {rate} / 2 = {mhz} MHz.",
      note: "MT/s is the data transfer rate. MHz here is the memory clock. For DDR the data rate is twice the clock, so DDR5-5600 is a 2800 MHz clock.",
      colKit: "Kit",
      colRate: "MT/s",
      colCl: "CL",
      colNs: "First word",
      colClock: "Clock",
      errors: {
        rate: "Enter a data rate from just above 0 to 20000 MT/s.",
        cycles: "CL, tRCD, tRP and tRAS must be whole cycle counts from 1 to 200."
      }
    },
    zh: {
      dash: "—",
      ns: "{n}\u00a0ns",
      mhz: "{n}\u00a0MHz",
      formula: "CAS = {cl} × 2000 / {rate} = {ns} ns。时钟 = {rate} / 2 = {mhz} MHz。",
      note: "MT/s 是数据传输速率。这里的 MHz 是内存时钟。DDR 的数据速率通常是时钟的两倍，所以 DDR5-5600 的时钟是 2800 MHz。",
      colKit: "套条",
      colRate: "MT/s",
      colCl: "CL",
      colNs: "首字延迟",
      colClock: "时钟",
      errors: {
        rate: "数据速率须大于 0，且不超过 20000 MT/s。",
        cycles: "CL、tRCD、tRP 和 tRAS 必须是 1 到 200 的整数周期。"
      }
    },
    es: {
      dash: "—",
      ns: "{n}\u00a0ns",
      mhz: "{n}\u00a0MHz",
      formula: "CAS = {cl} × 2000 / {rate} = {ns} ns. Reloj = {rate} / 2 = {mhz} MHz.",
      note: "MT/s es la tasa de transferencia de datos. MHz aquí es el reloj de la memoria. En DDR la tasa de datos suele ser el doble del reloj, así que DDR5-5600 es un reloj de 2800 MHz.",
      colKit: "Kit",
      colRate: "MT/s",
      colCl: "CL",
      colNs: "Primera palabra",
      colClock: "Reloj",
      errors: {
        rate: "Introduzca una tasa de datos mayor que 0 y de hasta 20000 MT/s.",
        cycles: "CL, tRCD, tRP y tRAS deben ser ciclos enteros de 1 a 200."
      }
    },
    id: {
      dash: "—",
      ns: "{n}\u00a0ns",
      mhz: "{n}\u00a0MHz",
      formula: "CAS = {cl} × 2000 / {rate} = {ns} ns. Jam = {rate} / 2 = {mhz} MHz.",
      note: "MT/s adalah laju transfer data. MHz di sini adalah jam memori. Pada DDR, laju data biasanya dua kali jam, jadi DDR5-5600 adalah jam 2800 MHz.",
      colKit: "Kit",
      colRate: "MT/s",
      colCl: "CL",
      colNs: "Kata pertama",
      colClock: "Jam",
      errors: {
        rate: "Masukkan laju data di atas 0 sampai 20000 MT/s.",
        cycles: "CL, tRCD, tRP, dan tRAS harus bilangan siklus bulat dari 1 sampai 200."
      }
    },
    "pt-BR": {
      dash: "—",
      ns: "{n}\u00a0ns",
      mhz: "{n}\u00a0MHz",
      formula: "CAS = {cl} × 2000 / {rate} = {ns} ns. Clock = {rate} / 2 = {mhz} MHz.",
      note: "MT/s é a taxa de transferência de dados. MHz aqui é o clock da memória. Em DDR a taxa de dados costuma ser o dobro do clock, então DDR5-5600 é um clock de 2800 MHz.",
      colKit: "Kit",
      colRate: "MT/s",
      colCl: "CL",
      colNs: "Primeira palavra",
      colClock: "Clock",
      errors: {
        rate: "Informe uma taxa de dados maior que 0 e de até 20000 MT/s.",
        cycles: "CL, tRCD, tRP e tRAS devem ser ciclos inteiros de 1 a 200."
      }
    }
  };

  var copy = COPY[locale] || COPY.en;

  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] == null ? "" : String(values[key]);
    });
  }

  function ns(value) {
    return '<span class="unit-pair">' + fill(copy.ns, { n: value.toFixed(2) }) + "</span>";
  }

  function text(id, html) {
    var node = $(id);
    if (node) node.innerHTML = html;
  }

  function read() {
    return {
      dataRate: $("dataRate").value,
      cl: $("cl").value,
      trcd: $("trcd").value,
      trp: $("trp").value,
      tras: $("tras").value
    };
  }

  function paintKits(kits, activeRate, activeCl) {
    var head = $("kitHead");
    var body = $("kitBody");
    head.innerHTML = "";
    body.innerHTML = "";
    [copy.colKit, copy.colRate, copy.colCl, copy.colNs, copy.colClock].forEach(function (label) {
      var th = document.createElement("th");
      th.textContent = label;
      head.appendChild(th);
    });
    kits.forEach(function (kit) {
      var tr = document.createElement("tr");
      if (kit.dataRate === activeRate && kit.cl === activeCl) tr.className = "is-active";
      [kit.id, String(kit.dataRate), String(kit.cl), kit.casNs.toFixed(2) + "\u00a0ns", kit.clockMhz.toFixed(0) + "\u00a0MHz"].forEach(function (value) {
        var td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
  }

  function render() {
    var result = engine.calculate(read());
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      ["casNs", "trcdNs", "trpNs", "trasNs", "clockOut"].forEach(function (id) { text(id, copy.dash); });
      text("formulaLine", "");
      text("clockNote", "");
      $("kitBody").innerHTML = "";
      return;
    }
    text("formulaLine", fill(copy.formula, {
      cl: String(result.cl.cycles),
      rate: String(result.dataRate),
      ns: result.cl.ns.toFixed(2),
      mhz: result.clockMhz.toFixed(result.clockMhz % 1 ? 1 : 0)
    }));
    text("casNs", ns(result.cl.ns));
    text("trcdNs", ns(result.trcd.ns));
    text("trpNs", ns(result.trp.ns));
    text("trasNs", ns(result.tras.ns));
    text("clockOut", '<span class="unit-pair">' + fill(copy.mhz, { n: result.clockMhz.toFixed(result.clockMhz % 1 ? 1 : 0) }) + "</span>");
    text("clockNote", copy.note);
    paintKits(result.kits, result.dataRate, result.cl.cycles);
  }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    Object.keys(preset).forEach(function (key) {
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
  ["dataRate", "cl", "trcd", "trp", "tras"].forEach(function (id) {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });
  var reset = $("resetBtn");
  if (reset) reset.addEventListener("click", function () { applyPreset("ddr5-5600-cl40"); });
  render();
})();
