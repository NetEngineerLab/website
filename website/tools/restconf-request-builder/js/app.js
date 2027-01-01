(function () {
  "use strict";

  var engine = window.NELRestconfRequest;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var BODY = { POST: 1, PUT: 1, PATCH: 1 };

  var COPY = {
    en: {
      dash: "—",
      ready: "Request text is ready. It stays in this browser.",
      line: "{method} {target} with Host {host} and Accept {accept}.",
      copied: "Request text copied.",
      copyFail: "Select the request text and copy it from the page.",
      errors: {
        method: "Choose an HTTP method from RFC 8040.",
        root: "The root must be a path such as /restconf, with no .. or empty segment.",
        path: "The resource path must start with / and must not contain ..",
        query: "The query text has a character this page does not put in a request target.",
        host: "Host must be a hostname or an IPv6 address in brackets, such as example.com.",
        accept: "Choose application/yang-data+json or application/yang-data+xml.",
        contentType: "Choose a yang-data media type for the body.",
        body: "A body is written only for POST, PUT, and PATCH."
      }
    },
    zh: {
      dash: "—",
      ready: "请求文本已生成，只留在这个浏览器里。",
      line: "{method} {target}，Host 为 {host}，Accept 为 {accept}。",
      copied: "已复制请求文本。",
      copyFail: "请在页面上选中请求文本再复制。",
      errors: {
        method: "请选择 RFC 8040 里的 HTTP 方法。",
        root: "根路径应类似 /restconf，不能有 .. 或空段。",
        path: "资源路径必须以 / 开头，并且不能包含 ..。",
        query: "查询文本里有本页不会放进请求目标的字符。",
        host: "Host 必须是主机名，或放在方括号里的 IPv6 地址，例如 example.com。",
        accept: "请选择 application/yang-data+json 或 application/yang-data+xml。",
        contentType: "请为正文选择一种 yang-data 媒体类型。",
        body: "只有 POST、PUT 和 PATCH 会写入正文。"
      }
    },
    es: {
      dash: "—",
      ready: "El texto de la solicitud está listo. Permanece en este navegador.",
      line: "{method} {target} con Host {host} y Accept {accept}.",
      copied: "Texto de la solicitud copiado.",
      copyFail: "Seleccione el texto de la solicitud y cópielo desde la página.",
      errors: {
        method: "Elija un método HTTP de RFC 8040.",
        root: "La raíz debe ser una ruta como /restconf, sin .. ni un segmento vacío.",
        path: "La ruta del recurso debe empezar por / y no puede contener ..",
        query: "La consulta tiene un carácter que esta página no pone en el destino de la solicitud.",
        host: "Host debe ser un nombre de equipo o una IPv6 entre corchetes, por ejemplo example.com.",
        accept: "Elija application/yang-data+json o application/yang-data+xml.",
        contentType: "Elija un tipo de medio yang-data para el cuerpo.",
        body: "El cuerpo se escribe solo en POST, PUT y PATCH."
      }
    },
    id: {
      dash: "—",
      ready: "Teks permintaan siap. Teks itu tetap di browser ini.",
      line: "{method} {target} dengan Host {host} dan Accept {accept}.",
      copied: "Teks permintaan disalin.",
      copyFail: "Pilih teks permintaan dan salin dari halaman.",
      errors: {
        method: "Pilih metode HTTP dari RFC 8040.",
        root: "Akar harus jalur seperti /restconf, tanpa .. atau segmen kosong.",
        path: "Jalur sumber daya harus diawali / dan tidak boleh berisi ..",
        query: "Teks kueri memuat karakter yang tidak dimasukkan halaman ini ke target permintaan.",
        host: "Host harus nama hos atau alamat IPv6 dalam tanda kurung siku, misalnya example.com.",
        accept: "Pilih application/yang-data+json atau application/yang-data+xml.",
        contentType: "Pilih jenis media yang-data untuk isi.",
        body: "Isi hanya ditulis untuk POST, PUT, dan PATCH."
      }
    },
    "pt-BR": {
      dash: "—",
      ready: "O texto da requisição está pronto. Ele fica neste navegador.",
      line: "{method} {target} com Host {host} e Accept {accept}.",
      copied: "Texto da requisição copiado.",
      copyFail: "Selecione o texto da requisição e copie-o na página.",
      errors: {
        method: "Escolha um método HTTP do RFC 8040.",
        root: "A raiz precisa ser um caminho como /restconf, sem .. nem segmento vazio.",
        path: "O caminho do recurso precisa começar com / e não pode conter ..",
        query: "A consulta tem um caractere que esta página não coloca no destino da requisição.",
        host: "Host precisa ser um nome de hospedeiro ou um IPv6 entre colchetes, como example.com.",
        accept: "Escolha application/yang-data+json ou application/yang-data+xml.",
        contentType: "Escolha um tipo de mídia yang-data para o corpo.",
        body: "O corpo só é escrito em POST, PUT e PATCH."
      }
    }
  };
  var copy = COPY[locale] || COPY.en;

  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, function (_, key) { return values[key] == null ? "" : String(values[key]); });
  }

  function syncFields() {
    var show = !!BODY[$("method").value];
    document.querySelector('[data-show="body"]').hidden = !show;
  }

  function read() {
    var method = $("method").value;
    return {
      method: method,
      root: $("root").value,
      path: $("path").value,
      query: $("query").value,
      host: $("host").value,
      accept: $("accept").value,
      contentType: $("contentType").value,
      body: BODY[method] ? $("body").value : ""
    };
  }

  function render() {
    syncFields();
    var result = engine.build(read());
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    $("requestOut").textContent = result.ok ? result.request : "";
    $("formulaLine").textContent = result.ok ? fill(copy.line, result) : "";
    var badge = $("statusBadge");
    badge.textContent = result.ok ? copy.ready : copy.dash;
    badge.className = result.ok ? "status-badge status-ok" : "status-badge";
  }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    Object.keys(preset).forEach(function (key) {
      var node = $(key);
      if (node) node.value = preset[key];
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
  ["method", "root", "path", "query", "host", "accept", "contentType", "body"].forEach(function (id) {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });
  $("resetBtn").addEventListener("click", function () { applyPreset("get"); });
  $("calculate").addEventListener("click", render);
  $("copyBtn").addEventListener("click", copyText);
  render();
})();
