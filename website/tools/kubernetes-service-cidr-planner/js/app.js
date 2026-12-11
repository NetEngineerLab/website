(function () {
  "use strict";

  var engine = window.NELKubernetesServiceCidr;
  var $ = function (id) { return document.getElementById(id); };
  var locale = document.documentElement.getAttribute("data-nel-locale") || "en";
  var lastOk = false;

  var COPY = {
    en: {
      dash: "—",
      usable: "IPv4 usable addresses = 2^(32 − {prefix}) − 2 = {usable}. Total addresses in the prefix = {total}.",
      usable6: "IPv6 addresses in the prefix = 2^(128 − {prefix}) = {usable}. This page does not subtract 2 for IPv6.",
      band: "Band offset = min(max(16, {total} / 16), 256) = {offset}. Static band = {staticCount} address(es), {staticStart} – {staticEnd}. Dynamic band = {dynamicCount}.",
      bandCap: " The offset is larger than the usable count, so the static band is capped at the usable count and the dynamic band is 0.",
      kube: " kubernetes.default = {address}, the first usable IPv4 address. Other service slots = {slots}.",
      noKube: " The kubernetes.default reservation is off, so other service slots = the usable count = {slots}.",
      noKube6: " No kubernetes.default address is assigned for IPv6. Service slots = {slots}.",
      plannedFit: " The planned service count {planned} fits in those slots.",
      plannedOver: " The planned service count {planned} is larger than those slots.",
      noPlanned: " No planned service count was entered.",
      second: " Second service CIDR {cidr}: usable {usable}, slots {slots}.",
      secondOverlap: " The two service CIDRs overlap.",
      secondApart: " The two service CIDRs do not overlap.",
      otherHit: "{cidr} overlaps {which}.",
      otherMiss: "{cidr} does not overlap the service CIDR.",
      primary: "the primary service CIDR",
      secondName: "the second service CIDR",
      both: "both service CIDRs",
      fits: "The planned count fits.",
      tight: "The planned count does not fit.",
      overlap: "A typed CIDR overlaps.",
      open: "Range counted. No planned service count.",
      clear: "No typed CIDR overlaps.",
      errors: {
        cidr: "Enter an aligned service CIDR, such as 10.96.0.0/24.",
        prefix: "The IPv4 prefix must leave at least one usable address after subtracting 2. Use /0 through /30.",
        cidrAlign: "The address must be the first address of that prefix.",
        secondCidr: "The second service CIDR is not a valid prefix.",
        secondPrefix: "The second prefix must leave at least one address under the same rule.",
        secondCidrAlign: "The second address must be the first address of that prefix.",
        otherCidr: "Each extra CIDR must be a valid prefix.",
        otherPrefix: "An extra prefix must leave at least one address under the same rule.",
        otherCidrAlign: "An extra address must be the first address of its prefix.",
        otherCount: "Enter at most 8 extra CIDRs.",
        planned: "The planned service count must be a whole number from 0 through 1000000000000000, or blank."
      }
    },
    zh: {
      dash: "—",
      usable: "IPv4 可用地址 = 2^(32 − {prefix}) − 2 = {usable}。前缀里的地址总数 = {total}。",
      usable6: "IPv6 前缀里的地址数 = 2^(128 − {prefix}) = {usable}。本页不为 IPv6 减去 2。",
      band: "带宽偏移 = min(max(16, {total} / 16), 256) = {offset}。静态段 = {staticCount} 个地址，{staticStart} – {staticEnd}。动态段 = {dynamicCount}。",
      bandCap: " 偏移大于可用地址数，所以静态段被限制为可用地址数，动态段为 0。",
      kube: " kubernetes.default = {address}，即第一个可用 IPv4 地址。其余服务名额 = {slots}。",
      noKube: " 未预留 kubernetes.default，所以其余服务名额 = 可用地址数 = {slots}。",
      noKube6: " IPv6 不指定 kubernetes.default 地址。服务名额 = {slots}。",
      plannedFit: " 计划的服务数 {planned} 可以放进这些名额。",
      plannedOver: " 计划的服务数 {planned} 大于这些名额。",
      noPlanned: " 没有填写计划的服务数。",
      second: " 第二个服务 CIDR {cidr}：可用 {usable}，名额 {slots}。",
      secondOverlap: " 两个服务 CIDR 重叠。",
      secondApart: " 两个服务 CIDR 不重叠。",
      otherHit: "{cidr} 与{which}重叠。",
      otherMiss: "{cidr} 不与服务 CIDR 重叠。",
      primary: "主服务 CIDR",
      secondName: "第二个服务 CIDR",
      both: "两个服务 CIDR",
      fits: "计划的数量放得下。",
      tight: "计划的数量放不下。",
      overlap: "有填入的 CIDR 重叠。",
      open: "已算出范围。没有填写计划的服务数。",
      clear: "填入的 CIDR 都不重叠。",
      errors: {
        cidr: "请填写对齐的服务 CIDR，例如 10.96.0.0/24。",
        prefix: "IPv4 前缀在减去 2 之后至少要剩下 1 个可用地址。请使用 /0 到 /30。",
        cidrAlign: "地址必须是该前缀的第一个地址。",
        secondCidr: "第二个服务 CIDR 不是有效前缀。",
        secondPrefix: "第二个前缀按同一规则至少要剩下 1 个地址。",
        secondCidrAlign: "第二个地址必须是该前缀的第一个地址。",
        otherCidr: "每个额外 CIDR 都必须是有效前缀。",
        otherPrefix: "额外前缀按同一规则至少要剩下 1 个地址。",
        otherCidrAlign: "额外地址必须是它自己前缀的第一个地址。",
        otherCount: "额外 CIDR 最多 8 个。",
        planned: "计划的服务数必须是 0 到 1000000000000000 的整数，或留空。"
      }
    },
    es: {
      dash: "—",
      usable: "Direcciones IPv4 utilizables = 2^(32 − {prefix}) − 2 = {usable}. Direcciones totales del prefijo = {total}.",
      usable6: "Direcciones IPv6 del prefijo = 2^(128 − {prefix}) = {usable}. Esta página no resta 2 en IPv6.",
      band: "Desplazamiento de banda = min(max(16, {total} / 16), 256) = {offset}. Banda estática = {staticCount} dirección(es), {staticStart} – {staticEnd}. Banda dinámica = {dynamicCount}.",
      bandCap: " El desplazamiento es mayor que el recuento utilizable, así que la banda estática queda limitada a ese recuento y la dinámica es 0.",
      kube: " kubernetes.default = {address}, la primera dirección IPv4 utilizable. Huecos para otros servicios = {slots}.",
      noKube: " La reserva de kubernetes.default está desactivada, así que los huecos = el recuento utilizable = {slots}.",
      noKube6: " No se asigna una dirección kubernetes.default en IPv6. Huecos = {slots}.",
      plannedFit: " El número previsto de servicios {planned} cabe en esos huecos.",
      plannedOver: " El número previsto de servicios {planned} es mayor que esos huecos.",
      noPlanned: " No se introdujo un número previsto de servicios.",
      second: " Segundo CIDR de servicio {cidr}: utilizables {usable}, huecos {slots}.",
      secondOverlap: " Los dos CIDR de servicio se solapan.",
      secondApart: " Los dos CIDR de servicio no se solapan.",
      otherHit: "{cidr} se solapa con {which}.",
      otherMiss: "{cidr} no se solapa con el CIDR de servicio.",
      primary: "el CIDR de servicio principal",
      secondName: "el segundo CIDR de servicio",
      both: "ambos CIDR de servicio",
      fits: "El número previsto cabe.",
      tight: "El número previsto no cabe.",
      overlap: "Un CIDR escrito se solapa.",
      open: "Rango contado. Sin número previsto de servicios.",
      clear: "Ningún CIDR escrito se solapa.",
      errors: {
        cidr: "Escriba un CIDR de servicio alineado, por ejemplo 10.96.0.0/24.",
        prefix: "El prefijo IPv4 debe dejar al menos una dirección utilizable después de restar 2. Use /0 a /30.",
        cidrAlign: "La dirección debe ser la primera de ese prefijo.",
        secondCidr: "El segundo CIDR de servicio no es un prefijo válido.",
        secondPrefix: "El segundo prefijo debe dejar al menos una dirección con la misma regla.",
        secondCidrAlign: "La segunda dirección debe ser la primera de ese prefijo.",
        otherCidr: "Cada CIDR adicional debe ser un prefijo válido.",
        otherPrefix: "Un prefijo adicional debe dejar al menos una dirección con la misma regla.",
        otherCidrAlign: "Una dirección adicional debe ser la primera de su prefijo.",
        otherCount: "Escriba como máximo 8 CIDR adicionales.",
        planned: "El número previsto debe ser un entero de 0 a 1000000000000000, o quedar en blanco."
      }
    },
    id: {
      dash: "—",
      usable: "Alamat IPv4 yang dapat dipakai = 2^(32 − {prefix}) − 2 = {usable}. Jumlah alamat dalam prefiks = {total}.",
      usable6: "Alamat IPv6 dalam prefiks = 2^(128 − {prefix}) = {usable}. Halaman ini tidak mengurangi 2 untuk IPv6.",
      band: "Offset pita = min(max(16, {total} / 16), 256) = {offset}. Pita statis = {staticCount} alamat, {staticStart} – {staticEnd}. Pita dinamis = {dynamicCount}.",
      bandCap: " Offset lebih besar daripada jumlah yang dapat dipakai, jadi pita statis dibatasi pada jumlah itu dan pita dinamis 0.",
      kube: " kubernetes.default = {address}, alamat IPv4 terpakai yang pertama. Slot layanan lain = {slots}.",
      noKube: " Reservasi kubernetes.default dimatikan, jadi slot layanan lain = jumlah yang dapat dipakai = {slots}.",
      noKube6: " Alamat kubernetes.default tidak ditetapkan untuk IPv6. Slot layanan = {slots}.",
      plannedFit: " Jumlah layanan yang direncanakan {planned} muat di slot itu.",
      plannedOver: " Jumlah layanan yang direncanakan {planned} lebih besar daripada slot itu.",
      noPlanned: " Jumlah layanan yang direncanakan tidak diisi.",
      second: " CIDR layanan kedua {cidr}: dapat dipakai {usable}, slot {slots}.",
      secondOverlap: " Dua CIDR layanan saling tumpang tindih.",
      secondApart: " Dua CIDR layanan tidak tumpang tindih.",
      otherHit: "{cidr} tumpang tindih dengan {which}.",
      otherMiss: "{cidr} tidak tumpang tindih dengan CIDR layanan.",
      primary: "CIDR layanan utama",
      secondName: "CIDR layanan kedua",
      both: "kedua CIDR layanan",
      fits: "Jumlah yang direncanakan muat.",
      tight: "Jumlah yang direncanakan tidak muat.",
      overlap: "Ada CIDR yang diketik tumpang tindih.",
      open: "Rentang sudah dihitung. Jumlah layanan yang direncanakan kosong.",
      clear: "Tidak ada CIDR yang diketik tumpang tindih.",
      errors: {
        cidr: "Isi CIDR layanan yang sejajar, misalnya 10.96.0.0/24.",
        prefix: "Prefiks IPv4 harus menyisakan sedikitnya satu alamat terpakai setelah dikurangi 2. Gunakan /0 sampai /30.",
        cidrAlign: "Alamat harus alamat pertama prefiks itu.",
        secondCidr: "CIDR layanan kedua bukan prefiks yang valid.",
        secondPrefix: "Prefiks kedua harus menyisakan sedikitnya satu alamat dengan aturan yang sama.",
        secondCidrAlign: "Alamat kedua harus alamat pertama prefiks itu.",
        otherCidr: "Setiap CIDR tambahan harus prefiks yang valid.",
        otherPrefix: "Prefiks tambahan harus menyisakan sedikitnya satu alamat dengan aturan yang sama.",
        otherCidrAlign: "Alamat tambahan harus alamat pertama prefiksnya.",
        otherCount: "CIDR tambahan paling banyak 8.",
        planned: "Jumlah layanan yang direncanakan harus bilangan bulat dari 0 sampai 1000000000000000, atau dikosongkan."
      }
    },
    "pt-BR": {
      dash: "—",
      usable: "Endereços IPv4 utilizáveis = 2^(32 − {prefix}) − 2 = {usable}. Total de endereços no prefixo = {total}.",
      usable6: "Endereços IPv6 no prefixo = 2^(128 − {prefix}) = {usable}. Esta página não subtrai 2 no IPv6.",
      band: "Deslocamento da faixa = min(max(16, {total} / 16), 256) = {offset}. Faixa estática = {staticCount} endereço(s), {staticStart} – {staticEnd}. Faixa dinâmica = {dynamicCount}.",
      bandCap: " O deslocamento é maior que a contagem utilizável, então a faixa estática fica limitada a essa contagem e a dinâmica é 0.",
      kube: " kubernetes.default = {address}, o primeiro endereço IPv4 utilizável. Vagas para outros serviços = {slots}.",
      noKube: " A reserva de kubernetes.default está desligada, então as vagas = a contagem utilizável = {slots}.",
      noKube6: " Nenhum endereço kubernetes.default é atribuído no IPv6. Vagas = {slots}.",
      plannedFit: " A quantidade planejada de serviços {planned} cabe nessas vagas.",
      plannedOver: " A quantidade planejada de serviços {planned} é maior que essas vagas.",
      noPlanned: " Nenhuma quantidade planejada de serviços foi informada.",
      second: " Segundo CIDR de serviço {cidr}: utilizáveis {usable}, vagas {slots}.",
      secondOverlap: " Os dois CIDRs de serviço se sobrepõem.",
      secondApart: " Os dois CIDRs de serviço não se sobrepõem.",
      otherHit: "{cidr} se sobrepõe a {which}.",
      otherMiss: "{cidr} não se sobrepõe ao CIDR de serviço.",
      primary: "o CIDR de serviço principal",
      secondName: "o segundo CIDR de serviço",
      both: "os dois CIDRs de serviço",
      fits: "A quantidade planejada cabe.",
      tight: "A quantidade planejada não cabe.",
      overlap: "Um CIDR digitado se sobrepõe.",
      open: "Faixa contada. Sem quantidade planejada de serviços.",
      clear: "Nenhum CIDR digitado se sobrepõe.",
      errors: {
        cidr: "Informe um CIDR de serviço alinhado, por exemplo 10.96.0.0/24.",
        prefix: "O prefixo IPv4 precisa deixar pelo menos um endereço utilizável depois de subtrair 2. Use /0 a /30.",
        cidrAlign: "O endereço precisa ser o primeiro desse prefixo.",
        secondCidr: "O segundo CIDR de serviço não é um prefixo válido.",
        secondPrefix: "O segundo prefixo precisa deixar pelo menos um endereço pela mesma regra.",
        secondCidrAlign: "O segundo endereço precisa ser o primeiro desse prefixo.",
        otherCidr: "Cada CIDR extra precisa ser um prefixo válido.",
        otherPrefix: "Um prefixo extra precisa deixar pelo menos um endereço pela mesma regra.",
        otherCidrAlign: "Um endereço extra precisa ser o primeiro do próprio prefixo.",
        otherCount: "Informe no máximo 8 CIDRs extras.",
        planned: "A quantidade planejada precisa ser um inteiro de 0 a 1000000000000000, ou ficar em branco."
      }
    }
  };

  var copy = COPY[locale] || COPY.en;

  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, function (_, key) { return values[key] == null ? "" : String(values[key]); });
  }

  function read() {
    return {
      serviceCidr: $("serviceCidr").value,
      secondCidr: $("secondCidr").value,
      otherCidrs: $("otherCidrs").value,
      reserveKubernetes: $("reserveKubernetes").checked,
      planned: $("planned").value
    };
  }

  function text(id, value) {
    var node = $(id);
    if (node) node.textContent = value;
  }

  function clearResults() {
    ["usableOut", "slotsOut", "staticOut", "dynamicOut", "kubernetesOut", "secondOut"].forEach(function (id) { text(id, copy.dash); });
    text("formulaLine", "");
    $("flagList").textContent = "";
    var badge = $("statusBadge");
    badge.textContent = copy.dash;
    badge.className = "status-badge";
  }

  function range(plan) {
    if (plan.dynamicCount === "0") return plan.staticStart + " – " + plan.staticEnd;
    return plan.staticStart + " – " + plan.staticEnd + " / " + plan.dynamicStart + " – " + plan.dynamicEnd;
  }

  function render() {
    var result = engine.calculate(read());
    lastOk = !!result.ok;
    $("formError").textContent = result.ok ? "" : (copy.errors[result.error] || result.error);
    if (!result.ok) {
      clearResults();
      return;
    }
    var plan = result.primary;
    var lines = [fill(plan.family === "ipv6" ? copy.usable6 : copy.usable, plan)];
    lines.push(fill(copy.band, plan) + (plan.bandCapped ? copy.bandCap : ""));
    if (plan.family === "ipv6") lines.push(fill(copy.noKube6, { slots: plan.otherSlots }));
    else if (plan.reserveApplied) lines.push(fill(copy.kube, { address: plan.kubernetes, slots: plan.otherSlots }));
    else lines.push(fill(copy.noKube, { slots: plan.otherSlots }));
    if (result.planned == null) lines.push(copy.noPlanned);
    else lines.push(fill(result.primaryFits ? copy.plannedFit : copy.plannedOver, { planned: result.planned }));
    if (result.second) {
      lines.push(fill(copy.second, { cidr: result.second.cidr, usable: result.second.usable, slots: result.second.otherSlots }));
      lines.push(result.secondOverlap ? copy.secondOverlap : copy.secondApart);
    }
    var flags = result.others.map(function (row) {
      if (row.overlapsPrimary || row.overlapsSecond) {
        var which = row.overlapsPrimary && row.overlapsSecond ? copy.both : row.overlapsPrimary ? copy.primary : copy.secondName;
        return fill(copy.otherHit, { cidr: row.cidr, which: which });
      }
      return fill(copy.otherMiss, { cidr: row.cidr });
    });
    $("formulaLine").textContent = lines.join("");
    text("usableOut", plan.usable);
    text("slotsOut", plan.otherSlots);
    text("staticOut", plan.staticCount + " · " + plan.staticStart + " – " + plan.staticEnd);
    text("dynamicOut", plan.dynamicCount === "0" ? "0" : plan.dynamicCount + " · " + plan.dynamicStart + " – " + plan.dynamicEnd);
    text("kubernetesOut", plan.kubernetes || copy.dash);
    text("secondOut", result.second ? result.second.cidr + " · " + result.second.usable : copy.dash);
    $("flagList").textContent = flags.join(" ");
    var badge = $("statusBadge");
    if (result.anyOverlap) {
      badge.textContent = copy.overlap;
      badge.className = "status-badge status-check";
    } else if (result.primaryFits === false || result.secondFits === false) {
      badge.textContent = copy.tight;
      badge.className = "status-badge status-check";
    } else if (result.primaryFits === true) {
      badge.textContent = copy.fits;
      badge.className = "status-badge status-ok";
    } else if (result.others.length) {
      badge.textContent = copy.clear;
      badge.className = "status-badge status-ok";
    } else {
      badge.textContent = copy.open;
      badge.className = "status-badge";
    }
    range(plan);
  }

  function applyPreset(name) {
    var preset = engine.PRESETS[name];
    if (!preset) return;
    $("serviceCidr").value = preset.serviceCidr;
    $("secondCidr").value = preset.secondCidr;
    $("otherCidrs").value = preset.otherCidrs;
    $("reserveKubernetes").checked = !!preset.reserveKubernetes;
    $("planned").value = preset.planned;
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
  ["serviceCidr", "secondCidr", "otherCidrs", "planned"].forEach(function (id) {
    $(id).addEventListener("input", render);
  });
  $("reserveKubernetes").addEventListener("change", render);
  $("resetBtn").addEventListener("click", function () { applyPreset("example"); });
  $("calculate").addEventListener("click", render);
  render();
})();
