/* Equal IPv4 blocks cut from a parent prefix.
   addresses in a prefix = 2^(32 − prefix length)
   maximum equal child blocks = 2^(child length − parent length)
   usable hosts for length 0–30 = address count − 2
   /31 uses both addresses (RFC 3021). /32 is one address.
   The parent address is masked to its prefix before the blocks are listed.
   IPv6 is out of scope. This does not summarize routes or compute a single subnet's broadcast. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELVpcCidr = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var PRESETS = {
    example: { parent: "10.0.0.0/8", vpcPrefix: "16", vpcCount: "3", subnetPrefix: "24", subnetCount: "4" },
    parentOnly: { parent: "172.16.0.0/12", vpcPrefix: "20", vpcCount: "2", subnetPrefix: "", subnetCount: "" }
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
    if (ip == null || length < 0 || length > 32 || String(length) !== match[2]) return null;
    var mask = length === 0 ? 0 : ((0xffffffff << (32 - length)) >>> 0);
    var start = (ip & mask) >>> 0;
    return { input: String(text).trim(), ip: ip, length: length, start: start, masked: start !== ip, size: 2 ** (32 - length) };
  }

  function cidrText(start, length) {
    return formatIp(start) + "/" + length;
  }

  function usable(size, length) {
    if (length >= 31) return size;
    return size - 2;
  }

  function blocks(start, length, count, limit) {
    var step = 2 ** (32 - length);
    var listed = [];
    var n = Math.min(count, limit);
    for (var i = 0; i < n; i += 1) listed.push(cidrText((start + i * step) >>> 0, length));
    return listed;
  }

  function integer(value, min, max, allowBlank) {
    if (allowBlank && (value == null || String(value).trim() === "")) return null;
    if (value == null || String(value).trim() === "") return NaN;
    var n = Number(value);
    if (!Number.isSafeInteger(n) || n < min || n > max) return NaN;
    return n;
  }

  function calculate(input) {
    input = input || {};
    var parent = parseCidr(input.parent);
    if (!parent) return fail("parent");
    var vpcLength = integer(input.vpcPrefix, 0, 32, false);
    if (!Number.isFinite(vpcLength)) return fail("vpcPrefix");
    if (vpcLength <= parent.length) return fail("vpcLonger");
    var vpcCount = integer(input.vpcCount, 1, 1000000, false);
    if (!Number.isFinite(vpcCount)) return fail("vpcCount");
    var subnetLength = integer(input.subnetPrefix, 0, 32, true);
    if (Number.isNaN(subnetLength)) return fail("subnetPrefix");
    var subnetCount = integer(input.subnetCount, 1, 1000000, true);
    if (Number.isNaN(subnetCount)) return fail("subnetCount");
    if (subnetLength == null && subnetCount != null) return fail("subnetPrefix");
    if (subnetLength != null && subnetLength <= vpcLength) return fail("subnetLonger");

    var maxVpcs = 2 ** (vpcLength - parent.length);
    var vpcSize = 2 ** (32 - vpcLength);
    var shown = Math.min(vpcCount, maxVpcs, 32);
    var vpcList = blocks(parent.start, vpcLength, shown, 32);
    var subnets = null;
    if (subnetLength != null) {
      var maxSubnets = 2 ** (subnetLength - vpcLength);
      var subnetSize = 2 ** (32 - subnetLength);
      var requested = subnetCount == null ? 0 : subnetCount;
      var subnetShown = Math.min(requested || 0, maxSubnets, 16);
      subnets = {
        length: subnetLength,
        count: subnetCount,
        max: maxSubnets,
        size: subnetSize,
        usable: usable(subnetSize, subnetLength),
        fits: subnetCount == null ? null : subnetCount <= maxSubnets,
        list: blocks(parent.start, subnetLength, subnetShown, 16)
      };
    }
    return {
      ok: true,
      parent: parent,
      network: cidrText(parent.start, parent.length),
      masked: parent.masked,
      vpcLength: vpcLength,
      vpcCount: vpcCount,
      maxVpcs: maxVpcs,
      vpcSize: vpcSize,
      fits: vpcCount <= maxVpcs,
      list: vpcList,
      omitted: Math.max(0, Math.min(vpcCount, maxVpcs) - vpcList.length),
      subnets: subnets
    };
  }

  return { PRESETS: PRESETS, calculate: calculate, parseCidr: parseCidr, formatIp: formatIp };
});
