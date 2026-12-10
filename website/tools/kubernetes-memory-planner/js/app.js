(function () {
  "use strict";

  var engine = window.NELKubernetesMemory;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var GB = 1e9;
  var GIB = 1073741824;

  var COPY = {
    en: {
      dash: "—",
      pct: "{n}%",
      yes: "Yes",
      no: "No",
      noLimit: "No limit",
      formulaFinite: "Allocatable = {alloc} {unit}. Total requested = Σ (pod request × replicas) = {req} {unit}. Total limit = Σ (pod limit × replicas) = {lim} {unit}. Remaining = allocatable − requested. Request utilization = requested / allocatable. Requests fit when requested ≤ allocatable. Limit overcommit when the limit sum is above allocatable.",
      formulaOpen: "Allocatable = {alloc} {unit}. Total requested = Σ (pod request × replicas) = {req} {unit}. Total limit is not a finite sum because a pod has no limit. Remaining = allocatable − requested. Requests fit when requested ≤ allocatable. A missing limit is limit overcommit, which is a risk, not a scheduling failure.",
      clear: "Requests fit, and limits do not overcommit allocatable memory.",
      flags: {
        requests: "Total requested memory is above allocatable memory, so the scheduler cannot place this plan on the node.",
        limits: "Total limit memory is above allocatable memory. Limits may overcommit. That is a risk, not a scheduling failure.",
        unlimited: "At least one pod has no memory limit, so the limit total is not capped. That is limit overcommit, not a scheduling failure."
      },
      errors: {
        unit: "Choose MB, GB, MiB or GiB.",
        mode: "Choose node memory minus reserve, or allocatable memory.",
        allocatable: "Enter an allocatable memory value greater than zero.",
        node: "Enter a node memory value greater than zero.",
        reserved: "Reserved memory must be zero or greater, and less than node memory.",
        request: "Each used row needs a pod request of zero or greater.",
        limit: "A pod limit must be blank, or a number greater than or equal to that pod’s request.",
        replicas: "Replicas must be a whole number from 0 to 10000. Use 0 to leave a row out."
      }
    },
    zh: {
      dash: "—",
      pct: "{n}%",
      yes: "是",
      no: "否",
      noLimit: "无限制",
      formulaFinite: "可分配内存 = {alloc} {unit}。请求合计 = Σ（Pod 请求 × 副本数）= {req} {unit}。限制合计 = Σ（Pod 限制 × 副本数）= {lim} {unit}。剩余 = 可分配 − 请求合计。请求利用率 = 请求合计 / 可分配。请求合计 ≤ 可分配时，请求放得下。限制合计高于可分配时，属于限制超分。",
      formulaOpen: "可分配内存 = {alloc} {unit}。请求合计 = Σ（Pod 请求 × 副本数）= {req} {unit}。有 Pod 没有限制，所以限制合计不是一个有限数字。剩余 = 可分配 − 请求合计。请求合计 ≤ 可分配时，请求放得下。缺少限制属于限制超分，这是风险，不是调度失败。",
      clear: "请求放得下，限制也没有超过可分配内存。",
      flags: {
        requests: "请求合计高于可分配内存，调度器不能把这套规划放到这台节点上。",
        limits: "限制合计高于可分配内存。限制可以超分。这是风险，不是调度失败。",
        unlimited: "至少有一个 Pod 没有内存限制，限制合计没有上限。这是限制超分，不是调度失败。"
      },
      errors: {
        unit: "请选择 MB、GB、MiB 或 GiB。",
        mode: "请选择“节点内存减去预留”，或直接填写可分配内存。",
        allocatable: "请输入大于 0 的可分配内存。",
        node: "请输入大于 0 的节点内存。",
        reserved: "预留内存必须大于或等于 0，并且小于节点内存。",
        request: "每一个使用中的行都要填写大于或等于 0 的 Pod 请求。",
        limit: "Pod 限制留空，或者填写大于等于该 Pod 请求的数字。",
        replicas: "副本数必须是 0 到 10000 的整数。填 0 表示不计入这一行。"
      }
    },
    es: {
      dash: "—",
      pct: "{n}%",
      yes: "Sí",
      no: "No",
      noLimit: "Sin límite",
      formulaFinite: "Asignable = {alloc} {unit}. Total solicitado = Σ (solicitud del pod × réplicas) = {req} {unit}. Total de límite = Σ (límite del pod × réplicas) = {lim} {unit}. Restante = asignable − solicitado. Utilización de solicitudes = solicitado / asignable. Las solicitudes caben cuando solicitado ≤ asignable. Hay sobreasignación de límites cuando la suma de límites supera lo asignable.",
      formulaOpen: "Asignable = {alloc} {unit}. Total solicitado = Σ (solicitud del pod × réplicas) = {req} {unit}. El total de límite no es una suma finita porque un pod no tiene límite. Restante = asignable − solicitado. Las solicitudes caben cuando solicitado ≤ asignable. Un límite ausente es sobreasignación de límites: un riesgo, no un fallo de programación.",
      clear: "Las solicitudes caben y los límites no sobreasignan la memoria asignable.",
      flags: {
        requests: "La memoria solicitada supera la asignable, así que el programador no puede colocar este plan en el nodo.",
        limits: "La suma de límites supera la memoria asignable. Los límites pueden sobreasignarse. Es un riesgo, no un fallo de programación.",
        unlimited: "Al menos un pod no tiene límite de memoria, así que el total de límites no tiene techo. Es sobreasignación de límites, no un fallo de programación."
      },
      errors: {
        unit: "Elija MB, GB, MiB o GiB.",
        mode: "Elija memoria del nodo menos reserva, o memoria asignable.",
        allocatable: "Introduzca una memoria asignable mayor que cero.",
        node: "Introduzca una memoria de nodo mayor que cero.",
        reserved: "La reserva debe ser cero o mayor, y menor que la memoria del nodo.",
        request: "Cada fila usada necesita una solicitud de pod de cero o mayor.",
        limit: "El límite del pod se deja vacío, o es un número mayor o igual que la solicitud de ese pod.",
        replicas: "Las réplicas deben ser un entero de 0 a 10000. Use 0 para omitir la fila."
      }
    },
    id: {
      dash: "—",
      pct: "{n}%",
      yes: "Ya",
      no: "Tidak",
      noLimit: "Tanpa limit",
      formulaFinite: "Allocatable = {alloc} {unit}. Total request = Σ (request pod × replika) = {req} {unit}. Total limit = Σ (limit pod × replika) = {lim} {unit}. Sisa = allocatable − request. Utilisasi request = request / allocatable. Request muat bila request ≤ allocatable. Limit overcommit terjadi bila jumlah limit di atas allocatable.",
      formulaOpen: "Allocatable = {alloc} {unit}. Total request = Σ (request pod × replika) = {req} {unit}. Total limit bukan jumlah terbatas karena ada pod tanpa limit. Sisa = allocatable − request. Request muat bila request ≤ allocatable. Limit yang kosong adalah limit overcommit: risiko, bukan kegagalan penjadwalan.",
      clear: "Request muat, dan limit tidak melebihi memori allocatable.",
      flags: {
        requests: "Total memori request di atas allocatable, jadi scheduler tidak dapat menempatkan rencana ini di node.",
        limits: "Total limit di atas memori allocatable. Limit boleh overcommit. Ini risiko, bukan kegagalan penjadwalan.",
        unlimited: "Setidaknya satu pod tidak punya limit memori, jadi total limit tidak berbatas. Ini limit overcommit, bukan kegagalan penjadwalan."
      },
      errors: {
        unit: "Pilih MB, GB, MiB, atau GiB.",
        mode: "Pilih memori node dikurangi cadangan, atau memori allocatable.",
        allocatable: "Masukkan memori allocatable yang lebih besar dari nol.",
        node: "Masukkan memori node yang lebih besar dari nol.",
        reserved: "Cadangan harus nol atau lebih, dan lebih kecil dari memori node.",
        request: "Setiap baris yang dipakai perlu request pod nol atau lebih.",
        limit: "Limit pod dikosongkan, atau diisi angka yang lebih besar atau sama dengan request pod itu.",
        replicas: "Replika harus bilangan bulat dari 0 sampai 10000. Isi 0 untuk mengabaikan baris."
      }
    },
    "pt-BR": {
      dash: "—",
      pct: "{n}%",
      yes: "Sim",
      no: "Não",
      noLimit: "Sem limite",
      formulaFinite: "Alocável = {alloc} {unit}. Total solicitado = Σ (request do pod × réplicas) = {req} {unit}. Total de limit = Σ (limit do pod × réplicas) = {lim} {unit}. Restante = alocável − solicitado. Utilização de request = solicitado / alocável. Os requests cabem quando solicitado ≤ alocável. Há overcommit de limit quando a soma dos limits passa do alocável.",
      formulaOpen: "Alocável = {alloc} {unit}. Total solicitado = Σ (request do pod × réplicas) = {req} {unit}. O total de limit não é uma soma finita porque um pod não tem limit. Restante = alocável − solicitado. Os requests cabem quando solicitado ≤ alocável. Um limit ausente é overcommit de limit: um risco, não uma falha de agendamento.",
      clear: "Os requests cabem, e os limits não ultrapassam a memória alocável.",
      flags: {
        requests: "A memória solicitada passa da alocável, então o scheduler não consegue colocar este plano no nó.",
        limits: "A soma dos limits passa da memória alocável. Limits podem ficar acima do alocável. Isso é um risco, não uma falha de agendamento.",
        unlimited: "Pelo menos um pod não tem limit de memória, então o total de limit não tem teto. Isso é overcommit de limit, não uma falha de agendamento."
      },
      errors: {
        unit: "Escolha MB, GB, MiB ou GiB.",
        mode: "Escolha memória do nó menos reserva, ou memória alocável.",
        allocatable: "Informe uma memória alocável maior que zero.",
        node: "Informe uma memória de nó maior que zero.",
        reserved: "A reserva deve ser zero ou maior, e menor que a memória do nó.",
        request: "Cada linha usada precisa de um request de pod igual ou maior que zero.",
        limit: "O limit do pod fica em branco, ou é um número maior ou igual ao request desse pod.",
        replicas: "Réplicas devem ser um inteiro de 0 a 10000. Use 0 para deixar a linha de fora."
      }
    }
  };

  var copy = COPY[locale] || COPY.en;
  var FIELDS = ["capacityMode", "capacityUnit", "nodeMemory", "reservedMemory", "allocatable"];
  for (var n = 1; n <= 4; n++) FIELDS.push("w" + n + "Request", "w" + n + "Limit", "w" + n + "Replicas");

  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] == null ? "" : String(values[key]);
    });
  }

  function trim(value, digits) {
    var text = Number(value).toFixed(digits);
    return text.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }

  function pair(bytes) {
    if (!Number.isFinite(bytes)) return copy.dash;
    var gb = '<span class="unit-pair">' + trim(bytes / GB, 4) + "\u00a0GB</span>";
    var gib = '<span class="unit-pair">' + trim(bytes / GIB, 4) + "\u00a0GiB</span>";
    return gb + " · " + gib;
  }

  function text(id, html) {
    var node = $(id);
    if (node) node.innerHTML = html;
  }

  function unitLabel() {
    var node = $("capacityUnit");
    return node ? node.options[node.selectedIndex].textContent.replace(/\s*[(（][^)）]*[)）]\s*$/, "") : "";
  }

  function amount(bytes) {
    var scale = engine.UNITS[$("capacityUnit").value] || 1;
    return trim(bytes / scale, 4);
  }

  function read() {
    var input = {};
    FIELDS.forEach(function (id) {
      var node = $(id);
      input[id] = node ? node.value : "";
    });
    return input;
  }

  function syncMode() {
    var nodeMode = $("capacityMode").value !== "allocatable";
    var nodeFields = $("nodeFields");
    var allocatableField = $("allocatableField");
    if (nodeFields) nodeFields.hidden = !nodeMode;
    if (allocatableField) allocatableField.hidden = nodeMode;
  }

  function render() {
    syncMode();
    var input = read();
    var result = engine.calculate(input);
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      ["allocatableOut", "totalRequest", "totalLimit", "remaining", "requestUtilization", "requestsFit", "limitOvercommit"].forEach(function (id) {
        text(id, copy.dash);
      });
      text("formulaLine", "");
      text("flagList", "");
      var bad = $("statusBadge");
      bad.textContent = copy.dash;
      bad.className = "status-badge";
      return;
    }
    var values = {
      alloc: amount(result.allocatable),
      req: amount(result.totalRequest),
      lim: result.limitUnbounded ? copy.noLimit : amount(result.totalLimit),
      unit: unitLabel()
    };
    text("formulaLine", fill(result.limitUnbounded ? copy.formulaOpen : copy.formulaFinite, values));
    text("allocatableOut", pair(result.allocatable));
    text("totalRequest", pair(result.totalRequest));
    text("totalLimit", result.limitUnbounded ? copy.noLimit : pair(result.totalLimit));
    text("remaining", pair(result.remaining));
    text("requestUtilization", fill(copy.pct, { n: (result.requestUtilization * 100).toFixed(2) }));
    text("requestsFit", result.requestsFit ? copy.yes : copy.no);
    text("limitOvercommit", result.limitOvercommit ? copy.yes : copy.no);
    var flags = [];
    if (!result.requestsFit) flags.push(copy.flags.requests);
    if (result.limitUnbounded) flags.push(copy.flags.unlimited);
    else if (result.limitOvercommit) flags.push(copy.flags.limits);
    var badge = $("statusBadge");
    if (!flags.length) {
      badge.textContent = copy.clear;
      badge.className = "status-badge status-ok";
      text("flagList", "");
    } else {
      badge.textContent = String(flags.length);
      badge.className = "status-badge status-check";
      text("flagList", "<ul><li>" + flags.join("</li><li>") + "</li></ul>");
    }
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
  FIELDS.forEach(function (id) {
    var node = $(id);
    if (!node) return;
    node.addEventListener("input", render);
    node.addEventListener("change", render);
  });
  var reset = $("resetBtn");
  if (reset) reset.addEventListener("click", function () { applyPreset("fit"); });
  render();
})();
