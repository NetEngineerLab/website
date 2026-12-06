(function () {
  "use strict";

  var engine = window.NELMemoryBandwidth;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;

  var COPY = {
    en: {
      dash: "—",
      formula: "{rate} × {width} × {channels} / 8 = {mb} MB/s = {gb} GB/s",
      note: "This headline is theoretical. It excludes the memory controller, protocol overhead and real-load losses.",
      above: "The entered actual rate is above the theoretical rate. Check the unit: this field is decimal MB/s.",
      errors: {
        rate: "Enter a transfer rate from just above 0 to 20000 MT/s.",
        width: "Bus width must be 32-bit or 64-bit.",
        channels: "Choose 1, 2, 4, 8 or 12 channels.",
        data: "Enter a data size greater than zero.",
        actual: "Actual bandwidth must be blank or a decimal MB/s value greater than zero."
      }
    },
    zh: {
      dash: "—",
      formula: "{rate} × {width} × {channels} / 8 = {mb} MB/s = {gb} GB/s",
      note: "这个主结果是理论带宽，不含内存控制器、协议开销和真实负载损耗。",
      above: "填写的实际带宽高于理论值。请核对单位：这一栏是十进制 MB/s。",
      errors: {
        rate: "传输速率须大于 0，且不超过 20000 MT/s。",
        width: "总线位宽只能是 32 位或 64 位。",
        channels: "请选择 1、2、4、8 或 12 通道。",
        data: "请输入大于 0 的数据量。",
        actual: "实际带宽留空，或填写大于 0 的十进制 MB/s。"
      }
    },
    es: {
      dash: "—",
      formula: "{rate} × {width} × {channels} / 8 = {mb} MB/s = {gb} GB/s",
      note: "El resultado principal es teórico. No incluye el controlador, la sobrecarga del protocolo ni las pérdidas de carga real.",
      above: "La tasa real introducida supera la teórica. Compruebe la unidad: el campo es MB/s decimal.",
      errors: {
        rate: "Introduzca una tasa de transferencia mayor que 0 y de hasta 20000 MT/s.",
        width: "El ancho del bus debe ser de 32 o 64 bits.",
        channels: "Elija 1, 2, 4, 8 o 12 canales.",
        data: "Introduzca un tamaño de datos mayor que cero.",
        actual: "El ancho real se deja vacío o es un valor MB/s decimal mayor que cero."
      }
    },
    id: {
      dash: "—",
      formula: "{rate} × {width} × {channels} / 8 = {mb} MB/s = {gb} GB/s",
      note: "Angka utama ini teoretis. Pengontrol memori, overhead protokol, dan rugi beban nyata tidak termasuk.",
      above: "Laju aktual yang diisi lebih tinggi daripada laju teoretis. Periksa satuannya: kolom ini MB/s desimal.",
      errors: {
        rate: "Masukkan laju transfer di atas 0 sampai 20000 MT/s.",
        width: "Lebar bus harus 32-bit atau 64-bit.",
        channels: "Pilih 1, 2, 4, 8, atau 12 kanal.",
        data: "Masukkan ukuran data yang lebih besar dari nol.",
        actual: "Bandwidth aktual dikosongkan atau diisi MB/s desimal yang lebih besar dari nol."
      }
    },
    "pt-BR": {
      dash: "—",
      formula: "{rate} × {width} × {channels} / 8 = {mb} MB/s = {gb} GB/s",
      note: "O resultado principal é teórico. Ele não inclui o controlador, a sobrecarga do protocolo nem as perdas de carga real.",
      above: "A taxa real informada está acima da teórica. Confira a unidade: o campo é MB/s decimal.",
      errors: {
        rate: "Informe uma taxa de transferência maior que 0 e de até 20000 MT/s.",
        width: "A largura do barramento deve ser 32 ou 64 bits.",
        channels: "Escolha 1, 2, 4, 8 ou 12 canais.",
        data: "Informe um tamanho de dados maior que zero.",
        actual: "A largura real fica em branco ou é um valor MB/s decimal maior que zero."
      }
    }
  };

  var copy = COPY[locale] || COPY.en;

  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] == null ? "" : String(values[key]);
    });
  }

  function seconds(value) {
    if (!Number.isFinite(value)) return copy.dash;
    if (value >= 1) return value.toFixed(3) + "\u00a0s";
    if (value >= 1e-3) return (value * 1e3).toFixed(3) + "\u00a0ms";
    return (value * 1e6).toFixed(3) + "\u00a0µs";
  }

  function htmlPair(primary, secondary) {
    return '<span class="unit-pair">' + primary + "</span> · " + '<span class="unit-pair">' + secondary + "</span>";
  }

  function text(id, html) {
    var node = $(id);
    if (node) node.innerHTML = html;
  }

  function read() {
    return {
      transferRate: $("transferRate").value,
      busWidth: $("busWidth").value,
      channels: $("channels").value,
      dataSize: $("dataSize").value,
      dataUnit: $("dataUnit").value,
      actualMBps: $("actualMBps").value
    };
  }

  function render() {
    var result = engine.calculate(read());
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      ["headline", "megabytes", "gibibytes", "theoryTime", "utilization", "effectiveTime"].forEach(function (id) {
        text(id, copy.dash);
      });
      text("formulaLine", "");
      text("theoryNote", "");
      return;
    }
    var mb = result.megabytesPerSecond.toFixed(result.megabytesPerSecond % 1 ? 2 : 0);
    var gb = result.gigabytesPerSecond.toFixed(2);
    text("formulaLine", fill(copy.formula, {
      rate: String(result.transferRate),
      width: String(result.busWidth),
      channels: String(result.channels),
      mb: mb,
      gb: gb
    }));
    text("headline", htmlPair(gb + "\u00a0GB/s", result.gibibytesPerSecond.toFixed(2) + "\u00a0GiB/s"));
    text("megabytes", '<span class="unit-pair">' + mb + "\u00a0MB/s</span>");
    text("gibibytes", '<span class="unit-pair">' + result.gibibytesPerSecond.toFixed(2) + "\u00a0GiB/s</span>");
    text("theoryTime", '<span class="unit-pair">' + seconds(result.theoreticalSeconds) + "</span>");
    text("utilization", result.utilization == null ? copy.dash : (result.utilization * 100).toFixed(2) + "%");
    text("effectiveTime", result.effectiveSeconds == null ? copy.dash : '<span class="unit-pair">' + seconds(result.effectiveSeconds) + "</span>");
    text("theoryNote", copy.note + (result.actualAboveTheory ? " " + copy.above : ""));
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
  ["transferRate", "busWidth", "channels", "dataSize", "dataUnit", "actualMBps"].forEach(function (id) {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });
  var reset = $("resetBtn");
  if (reset) reset.addEventListener("click", function () { applyPreset("ddr5-5600"); $("dataSize").value = "1"; $("dataUnit").value = "gib"; $("actualMBps").value = ""; render(); });
  render();
})();
