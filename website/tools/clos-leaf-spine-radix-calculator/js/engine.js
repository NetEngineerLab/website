"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_ClosRadix = api;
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
    const down = readInt(input && input.leafDownlinks, 1, 1024, "down-range");
    if (!down.ok) return down;
    const up = readInt(input && input.leafUplinks, 1, 1024, "up-range");
    if (!up.ok) return up;
    const leaves = readInt(input && input.leafCount, 1, 1024, "leaf-range");
    if (!leaves.ok) return leaves;
    const spines = readInt(input && input.spineCount, 1, 1024, "spine-range");
    if (!spines.ok) return spines;
    const spineRadix = readInt(input && input.spineRadix, 1, 1024, "radix-range");
    if (!spineRadix.ok) return spineRadix;
    const oversub = down.value / up.value;
    const hostPorts = leaves.value * down.value;
    const fabricLinks = leaves.value * up.value;
    const linksPerSpine = fabricLinks / spines.value;
    const requiredSpineRadix = Math.ceil(linksPerSpine);
    const maxLeaves = spineRadix.value;
    const fits = spines.value <= up.value && requiredSpineRadix <= spineRadix.value && leaves.value <= spineRadix.value;
    if (![oversub, hostPorts, fabricLinks, linksPerSpine].every(Number.isFinite)) return fail("overflow");
    return {
      ok: true,
      values: { oversub, hostPorts, fabricLinks, requiredSpineRadix, maxLeaves, fits: fits ? 1 : 0 },
      display: {
        oversub: trim(oversub, 4),
        hostPorts: String(hostPorts),
        fabricLinks: String(fabricLinks),
        requiredSpineRadix: String(requiredSpineRadix),
        maxLeaves: String(maxLeaves),
        fit: fits ? "fits" : "does-not-fit"
      }
    };
  }
  return { calculate };
});
