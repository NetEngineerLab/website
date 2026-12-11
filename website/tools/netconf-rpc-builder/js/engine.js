/* NETCONF RPC builder. The page writes an <rpc> document from the fields
   on the form. It does not open a session or send the document.
   Element names and the base namespace follow RFC 6241.
   A subtree filter or <config> body is inserted only when it is well-formed XML. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELNetconfRpc = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var NS = "urn:ietf:params:xml:ns:netconf:base:1.0";
  var DATASTORES = { candidate: 1, running: 1, startup: 1 };
  var OPERATIONS = {
    "get": 1,
    "get-config": 1,
    "edit-config": 1,
    "copy-config": 1,
    "delete-config": 1,
    "lock": 1,
    "unlock": 1,
    commit: 1,
    "discard-changes": 1,
    validate: 1,
    "close-session": 1,
    "kill-session": 1
  };
  var DEFAULT_OPS = { merge: 1, replace: 1, none: 1, omit: 1 };
  var TEST_OPTS = { "test-then-set": 1, set: 1, "test-only": 1, omit: 1 };
  var ERROR_OPTS = { "stop-on-error": 1, "continue-on-error": 1, "rollback-on-error": 1, omit: 1 };

  var FILTER = "<top xmlns=\"http://example.com/schema/1.2/config\">\n  <users/>\n</top>";
  var PRESETS = {
    "get-config": {
      operation: "get-config",
      messageId: "101",
      source: "running",
      target: "candidate",
      filter: "",
      config: "",
      defaultOperation: "omit",
      testOption: "omit",
      errorOption: "omit",
      confirmed: false,
      confirmTimeout: "",
      sessionId: ""
    },
    get: {
      operation: "get",
      messageId: "101",
      source: "running",
      target: "candidate",
      filter: FILTER,
      config: "",
      defaultOperation: "omit",
      testOption: "omit",
      errorOption: "omit",
      confirmed: false,
      confirmTimeout: "",
      sessionId: ""
    },
    "edit-config": {
      operation: "edit-config",
      messageId: "101",
      source: "running",
      target: "candidate",
      filter: "",
      config: FILTER,
      defaultOperation: "merge",
      testOption: "test-then-set",
      errorOption: "stop-on-error",
      confirmed: false,
      confirmTimeout: "",
      sessionId: ""
    }
  };

  function fail(code) {
    return { ok: false, error: code };
  }

  function escapeText(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function escapeAttr(value) {
    return escapeText(value).replace(/"/g, "&quot;");
  }

  function wellFormed(fragment) {
    var text = String(fragment || "").trim();
    if (!text) return fail("fragment");
    if (/<!DOCTYPE|<!ENTITY|<\?/i.test(text)) return fail("fragment");
    if (/&(?!(?:[A-Za-z][A-Za-z0-9]+|#\d+|#x[0-9A-Fa-f]+);)/.test(text)) return fail("fragment");
    var stack = [];
    var re = /<!--[\s\S]*?-->|<\/\s*([A-Za-z_][\w:.-]*)\s*>|<\s*([A-Za-z_][\w:.-]*)(\s[^<>]*?)?\s*(\/)?\s*>/g;
    var cursor = 0;
    var match;
    while ((match = re.exec(text))) {
      var gap = text.slice(cursor, match.index);
      if (/[<>]/.test(gap)) return fail("fragment");
      cursor = match.index + match[0].length;
      if (match[0].indexOf("<!--") === 0) continue;
      if (match[1]) {
        if (!stack.length || stack.pop() !== match[1]) return fail("fragment");
        continue;
      }
      if (!match[4]) stack.push(match[2]);
    }
    if (/[<>]/.test(text.slice(cursor)) || stack.length) return fail("fragment");
    return { ok: true, text: text };
  }

  function datastore(name, code) {
    if (!DATASTORES[name]) return fail(code);
    return { ok: true, name: name };
  }

  function indentBody(text) {
    return text.split("\n").map(function (line) { return "      " + line; }).join("\n");
  }

  function wrap(messageId, lines) {
    return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" +
      "<rpc message-id=\"" + escapeAttr(messageId) + "\" xmlns=\"" + NS + "\">\n" +
      lines.join("\n") + "\n</rpc>\n";
  }

  function optionalElement(name, value) {
    if (!value || value === "omit") return "";
    return "    <" + name + ">" + escapeText(value) + "</" + name + ">";
  }

  function build(input) {
    input = input || {};
    var operation = String(input.operation || "");
    if (!OPERATIONS[operation]) return fail("operation");
    var messageId = String(input.messageId == null ? "" : input.messageId).trim();
    if (!/^[A-Za-z0-9._:-]{1,64}$/.test(messageId)) return fail("messageId");
    var lines = ["  <" + operation + ">"];
    var selfClosing = false;

    if (operation === "get" || operation === "get-config") {
      if (operation === "get-config") {
        var source = datastore(input.source, "source");
        if (!source.ok) return source;
        lines.push("    <source>", "      <" + source.name + "/>", "    </source>");
      }
      if (String(input.filter || "").trim()) {
        var filter = wellFormed(input.filter);
        if (!filter.ok) return fail("filter");
        lines.push("    <filter type=\"subtree\">", indentBody(filter.text), "    </filter>");
      }
    } else if (operation === "edit-config") {
      if (input.target !== "candidate" && input.target !== "running") return fail("target");
      var target = datastore(input.target, "target");
      if (!target.ok) return target;
      lines.push("    <target>", "      <" + target.name + "/>", "    </target>");
      if (!DEFAULT_OPS[input.defaultOperation || "omit"]) return fail("defaultOperation");
      if (!TEST_OPTS[input.testOption || "omit"]) return fail("testOption");
      if (!ERROR_OPTS[input.errorOption || "omit"]) return fail("errorOption");
      ["default-operation", "test-option", "error-option"].forEach(function (name, index) {
        var value = [input.defaultOperation, input.testOption, input.errorOption][index];
        var line = optionalElement(name, value || "omit");
        if (line) lines.push(line);
      });
      var config = wellFormed(input.config);
      if (!config.ok) return fail("config");
      lines.push("    <config>", indentBody(config.text), "    </config>");
    } else if (operation === "copy-config") {
      if (!DATASTORES[input.source]) return fail("source");
      if (!DATASTORES[input.target]) return fail("target");
      if (input.source === input.target) return fail("sameDatastore");
      var copySource = datastore(input.source, "source");
      var copyTarget = datastore(input.target, "target");
      lines.push("    <target>", "      <" + copyTarget.name + "/>", "    </target>");
      lines.push("    <source>", "      <" + copySource.name + "/>", "    </source>");
    } else if (operation === "delete-config") {
      if (input.target !== "candidate" && input.target !== "startup") return fail("deleteTarget");
      var deleteTarget = datastore(input.target, "target");
      lines.push("    <target>", "      <" + deleteTarget.name + "/>", "    </target>");
    } else if (operation === "lock" || operation === "unlock") {
      if (input.target !== "candidate" && input.target !== "running") return fail("target");
      var lockTarget = datastore(input.target, "target");
      lines.push("    <target>", "      <" + lockTarget.name + "/>", "    </target>");
    } else if (operation === "validate") {
      var validateSource = datastore(input.source, "source");
      if (!validateSource.ok) return validateSource;
      lines.push("    <source>", "      <" + validateSource.name + "/>", "    </source>");
    } else if (operation === "kill-session") {
      var session = String(input.sessionId == null ? "" : input.sessionId).trim();
      if (!/^[1-9]\d{0,9}$/.test(session)) return fail("sessionId");
      lines.push("    <session-id>" + session + "</session-id>");
    } else if (operation === "commit") {
      var confirmed = input.confirmed === true || input.confirmed === "true" || input.confirmed === "on";
      if (confirmed) {
        var timeout = String(input.confirmTimeout == null ? "" : input.confirmTimeout).trim();
        if (!timeout) timeout = "600";
        if (!/^\d+$/.test(timeout) || Number(timeout) < 1 || Number(timeout) > 86400) return fail("confirmTimeout");
        lines.push("    <confirmed/>");
        lines.push("    <confirm-timeout>" + String(Number(timeout)) + "</confirm-timeout>");
      } else if (String(input.confirmTimeout || "").trim()) {
        return fail("confirmTimeout");
      } else {
        selfClosing = true;
      }
    } else if (operation === "discard-changes" || operation === "close-session") {
      selfClosing = true;
    }

    if (selfClosing) lines = ["  <" + operation + "/>"];
    else lines.push("  </" + operation + ">");
    return {
      ok: true,
      operation: operation,
      messageId: messageId,
      rpc: wrap(messageId, lines),
      namespace: NS
    };
  }

  return { PRESETS: PRESETS, build: build, NS: NS, wellFormed: wellFormed };
});
