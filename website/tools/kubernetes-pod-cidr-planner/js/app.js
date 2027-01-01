(function () {
  "use strict";
  var engine = window.NELPodCidr;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var FIELDS = ["parent", "nodeCount", "podsPerNode", "reserve", "nodePrefix"];

  function num(value) {
    return Number.isFinite(value) ? String(value) : "—";
  }

  var COPY = {
    en: {
      dash: "—",
      formula: "Needed per node = {pods} + {reserve} = {needed}. Node block = {block} addresses, /{prefix}. Blocks that fit in {network} = 2^({prefix} − {parent}) = {fit}. Requested nodes {nodes}, fits: {fits}.",
      derived: "The node prefix is the longest prefix whose block is a power of two and still holds the needed addresses.",
      explicit: "The node prefix is the length you entered. Its block must hold the needed addresses.",
      masked: "The cluster address was masked to the prefix before the node blocks were listed.",
      aligned: "The cluster address was already aligned to its prefix.",
      fit: "The node count fits in the cluster prefix.",
      short: "The node count does not fit. The list stops at the blocks that exist.",
      omitted: "Further node blocks exist and are not listed.",
      ok: "Each pod is counted as one address. No default node mask was applied.",
      errors: {
        parent: "Enter an IPv4 cluster pod CIDR, for example 10.244.0.0/16.",
        nodes: "Node count must be a whole number from 1 to 1000000.",
        pods: "Pods per node must be a whole number from 1 to 1000000.",
        reserve: "Reserved addresses must be a whole number from 0 to 1000000.",
        nodePrefix: "Node prefix length must be a whole number from 0 to 32, or blank.",
        blockSmall: "That node prefix does not hold the pods plus the reserve.",
        blockLarger: "The node block is larger than the cluster prefix.",
        overflow: "That size is too large to calculate."
      }
    },
    zh: {
      dash: "—",
      formula: "每个节点需要的地址 = {pods} + {reserve} = {needed}。节点块 = {block} 个地址，/{prefix}。放进 {network} 的块数 = 2^({prefix} − {parent}) = {fit}。请求节点 {nodes}，放得下：{fits}。",
      derived: "节点前缀是仍能放下所需地址、且块大小为 2 的幂的最长前缀。",
      explicit: "节点前缀是你填入的长度。它的地址块必须放得下所需地址。",
      masked: "列出节点块之前，集群地址已按前缀做了掩码。",
      aligned: "集群地址已经与前缀对齐。",
      fit: "节点数量放得进集群前缀。",
      short: "节点数量放不进。列表只到实际存在的地址块。",
      omitted: "还有更多节点块没有列出。",
      ok: "每个 Pod 按一个地址计算。没有套用默认节点掩码。",
      errors: {
        parent: "请填写 IPv4 集群 Pod CIDR，例如 10.244.0.0/16。",
        nodes: "节点数必须是 1 到 1000000 的整数。",
        pods: "每节点 Pod 数必须是 1 到 1000000 的整数。",
        reserve: "预留地址数必须是 0 到 1000000 的整数。",
        nodePrefix: "节点前缀长度必须是 0 到 32 的整数，也可以留空。",
        blockSmall: "这个节点前缀放不下 Pod 数加上预留。",
        blockLarger: "节点块比集群前缀更大。",
        overflow: "这个大小太大，无法计算。"
      }
    },
    es: {
      dash: "—",
      formula: "Necesarias por nodo = {pods} + {reserve} = {needed}. Bloque de nodo = {block} direcciones, /{prefix}. Bloques que caben en {network} = 2^({prefix} − {parent}) = {fit}. Nodos pedidos {nodes}, caben: {fits}.",
      derived: "El prefijo de nodo es el más largo cuyo bloque es una potencia de dos y aun así contiene las direcciones necesarias.",
      explicit: "El prefijo de nodo es la longitud que usted escribió. Su bloque debe contener las direcciones necesarias.",
      masked: "La dirección del clúster se enmascaró al prefijo antes de listar los bloques.",
      aligned: "La dirección del clúster ya estaba alineada con su prefijo.",
      fit: "La cantidad de nodos cabe en el prefijo del clúster.",
      short: "La cantidad de nodos no cabe. La lista se detiene en los bloques que existen.",
      omitted: "Hay más bloques de nodo que no se listan.",
      ok: "Cada pod cuenta como una dirección. No se aplicó una máscara de nodo predeterminada.",
      errors: {
        parent: "Escriba un CIDR IPv4 de pods del clúster, por ejemplo 10.244.0.0/16.",
        nodes: "La cantidad de nodos debe ser un entero de 1 a 1000000.",
        pods: "Los pods por nodo deben ser un entero de 1 a 1000000.",
        reserve: "Las direcciones reservadas deben ser un entero de 0 a 1000000.",
        nodePrefix: "La longitud del prefijo de nodo debe ser un entero de 0 a 32, o quedar vacía.",
        blockSmall: "Ese prefijo de nodo no contiene los pods más la reserva.",
        blockLarger: "El bloque de nodo es mayor que el prefijo del clúster.",
        overflow: "Ese tamaño es demasiado grande para calcularlo."
      }
    },
    id: {
      dash: "—",
      formula: "Dibutuhkan per node = {pods} + {reserve} = {needed}. Blok node = {block} alamat, /{prefix}. Blok yang muat di {network} = 2^({prefix} − {parent}) = {fit}. Node diminta {nodes}, muat: {fits}.",
      derived: "Prefiks node adalah prefiks terpanjang yang bloknya pangkat dua dan masih memuat alamat yang dibutuhkan.",
      explicit: "Prefiks node adalah panjang yang Anda isi. Bloknya harus memuat alamat yang dibutuhkan.",
      masked: "Alamat klaster dimask ke prefiks sebelum blok node didaftar.",
      aligned: "Alamat klaster sudah sejajar dengan prefiksnya.",
      fit: "Jumlah node muat di prefiks klaster.",
      short: "Jumlah node tidak muat. Daftar berhenti pada blok yang ada.",
      omitted: "Masih ada blok node yang tidak ditampilkan.",
      ok: "Setiap pod dihitung satu alamat. Tidak ada mask node bawaan yang diterapkan.",
      errors: {
        parent: "Isi CIDR pod klaster IPv4, misalnya 10.244.0.0/16.",
        nodes: "Jumlah node harus bilangan bulat dari 1 sampai 1000000.",
        pods: "Pod per node harus bilangan bulat dari 1 sampai 1000000.",
        reserve: "Alamat cadangan harus bilangan bulat dari 0 sampai 1000000.",
        nodePrefix: "Panjang prefiks node harus bilangan bulat dari 0 sampai 32, atau kosong.",
        blockSmall: "Prefiks node itu tidak memuat jumlah pod ditambah cadangan.",
        blockLarger: "Blok node lebih besar daripada prefiks klaster.",
        overflow: "Ukuran itu terlalu besar untuk dihitung."
      }
    },
    "pt-BR": {
      dash: "—",
      formula: "Necessários por nó = {pods} + {reserve} = {needed}. Bloco do nó = {block} endereços, /{prefix}. Blocos que cabem em {network} = 2^({prefix} − {parent}) = {fit}. Nós pedidos {nodes}, cabem: {fits}.",
      derived: "O prefixo do nó é o mais longo cujo bloco é uma potência de dois e ainda comporta os endereços necessários.",
      explicit: "O prefixo do nó é o comprimento que você informou. O bloco dele precisa comportar os endereços necessários.",
      masked: "O endereço do cluster foi mascarado no prefixo antes de listar os blocos.",
      aligned: "O endereço do cluster já estava alinhado ao prefixo.",
      fit: "A quantidade de nós cabe no prefixo do cluster.",
      short: "A quantidade de nós não cabe. A lista para nos blocos que existem.",
      omitted: "Há mais blocos de nó que não são listados.",
      ok: "Cada pod conta como um endereço. Nenhuma máscara de nó padrão foi aplicada.",
      errors: {
        parent: "Informe um CIDR IPv4 de pods do cluster, por exemplo 10.244.0.0/16.",
        nodes: "A quantidade de nós deve ser um inteiro de 1 a 1000000.",
        pods: "Pods por nó devem ser um inteiro de 1 a 1000000.",
        reserve: "Endereços reservados devem ser um inteiro de 0 a 1000000.",
        nodePrefix: "O comprimento do prefixo do nó deve ser um inteiro de 0 a 32, ou ficar em branco.",
        blockSmall: "Esse prefixo de nó não comporta os pods mais a reserva.",
        blockLarger: "O bloco do nó é maior que o prefixo do cluster.",
        overflow: "Esse tamanho é grande demais para calcular."
      }
    }
  };

  var YES = { en: "yes", zh: "是", es: "sí", id: "ya", "pt-BR": "sim" };
  var NO = { en: "no", zh: "否", es: "no", id: "tidak", "pt-BR": "não" };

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
      ["network", "nodePrefixOut", "blockSize", "nodesFit", "nodeList"].forEach(function (id) { text(id, copy.dash); });
      text("formulaLine", "");
      text("statusBadge", copy.dash);
      $("statusBadge").className = "status-badge";
      $("flagList").textContent = "";
      $("formError").textContent = copy.errors[result.error] || copy.errors.parent;
      return;
    }
    lastOk = true;
    var fits = result.fits ? (YES[locale] || YES.en) : (NO[locale] || NO.en);
    text("network", result.network);
    text("nodePrefixOut", "/" + result.nodeLength);
    text("blockSize", num(result.block));
    text("nodesFit", num(result.fit));
    text("nodeList", result.list.join(", "));
    text("formulaLine", fill(copy.formula, {
      pods: num(result.pods),
      reserve: num(result.reserve),
      needed: num(result.needed),
      block: num(result.block),
      prefix: String(result.nodeLength),
      network: result.network,
      parent: String(result.parent.length),
      fit: num(result.fit),
      nodes: num(result.nodes),
      fits: fits
    }));
    text("statusBadge", copy.ok);
    $("statusBadge").className = result.fits ? "status-badge status-ok" : "status-badge status-check";
    var flags = [
      result.explicit ? copy.explicit : copy.derived,
      result.masked ? copy.masked : copy.aligned,
      result.fits ? copy.fit : copy.short
    ];
    if (result.omitted) flags.push(copy.omitted);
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
