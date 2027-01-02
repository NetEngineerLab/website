/* Shareable results, scenario comparison, engineering-report export, and mobile field ops.
   Free on every included calculator. Loaded by the tool pages listed in CORE_TOOLS. */
(function (root) {
  "use strict";

  var MAX_SCENARIOS = 4;
  var SHARE_PREFIX = "nel=";

  var STRINGS = {
    en: {
      title: "Share, compare and export",
      lead: "Copy a link to this result, save up to four scenarios, or export a CSV and a print-ready engineering report.",
      share: "Copy share link",
      copied: "Link copied",
      copyFailed: "Could not copy the link",
      save: "Save to compare",
      saved: "Scenario saved",
      limit: "You can compare up to 4 scenarios. Remove one to save another.",
      compare: "Scenario comparison",
      empty: "No saved scenarios yet. Calculate, then save a scenario to compare.",
      load: "Load",
      remove: "Remove",
      clear: "Clear all",
      confirmClear: "Remove all saved scenarios for this calculator?",
      scenario: "Scenario",
      exportCsv: "Export CSV",
      exported: "CSV downloaded",
      exportReport: "Export engineering report",
      report: "Engineering report",
      parameters: "Parameters",
      results: "Results",
      generated: "Generated",
      tool: "Tool",
      field: "Field",
      value: "Value",
      attribution: "Calculated with NetEngineerLab.com",
      storageFailed: "This browser could not store the scenario.",
      yes: "Yes",
      no: "No",
      loaded: "Scenario loaded",
      copySummary: "Copy summary",
      summaryCopied: "Summary copied",
      summaryFailed: "Could not copy the summary",
      shareSheet: "Share",
      shared: "Shared",
      resultsJump: "Results",
      copyShort: "Copy"
    },
    zh: {
      title: "分享、对比与导出",
      lead: "复制当前结果链接，最多保存四个场景，或导出 CSV 与可打印的工程报告。",
      share: "复制分享链接",
      copied: "链接已复制",
      copyFailed: "无法复制链接",
      save: "保存到对比",
      saved: "场景已保存",
      limit: "最多对比 4 个场景。请先移除一个再保存。",
      compare: "场景对比",
      empty: "还没有保存的场景。计算后保存场景即可并排对比。",
      load: "载入",
      remove: "移除",
      clear: "清空全部",
      confirmClear: "清空本计算器已保存的全部场景？",
      scenario: "场景",
      exportCsv: "导出 CSV",
      exported: "CSV 已下载",
      exportReport: "导出工程报告",
      report: "工程报告",
      parameters: "参数",
      results: "计算结果",
      generated: "生成时间",
      tool: "工具",
      field: "项目",
      value: "数值",
      attribution: "由 NetEngineerLab.com 计算",
      storageFailed: "浏览器无法保存该场景。",
      yes: "是",
      no: "否",
      loaded: "场景已载入",
      copySummary: "复制文本摘要",
      summaryCopied: "摘要已复制",
      summaryFailed: "无法复制文本摘要",
      shareSheet: "分享",
      shared: "已分享",
      resultsJump: "查看结果",
      copyShort: "复制"
    },
    es: {
      title: "Compartir, comparar y exportar",
      lead: "Copie un enlace a este resultado, guarde hasta cuatro escenarios o exporte un CSV y un informe listo para imprimir.",
      share: "Copiar enlace",
      copied: "Enlace copiado",
      copyFailed: "No se pudo copiar el enlace",
      save: "Guardar para comparar",
      saved: "Escenario guardado",
      limit: "Puede comparar hasta 4 escenarios. Quite uno para guardar otro.",
      compare: "Comparación de escenarios",
      empty: "Aún no hay escenarios guardados. Calcule y guarde un escenario para compararlos.",
      load: "Cargar",
      remove: "Quitar",
      clear: "Borrar todo",
      confirmClear: "¿Eliminar todos los escenarios guardados de esta calculadora?",
      scenario: "Escenario",
      exportCsv: "Exportar CSV",
      exported: "CSV descargado",
      exportReport: "Exportar informe de ingeniería",
      report: "Informe de ingeniería",
      parameters: "Parámetros",
      results: "Resultados",
      generated: "Generado",
      tool: "Herramienta",
      field: "Campo",
      value: "Valor",
      attribution: "Calculado con NetEngineerLab.com",
      storageFailed: "Este navegador no pudo guardar el escenario.",
      yes: "Sí",
      no: "No",
      loaded: "Escenario cargado",
      copySummary: "Copiar resumen",
      summaryCopied: "Resumen copiado",
      summaryFailed: "No se pudo copiar el resumen",
      shareSheet: "Compartir",
      shared: "Compartido",
      resultsJump: "Resultados",
      copyShort: "Copiar"
    },
    id: {
      title: "Bagikan, bandingkan, dan ekspor",
      lead: "Salin tautan hasil ini, simpan hingga empat skenario, atau ekspor CSV dan laporan rekayasa siap cetak.",
      share: "Salin tautan",
      copied: "Tautan disalin",
      copyFailed: "Tautan tidak dapat disalin",
      save: "Simpan untuk dibandingkan",
      saved: "Skenario disimpan",
      limit: "Anda dapat membandingkan hingga 4 skenario. Hapus satu untuk menyimpan yang lain.",
      compare: "Perbandingan skenario",
      empty: "Belum ada skenario tersimpan. Hitung, lalu simpan skenario untuk membandingkannya.",
      load: "Muat",
      remove: "Hapus",
      clear: "Hapus semua",
      confirmClear: "Hapus semua skenario tersimpan untuk kalkulator ini?",
      scenario: "Skenario",
      exportCsv: "Ekspor CSV",
      exported: "CSV diunduh",
      exportReport: "Ekspor laporan rekayasa",
      report: "Laporan rekayasa",
      parameters: "Parameter",
      results: "Hasil",
      generated: "Dibuat",
      tool: "Alat",
      field: "Kolom",
      value: "Nilai",
      attribution: "Dihitung dengan NetEngineerLab.com",
      storageFailed: "Peramban ini tidak dapat menyimpan skenario.",
      yes: "Ya",
      no: "Tidak",
      loaded: "Skenario dimuat",
      copySummary: "Salin ringkasan",
      summaryCopied: "Ringkasan disalin",
      summaryFailed: "Ringkasan tidak dapat disalin",
      shareSheet: "Bagikan",
      shared: "Dibagikan",
      resultsJump: "Hasil",
      copyShort: "Salin"
    },
    "pt-BR": {
      title: "Compartilhar, comparar e exportar",
      lead: "Copie um link deste resultado, salve até quatro cenários ou exporte um CSV e um relatório pronto para impressão.",
      share: "Copiar link",
      copied: "Link copiado",
      copyFailed: "Não foi possível copiar o link",
      save: "Salvar para comparar",
      saved: "Cenário salvo",
      limit: "Você pode comparar até 4 cenários. Remova um para salvar outro.",
      compare: "Comparação de cenários",
      empty: "Nenhum cenário salvo ainda. Calcule e salve um cenário para comparar.",
      load: "Carregar",
      remove: "Remover",
      clear: "Limpar tudo",
      confirmClear: "Remover todos os cenários salvos desta calculadora?",
      scenario: "Cenário",
      exportCsv: "Exportar CSV",
      exported: "CSV baixado",
      exportReport: "Exportar relatório de engenharia",
      report: "Relatório de engenharia",
      parameters: "Parâmetros",
      results: "Resultados",
      generated: "Gerado",
      tool: "Ferramenta",
      field: "Campo",
      value: "Valor",
      attribution: "Calculado com NetEngineerLab.com",
      storageFailed: "Este navegador não conseguiu guardar o cenário.",
      yes: "Sim",
      no: "Não",
      loaded: "Cenário carregado",
      copySummary: "Copiar resumo",
      summaryCopied: "Resumo copiado",
      summaryFailed: "Não foi possível copiar o resumo",
      shareSheet: "Compartilhar",
      shared: "Compartilhado",
      resultsJump: "Resultados",
      copyShort: "Copiar"
    }
  };

  var CORE_TOOLS = {
    "pon-splitter-loss": 1,
    "onu-rx-power": 1,
    "stp-path-cost-calculator": 1,
    "poe-power-budget-calculator": 1,
    "dns-ttl-propagation-calculator": 1,
    "fiber-latency-calculator": 1,
    "fiber-loss": 1,
    "pon-distance": 1,
    "optical-power-budget": 1,
    "ups-capacity-battery-runtime-calculator": 1,
    "ftth-cascade-splitter-topology-calculator": 1,
    "ip-camera-network-planner": 1,
    "pue-data-center-energy-efficiency": 1,
    "raid-storage-capacity-calculator": 1,
    "ram-capacity-calculator": 1,
    "memory-bandwidth-calculator": 1,
    "ram-latency-calculator": 1,
    "mts-to-mhz-calculator": 1,
    "server-hardware-planner": 1,
    "kubernetes-memory-planner": 1,
    "vm-memory-planner": 1,
    "server-memory-planner": 1,
    "memory-utilization-calculator": 1,
    "memory-cost-calculator": 1,
    "database-memory-planner": 1,
    "kubernetes-service-cidr-planner": 1,
    "memory-rank-configuration": 1,
    "netconf-rpc-builder": 1,
    "restconf-request-builder": 1,
    "gpu-cluster-network-bandwidth": 1,
    "ai-training-fabric-capacity-planner": 1,
    "vpc-cidr-planner": 1,
    "multi-vpc-cidr-conflict-checker": 1,
    "kubernetes-pod-cidr-planner": 1,
    "48v-battery-runtime": 1,
    "all-reduce-traffic-estimator": 1,
    "bandwidth-calculator": 1,
    "chromatic-dispersion-calculator": 1,
    "copper-propagation-delay-calculator": 1,
    "data-center-airflow-containment-planner": 1,
    "data-center-cooling-load-calculator": 1,
    "data-center-network-convergence-fabric-capacity-planner": 1,
    "dc-feeder-voltage-drop-calculator": 1,
    "dc-plant-efficiency-load-sharing": 1,
    "edfa-ase-osnr-estimator": 1,
    "ethernet-line-coding-calculator": 1,
    "ethernet-serialization-delay-calculator": 1,
    "generator-fuel-runtime-calculator": 1,
    "generator-ups-transfer-ride-through-planner": 1,
    "ipv6-nat-planner": 1,
    "itu-dwdm-grid-calculator": 1,
    "mm1-queue-delay-calculator": 1,
    "mtu-calculator": 1,
    "network-capacity-forecast-planner": 1,
    "network-rack-power-cooling-calculator": 1,
    "odf-odn-resource-planner": 1,
    "olt-dual-uplink-transport-mse-planner": 1,
    "ospf-cost-calculator": 1,
    "otdr-event": 1,
    "path-availability-calculator": 1,
    "pathway-fill-calculator": 1,
    "pmd-budget-calculator": 1,
    "poe-voltage-drop-calculator": 1,
    "route-summarization-calculator": 1,
    "sfp-qsfp-compatibility-calculator": 1,
    "shannon-capacity-calculator": 1,
    "subnet-calculator": 1,
    "switch-uplink-oversubscription-calculator": 1,
    "tcp-mathis-throughput-estimator": 1,
    "telecom-ac-dc-breaker-sizing": 1,
    "telecom-rectifier-dc-power-sizing": 1,
    "telecom-solar-battery-sizing-calculator": 1,
    "transmission-ring-optimization-risk-analyzer": 1,
    "vlan-ip-capacity-planner": 1,
    "wifi-coverage-capacity-planner": 1,
    "wireless-link-budget-calculator": 1,
    "server-vcpu-oversubscription-planner": 1,
    "dwdm-channel-capacity-planner": 1,
    "ethernet-ber-test-time-calculator": 1,
    "pon-port-user-bandwidth-calculator": 1,
    "ran-fronthaul-bandwidth-calculator": 1,
    "server-nic-port-bandwidth-planner": 1,
    "interface-error-packet-loss-calculator": 1,
    "otn-link-capacity-planner": 1,
    "yang-path-explorer": 1,
    "olt-pon-port-capacity-planner": 1,
    "isis-metric-calculator": 1,
    "satellite-propagation-delay-calculator": 1,
    "satellite-doppler-shift-calculator": 1,
    "qos-queue-bandwidth-allocator": 1,
    "erlang-b-blocking-calculator": 1,
    "voip-delay-budget-calculator": 1,
    "nyquist-symbol-rate-calculator": 1,
    "itu-e-model-mos-calculator": 1,
    "rfc2697-srtcm-policer-calculator": 1,
    "roce-pfc-headroom-calculator": 1,
    "ieee8023-poe-class-power-calculator": 1,
    "tia568-copper-channel-loss-calculator": 1,
    "clos-leaf-spine-radix-calculator": 1,
    "ieee8023-oma-power-calculator": 1,
    "ieee8023-pcs-lane-rate-calculator": 1,
    "5g-nr-throughput-calculator": 1,
    "5g-nr-link-budget-coverage-calculator": 1,
    "rf-fresnel-zone-fspl-calculator": 1,
    "optical-dbm-mw-return-loss-calculator": 1,
    "pon-coexistence-wdm-budget-calculator": 1,
    "5g-nr-arfcn-frequency-calculator": 1,
    "antenna-downtilt-coverage-calculator": 1,
    "microwave-rain-fade-availability-calculator": 1,
    "fiber-macrobend-loss-radius-calculator": 1,
    "optical-osnr-q-factor-ber-calculator": 1,
    "firewall-throughput-sizing-calculator": 1,
    "cloud-nat-port-capacity-calculator": 1,
    "snmp-polling-capacity-calculator": 1,
    "dhcp-scope-capacity-calculator": 1,
    "wan-failover-capacity-planner": 1,
    "server-storage-iops-planner": 1,
    "mimo-throughput-estimator": 1,
    "netflow-ipfix-storage-calculator": 1,
    "syslog-eps-storage-calculator": 1,
    "lacp-member-failure-planner": 1
  };

  // Every included calculator gets the phone field bar, numeric keypad hints,
  // and the plain-text summary. Hubs and non-calculators stay out of CORE_TOOLS.
  var FIELD_OPS = CORE_TOOLS;

  function localeId(doc) {
    var lang = ((doc && doc.documentElement && doc.documentElement.lang) || "").toLowerCase();
    var marker = doc && doc.documentElement && doc.documentElement.getAttribute("data-nel-locale");
    if (marker === "zh" || lang.indexOf("zh") === 0) return "zh";
    if (marker === "es" || lang.indexOf("es") === 0) return "es";
    if (marker === "id" || lang === "id" || lang.indexOf("id-") === 0) return "id";
    if (marker === "pt-BR" || lang.indexOf("pt") === 0) return "pt-BR";
    return "en";
  }

  function textOf(copy, id) {
    return (copy && copy[id]) || STRINGS.en[id] || "";
  }

  function localeTag(id) {
    if (id === "zh") return "zh-CN";
    if (id === "pt-BR") return "pt-BR";
    if (id === "id") return "id-ID";
    return id || "en";
  }

  function toolSlug(pathname) {
    var parts = String(pathname || "").split("/").filter(Boolean);
    var at = parts.indexOf("tools");
    return at >= 0 ? parts[at + 1] || "" : "";
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function clean(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  }

  function blankResult(value) {
    var text = clean(value);
    return !text || text === "—" || text === "–" || text === "-" || text === "--";
  }

  function encodeShare(fields) {
    var json = JSON.stringify({ v: 1, f: fields });
    var b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    return SHARE_PREFIX + b64;
  }

  function hashParts(hash) {
    var raw = String(hash || "");
    if (raw.charAt(0) === "#") raw = raw.slice(1);
    return raw.split("&").filter(Boolean);
  }

  function mergeShareHash(hash, shareToken) {
    var kept = hashParts(hash).filter(function (part) { return part.indexOf(SHARE_PREFIX) !== 0; });
    kept.unshift(shareToken);
    return kept.join("&");
  }

  function decodeShare(hash) {
    var token = "";
    hashParts(hash).some(function (part) {
      if (part.indexOf(SHARE_PREFIX) !== 0) return false;
      token = part.slice(SHARE_PREFIX.length);
      return true;
    });
    if (!token) return null;
    try {
      var pad = token.length % 4 ? "=".repeat(4 - (token.length % 4)) : "";
      var b64 = token.replace(/-/g, "+").replace(/_/g, "/") + pad;
      var parsed = JSON.parse(decodeURIComponent(escape(atob(b64))));
      if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.f)) return null;
      return parsed.f.filter(function (field) {
        return Array.isArray(field) && field.length >= 2 && typeof field[0] === "string";
      });
    } catch (error) {
      return null;
    }
  }

  function csvCell(value) {
    var text = String(value == null ? "" : value);
    if (/^[=+@]/.test(text) || /^-(?!\d)/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }

  function buildCsv(model) {
    var rows = model.rows || [];
    var body = rows.map(function (row) { return row.map(csvCell).join(","); }).join("\r\n");
    return "\uFEFF" + body;
  }

  function reportModel(options) {
    var copy = options.copy;
    var rows = [[textOf(copy, "tool"), options.title], [textOf(copy, "generated"), options.generatedAt]];
    if (options.scenarios && options.scenarios.length) {
      rows.push([]);
      rows.push([textOf(copy, "compare")].concat(options.scenarios.map(function (item) { return item.name; })));
      options.tableRows.forEach(function (row) { rows.push(row); });
    } else {
      rows.push([]);
      rows.push([textOf(copy, "parameters"), textOf(copy, "value")]);
      (options.inputs || []).forEach(function (item) { rows.push([item.label, item.display]); });
      rows.push([]);
      rows.push([textOf(copy, "results"), textOf(copy, "value")]);
      (options.results || []).forEach(function (item) { rows.push([item.label, item.value]); });
    }
    return { title: options.title, generatedAt: options.generatedAt, copy: copy, rows: rows, scenarios: options.scenarios || [] };
  }

  function buildReportHtml(model) {
    var copy = model.copy;
    var sections = model.rows.map(function (row) {
      if (!row.length) return "";
      return "<tr>" + row.map(function (cell, index) {
        var tag = index === 0 ? "th" : "td";
        return "<" + tag + ">" + escapeHtml(cell) + "</" + tag + ">";
      }).join("") + "</tr>";
    }).join("");
    return "<!DOCTYPE html><html lang=\"" + escapeHtml(model.lang || "en") + "\"><head><meta charset=\"utf-8\"><title>" +
      escapeHtml(textOf(copy, "report") + " — " + model.title) + "</title><style>" +
      "body{margin:0;color:#16140f;font:14px/1.45 Inter,ui-sans-serif,system-ui,'Segoe UI','PingFang SC','Microsoft YaHei',Arial,sans-serif;background:#fff}" +
      "main{max-width:920px;margin:0 auto;padding:28px 24px 40px}h1{margin:0 0 4px;font-size:26px;letter-spacing:-.02em}h1+p{margin:0;color:#6b665c}" +
      "table{width:100%;border-collapse:collapse;margin-top:18px}th,td{border-bottom:1px solid #e7e3da;padding:8px 10px;text-align:left;vertical-align:top}" +
      "th{font-weight:600;color:#3d3a33}footer{margin-top:28px;color:#8a8478;font-size:12px}@page{margin:16mm}</style></head><body><main>" +
      "<p>NetEngineerLab</p><h1>" + escapeHtml(model.title) + "</h1><p>" + escapeHtml(textOf(copy, "report")) + " · " + escapeHtml(model.generatedAt) + "</p>" +
      "<table>" + sections + "</table><footer>" + escapeHtml(textOf(copy, "attribution")) + "</footer></main></body></html>";
  }

  function downloadCsv(filename, csv) {
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function labelFor(control) {
    if (control.id) {
      var explicit = document.querySelector('label[for="' + CSS.escape(control.id) + '"]');
      if (explicit) return clean(explicit.textContent);
    }
    if (control.getAttribute("aria-label")) return clean(control.getAttribute("aria-label"));
    var field = control.closest(".field, .form-group, .f");
    var label = field && field.querySelector("label");
    return clean(label ? label.textContent : control.name || control.id || "");
  }

  function controls(main) {
    return Array.prototype.slice.call(main.querySelectorAll("input, select, textarea")).filter(function (control) {
      if (control.closest(".nel-result-workspace")) return false;
      if (!control.id) return false;
      var type = (control.type || "").toLowerCase();
      return type !== "hidden" && type !== "file" && type !== "button" && type !== "submit" && type !== "reset" && type !== "image";
    });
  }

  function displayValue(control, copy) {
    var type = (control.type || "").toLowerCase();
    if (type === "checkbox") return control.checked ? textOf(copy, "yes") : textOf(copy, "no");
    if (control.tagName === "SELECT") {
      var option = control.selectedOptions && control.selectedOptions[0];
      return clean(option ? option.textContent : control.value);
    }
    return clean(control.value);
  }

  function collectInputs(main, copy) {
    var fields = [];
    var seenRadio = {};
    controls(main).forEach(function (control) {
      var type = (control.type || "").toLowerCase();
      if (type === "radio") {
        if (!control.checked || seenRadio[control.name || control.id]) return;
        seenRadio[control.name || control.id] = 1;
      }
      fields.push({
        key: control.id,
        label: labelFor(control),
        value: type === "checkbox" ? (control.checked ? "1" : "0") : control.value,
        display: displayValue(control, copy),
        kind: type === "checkbox" ? "check" : type === "radio" ? "radio" : "value"
      });
    });
    return fields;
  }

  function shareFields(inputs) {
    return inputs.map(function (item) { return [item.key, item.value, item.kind]; });
  }

  function resultFrom(node) {
    if (!node || node.closest(".nel-result-workspace, .result-fill, .latency-summary, table, .history, .nel-history, .eqn")) return null;
    var labelNode = node.querySelector(":scope > .lbl, :scope > small, :scope > .label, :scope > span, :scope > dt");
    var valueNode = node.querySelector(":scope > .big, :scope > strong, :scope > b, :scope > .value, :scope > dd, :scope > output");
    if (!labelNode || !valueNode || labelNode.contains(valueNode)) return null;
    var label = clean(labelNode.textContent);
    var value = clean(valueNode.textContent);
    if (!label || blankResult(value)) return null;
    var idNode = valueNode.querySelector("[id]") || (valueNode.id ? valueNode : null);
    return { id: idNode ? idNode.id : "", label: label, value: value };
  }

  function collectResults(main) {
    var rows = [];
    var seen = {};
    var selectors = ".nel-tool-result .ro-main, .result-panel .ro-main, .nel-tool-result .metric, .result-panel .metric, .nel-tool-result .metric-card > div, .result-panel .metric-card > div, .nel-tool-result .result-box, .result-panel .result-box, .nel-tool-result .result-item, .result-panel .result-item, .nel-tool-result .result-row, .result-panel .result-row, .nel-tool-result .grp > .row, .result-panel .grp > .row";
    Array.prototype.forEach.call(main.querySelectorAll(selectors), function (node) {
      if (node.closest(".nel-scenario-card, .nel-tool-graph, .prose")) return;
      if (node.querySelector(".metric, .row, .result-box, .metric-card")) return;
      var row = resultFrom(node);
      if (!row) return;
      var label = row.label;
      var n = 2;
      while (seen[label]) label = row.label + " (" + (n++) + ")";
      seen[label] = 1;
      row.label = label;
      rows.push(row);
    });
    ["healthBadge", "status", "statusBadge"].forEach(function (id) {
      var node = document.getElementById(id);
      if (!node || !main.contains(node) || seen[id]) return;
      var value = clean(node.textContent);
      if (blankResult(value)) return;
      var label = node.getAttribute("aria-label") || (localeId(document) === "zh" ? "状态" : localeId(document) === "es" ? "Estado" : localeId(document) === "id" ? "Status" : localeId(document) === "pt-BR" ? "Status" : "Status");
      if (seen[label]) return;
      seen[label] = 1;
      rows.push({ id: id, label: label, value: value });
    });
    return rows.slice(0, 16);
  }

  function storageKey(slug) {
    return "nel:scenarios:v1:" + slug;
  }

  function readScenarios(slug) {
    try {
      var value = JSON.parse(localStorage.getItem(storageKey(slug)) || "[]");
      return Array.isArray(value) ? value.slice(0, MAX_SCENARIOS) : [];
    } catch (error) {
      return [];
    }
  }

  function writeScenarios(slug, entries) {
    localStorage.setItem(storageKey(slug), JSON.stringify(entries.slice(0, MAX_SCENARIOS)));
  }

  function currentInputLabel(field) {
    var control = document.getElementById(field.key);
    return control ? labelFor(control) || field.label : field.label;
  }

  function currentInputDisplay(field, copy) {
    var control = document.getElementById(field.key);
    if (!control) return field.display || field.value;
    if (control.tagName === "SELECT") {
      var matched = Array.prototype.find.call(control.options, function (option) { return option.value === field.value; });
      if (matched) return clean(matched.textContent);
    }
    if ((control.type || "").toLowerCase() === "checkbox") return field.value === "1" ? textOf(copy, "yes") : textOf(copy, "no");
    return field.display || field.value;
  }

  function currentResultLabel(row) {
    if (!row.id) return row.label;
    var valueNode = document.getElementById(row.id);
    var parent = valueNode && valueNode.closest(".ro-main, .metric, .result-box, .result-item, .result-row, .row");
    var fresh = parent && resultFrom(parent);
    return fresh && fresh.label ? fresh.label : row.label;
  }

  function comparisonRows(scenarios, copy) {
    var rows = [];
    var inputOrder = [];
    var inputSeen = {};
    var resultOrder = [];
    var resultSeen = {};
    scenarios.forEach(function (scenario) {
      (scenario.inputs || []).forEach(function (field) {
        if (!inputSeen[field.key]) { inputSeen[field.key] = 1; inputOrder.push(field); }
      });
      (scenario.results || []).forEach(function (field) {
        var key = field.id || field.label;
        if (!resultSeen[key]) { resultSeen[key] = 1; resultOrder.push(field); }
      });
    });
    inputOrder.forEach(function (field) {
      rows.push([currentInputLabel(field)].concat(scenarios.map(function (scenario) {
        var found = (scenario.inputs || []).find(function (item) { return item.key === field.key; });
        return found ? currentInputDisplay(found, copy) : "";
      })));
    });
    if (resultOrder.length) rows.push([textOf(copy, "results")].concat(scenarios.map(function () { return ""; })));
    resultOrder.forEach(function (field) {
      var key = field.id || field.label;
      rows.push([currentResultLabel(field)].concat(scenarios.map(function (scenario) {
        var found = (scenario.results || []).find(function (item) { return (item.id || item.label) === key; });
        return found ? found.value : "";
      })));
    });
    return rows;
  }

  function applyFields(fields) {
    var ordered = fields.slice().sort(function (a, b) {
      var score = function (key) { return /preset|profile/i.test(key) ? 0 : 1; };
      return score(a[0]) - score(b[0]);
    });
    ordered.forEach(function (field) {
      var control = document.getElementById(field[0]);
      if (!control || control.closest(".nel-result-workspace")) return;
      var kind = field[2] || "value";
      if (kind === "check") control.checked = field[1] === "1" || field[1] === true;
      else if (kind === "radio") {
        var radio = document.getElementById(field[0]);
        if (radio) radio.checked = true;
      } else control.value = field[1];
      control.dispatchEvent(new Event("input", { bubbles: true }));
      control.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }

  function calculateNow() {
    var controller = root.NELToolInputController;
    try {
      if (controller && typeof controller.calculate === "function") {
        controller.calculate();
        return;
      }
      var seen = [];
      var nodes = document.querySelectorAll("#calculateBtn, #calculate, #analyzeBtn, #run, [id$='Calculate'], [id$='CalcButton'], [data-nel-action='calculate'], [data-action='calculate']");
      Array.prototype.forEach.call(nodes, function (button) {
        if (!button || seen.indexOf(button) >= 0 || button.closest(".nel-result-workspace, .nel-field-ops")) return;
        seen.push(button);
        button.click();
      });
    } catch (error) { /* The tool reports its own validation state. */ }
  }

  function shareUrl(fields) {
    var url = new URL(location.href);
    url.hash = mergeShareHash(url.hash, encodeShare(fields));
    return url.toString();
  }

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(value);
    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();
        var ok = document.execCommand("copy");
        area.remove();
        if (ok) resolve();
        else reject(new Error("copy"));
      } catch (error) { reject(error); }
    });
  }

  function toolTitle() {
    return clean((document.querySelector("h1, .tool-page-label") || {}).textContent) || document.title;
  }

  function integerStep(control) {
    var step = control.getAttribute("step");
    if (step == null || step === "" || step === "any") return false;
    var n = Number(step);
    return isFinite(n) && n >= 1 && Math.abs(n - Math.round(n)) < 1e-9;
  }

  function numericText(value) {
    return /^-?\d+(?:[.,]\d+)?$/.test(clean(value));
  }

  function inputModeFor(control) {
    var type = (control.getAttribute("type") || "text").toLowerCase();
    var value = clean(control.value);
    var negative = value.charAt(0) === "-";
    if (type === "number") {
      if (!negative && integerStep(control)) return "numeric";
      return "decimal";
    }
    if (type !== "text" || !numericText(value)) return "";
    if (!negative && (integerStep(control) || /^-?\d+$/.test(value))) return "numeric";
    return "decimal";
  }

  function applyInputModes(scope) {
    if (!scope || !scope.querySelectorAll) return;
    var controls = scope.matches && scope.matches("input") ? [scope] : [];
    controls = controls.concat(Array.prototype.slice.call(scope.querySelectorAll("input")));
    controls.forEach(function (control) {
      if (control.closest(".nel-result-workspace, .nel-field-ops")) return;
      if (control.hasAttribute("inputmode")) return;
      var mode = inputModeFor(control);
      if (mode) control.setAttribute("inputmode", mode);
    });
  }

  function unitText(control) {
    var wrap = control.closest(".inp, .input-wrap");
    if (!wrap) return "";
    var unit = null;
    Array.prototype.forEach.call(wrap.children, function (node) {
      if (unit || node === control) return;
      if (node.tagName === "U" || node.tagName === "SPAN") unit = node;
    });
    var text = unit ? clean(unit.textContent) : "";
    return text && text.length <= 16 ? text : "";
  }

  function summaryInputs(inputs) {
    var rows = [];
    inputs.forEach(function (item) {
      if (rows.length >= 6) return;
      var display = clean(item.display);
      if (!display || blankResult(display)) return;
      var control = document.getElementById(item.key);
      var unit = control ? unitText(control) : "";
      if (unit && display.indexOf(unit) < 0) display = display + " " + unit;
      rows.push({ label: item.label, display: display });
    });
    return rows;
  }

  function buildFieldSummary(options) {
    var blocks = [];
    var title = clean(options.title || "");
    if (title) blocks.push(title);
    var inputs = [];
    (options.inputs || []).forEach(function (item) {
      var label = clean(item.label);
      var display = clean(item.display);
      if (label && display) inputs.push(label + ": " + display);
    });
    if (inputs.length) blocks.push(inputs.join("\n"));
    var results = [];
    (options.results || []).slice(0, 6).forEach(function (item) {
      var label = clean(item && item.label);
      var value = clean(item && item.value);
      if (label && !blankResult(value)) results.push(label + ": " + value);
    });
    if (results.length) blocks.push(results.join("\n"));
    if (options.url) blocks.push(String(options.url));
    return blocks.join("\n\n");
  }

  function scenarioName(inputs, copy, index, existing) {
    var project = inputs.find(function (item) { return /project|name|title/i.test(item.key) && clean(item.display); });
    var base = project ? clean(project.display).slice(0, 80) : textOf(copy, "scenario") + " " + index;
    var names = (existing || []).map(function (item) { return item.name; });
    if (names.indexOf(base) < 0) return base;
    var n = 2;
    var candidate = base + " (" + n + ")";
    while (names.indexOf(candidate) >= 0) candidate = base + " (" + (++n) + ")";
    return candidate;
  }

  function mount() {
    if (!document.body) return;
    var slug = toolSlug(location.pathname);
    if (!CORE_TOOLS[slug] || document.querySelector(".nel-result-workspace")) return;
    var main = document.querySelector("main");
    if (!main) return;
    var copy = STRINGS[localeId(document)] || STRINGS.en;
    var section = document.createElement("section");
    section.className = "nel-result-workspace";
    section.setAttribute("aria-labelledby", "nel-result-workspace-title");
    var workspace = main.querySelector(":scope > .workspace, :scope > .ws");
    var below = main.querySelector(":scope > .below");
    if (workspace) workspace.insertAdjacentElement("afterend", section);
    else if (below) main.insertBefore(section, below);
    else main.appendChild(section);

    section.innerHTML = "<div class=\"nel-rw-bar\"><div class=\"nel-rw-copy\">" +
      "<h2 id=\"nel-result-workspace-title\"></h2><p class=\"nel-rw-lead\"></p></div>" +
      "<div class=\"nel-rw-actions\"></div></div>" +
      "<p class=\"nel-rw-status\" role=\"status\" aria-live=\"polite\"></p>" +
      "<div class=\"nel-rw-compare\" hidden><div class=\"nel-rw-compare-head\"><h3></h3></div><div class=\"nel-rw-table-wrap\"></div></div>";
    section.querySelector("h2").textContent = textOf(copy, "title");
    section.querySelector(".nel-rw-lead").textContent = textOf(copy, "lead");
    section.querySelector(".nel-rw-compare h3").textContent = textOf(copy, "compare");
    var status = section.querySelector(".nel-rw-status");
    var actions = section.querySelector(".nel-rw-actions");
    var compare = section.querySelector(".nel-rw-compare");
    var compareHead = section.querySelector(".nel-rw-compare-head");
    var tableWrap = section.querySelector(".nel-rw-table-wrap");

    function button(label, className, action) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = className;
      el.textContent = label;
      el.addEventListener("click", action);
      return el;
    }

    var fieldToast = null;
    function flash(message) {
      status.textContent = message;
      if (fieldToast) fieldToast.textContent = message;
    }

    function snapshot() {
      calculateNow();
      return { inputs: collectInputs(main, copy), results: collectResults(main) };
    }

    function render() {
      var scenarios = readScenarios(slug);
      compare.hidden = scenarios.length === 0;
      section.classList.toggle("is-empty", scenarios.length === 0);
      compareHead.querySelectorAll(".nel-rw-clear").forEach(function (node) { node.remove(); });
      tableWrap.replaceChildren();
      if (!scenarios.length) return;
      compareHead.appendChild(button(textOf(copy, "clear"), "nel-rw-clear", function () {
        if (!readScenarios(slug).length) return;
        if (!window.confirm(textOf(copy, "confirmClear"))) return;
        try { localStorage.removeItem(storageKey(slug)); } catch (error) { /* ignore */ }
        render();
      }));
      var table = document.createElement("table");
      var caption = document.createElement("caption");
      caption.textContent = textOf(copy, "compare");
      table.appendChild(caption);
      var head = document.createElement("tr");
      var corner = document.createElement("th");
      corner.scope = "col";
      corner.textContent = textOf(copy, "field");
      head.appendChild(corner);
      scenarios.forEach(function (scenario) {
        var th = document.createElement("th");
        th.scope = "col";
        var name = document.createElement("span");
        name.className = "nel-rw-name";
        name.textContent = scenario.name;
        var time = document.createElement("time");
        time.dateTime = scenario.savedAt;
        time.textContent = new Date(scenario.savedAt).toLocaleString(localeTag(localeId(document)));
        var load = document.createElement("button");
        load.type = "button";
        load.className = "btn btn-ghost btn-sm";
        load.textContent = textOf(copy, "load");
        load.addEventListener("click", function () { restore(shareFields(scenario.inputs)); flash(textOf(copy, "loaded")); });
        var remove = document.createElement("button");
        remove.type = "button";
        remove.className = "btn btn-ghost btn-sm";
        remove.textContent = textOf(copy, "remove");
        remove.addEventListener("click", function () {
          writeScenarios(slug, readScenarios(slug).filter(function (item) { return item.id !== scenario.id; }));
          render();
        });
        th.append(name, time, load, remove);
        head.appendChild(th);
      });
      var thead = document.createElement("thead");
      thead.appendChild(head);
      var tbody = document.createElement("tbody");
      comparisonRows(scenarios, copy).forEach(function (row) {
        var tr = document.createElement("tr");
        row.forEach(function (cell, index) {
          var el = document.createElement(index === 0 ? "th" : "td");
          if (index === 0) el.scope = "row";
          el.textContent = cell;
          tr.appendChild(el);
        });
        tbody.appendChild(tr);
      });
      table.append(thead, tbody);
      tableWrap.appendChild(table);
    }

    function restore(fields) {
      var userTouched = false;
      var mark = function () { userTouched = true; };
      document.addEventListener("pointerdown", mark, { capture: true, once: true });
      var run = function () { applyFields(fields); calculateNow(); };
      run();
      setTimeout(function () {
        document.removeEventListener("pointerdown", mark, { capture: true });
        if (!userTouched) run();
      }, 220);
    }

    function publishSummary(mode) {
      var data = snapshot();
      var url = shareUrl(shareFields(data.inputs));
      root.NELResultWorkspace.lastShareUrl = url;
      if (history.replaceState) history.replaceState(null, "", url);
      var title = toolTitle();
      var text = buildFieldSummary({
        title: title,
        inputs: summaryInputs(data.inputs),
        results: data.results,
        url: url
      });
      root.NELResultWorkspace.lastSummary = text;
      var failed = function () { flash(textOf(copy, "summaryFailed")); };
      if (mode === "share" && navigator.share) {
        return navigator.share({ title: title, text: text }).then(function () {
          flash(textOf(copy, "shared"));
        }).catch(function (error) {
          if (error && error.name === "AbortError") return;
          return copyText(text).then(function () { flash(textOf(copy, "summaryCopied")); }, failed);
        });
      }
      return copyText(text).then(function () { flash(textOf(copy, "summaryCopied")); }, failed);
    }

    actions.append(
      button(textOf(copy, "share"), "btn btn-primary btn-sm", function () {
        var data = snapshot();
        var url = shareUrl(shareFields(data.inputs));
        root.NELResultWorkspace.lastShareUrl = url;
        if (history.replaceState) history.replaceState(null, "", url);
        copyText(url).then(function () { flash(textOf(copy, "copied")); }).catch(function () { flash(textOf(copy, "copyFailed")); });
      }),
      button(textOf(copy, "save"), "btn btn-ghost btn-sm", function () {
        var scenarios = readScenarios(slug);
        if (scenarios.length >= MAX_SCENARIOS) { flash(textOf(copy, "limit")); return; }
        var data = snapshot();
        var entry = {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          name: scenarioName(data.inputs, copy, scenarios.length + 1, scenarios),
          savedAt: new Date().toISOString(),
          inputs: data.inputs,
          results: data.results
        };
        scenarios.push(entry);
        try { writeScenarios(slug, scenarios); }
        catch (error) { flash(textOf(copy, "storageFailed")); return; }
        render();
        flash(textOf(copy, "saved"));
      }),
      button(textOf(copy, "exportCsv"), "btn btn-ghost btn-sm", function () {
        var data = snapshot();
        var scenarios = readScenarios(slug);
        var generatedAt = new Date().toLocaleString(localeTag(localeId(document)));
        var title = clean((document.querySelector("h1, .tool-page-label") || {}).textContent) || document.title;
        var rows;
        if (scenarios.length) {
          rows = [[textOf(copy, "tool"), title], [textOf(copy, "generated"), generatedAt], [], [textOf(copy, "field")].concat(scenarios.map(function (item) { return item.name; }))];
          comparisonRows(scenarios, copy).forEach(function (row) { rows.push(row); });
        } else {
          rows = reportModel({ copy: copy, title: title, generatedAt: generatedAt, inputs: data.inputs, results: data.results }).rows;
        }
        downloadCsv(slug + "-engineering-report.csv", buildCsv({ rows: rows }));
        flash(textOf(copy, "exported"));
      }),
      button(textOf(copy, "exportReport"), "btn btn-ghost btn-sm", function () {
        var data = snapshot();
        var scenarios = readScenarios(slug);
        var generatedAt = new Date().toLocaleString(localeTag(localeId(document)));
        var title = clean((document.querySelector("h1, .tool-page-label") || {}).textContent) || document.title;
        var model = reportModel({
          copy: copy,
          title: title,
          generatedAt: generatedAt,
          inputs: data.inputs,
          results: data.results,
          scenarios: scenarios,
          tableRows: scenarios.length ? comparisonRows(scenarios, copy) : []
        });
        model.lang = document.documentElement.lang || "en";
        openReport(buildReportHtml(model));
      })
    );
    if (FIELD_OPS[slug]) {
      var summaryButton = button(textOf(copy, "copySummary"), "btn btn-ghost btn-sm nel-rw-summary", function () {
        publishSummary("copy");
      });
      var primary = actions.querySelector(".btn-primary");
      if (primary) primary.insertAdjacentElement("afterend", summaryButton);
      else actions.appendChild(summaryButton);
    }

    function openReport(html) {
      var frame = document.createElement("iframe");
      frame.className = "nel-report-frame";
      frame.setAttribute("title", textOf(copy, "report"));
      document.body.appendChild(frame);
      var doc = frame.contentDocument;
      doc.open();
      doc.write(html);
      doc.close();
      var win = frame.contentWindow;
      var cleanup = function () { setTimeout(function () { frame.remove(); }, 400); };
      if (win) {
        win.focus();
        win.onafterprint = cleanup;
        setTimeout(function () { win.print(); }, 50);
      }
      setTimeout(cleanup, 60000);
    }

    var shared = decodeShare(location.hash);
    if (shared) restore(shared);
    render();
    if (FIELD_OPS[slug]) mountFieldOps();

    function mountFieldOps() {
      applyInputModes(main);
      new MutationObserver(function (records) {
        records.forEach(function (record) {
          Array.prototype.forEach.call(record.addedNodes, function (node) {
            if (!node || node.nodeType !== 1) return;
            applyInputModes(node);
          });
        });
      }).observe(main, { childList: true, subtree: true });

      var result = main.querySelector(".nel-tool-result, .result-panel");
      if (!result || document.querySelector(".nel-field-ops")) return;
      document.body.classList.add("nel-field-ops-page");
      var bar = document.createElement("aside");
      bar.className = "nel-field-ops";
      bar.setAttribute("aria-label", textOf(copy, "resultsJump"));
      var kpis = document.createElement("div");
      kpis.className = "nel-field-ops-kpis";
      var actionsRow = document.createElement("div");
      actionsRow.className = "nel-field-ops-actions";
      fieldToast = document.createElement("p");
      fieldToast.className = "nel-field-ops-toast";
      fieldToast.setAttribute("role", "status");
      var resultsButton = button(textOf(copy, "resultsJump"), "nel-field-ops-results", function () {
        result.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      var copyButton = button(textOf(copy, "copyShort"), "nel-field-ops-copy", function () {
        publishSummary("copy");
      });
      var shareButton = button(textOf(copy, "shareSheet"), "nel-field-ops-share", function () {
        publishSummary("share");
      });
      shareButton.hidden = true;
      actionsRow.append(resultsButton, copyButton, shareButton);
      bar.append(kpis, actionsRow, fieldToast);
      document.body.appendChild(bar);

      function retireJump() {
        document.querySelectorAll(".nel-result-jump").forEach(function (node) { node.remove(); });
        document.body.classList.remove("has-result-jump");
      }
      retireJump();
      new MutationObserver(retireJump).observe(document.body, { childList: true });

      function placeBar() {
        var banner = document.querySelector(".nel-cookie-banner");
        var lift = banner ? Math.ceil(banner.getBoundingClientRect().height) + 10 : 0;
        bar.style.bottom = lift ? lift + "px" : "";
      }

      function paintKpis() {
        var rows = collectResults(main).filter(function (row) { return !blankResult(row.value); }).slice(0, 2);
        kpis.replaceChildren();
        rows.forEach(function (row) {
          var line = document.createElement("p");
          var label = document.createElement("span");
          label.textContent = row.label;
          var value = document.createElement("strong");
          value.textContent = row.value;
          line.append(label, value);
          kpis.appendChild(line);
        });
      }

      var paintTimer = 0;
      function schedulePaint() {
        if (paintTimer) return;
        paintTimer = root.setTimeout(function () {
          paintTimer = 0;
          paintKpis();
        }, 60);
      }
      paintKpis();
      main.addEventListener("input", schedulePaint);
      main.addEventListener("change", schedulePaint);
      new MutationObserver(schedulePaint).observe(result, { subtree: true, childList: true, characterData: true });

      function syncShare() {
        var mobile = root.matchMedia && root.matchMedia("(max-width: 768px)").matches;
        shareButton.hidden = !(mobile && typeof navigator.share === "function");
        placeBar();
      }
      syncShare();
      if (root.matchMedia) {
        var query = root.matchMedia("(max-width: 768px)");
        if (query.addEventListener) query.addEventListener("change", syncShare);
      }
      root.addEventListener("resize", placeBar);

      if ("IntersectionObserver" in root) {
        new IntersectionObserver(function (entries) {
          var seen = entries.some(function (entry) { return entry.isIntersecting && entry.target === result; });
          bar.classList.toggle("is-visible", !seen);
          placeBar();
        }, { threshold: 0 }).observe(result);
      } else if (root.matchMedia && root.matchMedia("(max-width: 768px)").matches) {
        bar.classList.add("is-visible");
      }
    }
  }

  var api = {
    STRINGS: STRINGS,
    CORE_TOOLS: CORE_TOOLS,
    localeId: localeId,
    encodeShare: encodeShare,
    decodeShare: decodeShare,
    mergeShareHash: mergeShareHash,
    buildCsv: buildCsv,
    buildReportHtml: buildReportHtml,
    reportModel: reportModel,
    escapeHtml: escapeHtml,
    csvCell: csvCell,
    comparisonRows: comparisonRows,
    MAX_SCENARIOS: MAX_SCENARIOS,
    mount: mount,
    lastShareUrl: "",
    lastSummary: "",
    buildFieldSummary: buildFieldSummary,
    inputModeFor: inputModeFor,
    summaryInputs: summaryInputs
  };
  root.NELResultWorkspace = api;
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root.document) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
    else mount();
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
