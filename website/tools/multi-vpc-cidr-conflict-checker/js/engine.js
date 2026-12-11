/* Pairwise IPv4 prefix overlap.
   Each prefix is masked to its length. The range is [start, start + 2^(32−length) − 1].
   Two prefixes conflict when the ranges overlap, including when they are equal
   or one contains the other. Lines may be "name cidr" or a bare CIDR.
   This does not summarize the list into a covering prefix. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELCidrConflict = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var EXAMPLE = [
    "vpc-a 10.1.0.0/16",
    "vpc-b 10.1.2.0/24",
    "vpc-c 10.2.0.0/16"
  ].join("\n");

  var PRESETS = {
    example: { list: EXAMPLE },
    clear: { list: "alpha 10.0.0.0/16\nbeta 10.1.0.0/16\ngamma 192.168.0.0/24" }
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
    var size = 2 ** (32 - length);
    return {
      input: match[1] + "/" + length,
      length: length,
      start: start,
      end: start + size - 1,
      masked: start !== ip,
      network: formatIp(start) + "/" + length
    };
  }

  function parseLine(line) {
    var text = String(line || "").trim();
    if (!text || text.charAt(0) === "#") return { skip: true };
    var comma = text.split(",");
    if (comma.length === 2) text = comma[0].trim() + " " + comma[1].trim();
    var bits = text.split(/\s+/);
    var cidrText = bits.length > 1 ? bits[bits.length - 1] : bits[0];
    var name = bits.length > 1 ? bits.slice(0, -1).join(" ") : cidrText;
    var cidr = parseCidr(cidrText);
    if (!cidr) return { skip: false, error: true, raw: line };
    if (!/^[A-Za-z0-9_.:-]{1,64}$/.test(name)) name = cidr.network;
    return { skip: false, name: name, cidr: cidr };
  }

  function overlap(a, b) {
    return a.start <= b.end && b.start <= a.end;
  }

  function relation(a, b) {
    if (a.start === b.start && a.end === b.end) return "equal";
    if (a.start <= b.start && a.end >= b.end) return "contains";
    if (b.start <= a.start && b.end >= a.end) return "inside";
    return "partial";
  }

  function calculate(input) {
    var raw = String((input && input.list) || "");
    var lines = raw.split(/\r?\n/);
    var entries = [];
    var bad = [];
    for (var i = 0; i < lines.length; i += 1) {
      if (String(lines[i]).trim() === "") continue;
      var parsed = parseLine(lines[i]);
      if (parsed.skip) continue;
      if (parsed.error) bad.push({ line: i + 1, raw: String(lines[i]).trim() });
      else entries.push({ line: i + 1, name: parsed.name, cidr: parsed.cidr });
    }
    if (bad.length) return { ok: false, error: "line", line: bad[0].line, raw: bad[0].raw };
    if (!entries.length) return fail("empty");
    if (entries.length > 64) return fail("limit");
    var conflicts = [];
    for (var left = 0; left < entries.length; left += 1) {
      for (var right = left + 1; right < entries.length; right += 1) {
        if (!overlap(entries[left].cidr, entries[right].cidr)) continue;
        conflicts.push({
          a: entries[left],
          b: entries[right],
          relation: relation(entries[left].cidr, entries[right].cidr)
        });
      }
    }
    return { ok: true, entries: entries, conflicts: conflicts, clear: conflicts.length === 0 };
  }

  return { PRESETS: PRESETS, calculate: calculate, parseCidr: parseCidr };
});
