/* Node blocks cut from an IPv4 cluster pod CIDR.
   addresses needed per node = pods per node + reserved addresses you enter
   node block size = next power of two that can hold that count
   node prefix length = 32 − log2(node block size)
   blocks that fit = 2^(node prefix − cluster prefix)
   If you enter a node prefix, that length is used instead, and its address
   count must still hold the pods plus the reserve.
   One address is counted per pod. No Kubernetes default mask is applied.
   This is not a VPC equal-prefix carve and not a single-subnet broadcast calculation. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELPodCidr = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var PRESETS = {
    example: { parent: "10.244.0.0/16", nodeCount: "10", podsPerNode: "64", reserve: "0", nodePrefix: "" },
    reserved: { parent: "10.244.0.0/16", nodeCount: "4", podsPerNode: "110", reserve: "2", nodePrefix: "" },
    explicit: { parent: "10.244.0.0/16", nodeCount: "10", podsPerNode: "64", reserve: "0", nodePrefix: "24" }
  };

  function fail(code) {
    return { ok: false, error: code };
  }

  function parseIpv4(text) {
    var parts = String(text).split(".");
    if (parts.length !== 4) return null;
    var n = 0;
    for (var i = 0; i < 4; i += 1) {
      if (!/^\d{1,3}$/.test(parts[i])) return null;
      var octet = Number(parts[i]);
      if (octet > 255) return null;
      n = n * 256 + octet;
    }
    return n >>> 0;
  }

  function formatIp(n) {
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
  }

  function parseCidr(text) {
    var match = String(text || "").trim().match(/^(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})$/);
    if (!match) return null;
    var ip = parseIpv4(match[1]);
    var length = Number(match[2]);
    if (ip == null || length < 0 || length > 32) return null;
    var mask = length === 0 ? 0 : ((0xffffffff << (32 - length)) >>> 0);
    var start = (ip & mask) >>> 0;
    return { input: String(text).trim(), length: length, start: start, masked: start !== ip, size: 2 ** (32 - length) };
  }

  function integer(value, min, max, allowBlank) {
    if (allowBlank && (value == null || String(value).trim() === "")) return null;
    if (value == null || String(value).trim() === "") return NaN;
    var n = Number(value);
    if (!Number.isSafeInteger(n) || n < min || n > max) return NaN;
    return n;
  }

  function nextPow2(n) {
    var p = 1;
    while (p < n) {
      p *= 2;
      if (p > 2 ** 32) return null;
    }
    return p;
  }

  function calculate(input) {
    input = input || {};
    var parent = parseCidr(input.parent);
    if (!parent) return fail("parent");
    var nodes = integer(input.nodeCount, 1, 1000000, false);
    if (!Number.isFinite(nodes)) return fail("nodes");
    var pods = integer(input.podsPerNode, 1, 1000000, false);
    if (!Number.isFinite(pods)) return fail("pods");
    var reserve = integer(input.reserve, 0, 1000000, false);
    if (!Number.isFinite(reserve)) return fail("reserve");
    var needed = pods + reserve;
    if (!Number.isSafeInteger(needed) || needed < 1) return fail("overflow");
    var explicit = integer(input.nodePrefix, 0, 32, true);
    if (Number.isNaN(explicit)) return fail("nodePrefix");
    var block;
    var nodeLength;
    if (explicit == null) {
      block = nextPow2(needed);
      if (!block) return fail("overflow");
      nodeLength = 32 - Math.round(Math.log2(block));
    } else {
      nodeLength = explicit;
      block = 2 ** (32 - nodeLength);
      if (block < needed) return fail("blockSmall");
    }
    if (nodeLength < parent.length) return fail("blockLarger");
    var fit = 2 ** (nodeLength - parent.length);
    var shown = Math.min(nodes, fit, 16);
    var list = [];
    for (var i = 0; i < shown; i += 1) {
      list.push(formatIp((parent.start + i * block) >>> 0) + "/" + nodeLength);
    }
    return {
      ok: true,
      parent: parent,
      network: formatIp(parent.start) + "/" + parent.length,
      masked: parent.masked,
      nodes: nodes,
      pods: pods,
      reserve: reserve,
      needed: needed,
      explicit: explicit != null,
      block: block,
      nodeLength: nodeLength,
      fit: fit,
      fits: nodes <= fit,
      list: list,
      omitted: Math.max(0, Math.min(nodes, fit) - list.length)
    };
  }

  return { PRESETS: PRESETS, calculate: calculate };
});
