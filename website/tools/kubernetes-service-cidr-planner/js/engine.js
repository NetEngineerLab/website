/* Kubernetes Service CIDR planner.
   IPv4 usable count follows the published example:
   2^(32 − prefix) − 2.
   The static-band width follows the published formula
   min(max(16, cidrSize / 16), 256), where cidrSize is the power of two
   before subtracting 2. Dynamic count is usable minus that width,
   capped so the static band cannot exceed the usable count.
   The first usable IPv4 address is the one the Kubernetes docs assign
   to the kubernetes.default Service when that reservation is on.
   IPv6 keeps every address in the prefix. This page does not subtract 2
   and does not assign a kubernetes.default address for IPv6.
   Overlap is ordinary range intersection. Nothing is sent to a cluster. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELKubernetesServiceCidr = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var MAX_OTHER = 8;
  var MAX_PLANNED = 1000000000000000;

  var PRESETS = {
    example: {
      serviceCidr: "10.96.0.0/24",
      secondCidr: "",
      otherCidrs: "",
      reserveKubernetes: true,
      planned: ""
    },
    narrow: {
      serviceCidr: "10.96.0.0/28",
      secondCidr: "",
      otherCidrs: "",
      reserveKubernetes: true,
      planned: "13"
    },
    overlap: {
      serviceCidr: "10.96.0.0/24",
      secondCidr: "2001:db8:96::/108",
      otherCidrs: "10.96.0.128/25",
      reserveKubernetes: true,
      planned: "200"
    }
  };

  function fail(code) {
    return { ok: false, error: code };
  }

  function parseIpv4(text) {
    var parts = String(text).split(".");
    if (parts.length !== 4) return null;
    var value = 0n;
    for (var i = 0; i < 4; i++) {
      if (!/^\d{1,3}$/.test(parts[i])) return null;
      var octet = Number(parts[i]);
      if (octet > 255 || String(octet) !== String(Number(parts[i]))) return null;
      value = (value << 8n) + BigInt(octet);
    }
    return value;
  }

  function formatIpv4(value) {
    var n = value;
    var parts = [];
    for (var i = 0; i < 4; i++) {
      parts.unshift(String(n & 255n));
      n >>= 8n;
    }
    return parts.join(".");
  }

  function parseIpv6(text) {
    var raw = String(text).trim().toLowerCase();
    if (!raw || raw.indexOf("%") >= 0) return null;
    var halves = raw.split("::");
    if (halves.length > 2) return null;
    function side(part) {
      if (part === "") return [];
      var bits = part.split(":");
      var groups = [];
      for (var i = 0; i < bits.length; i++) {
        if (!/^[0-9a-f]{1,4}$/.test(bits[i])) return null;
        groups.push(parseInt(bits[i], 16));
      }
      return groups;
    }
    var left = side(halves[0]);
    if (!left) return null;
    if (halves.length === 1) {
      if (left.length !== 8) return null;
      return groupsToBig(left);
    }
    var right = side(halves[1]);
    if (!right) return null;
    if (left.length + right.length > 7) return null;
    var zeros = 8 - left.length - right.length;
    var groups = left.slice();
    for (var z = 0; z < zeros; z++) groups.push(0);
    return groupsToBig(groups.concat(right));
  }

  function groupsToBig(groups) {
    var value = 0n;
    for (var i = 0; i < groups.length; i++) value = (value << 16n) + BigInt(groups[i]);
    return value;
  }

  function formatIpv6(value) {
    var groups = [];
    var n = value;
    for (var i = 0; i < 8; i++) {
      groups.unshift((n & 0xffffn).toString(16));
      n >>= 16n;
    }
    var bestStart = -1;
    var bestLen = 0;
    var start = -1;
    for (var g = 0; g <= groups.length; g++) {
      if (g < groups.length && groups[g] === "0") {
        if (start < 0) start = g;
      } else if (start >= 0) {
        var len = g - start;
        if (len > bestLen) {
          bestStart = start;
          bestLen = len;
        }
        start = -1;
      }
    }
    if (bestLen < 2) return groups.join(":");
    var head = groups.slice(0, bestStart).join(":");
    var tail = groups.slice(bestStart + bestLen).join(":");
    return head + "::" + tail;
  }

  function formatAddress(block, value) {
    return block.family === "ipv4" ? formatIpv4(value) : formatIpv6(value);
  }

  function parseCidr(text) {
    var raw = String(text == null ? "" : text).trim();
    if (!raw) return fail("cidr");
    var slash = raw.lastIndexOf("/");
    if (slash <= 0) return fail("cidr");
    var address = raw.slice(0, slash).trim();
    var prefixText = raw.slice(slash + 1).trim();
    if (!/^\d{1,3}$/.test(prefixText)) return fail("prefix");
    var prefix = Number(prefixText);
    var family = address.indexOf(":") >= 0 ? "ipv6" : "ipv4";
    var bits = family === "ipv4" ? 32 : 128;
    if (prefix < 0 || prefix > bits) return fail("prefix");
    var addr = family === "ipv4" ? parseIpv4(address) : parseIpv6(address);
    if (addr == null) return fail("cidr");
    var host = BigInt(bits - prefix);
    var total = 1n << host;
    var mask = prefix === 0 ? 0n : ((1n << BigInt(bits)) - 1n) << host & ((1n << BigInt(bits)) - 1n);
    if (prefix === 0) mask = 0n;
    if ((addr & ((1n << BigInt(bits)) - 1n)) !== addr) return fail("cidr");
    var network = prefix === 0 ? 0n : addr & mask;
    if (network !== addr) return fail("cidrAlign");
    var end = network + total - 1n;
    return { ok: true, family: family, prefix: prefix, bits: bits, network: network, end: end, total: total, text: formatAddress({ family: family }, network) + "/" + prefix };
  }

  function bandOffset(total) {
    var divided = total / 16n;
    var stepped = divided > 16n ? divided : 16n;
    return stepped > 256n ? 256n : stepped;
  }

  function planBlock(block, reserve) {
    var ipv4 = block.family === "ipv4";
    var usable = ipv4 ? block.total - 2n : block.total;
    if (usable < 1n) return fail("prefix");
    var offset = bandOffset(block.total);
    var staticCount = offset > usable ? usable : offset;
    var dynamicCount = usable - staticCount;
    var first = ipv4 ? block.network + 1n : block.network;
    var last = ipv4 ? block.end - 1n : block.end;
    var staticEnd = first + staticCount - 1n;
    var reserveOn = ipv4 && reserve;
    var otherSlots = usable - (reserveOn ? 1n : 0n);
    return {
      ok: true,
      family: block.family,
      cidr: block.text,
      prefix: block.prefix,
      total: block.total.toString(),
      usable: usable.toString(),
      bandOffset: offset.toString(),
      bandCapped: offset > usable,
      staticCount: staticCount.toString(),
      dynamicCount: dynamicCount.toString(),
      network: formatAddress(block, block.network),
      end: formatAddress(block, block.end),
      first: formatAddress(block, first),
      last: formatAddress(block, last),
      staticStart: formatAddress(block, first),
      staticEnd: formatAddress(block, staticEnd),
      dynamicStart: dynamicCount > 0n ? formatAddress(block, staticEnd + 1n) : "",
      dynamicEnd: dynamicCount > 0n ? formatAddress(block, last) : "",
      kubernetes: reserveOn ? formatAddress(block, first) : "",
      reserveApplied: reserveOn,
      otherSlots: otherSlots.toString()
    };
  }

  function overlaps(a, b) {
    if (a.family !== b.family) return false;
    return a.network <= b.end && b.network <= a.end;
  }

  function splitList(text) {
    return String(text || "").split(/[\s,;]+/).map(function (item) { return item.trim(); }).filter(Boolean);
  }

  function integer(value) {
    if (value == null || String(value).trim() === "") return { ok: true, empty: true };
    var text = String(value).trim();
    if (!/^\d+$/.test(text)) return fail("planned");
    var n = Number(text);
    if (!Number.isFinite(n) || n > MAX_PLANNED) return fail("planned");
    return { ok: true, empty: false, value: n, text: String(n) };
  }

  function fits(slotsText, planned) {
    if (planned.empty) return null;
    var slots = BigInt(slotsText);
    return BigInt(planned.value) <= slots;
  }

  function calculate(input) {
    input = input || {};
    var primary = parseCidr(input.serviceCidr);
    if (!primary.ok) return primary;
    var second = null;
    if (String(input.secondCidr || "").trim()) {
      second = parseCidr(input.secondCidr);
      if (!second.ok) return { ok: false, error: "second" + second.error.charAt(0).toUpperCase() + second.error.slice(1) };
    }
    var othersText = splitList(input.otherCidrs);
    if (othersText.length > MAX_OTHER) return fail("otherCount");
    var others = [];
    for (var i = 0; i < othersText.length; i++) {
      var parsed = parseCidr(othersText[i]);
      if (!parsed.ok) return { ok: false, error: "other" + parsed.error.charAt(0).toUpperCase() + parsed.error.slice(1) };
      others.push(parsed);
    }
    var planned = integer(input.planned);
    if (!planned.ok) return planned;
    var reserve = input.reserveKubernetes !== false && input.reserveKubernetes !== "false" && input.reserveKubernetes !== 0 && input.reserveKubernetes !== "0";
    if (input.reserveKubernetes === false || input.reserveKubernetes === "false" || input.reserveKubernetes === 0 || input.reserveKubernetes === "0") reserve = false;
    var primaryPlan = planBlock(primary, reserve);
    if (!primaryPlan.ok) return primaryPlan;
    var secondPlan = null;
    if (second) {
      secondPlan = planBlock(second, reserve);
      if (!secondPlan.ok) return { ok: false, error: "second" + secondPlan.error.charAt(0).toUpperCase() + secondPlan.error.slice(1) };
    }
    var rows = others.map(function (block) {
      return {
        cidr: block.text,
        family: block.family,
        overlapsPrimary: overlaps(primary, block),
        overlapsSecond: second ? overlaps(second, block) : false
      };
    });
    var secondOverlap = second ? overlaps(primary, second) : false;
    return {
      ok: true,
      reserveRequested: reserve,
      planned: planned.empty ? null : planned.text,
      primary: primaryPlan,
      second: secondPlan,
      primaryFits: fits(primaryPlan.otherSlots, planned),
      secondFits: secondPlan ? fits(secondPlan.otherSlots, planned) : null,
      secondOverlap: secondOverlap,
      others: rows,
      anyOverlap: secondOverlap || rows.some(function (row) { return row.overlapsPrimary || row.overlapsSecond; })
    };
  }

  return { PRESETS: PRESETS, calculate: calculate, parseCidr: parseCidr };
});
