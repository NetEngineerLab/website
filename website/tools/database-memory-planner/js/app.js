(function () {
  "use strict";

  var engine = window.NELDatabaseMemory;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var GB = engine.GB;
  var GIB = engine.GIB;
  var TB = 1e12;
  var TIB = 1099511627776;
  var A_FIELDS = ["bufferPool", "bufferUnit", "otherCache", "cacheUnit", "connectionCount", "perConnection", "connectionUnit", "userReserve", "reserveUnit", "available", "availableUnit"];
  var B_FIELDS = A_FIELDS.map(function (name) { return "b" + name.charAt(0).toUpperCase() + name.slice(1); });

  var COPY = {
    en: {
      dash: "—",
      buffer: "Buffer pool = {pair}.",
      cache: "Other cache = {pair}.",
      cacheBlank: "Other cache was left blank, so it adds 0.",
      connections: "Connection demand = {count} × {each} {unit} = {pair}.",
      connectionsZero: "Connection count is 0, so connection demand is 0.",
      reserve: "User-entered reserve = {pair}.",
      reserveBlank: "The user-entered reserve was left blank, so it adds 0.",
      demand: "Total database memory demand = buffer pool + other cache + connection demand + user-entered reserve = {pair}. Decimal GB and binary GiB are both shown for that same byte count.",
      available: "Available server memory = {pair}. Remaining = available − demand = {remain}.",
      noAvailable: "Available server memory was not entered, so remaining memory is not calculated.",
      fits: "The demand fits in the available server memory.",
      tight: "The demand is larger than the available server memory.",
      open: "Available server memory was not entered.",
      compare: "Configuration B demand = {pair}. Difference (A − B) = {diff}.",
      reserveNote: "The reserve is the number you entered. No operating-system percentage was added.",
      errors: {
        buffer: "Buffer pool must be greater than zero.",
        bufferUnit: "Choose a unit for the buffer pool.",
        cache: "Other cache must be zero or greater.",
        cacheUnit: "Choose a unit for the other cache.",
        connections: "Connection count must be a whole number from 0 to 1000000.",
        perConnection: "Memory per connection must be greater than zero when the connection count is greater than zero.",
        perConnectionUnit: "Choose a unit for memory per connection.",
        reserve: "The user-entered reserve must be zero or greater.",
        reserveUnit: "Choose a unit for the user-entered reserve.",
        available: "Available server memory must be zero or greater.",
        availableUnit: "Choose a unit for the available server memory.",
        overflow: "Those memory figures are too large to add.",
        bBuffer: "Configuration B needs a buffer pool greater than zero.",
        bBufferUnit: "Choose a buffer-pool unit for configuration B.",
        bCache: "Configuration B's other cache must be zero or greater.",
        bCacheUnit: "Choose a unit for configuration B's other cache.",
        bConnections: "Configuration B needs a whole connection count from 0 to 1000000.",
        bPerConnection: "Configuration B needs memory per connection greater than zero when its connection count is greater than zero.",
        bPerConnectionUnit: "Choose a unit for configuration B's memory per connection.",
        bReserve: "Configuration B's user-entered reserve must be zero or greater.",
        bReserveUnit: "Choose a unit for configuration B's reserve.",
        bAvailable: "Configuration B's available server memory must be zero or greater.",
        bAvailableUnit: "Choose a unit for configuration B's available server memory.",
        bOverflow: "Configuration B is too large to add."
      }
    },
    zh: {
      dash: "—",
      buffer: "缓冲池 = {pair}。",
      cache: "其他缓存 = {pair}。",
      cacheBlank: "其他缓存留空，所以按 0 计入。",
      connections: "连接内存 = {count} × {each} {unit} = {pair}。",
      connectionsZero: "连接数为 0，所以连接内存为 0。",
      reserve: "你填入的预留 = {pair}。",
      reserveBlank: "你填入的预留留空，所以按 0 计入。",
      demand: "数据库内存需求 = 缓冲池 + 其他缓存 + 连接内存 + 你填入的预留 = {pair}。十进制 GB 和二进制 GiB 是同一字节数的两种写法。",
      available: "可用服务器内存 = {pair}。剩余 = 可用 − 需求 = {remain}。",
      noAvailable: "没有填写可用服务器内存，所以不算剩余。",
      fits: "需求可以放进可用服务器内存。",
      tight: "需求大于可用服务器内存。",
      open: "没有填写可用服务器内存。",
      compare: "配置 B 的需求 = {pair}。差额（A − B）= {diff}。",
      reserveNote: "预留是你填入的数。没有另加操作系统百分比。",
      errors: {
        buffer: "缓冲池必须大于 0。",
        bufferUnit: "请选择缓冲池的单位。",
        cache: "其他缓存必须大于或等于 0。",
        cacheUnit: "请选择其他缓存的单位。",
        connections: "连接数必须是 0 到 1000000 的整数。",
        perConnection: "连接数大于 0 时，每条连接的内存必须大于 0。",
        perConnectionUnit: "请选择每条连接内存的单位。",
        reserve: "你填入的预留必须大于或等于 0。",
        reserveUnit: "请选择预留的单位。",
        available: "可用服务器内存必须大于或等于 0。",
        availableUnit: "请选择可用服务器内存的单位。",
        overflow: "这些内存数加起来过大。",
        bBuffer: "配置 B 的缓冲池必须大于 0。",
        bBufferUnit: "请选择配置 B 的缓冲池单位。",
        bCache: "配置 B 的其他缓存必须大于或等于 0。",
        bCacheUnit: "请选择配置 B 其他缓存的单位。",
        bConnections: "配置 B 的连接数必须是 0 到 1000000 的整数。",
        bPerConnection: "配置 B 的连接数大于 0 时，每条连接的内存必须大于 0。",
        bPerConnectionUnit: "请选择配置 B 每条连接内存的单位。",
        bReserve: "配置 B 的预留必须大于或等于 0。",
        bReserveUnit: "请选择配置 B 预留的单位。",
        bAvailable: "配置 B 的可用服务器内存必须大于或等于 0。",
        bAvailableUnit: "请选择配置 B 可用服务器内存的单位。",
        bOverflow: "配置 B 加起来过大。"
      }
    },
    es: {
      dash: "—",
      buffer: "Grupo de búferes = {pair}.",
      cache: "Otra caché = {pair}.",
      cacheBlank: "La otra caché quedó en blanco, así que suma 0.",
      connections: "Demanda de conexiones = {count} × {each} {unit} = {pair}.",
      connectionsZero: "El número de conexiones es 0, así que la demanda de conexiones es 0.",
      reserve: "Reserva introducida por usted = {pair}.",
      reserveBlank: "La reserva introducida por usted quedó en blanco, así que suma 0.",
      demand: "Demanda total de memoria de la base de datos = grupo de búferes + otra caché + demanda de conexiones + reserva introducida = {pair}. GB decimal y GiB binario son el mismo número de bytes.",
      available: "Memoria de servidor disponible = {pair}. Resto = disponible − demanda = {remain}.",
      noAvailable: "No se introdujo la memoria de servidor disponible, así que el resto no se calcula.",
      fits: "La demanda cabe en la memoria de servidor disponible.",
      tight: "La demanda es mayor que la memoria de servidor disponible.",
      open: "No se introdujo la memoria de servidor disponible.",
      compare: "Demanda de la configuración B = {pair}. Diferencia (A − B) = {diff}.",
      reserveNote: "La reserva es el número que usted introdujo. No se añade un porcentaje del sistema operativo.",
      errors: {
        buffer: "El grupo de búferes debe ser mayor que cero.",
        bufferUnit: "Elija una unidad para el grupo de búferes.",
        cache: "La otra caché debe ser cero o mayor.",
        cacheUnit: "Elija una unidad para la otra caché.",
        connections: "El número de conexiones debe ser un entero de 0 a 1000000.",
        perConnection: "La memoria por conexión debe ser mayor que cero cuando el número de conexiones es mayor que cero.",
        perConnectionUnit: "Elija una unidad para la memoria por conexión.",
        reserve: "La reserva introducida debe ser cero o mayor.",
        reserveUnit: "Elija una unidad para la reserva.",
        available: "La memoria de servidor disponible debe ser cero o mayor.",
        availableUnit: "Elija una unidad para la memoria de servidor disponible.",
        overflow: "Esas cifras de memoria son demasiado grandes para sumarlas.",
        bBuffer: "La configuración B necesita un grupo de búferes mayor que cero.",
        bBufferUnit: "Elija una unidad de grupo de búferes para la configuración B.",
        bCache: "La otra caché de la configuración B debe ser cero o mayor.",
        bCacheUnit: "Elija una unidad para la otra caché de la configuración B.",
        bConnections: "La configuración B necesita un número entero de conexiones de 0 a 1000000.",
        bPerConnection: "La configuración B necesita una memoria por conexión mayor que cero cuando su número de conexiones es mayor que cero.",
        bPerConnectionUnit: "Elija una unidad para la memoria por conexión de la configuración B.",
        bReserve: "La reserva de la configuración B debe ser cero o mayor.",
        bReserveUnit: "Elija una unidad para la reserva de la configuración B.",
        bAvailable: "La memoria disponible de la configuración B debe ser cero o mayor.",
        bAvailableUnit: "Elija una unidad para la memoria disponible de la configuración B.",
        bOverflow: "La configuración B es demasiado grande para sumarla."
      }
    },
    id: {
      dash: "—",
      buffer: "Buffer pool = {pair}.",
      cache: "Cache lain = {pair}.",
      cacheBlank: "Cache lain dikosongkan, jadi dihitung 0.",
      connections: "Kebutuhan koneksi = {count} × {each} {unit} = {pair}.",
      connectionsZero: "Jumlah koneksi 0, jadi kebutuhan koneksi 0.",
      reserve: "Cadangan yang Anda isi = {pair}.",
      reserveBlank: "Cadangan yang Anda isi dikosongkan, jadi dihitung 0.",
      demand: "Total kebutuhan memori basis data = buffer pool + cache lain + kebutuhan koneksi + cadangan yang Anda isi = {pair}. GB desimal dan GiB biner adalah jumlah byte yang sama.",
      available: "Memori server yang tersedia = {pair}. Sisa = tersedia − kebutuhan = {remain}.",
      noAvailable: "Memori server yang tersedia tidak diisi, jadi sisa tidak dihitung.",
      fits: "Kebutuhan muat dalam memori server yang tersedia.",
      tight: "Kebutuhan lebih besar daripada memori server yang tersedia.",
      open: "Memori server yang tersedia tidak diisi.",
      compare: "Kebutuhan konfigurasi B = {pair}. Selisih (A − B) = {diff}.",
      reserveNote: "Cadangan adalah angka yang Anda isi. Tidak ada persentase sistem operasi yang ditambahkan.",
      errors: {
        buffer: "Buffer pool harus lebih besar dari nol.",
        bufferUnit: "Pilih satuan untuk buffer pool.",
        cache: "Cache lain harus nol atau lebih.",
        cacheUnit: "Pilih satuan untuk cache lain.",
        connections: "Jumlah koneksi harus bilangan bulat dari 0 sampai 1000000.",
        perConnection: "Memori per koneksi harus lebih besar dari nol bila jumlah koneksi lebih besar dari nol.",
        perConnectionUnit: "Pilih satuan untuk memori per koneksi.",
        reserve: "Cadangan yang Anda isi harus nol atau lebih.",
        reserveUnit: "Pilih satuan untuk cadangan.",
        available: "Memori server yang tersedia harus nol atau lebih.",
        availableUnit: "Pilih satuan untuk memori server yang tersedia.",
        overflow: "Angka memori itu terlalu besar untuk dijumlahkan.",
        bBuffer: "Konfigurasi B membutuhkan buffer pool yang lebih besar dari nol.",
        bBufferUnit: "Pilih satuan buffer pool untuk konfigurasi B.",
        bCache: "Cache lain konfigurasi B harus nol atau lebih.",
        bCacheUnit: "Pilih satuan untuk cache lain konfigurasi B.",
        bConnections: "Konfigurasi B membutuhkan jumlah koneksi bulat dari 0 sampai 1000000.",
        bPerConnection: "Konfigurasi B membutuhkan memori per koneksi yang lebih besar dari nol bila jumlah koneksinya lebih besar dari nol.",
        bPerConnectionUnit: "Pilih satuan untuk memori per koneksi konfigurasi B.",
        bReserve: "Cadangan konfigurasi B harus nol atau lebih.",
        bReserveUnit: "Pilih satuan untuk cadangan konfigurasi B.",
        bAvailable: "Memori server tersedia konfigurasi B harus nol atau lebih.",
        bAvailableUnit: "Pilih satuan untuk memori server tersedia konfigurasi B.",
        bOverflow: "Konfigurasi B terlalu besar untuk dijumlahkan."
      }
    },
    "pt-BR": {
      dash: "—",
      buffer: "Buffer pool = {pair}.",
      cache: "Outro cache = {pair}.",
      cacheBlank: "O outro cache ficou em branco, então soma 0.",
      connections: "Demanda de conexões = {count} × {each} {unit} = {pair}.",
      connectionsZero: "A quantidade de conexões é 0, então a demanda de conexões é 0.",
      reserve: "Reserva informada por você = {pair}.",
      reserveBlank: "A reserva informada por você ficou em branco, então soma 0.",
      demand: "Demanda total de memória do banco = buffer pool + outro cache + demanda de conexões + reserva informada = {pair}. GB decimal e GiB binário são a mesma quantidade de bytes.",
      available: "Memória de servidor disponível = {pair}. Restante = disponível − demanda = {remain}.",
      noAvailable: "A memória de servidor disponível não foi informada, então o restante não é calculado.",
      fits: "A demanda cabe na memória de servidor disponível.",
      tight: "A demanda é maior que a memória de servidor disponível.",
      open: "A memória de servidor disponível não foi informada.",
      compare: "Demanda da configuração B = {pair}. Diferença (A − B) = {diff}.",
      reserveNote: "A reserva é o número que você informou. Nenhum percentual de sistema operacional é acrescentado.",
      errors: {
        buffer: "O buffer pool deve ser maior que zero.",
        bufferUnit: "Escolha uma unidade para o buffer pool.",
        cache: "O outro cache deve ser zero ou maior.",
        cacheUnit: "Escolha uma unidade para o outro cache.",
        connections: "A quantidade de conexões deve ser um inteiro de 0 a 1000000.",
        perConnection: "A memória por conexão deve ser maior que zero quando a quantidade de conexões é maior que zero.",
        perConnectionUnit: "Escolha uma unidade para a memória por conexão.",
        reserve: "A reserva informada deve ser zero ou maior.",
        reserveUnit: "Escolha uma unidade para a reserva.",
        available: "A memória de servidor disponível deve ser zero ou maior.",
        availableUnit: "Escolha uma unidade para a memória de servidor disponível.",
        overflow: "Esses valores de memória são grandes demais para somar.",
        bBuffer: "A configuração B precisa de um buffer pool maior que zero.",
        bBufferUnit: "Escolha uma unidade de buffer pool para a configuração B.",
        bCache: "O outro cache da configuração B deve ser zero ou maior.",
        bCacheUnit: "Escolha uma unidade para o outro cache da configuração B.",
        bConnections: "A configuração B precisa de uma quantidade inteira de conexões de 0 a 1000000.",
        bPerConnection: "A configuração B precisa de memória por conexão maior que zero quando a quantidade de conexões é maior que zero.",
        bPerConnectionUnit: "Escolha uma unidade para a memória por conexão da configuração B.",
        bReserve: "A reserva da configuração B deve ser zero ou maior.",
        bReserveUnit: "Escolha uma unidade para a reserva da configuração B.",
        bAvailable: "A memória disponível da configuração B deve ser zero ou maior.",
        bAvailableUnit: "Escolha uma unidade para a memória disponível da configuração B.",
        bOverflow: "A configuração B é grande demais para somar."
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
      var node = $(id);
      input[id] = node ? node.value : "";
    });
    return input;
  }

  function clearResults() {
    ["demand", "bufferOut", "cacheOut", "connectionDemand", "reserveOut", "remaining", "demandB", "difference"].forEach(function (id) {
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

  function pieceLine(result) {
    var lines = [fill(copy.buffer, { pair: pair(result.buffer.bytes) })];
    lines.push(result.cache.entered ? fill(copy.cache, { pair: pair(result.cache.bytes) }) : copy.cacheBlank);
    if (result.connections === 0) lines.push(copy.connectionsZero);
    else lines.push(fill(copy.connections, {
      count: String(result.connections),
      each: trim(result.perConnection.quantity, 4),
      unit: unitLabel(result === arguments[0] ? "connectionUnit" : "bConnectionUnit"),
      pair: pair(result.connectionBytes)
    }));
    lines.push(result.reserve.entered ? fill(copy.reserve, { pair: pair(result.reserve.bytes) }) : copy.reserveBlank);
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
    var lines = pieceLine(a);
    lines[2] = a.connections === 0 ? copy.connectionsZero : fill(copy.connections, {
      count: String(a.connections),
      each: trim(a.perConnection.quantity, 4),
      unit: unitLabel("connectionUnit"),
      pair: pair(a.connectionBytes)
    });
    lines.push(fill(copy.demand, { pair: pair(a.demand) }));
    if (a.available.entered) lines.push(fill(copy.available, { pair: pair(a.available.bytes), remain: pair(a.remaining) }));
    else lines.push(copy.noAvailable);
    if (result.compare) {
      lines.push(fill(copy.compare, { pair: pair(result.b.demand), diff: pair(result.difference) }));
    }
    text("formulaLine", lines.join(" "));
    text("demand", pairHtml(a.demand));
    text("bufferOut", pairHtml(a.buffer.bytes));
    text("cacheOut", pairHtml(a.cache.bytes));
    text("connectionDemand", pairHtml(a.connectionBytes));
    text("reserveOut", pairHtml(a.reserve.bytes));
    text("remaining", a.available.entered ? pairHtml(a.remaining) : copy.dash);
    text("demandB", result.compare ? pairHtml(result.b.demand) : copy.dash);
    text("difference", result.compare ? pairHtml(result.difference) : copy.dash);
    var badge = $("statusBadge");
    if (a.fits === true) {
      badge.textContent = copy.fits;
      badge.className = "status-badge status-ok";
    } else if (a.fits === false) {
      badge.textContent = copy.tight;
      badge.className = "status-badge status-check";
    } else {
      badge.textContent = copy.open;
      badge.className = "status-badge";
    }
    var flags = [];
    if (a.reserve.entered || !a.reserve.entered) flags.push(copy.reserveNote);
    text("flagList", "<ul><li>" + flags.join("</li><li>") + "</li></ul>");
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
      B_FIELDS.forEach(function (id) {
        if (!$(id)) return;
        if (/Unit$/.test(id)) return;
        $(id).value = "";
      });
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
  if (reset) reset.addEventListener("click", function () { applyPreset("example"); });
  var card = $("compareCard");
  if (card) card.hidden = true;
  render();
})();
