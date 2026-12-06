/* Theoretical DDR bandwidth.
   bytes/s = transfer_rate_MT/s × 10^6 × bus_width_bits × channels / 8.
   Decimal MB/s and GB/s use 10^6 and 10^9. GiB/s uses 2^30. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELMemoryBandwidth = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var DATA_UNITS = {
    b: 1,
    kb: 1e3,
    mb: 1e6,
    gb: 1e9,
    kib: 1024,
    mib: 1048576,
    gib: 1073741824
  };
  var WIDTHS = [32, 64];
  var CHANNELS = [1, 2, 4, 8, 12];

  var PRESETS = {
    "ddr4-3200": { transferRate: "3200", busWidth: "64", channels: "2" },
    "ddr4-3600": { transferRate: "3600", busWidth: "64", channels: "2" },
    "ddr5-4800": { transferRate: "4800", busWidth: "64", channels: "2" },
    "ddr5-5600": { transferRate: "5600", busWidth: "64", channels: "2" },
    "ddr5-6000": { transferRate: "6000", busWidth: "64", channels: "2" },
    "ddr5-6400": { transferRate: "6400", busWidth: "64", channels: "2" },
    "ddr5-8000": { transferRate: "8000", busWidth: "64", channels: "2" },
    "server-8ch": { transferRate: "4800", busWidth: "64", channels: "8" }
  };

  function fail(code) {
    return { ok: false, error: code };
  }

  function num(value) {
    if (value == null || String(value).trim() === "") return NaN;
    var n = Number(value);
    return Number.isFinite(n) ? n : NaN;
  }

  function theoreticalBytesPerSecond(transferRate, busWidth, channels) {
    return transferRate * 1e6 * busWidth * channels / 8;
  }

  function calculate(input) {
    input = input || {};
    var rate = num(input.transferRate);
    if (!Number.isFinite(rate) || rate <= 0 || rate > 20000) return fail("rate");
    var width = Math.floor(num(input.busWidth));
    if (WIDTHS.indexOf(width) < 0) return fail("width");
    var channels = Math.floor(num(input.channels));
    if (CHANNELS.indexOf(channels) < 0) return fail("channels");
    var dataUnit = input.dataUnit || "gib";
    if (!DATA_UNITS[dataUnit]) return fail("data");
    var data = num(input.dataSize);
    if (!Number.isFinite(data) || data <= 0) return fail("data");
    var actualRaw = input.actualMBps;
    var actualBlank = actualRaw == null || String(actualRaw).trim() === "";
    var actualMBps = null;
    if (!actualBlank) {
      actualMBps = num(actualRaw);
      if (!Number.isFinite(actualMBps) || actualMBps <= 0) return fail("actual");
    }

    var bytesPerSecond = theoreticalBytesPerSecond(rate, width, channels);
    var megabytesPerSecond = bytesPerSecond / 1e6;
    var gigabytesPerSecond = bytesPerSecond / 1e9;
    var gibibytesPerSecond = bytesPerSecond / 1073741824;
    var dataBytes = data * DATA_UNITS[dataUnit];
    var theoreticalSeconds = dataBytes / bytesPerSecond;
    var actualBytesPerSecond = actualMBps == null ? null : actualMBps * 1e6;
    var utilization = actualBytesPerSecond == null ? null : actualBytesPerSecond / bytesPerSecond;
    var effectiveSeconds = actualBytesPerSecond == null ? null : dataBytes / actualBytesPerSecond;

    return {
      ok: true,
      error: null,
      transferRate: rate,
      busWidth: width,
      channels: channels,
      bytesPerSecond: bytesPerSecond,
      megabytesPerSecond: megabytesPerSecond,
      gigabytesPerSecond: gigabytesPerSecond,
      gibibytesPerSecond: gibibytesPerSecond,
      dataBytes: dataBytes,
      theoreticalSeconds: theoreticalSeconds,
      actualMBps: actualMBps,
      utilization: utilization,
      effectiveSeconds: effectiveSeconds,
      actualAboveTheory: utilization != null && utilization > 1
    };
  }

  return {
    DATA_UNITS: DATA_UNITS,
    WIDTHS: WIDTHS,
    CHANNELS: CHANNELS,
    PRESETS: PRESETS,
    theoreticalBytesPerSecond: theoreticalBytesPerSecond,
    calculate: calculate
  };
});
