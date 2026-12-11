(function () {
  "use strict";
  var engine = window.NELVpcCidr;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;
  var FIELDS = ["parent", "vpcPrefix", "vpcCount", "subnetPrefix", "subnetCount"];

  function num(value) {
    return Number.isFinite(value) ? String(value) : "—";
  }

  var COPY = {
    en: {
      dash: "—",
      none: "No subnet prefix was entered.",
      formula: "Parent network = {network}. Addresses per VPC = 2^(32 − {vpc}) = {size}. Maximum VPCs = 2^({vpc} − {parent}) = {max}. Requested {count}, fits: {fits}.",
      subnets: "Addresses per subnet = 2^(32 − {len}) = {size}. Usable = {usable}. Maximum subnets per VPC = 2^({len} − {vpc}) = {max}.",
      masked: "The parent address was masked to the prefix before the blocks were listed.",
      aligned: "The parent address was already aligned to its prefix.",
      fit: "The requested VPC count fits in the parent.",
      short: "The requested VPC count does not fit in the parent. The list stops at the blocks that exist.",
      subFit: "The requested subnet count fits in one VPC.",
      subShort: "The requested subnet count does not fit in one VPC.",
      omitted: "Further blocks exist and are not listed.",
      ok: "Blocks are equal, aligned slices of the masked parent.",
      errors: {
        parent: "Enter an IPv4 parent as address/prefix, for example 10.0.0.0/8.",
        vpcPrefix: "VPC prefix length must be a whole number from 0 to 32.",
        vpcLonger: "The VPC prefix must be longer than the parent prefix.",
        vpcCount: "VPC count must be a whole number from 1 to 1000000.",
        subnetPrefix: "Subnet prefix length must be a whole number from 0 to 32, or blank.",
        subnetCount: "Subnet count must be a whole number from 1 to 1000000, or blank.",
        subnetLonger: "The subnet prefix must be longer than the VPC prefix."
      }
    },
    zh: {
      dash: "—",
      none: "没有填写子网前缀。",
      formula: "父网络 = {network}。每个 VPC 的地址数 = 2^(32 − {vpc}) = {size}。最多 VPC 数 = 2^({vpc} − {parent}) = {max}。请求 {count} 个，放得下：{fits}。",
      subnets: "每个子网的地址数 = 2^(32 − {len}) = {size}。可用地址 = {usable}。每个 VPC 最多子网数 = 2^({len} − {vpc}) = {max}。",
      masked: "列出地址块之前，父地址已按前缀做了掩码。",
      aligned: "父地址已经与前缀对齐。",
      fit: "请求的 VPC 数量放得进父前缀。",
      short: "请求的 VPC 数量放不进父前缀。列表只到实际存在的地址块。",
      subFit: "请求的子网数量放得进一个 VPC。",
      subShort: "请求的子网数量放不进一个 VPC。",
      omitted: "还有更多地址块没有列出。",
      ok: "这些地址块是掩码后父前缀上大小相同、对齐的切片。",
      errors: {
        parent: "请填写 IPv4 父前缀，例如 10.0.0.0/8。",
        vpcPrefix: "VPC 前缀长度必须是 0 到 32 的整数。",
        vpcLonger: "VPC 前缀必须比父前缀更长。",
        vpcCount: "VPC 数量必须是 1 到 1000000 的整数。",
        subnetPrefix: "子网前缀长度必须是 0 到 32 的整数，也可以留空。",
        subnetCount: "子网数量必须是 1 到 1000000 的整数，也可以留空。",
        subnetLonger: "子网前缀必须比 VPC 前缀更长。"
      }
    },
    es: {
      dash: "—",
      none: "No se escribió un prefijo de subred.",
      formula: "Red padre = {network}. Direcciones por VPC = 2^(32 − {vpc}) = {size}. Máximo de VPC = 2^({vpc} − {parent}) = {max}. Pedidas {count}, caben: {fits}.",
      subnets: "Direcciones por subred = 2^(32 − {len}) = {size}. Utilizables = {usable}. Máximo de subredes por VPC = 2^({len} − {vpc}) = {max}.",
      masked: "La dirección padre se enmascaró al prefijo antes de listar los bloques.",
      aligned: "La dirección padre ya estaba alineada con su prefijo.",
      fit: "La cantidad de VPC pedida cabe en el padre.",
      short: "La cantidad de VPC pedida no cabe en el padre. La lista se detiene en los bloques que existen.",
      subFit: "La cantidad de subredes pedida cabe en una VPC.",
      subShort: "La cantidad de subredes pedida no cabe en una VPC.",
      omitted: "Hay más bloques que no se listan.",
      ok: "Los bloques son cortes iguales y alineados del padre enmascarado.",
      errors: {
        parent: "Escriba un padre IPv4 como dirección/prefijo, por ejemplo 10.0.0.0/8.",
        vpcPrefix: "La longitud del prefijo VPC debe ser un entero de 0 a 32.",
        vpcLonger: "El prefijo VPC debe ser más largo que el prefijo padre.",
        vpcCount: "La cantidad de VPC debe ser un entero de 1 a 1000000.",
        subnetPrefix: "La longitud del prefijo de subred debe ser un entero de 0 a 32, o quedar vacía.",
        subnetCount: "La cantidad de subredes debe ser un entero de 1 a 1000000, o quedar vacía.",
        subnetLonger: "El prefijo de subred debe ser más largo que el prefijo VPC."
      }
    },
    id: {
      dash: "—",
      none: "Prefiks subnet tidak diisi.",
      formula: "Jaringan induk = {network}. Alamat per VPC = 2^(32 − {vpc}) = {size}. VPC maksimum = 2^({vpc} − {parent}) = {max}. Diminta {count}, muat: {fits}.",
      subnets: "Alamat per subnet = 2^(32 − {len}) = {size}. Dapat dipakai = {usable}. Subnet maksimum per VPC = 2^({len} − {vpc}) = {max}.",
      masked: "Alamat induk dimask ke prefiks sebelum blok didaftar.",
      aligned: "Alamat induk sudah sejajar dengan prefiksnya.",
      fit: "Jumlah VPC yang diminta muat di induk.",
      short: "Jumlah VPC yang diminta tidak muat di induk. Daftar berhenti pada blok yang ada.",
      subFit: "Jumlah subnet yang diminta muat di satu VPC.",
      subShort: "Jumlah subnet yang diminta tidak muat di satu VPC.",
      omitted: "Masih ada blok yang tidak ditampilkan.",
      ok: "Blok ini adalah potongan sama besar dan sejajar dari induk yang sudah dimask.",
      errors: {
        parent: "Isi induk IPv4 sebagai alamat/prefiks, misalnya 10.0.0.0/8.",
        vpcPrefix: "Panjang prefiks VPC harus bilangan bulat dari 0 sampai 32.",
        vpcLonger: "Prefiks VPC harus lebih panjang daripada prefiks induk.",
        vpcCount: "Jumlah VPC harus bilangan bulat dari 1 sampai 1000000.",
        subnetPrefix: "Panjang prefiks subnet harus bilangan bulat dari 0 sampai 32, atau kosong.",
        subnetCount: "Jumlah subnet harus bilangan bulat dari 1 sampai 1000000, atau kosong.",
        subnetLonger: "Prefiks subnet harus lebih panjang daripada prefiks VPC."
      }
    },
    "pt-BR": {
      dash: "—",
      none: "Nenhum prefixo de sub-rede foi informado.",
      formula: "Rede pai = {network}. Endereços por VPC = 2^(32 − {vpc}) = {size}. Máximo de VPCs = 2^({vpc} − {parent}) = {max}. Pedidas {count}, cabem: {fits}.",
      subnets: "Endereços por sub-rede = 2^(32 − {len}) = {size}. Utilizáveis = {usable}. Máximo de sub-redes por VPC = 2^({len} − {vpc}) = {max}.",
      masked: "O endereço pai foi mascarado no prefixo antes de listar os blocos.",
      aligned: "O endereço pai já estava alinhado ao prefixo.",
      fit: "A quantidade de VPCs pedida cabe no pai.",
      short: "A quantidade de VPCs pedida não cabe no pai. A lista para nos blocos que existem.",
      subFit: "A quantidade de sub-redes pedida cabe em uma VPC.",
      subShort: "A quantidade de sub-redes pedida não cabe em uma VPC.",
      omitted: "Há mais blocos que não são listados.",
      ok: "Os blocos são fatias iguais e alinhadas do pai mascarado.",
      errors: {
        parent: "Informe um pai IPv4 como endereço/prefixo, por exemplo 10.0.0.0/8.",
        vpcPrefix: "O comprimento do prefixo da VPC deve ser um inteiro de 0 a 32.",
        vpcLonger: "O prefixo da VPC deve ser mais longo que o prefixo pai.",
        vpcCount: "A quantidade de VPCs deve ser um inteiro de 1 a 1000000.",
        subnetPrefix: "O comprimento do prefixo da sub-rede deve ser um inteiro de 0 a 32, ou ficar em branco.",
        subnetCount: "A quantidade de sub-redes deve ser um inteiro de 1 a 1000000, ou ficar em branco.",
        subnetLonger: "O prefixo da sub-rede deve ser mais longo que o prefixo da VPC."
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
      ["network", "maxVpcs", "vpcSize", "vpcList", "subnetInfo", "subnetList"].forEach(function (id) { text(id, copy.dash); });
      text("formulaLine", "");
      text("statusBadge", copy.dash);
      $("statusBadge").className = "status-badge";
      $("flagList").textContent = "";
      $("formError").textContent = copy.errors[result.error] || copy.errors.parent;
      return;
    }
    lastOk = true;
    var fits = result.fits ? (YES[locale] || YES.en) : (NO[locale] || NO.en);
    var map = {
      network: result.network,
      vpc: String(result.vpcLength),
      size: num(result.vpcSize),
      parent: String(result.parent.length),
      max: num(result.maxVpcs),
      count: num(result.vpcCount),
      fits: fits
    };
    text("network", result.network);
    text("maxVpcs", num(result.maxVpcs));
    text("vpcSize", num(result.vpcSize));
    text("vpcList", result.list.join(", ") || copy.dash);
    var formula = fill(copy.formula, map);
    if (result.subnets) {
      var sub = result.subnets;
      formula += " " + fill(copy.subnets, { len: String(sub.length), size: num(sub.size), usable: num(sub.usable), vpc: String(result.vpcLength), max: num(sub.max) });
      text("subnetInfo", num(sub.max) + " · " + num(sub.usable));
      text("subnetList", sub.list.join(", ") || copy.dash);
    } else {
      formula += " " + copy.none;
      text("subnetInfo", copy.dash);
      text("subnetList", copy.dash);
    }
    text("formulaLine", formula);
    text("statusBadge", copy.ok);
    $("statusBadge").className = result.fits ? "status-badge status-ok" : "status-badge status-check";
    var flags = [result.masked ? copy.masked : copy.aligned, result.fits ? copy.fit : copy.short];
    if (result.subnets && result.subnets.fits === false) flags.push(copy.subShort);
    if (result.subnets && result.subnets.fits === true) flags.push(copy.subFit);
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
