(function () {
  "use strict";

  var engine = window.NELMtsToMhz;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var last = null;

  var COPY = {
    en: {
      dash: "—",
      ready: "Result updated from the current inputs.",
      invalid: "Check the highlighted limit. The previous result has been cleared.",
      formulaMts: "{mts} MT/s / 2 = {mhz} MHz I/O clock. Peak GB/s = {mts} × 8 / 1000.",
      formulaMhz: "{mhz} MHz × 2 = {mts} MT/s. Peak GB/s = {mts} × 8 / 1000.",
      jedec: "JEDEC DDR I/O clock is half the MT/s figure. CPU-Z, HWiNFO and dmidecode report that I/O clock. The DRAM core array runs slower because of prefetch: DDR 2n, DDR2 4n, DDR3/DDR4/LPDDR4 8n, DDR5/LPDDR5 16n.",
      errors: {
        rate: "Enter a transfer rate from just above 0 to 20000 MT/s.",
        clock: "Enter an I/O clock from just above 0 to 10000 MHz.",
        channels: "Choose 1, 2, 4, 8 or 12 channels.",
        cl: "CAS latency must be blank or a whole number from 1 to 200."
      }
    },
    zh: {
      dash: "—",
      ready: "已按当前输入更新结果。",
      invalid: "请检查标出的限制。上一次结果已清除。",
      formulaMts: "{mts} MT/s / 2 = {mhz} MHz I/O 时钟。峰值 GB/s = {mts} × 8 / 1000。",
      formulaMhz: "{mhz} MHz × 2 = {mts} MT/s。峰值 GB/s = {mts} × 8 / 1000。",
      jedec: "JEDEC 规定 DDR 的 I/O 时钟是 MT/s 的一半。CPU-Z、HWiNFO 和 dmidecode 报告的是这个 I/O 时钟。DRAM 核心阵列因预取更慢：DDR 为 2n，DDR2 为 4n，DDR3/DDR4/LPDDR4 为 8n，DDR5/LPDDR5 为 16n。",
      errors: {
        rate: "传输速率须大于 0，且不超过 20000 MT/s。",
        clock: "I/O 时钟须大于 0，且不超过 10000 MHz。",
        channels: "请选择 1、2、4、8 或 12 通道。",
        cl: "CAS 延迟可留空，或填写 1 到 200 的整数。"
      }
    },
    es: {
      dash: "—",
      ready: "Resultado actualizado con las entradas actuales.",
      invalid: "Revise el límite marcado. El resultado anterior se ha borrado.",
      formulaMts: "{mts} MT/s / 2 = {mhz} MHz de reloj de E/S. GB/s pico = {mts} × 8 / 1000.",
      formulaMhz: "{mhz} MHz × 2 = {mts} MT/s. GB/s pico = {mts} × 8 / 1000.",
      jedec: "En JEDEC el reloj de E/S DDR es la mitad de la cifra MT/s. CPU-Z, HWiNFO y dmidecode informan ese reloj. El arreglo del núcleo DRAM es más lento por el prefetch: DDR 2n, DDR2 4n, DDR3/DDR4/LPDDR4 8n, DDR5/LPDDR5 16n.",
      errors: {
        rate: "Introduzca una tasa mayor que 0 y de hasta 20000 MT/s.",
        clock: "Introduzca un reloj de E/S mayor que 0 y de hasta 10000 MHz.",
        channels: "Elija 1, 2, 4, 8 o 12 canales.",
        cl: "La latencia CAS se deja en blanco o es un entero de 1 a 200."
      }
    },
    id: {
      dash: "—",
      ready: "Hasil diperbarui dari masukan saat ini.",
      invalid: "Periksa batas yang ditandai. Hasil sebelumnya sudah dihapus.",
      formulaMts: "{mts} MT/s / 2 = {mhz} MHz clock I/O. GB/s puncak = {mts} × 8 / 1000.",
      formulaMhz: "{mhz} MHz × 2 = {mts} MT/s. GB/s puncak = {mts} × 8 / 1000.",
      jedec: "Menurut JEDEC, clock I/O DDR adalah setengah angka MT/s. CPU-Z, HWiNFO, dan dmidecode melaporkan clock I/O itu. Array inti DRAM lebih lambat karena prefetch: DDR 2n, DDR2 4n, DDR3/DDR4/LPDDR4 8n, DDR5/LPDDR5 16n.",
      errors: {
        rate: "Masukkan laju di atas 0 sampai 20000 MT/s.",
        clock: "Masukkan clock I/O di atas 0 sampai 10000 MHz.",
        channels: "Pilih 1, 2, 4, 8, atau 12 kanal.",
        cl: "Latensi CAS dikosongkan atau bilangan bulat 1 sampai 200."
      }
    },
    "pt-BR": {
      dash: "—",
      ready: "Resultado atualizado com as entradas atuais.",
      invalid: "Confira o limite marcado. O resultado anterior foi limpo.",
      formulaMts: "{mts} MT/s / 2 = {mhz} MHz de clock de E/S. GB/s de pico = {mts} × 8 / 1000.",
      formulaMhz: "{mhz} MHz × 2 = {mts} MT/s. GB/s de pico = {mts} × 8 / 1000.",
      jedec: "No JEDEC o clock de E/S DDR é metade do valor em MT/s. CPU-Z, HWiNFO e dmidecode informam esse clock. O array do núcleo DRAM é mais lento por causa do prefetch: DDR 2n, DDR2 4n, DDR3/DDR4/LPDDR4 8n, DDR5/LPDDR5 16n.",
      errors: {
        rate: "Informe uma taxa maior que 0 e de até 20000 MT/s.",
        clock: "Informe um clock de E/S maior que 0 e de até 10000 MHz.",
        channels: "Escolha 1, 2, 4, 8 ou 12 canais.",
        cl: "A latência CAS fica em branco ou é um inteiro de 1 a 200."
      }
    }
  };

  var copy = COPY[locale] || COPY.en;

  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] == null ? "" : String(values[key]);
    });
  }

  function collect() {
    return {
      mode: $("mode").value,
      transferRate: $("transferRate").value,
      clockMhz: $("clockMhz").value,
      generation: $("generation").value,
      channels: $("channels").value,
      cl: $("cl").value
    };
  }

  function syncMode() {
    var mhz = $("mode").value === "mhz";
    $("rateField").hidden = mhz;
    $("clockField").hidden = !mhz;
  }

  function setText(id, value) {
    var node = $(id);
    if (node) node.textContent = value;
  }

  function clearOutputs() {
    ["outRate", "outClock", "outCycle", "outTransfer", "outSingle", "outTotal", "outPc", "outCore", "outCas"].forEach(function (id) {
      setText(id, copy.dash);
    });
    $("formulaLine").textContent = "";
    $("jedecNote").textContent = "";
    var body = $("refBody");
    if (body) {
      Array.prototype.forEach.call(body.querySelectorAll("tr"), function (row) {
        row.classList.remove("is-active");
      });
    }
  }

  function showInvalid(code) {
    $("formError").textContent = (copy.errors && copy.errors[code]) || copy.invalid;
    $("statusLine").textContent = copy.invalid;
    last = null;
    clearOutputs();
  }

  function markReference(mts) {
    var body = $("refBody");
    if (!body) return;
    Array.prototype.forEach.call(body.querySelectorAll("tr"), function (row) {
      row.classList.toggle("is-active", Number(row.getAttribute("data-mts")) === mts);
    });
  }

  function render(result) {
    if (!result || !result.ok) {
      showInvalid(result && result.error);
      return;
    }
    last = result;
    $("formError").textContent = "";
    $("statusLine").textContent = copy.ready;
    setText("outRate", result.display.dataRate);
    setText("outClock", result.display.ioClock);
    setText("outCycle", result.display.cycleNs);
    setText("outTransfer", result.display.transferNs);
    setText("outSingle", result.display.singleGBs);
    setText("outTotal", result.display.totalGBs);
    setText("outPc", result.display.pcRating);
    setText("outCore", result.display.coreClock);
    setText("outCas", result.display.casNs);
    $("formulaLine").textContent = fill(result.mode === "mhz" ? copy.formulaMhz : copy.formulaMts, {
      mts: result.dataRate,
      mhz: result.ioClockMhz
    });
    $("jedecNote").textContent = copy.jedec;
    markReference(result.dataRate);
  }

  function run() {
    syncMode();
    render(engine.calculate(collect()));
  }

  function applyPreset(id) {
    var preset = engine.PRESETS[id];
    if (!preset) return;
    $("mode").value = "mts";
    $("transferRate").value = preset.rate;
    $("generation").value = preset.generation;
    run();
  }

  document.querySelectorAll("[data-preset]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyPreset(button.getAttribute("data-preset"));
    });
  });
  $("calculate").addEventListener("click", run);
  $("resetBtn").addEventListener("click", function () {
    $("mode").value = "mts";
    $("transferRate").value = "3200";
    $("clockMhz").value = "1600";
    $("generation").value = "ddr4";
    $("channels").value = "1";
    $("cl").value = "";
    run();
  });
  ["mode", "transferRate", "clockMhz", "generation", "channels", "cl"].forEach(function (id) {
    $(id).addEventListener("input", run);
    $(id).addEventListener("change", run);
  });
  $("copyBtn").addEventListener("click", function () {
    if (!last) return;
    var text = [
      last.display.dataRate,
      last.display.ioClock,
      last.display.pcRating,
      last.display.singleGBs,
      last.display.totalGBs
    ].join(" | ");
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
  });
  run();
})();
