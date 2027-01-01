/* Rank, DIMM and channel population is integer arithmetic on the counts
   the engineer enters. Free slots are slots minus installed modules.
   Modules per channel and ranks per channel are reported only when the
   count divides evenly. A warning is set when installed modules do not
   divide evenly by the channel count. No vendor population rule, speed
   table, or unsupported-configuration list is applied. Capacity is not
   calculated. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELMemoryRank = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var MAX_COUNT = 64;

  function sidePreset(slots, modules, ranks, channels) {
    return {
      slotCount: slots,
      moduleCount: modules,
      ranksPerModule: ranks,
      channelCount: channels,
      compareOn: false
    };
  }

  var PRESETS = {
    uneven: sidePreset("16", "12", "2", "8"),
    balanced: sidePreset("16", "16", "1", "8"),
    ranksOnly: sidePreset("8", "3", "2", "2")
  };
  PRESETS.compare = Object.assign(sidePreset("16", "12", "2", "8"), {
    compareOn: true,
    bSlotCount: "16",
    bModuleCount: "16",
    bRanksPerModule: "1",
    bChannelCount: "8"
  });

  function fail(code) {
    return { ok: false, error: code };
  }

  function num(value) {
    if (value == null || String(value).trim() === "") return NaN;
    var n = Number(value);
    return Number.isFinite(n) ? n : NaN;
  }

  function whole(value, min, max) {
    var n = num(value);
    if (!Number.isFinite(n) || Math.floor(n) !== n || n < min || n > max) return NaN;
    return n;
  }

  function quotient(count, divisor) {
    if (divisor === 0 || count % divisor !== 0) return null;
    return count / divisor;
  }

  function side(input, prefix) {
    var p = prefix || "";
    function read(key) {
      var name = p ? p + key.charAt(0).toUpperCase() + key.slice(1) : key;
      return input[name];
    }
    var slots = whole(read("slotCount"), 1, MAX_COUNT);
    if (!Number.isFinite(slots)) return fail("slots");
    var modules = whole(read("moduleCount"), 0, MAX_COUNT);
    if (!Number.isFinite(modules)) return fail("modules");
    var ranks = whole(read("ranksPerModule"), 1, 8);
    if (!Number.isFinite(ranks)) return fail("ranks");
    var channels = whole(read("channelCount"), 1, MAX_COUNT);
    if (!Number.isFinite(channels)) return fail("channels");
    var totalRanks = modules * ranks;
    if (!Number.isFinite(totalRanks)) return fail("overflow");
    return {
      ok: true,
      slots: slots,
      modules: modules,
      ranksPerModule: ranks,
      channels: channels,
      freeSlots: slots - modules,
      totalRanks: totalRanks,
      slotsPerChannel: quotient(slots, channels),
      modulesPerChannel: quotient(modules, channels),
      ranksPerChannel: quotient(totalRanks, channels),
      balanced: modules % channels === 0,
      exceedsSlots: modules > slots
    };
  }

  function calculate(input) {
    input = input || {};
    var a = side(input, "");
    if (!a.ok) return a;
    var compare = input.compareOn === true || input.compareOn === "1" || input.compareOn === 1;
    if (!compare) {
      return { ok: true, error: null, compare: false, a: a, b: null, freeSlotDifference: null };
    }
    var b = side(input, "b");
    if (!b.ok) return fail("b" + b.error.charAt(0).toUpperCase() + b.error.slice(1));
    return {
      ok: true,
      error: null,
      compare: true,
      a: a,
      b: b,
      freeSlotDifference: a.freeSlots - b.freeSlots
    };
  }

  return {
    MAX_COUNT: MAX_COUNT,
    PRESETS: PRESETS,
    calculate: calculate
  };
});
