"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_ServerVcpu = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function fail(code) { return { ok: false, error: code }; }
  function readNumber(value) {
    if (value == null) return fail("empty");
    if (typeof value === "string") {
      const text = value.trim();
      if (!text) return fail("empty");
      if (!/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(text)) return fail("invalid-number");
      value = Number(text);
    }
    if (typeof value !== "number" || !Number.isFinite(value)) return fail("non-finite");
    return { ok: true, value };
  }
  function readInt(value, min, max, code) {
    const n = readNumber(value);
    if (!n.ok) return n;
    if (!Number.isInteger(n.value) || n.value < min || n.value > max) return fail(code);
    return n;
  }
  function trim(value, digits) {
    return value.toFixed(digits).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  }
  function calculate(input) {
    const sockets = readInt(input && input.sockets, 1, 64, "socket-range");
    if (!sockets.ok) return sockets;
    const cores = readInt(input && input.coresPerSocket, 1, 256, "core-range");
    if (!cores.ok) return cores;
    const threads = readInt(input && input.threadsPerCore, 1, 16, "thread-range");
    if (!threads.ok) return threads;
    const reserved = readInt(input && input.reservedLogical, 0, 4096, "reserved-range");
    if (!reserved.ok) return reserved;
    const ratio = readNumber(input && input.oversubscription);
    if (!ratio.ok) return ratio;
    if (!(ratio.value > 0) || ratio.value > 64) return fail("ratio-range");
    const perVm = readInt(input && input.vcpuPerVm, 1, 1024, "vcpu-range");
    if (!perVm.ok) return perVm;
    const physicalCores = sockets.value * cores.value;
    const logicalCpus = physicalCores * threads.value;
    if (reserved.value > logicalCpus) return fail("reserved-range");
    const availableLogical = logicalCpus - reserved.value;
    const allocatableVcpu = availableLogical * ratio.value;
    if (!Number.isFinite(allocatableVcpu)) return fail("overflow");
    const vmCount = Math.floor(allocatableVcpu / perVm.value);
    const values = { physicalCores, logicalCpus, availableLogical, allocatableVcpu, vmCount };
    return {
      ok: true,
      values,
      display: {
        physicalCores: trim(physicalCores, 0),
        logicalCpus: trim(logicalCpus, 0),
        availableLogical: trim(availableLogical, 0),
        allocatableVcpu: trim(allocatableVcpu, 4),
        vmCount: trim(vmCount, 0)
      }
    };
  }
  return { calculate };
});
