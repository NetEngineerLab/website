(function () {
  "use strict";

  var engine = window.NELNetconfRpc;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var SHOWS = {
    source: { "get-config": 1, "copy-config": 1, validate: 1 },
    target: { "edit-config": 1, "copy-config": 1, "delete-config": 1, lock: 1, unlock: 1 },
    filter: { get: 1, "get-config": 1 },
    config: { "edit-config": 1 },
    editOpts: { "edit-config": 1 },
    commit: { commit: 1 },
    session: { "kill-session": 1 }
  };

  var COPY = {
    en: {
      dash: "—",
      ready: "RPC text is ready. It stays in this browser.",
      line: "{operation} with message-id {id}. Namespace {ns}.",
      copied: "RPC text copied.",
      copyFail: "Select the RPC text and copy it from the page.",
      errors: {
        operation: "Choose a NETCONF operation.",
        messageId: "message-id must be 1 to 64 letters, digits, dots, underscores, colons, or hyphens.",
        source: "Choose a source datastore: candidate, running, or startup.",
        target: "Choose a target datastore allowed for this operation.",
        deleteTarget: "delete-config accepts candidate or startup. RFC 6241 does not delete running.",
        sameDatastore: "copy-config needs two different datastores.",
        filter: "The filter must be a well-formed XML fragment, or blank.",
        config: "edit-config needs a well-formed XML config fragment.",
        fragment: "That XML fragment is not well-formed.",
        defaultOperation: "Choose merge, replace, none, or omit.",
        testOption: "Choose a test-option or omit.",
        errorOption: "Choose an error-option or omit.",
        sessionId: "session-id must be a positive integer.",
        confirmTimeout: "Confirmed commit uses a timeout from 1 to 86400 seconds. A blank timeout becomes 600 only when confirmed is on."
      }
    },
    zh: {
      dash: "—",
      ready: "RPC 文本已生成，只留在这个浏览器里。",
      line: "{operation}，message-id 为 {id}。命名空间 {ns}。",
      copied: "已复制 RPC 文本。",
      copyFail: "请在页面上选中 RPC 文本再复制。",
      errors: {
        operation: "请选择 NETCONF 操作。",
        messageId: "message-id 必须是 1 到 64 个字母、数字、点、下划线、冒号或连字符。",
        source: "请选择源数据存储：candidate、running 或 startup。",
        target: "请选择此操作允许的目标数据存储。",
        deleteTarget: "delete-config 接受 candidate 或 startup。RFC 6241 不删除 running。",
        sameDatastore: "copy-config 需要两个不同的数据存储。",
        filter: "过滤器必须是格式正确的 XML 片段，或留空。",
        config: "edit-config 需要一段格式正确的 XML config。",
        fragment: "这段 XML 片段格式不正确。",
        defaultOperation: "请选择 merge、replace、none 或省略。",
        testOption: "请选择 test-option 或省略。",
        errorOption: "请选择 error-option 或省略。",
        sessionId: "session-id 必须是正整数。",
        confirmTimeout: "确认提交的超时是 1 到 86400 秒。只有勾选确认提交时，留空才会变成 600。"
      }
    },
    es: {
      dash: "—",
      ready: "El texto RPC está listo. Permanece en este navegador.",
      line: "{operation} con message-id {id}. Espacio de nombres {ns}.",
      copied: "Texto RPC copiado.",
      copyFail: "Seleccione el texto RPC y cópielo desde la página.",
      errors: {
        operation: "Elija una operación NETCONF.",
        messageId: "message-id debe tener de 1 a 64 letras, dígitos, puntos, guiones bajos, dos puntos o guiones.",
        source: "Elija un almacén de origen: candidate, running o startup.",
        target: "Elija un almacén de destino permitido para esta operación.",
        deleteTarget: "delete-config acepta candidate o startup. RFC 6241 no borra running.",
        sameDatastore: "copy-config necesita dos almacenes distintos.",
        filter: "El filtro debe ser un fragmento XML bien formado, o quedar en blanco.",
        config: "edit-config necesita un fragmento XML de config bien formado.",
        fragment: "Ese fragmento XML no está bien formado.",
        defaultOperation: "Elija merge, replace, none u omitir.",
        testOption: "Elija un test-option u omitir.",
        errorOption: "Elija un error-option u omitir.",
        sessionId: "session-id debe ser un entero positivo.",
        confirmTimeout: "La confirmación usa un tiempo de 1 a 86400 segundos. Un tiempo en blanco pasa a 600 solo si la confirmación está activa."
      }
    },
    id: {
      dash: "—",
      ready: "Teks RPC siap. Teks itu tetap di browser ini.",
      line: "{operation} dengan message-id {id}. Ruang nama {ns}.",
      copied: "Teks RPC disalin.",
      copyFail: "Pilih teks RPC dan salin dari halaman.",
      errors: {
        operation: "Pilih operasi NETCONF.",
        messageId: "message-id harus 1 sampai 64 huruf, angka, titik, garis bawah, titik dua, atau tanda hubung.",
        source: "Pilih datastore sumber: candidate, running, atau startup.",
        target: "Pilih datastore target yang diizinkan untuk operasi ini.",
        deleteTarget: "delete-config menerima candidate atau startup. RFC 6241 tidak menghapus running.",
        sameDatastore: "copy-config membutuhkan dua datastore yang berbeda.",
        filter: "Filter harus fragmen XML yang utuh, atau dikosongkan.",
        config: "edit-config membutuhkan fragmen XML config yang utuh.",
        fragment: "Fragmen XML itu tidak utuh.",
        defaultOperation: "Pilih merge, replace, none, atau kosongkan.",
        testOption: "Pilih test-option atau kosongkan.",
        errorOption: "Pilih error-option atau kosongkan.",
        sessionId: "session-id harus bilangan bulat positif.",
        confirmTimeout: "Commit terkonfirmasi memakai waktu 1 sampai 86400 detik. Waktu kosong menjadi 600 hanya bila konfirmasi dinyalakan."
      }
    },
    "pt-BR": {
      dash: "—",
      ready: "O texto RPC está pronto. Ele fica neste navegador.",
      line: "{operation} com message-id {id}. Espaço de nomes {ns}.",
      copied: "Texto RPC copiado.",
      copyFail: "Selecione o texto RPC e copie-o na página.",
      errors: {
        operation: "Escolha uma operação NETCONF.",
        messageId: "message-id precisa ter de 1 a 64 letras, dígitos, pontos, sublinhados, dois-pontos ou hifens.",
        source: "Escolha um datastore de origem: candidate, running ou startup.",
        target: "Escolha um datastore de destino permitido para esta operação.",
        deleteTarget: "delete-config aceita candidate ou startup. O RFC 6241 não apaga running.",
        sameDatastore: "copy-config precisa de dois datastores diferentes.",
        filter: "O filtro precisa ser um fragmento XML bem formado, ou ficar em branco.",
        config: "edit-config precisa de um fragmento XML de config bem formado.",
        fragment: "Esse fragmento XML não está bem formado.",
        defaultOperation: "Escolha merge, replace, none ou omitir.",
        testOption: "Escolha um test-option ou omita.",
        errorOption: "Escolha um error-option ou omita.",
        sessionId: "session-id precisa ser um inteiro positivo.",
        confirmTimeout: "O commit confirmado usa um tempo de 1 a 86400 segundos. Um tempo em branco vira 600 somente quando a confirmação está ligada."
      }
    }
  };
  var copy = COPY[locale] || COPY.en;

  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, function (_, key) { return values[key] == null ? "" : String(values[key]); });
  }

  function operation() { return $("operation").value; }

  function syncFields() {
    var op = operation();
    Object.keys(SHOWS).forEach(function (key) {
      document.querySelectorAll('[data-show="' + key + '"]').forEach(function (node) {
        node.hidden = !SHOWS[key][op];
      });
    });
  }

  function read() {
    return {
      operation: operation(),
      messageId: $("messageId").value,
      source: $("source").value,
      target: $("target").value,
      filter: $("filter").value,
      config: $("config").value,
      defaultOperation: $("defaultOperation").value,
      testOption: $("testOption").value,
      errorOption: $("errorOption").value,
      confirmed: $("confirmed").checked,
      confirmTimeout: $("confirmTimeout").value,
      sessionId: $("sessionId").value
    };
  }

  function render() {
    syncFields();
    var result = engine.build(read());
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    $("requestOut").textContent = result.ok ? result.rpc : "";
    $("formulaLine").textContent = result.ok ? fill(copy.line, { operation: result.operation, id: result.messageId, ns: result.namespace }) : "";
    var badge = $("statusBadge");
    badge.textContent = result.ok ? copy.ready : copy.dash;
    badge.className = result.ok ? "status-badge status-ok" : "status-badge";
  }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    Object.keys(preset).forEach(function (key) {
      var node = $(key);
      if (!node) return;
      if (node.type === "checkbox") node.checked = !!preset[key];
      else node.value = preset[key];
    });
    render();
  }

  function copyText() {
    var value = $("requestOut").textContent;
    if (!value) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(function () {
        $("formError").textContent = copy.copied;
      }, function () { $("formError").textContent = copy.copyFail; });
      return;
    }
    $("formError").textContent = copy.copyFail;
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
  ["operation", "messageId", "source", "target", "filter", "config", "defaultOperation", "testOption", "errorOption", "confirmTimeout", "sessionId"].forEach(function (id) {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });
  $("confirmed").addEventListener("change", render);
  $("resetBtn").addEventListener("click", function () { applyPreset("get-config"); });
  $("calculate").addEventListener("click", render);
  $("copyBtn").addEventListener("click", copyText);
  render();
})();
