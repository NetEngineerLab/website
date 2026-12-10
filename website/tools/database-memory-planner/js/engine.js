/* Database memory demand is the sum of the pieces the engineer enters:
   buffer pool, other cache, connection count × memory per connection,
   and an optional reserve the engineer types.
   If available server memory is entered, remaining = available − demand,
   and the demand fits when demand ≤ available.
   Decimal GB/MB/TB are SI. Binary GiB/MiB/TiB are IEC.
   No database-engine preset, vendor default, or overhead percentage is applied. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELDatabaseMemory = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var UNITS = {
    mb: 1e6,
    gb: 1e9,
    tb: 1e12,
    mib: 1048576,
    gib: 1073741824,
    tib: 1099511627776
  };
  var GB = 1e9;
  var GIB = 1073741824;
  var MAX_CONN = 1000000;

  function sidePreset(buffer, bufferUnit, cache, cacheUnit, conns, each, eachUnit, reserve, reserveUnit, available, availableUnit) {
    return {
      bufferPool: buffer,
      bufferUnit: bufferUnit,
      otherCache: cache,
      cacheUnit: cacheUnit,
      connectionCount: conns,
      perConnection: each,
      connectionUnit: eachUnit,
      userReserve: reserve,
      reserveUnit: reserveUnit,
      available: available,
      availableUnit: availableUnit,
      compareOn: false
    };
  }

  var PRESETS = {
    example: sidePreset("16", "gb", "2", "gb", "200", "4", "mb", "4", "gb", "32", "gb"),
    demandOnly: sidePreset("16", "gb", "2", "gb", "200", "4", "mb", "4", "gb", "", "gb"),
    over: sidePreset("24", "gb", "4", "gb", "500", "8", "mb", "8", "gb", "32", "gb")
  };
  PRESETS.compare = Object.assign(sidePreset("16", "gb", "2", "gb", "200", "4", "mb", "4", "gb", "32", "gb"), {
    compareOn: true
  }, prefixPreset("b", sidePreset("24", "gb", "4", "gb", "500", "8", "mb", "8", "gb", "32", "gb")));

  function prefixPreset(prefix, preset) {
    var out = {};
    Object.keys(preset).forEach(function (key) {
      if (key === "compareOn") return;
      out[prefix + key.charAt(0).toUpperCase() + key.slice(1)] = preset[key];
    });
    return out;
  }

  function fail(code) {
    return { ok: false, error: code };
  }

  function num(value) {
    if (value == null || String(value).trim() === "") return NaN;
    var n = Number(value);
    return Number.isFinite(n) ? n : NaN;
  }

  function integer(value, min, max) {
    var n = num(value);
    if (!Number.isFinite(n) || Math.floor(n) !== n || n < min || n > max) return NaN;
    return n;
  }

  function bytesOf(quantity, unit) {
    var scale = UNITS[unit];
    if (!scale) return NaN;
    var bytes = quantity * scale;
    return Number.isFinite(bytes) ? bytes : NaN;
  }

  function requiredPiece(value, unit, code) {
    if (!UNITS[unit]) return fail(code + "Unit");
    var quantity = num(value);
    if (!Number.isFinite(quantity) || quantity <= 0) return fail(code);
    var bytes = bytesOf(quantity, unit);
    if (!Number.isFinite(bytes) || bytes <= 0) return fail("overflow");
    return { ok: true, entered: true, quantity: quantity, unit: unit, bytes: bytes };
  }

  function optionalPiece(value, unit, code) {
    if (value == null || String(value).trim() === "") {
      return { ok: true, entered: false, quantity: 0, unit: unit && UNITS[unit] ? unit : "gb", bytes: 0 };
    }
    if (!UNITS[unit]) return fail(code + "Unit");
    var quantity = num(value);
    if (!Number.isFinite(quantity) || quantity < 0) return fail(code);
    var bytes = bytesOf(quantity, unit);
    if (!Number.isFinite(bytes) || bytes < 0) return fail("overflow");
    return { ok: true, entered: true, quantity: quantity, unit: unit, bytes: bytes };
  }

  function side(input, prefix) {
    var p = prefix || "";
    function read(key) {
      var name = p ? p + key.charAt(0).toUpperCase() + key.slice(1) : key;
      return input[name];
    }
    var buffer = requiredPiece(read("bufferPool"), read("bufferUnit"), "buffer");
    if (!buffer.ok) return buffer;
    var cache = optionalPiece(read("otherCache"), read("cacheUnit"), "cache");
    if (!cache.ok) return cache;
    var connections = integer(read("connectionCount"), 0, MAX_CONN);
    if (!Number.isFinite(connections)) return fail("connections");
    var perConnection;
    if (connections === 0 && (read("perConnection") == null || String(read("perConnection")).trim() === "")) {
      perConnection = { ok: true, entered: false, quantity: 0, unit: UNITS[read("connectionUnit")] ? read("connectionUnit") : "mb", bytes: 0 };
    } else {
      perConnection = requiredPiece(read("perConnection"), read("connectionUnit"), "perConnection");
      if (!perConnection.ok) return perConnection;
    }
    var connectionBytes = connections * perConnection.bytes;
    if (!Number.isFinite(connectionBytes)) return fail("overflow");
    var reserve = optionalPiece(read("userReserve"), read("reserveUnit"), "reserve");
    if (!reserve.ok) return reserve;
    var available = optionalPiece(read("available"), read("availableUnit"), "available");
    if (!available.ok) return available;
    if (available.entered && available.bytes === 0 && available.quantity === 0) {
      /* zero is an entered available capacity */
    }
    var demand = buffer.bytes + cache.bytes + connectionBytes + reserve.bytes;
    if (!Number.isFinite(demand) || demand <= 0) return fail("overflow");
    var remaining = null;
    var fits = null;
    if (available.entered) {
      remaining = available.bytes - demand;
      if (!Number.isFinite(remaining)) return fail("overflow");
      fits = demand <= available.bytes;
    }
    return {
      ok: true,
      buffer: buffer,
      cache: cache,
      connections: connections,
      perConnection: perConnection,
      connectionBytes: connectionBytes,
      reserve: reserve,
      available: available,
      demand: demand,
      remaining: remaining,
      fits: fits
    };
  }

  function calculate(input) {
    input = input || {};
    var a = side(input, "");
    if (!a.ok) return a;
    var compare = input.compareOn === true || input.compareOn === "1" || input.compareOn === 1;
    if (!compare) {
      return { ok: true, error: null, compare: false, a: a, b: null, difference: null };
    }
    var b = side(input, "b");
    if (!b.ok) return fail("b" + b.error.charAt(0).toUpperCase() + b.error.slice(1));
    var difference = a.demand - b.demand;
    if (!Number.isFinite(difference)) return fail("overflow");
    return { ok: true, error: null, compare: true, a: a, b: b, difference: difference };
  }

  return {
    UNITS: UNITS,
    GB: GB,
    GIB: GIB,
    MAX_CONN: MAX_CONN,
    PRESETS: PRESETS,
    calculate: calculate
  };
});
