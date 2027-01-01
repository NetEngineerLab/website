"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NEL_YangPath = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function fail(code) { return { ok: false, error: code }; }
  function ident(value) {
    return /^[A-Za-z_][A-Za-z0-9_.-]*$/.test(value) && !/^xml/i.test(value);
  }
  function readPath(value, emptyCode, shapeCode) {
    const text = value == null ? "" : String(value).trim();
    if (!text) return fail(emptyCode);
    const parts = text.split("/");
    if (parts.some((part) => part === "")) return fail(shapeCode);
    if (parts.some((part) => !ident(part))) return fail(shapeCode);
    return { ok: true, value: parts };
  }
  function yangLiteral(value) {
    if (!value.includes("'")) return "'" + value + "'";
    if (!value.includes('"')) return '"' + value + '"';
    const pieces = [];
    const parts = value.split("'");
    parts.forEach((part, index) => {
      if (part.length) pieces.push("'" + part + "'");
      if (index < parts.length - 1) pieces.push('"\'"');
    });
    return "concat(" + pieces.join(",") + ")";
  }
  function encodeRestconfKey(value) {
    let out = "";
    for (const ch of String(value)) {
      if (/^[A-Za-z0-9\-._~"]$/.test(ch)) out += ch;
      else {
        const bytes = typeof Buffer !== "undefined" ? Buffer.from(ch, "utf8") : new TextEncoder().encode(ch);
        for (const byte of bytes) out += "%" + byte.toString(16).toUpperCase().padStart(2, "0");
      }
    }
    return out;
  }
  function calculate(input) {
    const moduleName = input && input.moduleName != null ? String(input.moduleName).trim() : "";
    if (!moduleName) return fail("empty");
    if (!ident(moduleName)) return fail("module-ident");
    const prefix = input && input.prefix != null ? String(input.prefix).trim() : "";
    if (prefix && !ident(prefix)) return fail("prefix-ident");
    const nodes = readPath(input && input.nodePath, "path-empty", "path-ident");
    if (!nodes.ok) return nodes;
    const keyName = input && input.keyName != null ? String(input.keyName).trim() : "";
    const keyValue = input && input.keyValue != null ? String(input.keyValue).trim() : "";
    if (keyName && !ident(keyName)) return fail("key-ident");
    if (!keyName && keyValue) return fail("key-pair");
    const childText = input && input.childPath != null ? String(input.childPath).trim() : "";
    let child = [];
    if (childText) {
      const parsed = readPath(childText, "child-ident", "child-ident");
      if (!parsed.ok) return parsed;
      child = parsed.value;
    }
    const qualifier = prefix || moduleName;
    const yang = [];
    const rest = [];
    nodes.value.forEach((node, index) => {
      const named = index === 0 ? qualifier + ":" + node : node;
      if (index === nodes.value.length - 1 && keyName) {
        yang.push(named + "[" + keyName + "=" + yangLiteral(keyValue) + "]");
        rest.push(named + "=" + encodeRestconfKey(keyValue));
      } else {
        yang.push(named);
        rest.push(named);
      }
    });
    for (const node of child) {
      yang.push(node);
      rest.push(node);
    }
    const yangPath = "/" + yang.join("/");
    const restconfPath = "/restconf/data/" + rest.join("/");
    return {
      ok: true,
      values: { yangPath, restconfPath, qualifier },
      display: { yangPath, restconfPath }
    };
  }
  return { calculate, encodeRestconfKey };
});
