/* RESTCONF request builder. The page writes an HTTP/1.1 request from the
   fields on the form. It does not resolve a host or send the request.
   The default root /restconf and the example-jukebox path are the examples
   in RFC 8040. The media types are the yang-data types named in that RFC. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELRestconfRequest = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var METHODS = { GET: 1, HEAD: 1, POST: 1, PUT: 1, PATCH: 1, DELETE: 1, OPTIONS: 1 };
  var BODY_METHODS = { POST: 1, PUT: 1, PATCH: 1 };
  var MEDIA = {
    "application/yang-data+json": 1,
    "application/yang-data+xml": 1
  };
  var PATH_CHARS = /^\/[A-Za-z0-9._~:@!$&'()*+,;=%/-]*$/;

  var PRESETS = {
    get: {
      method: "GET",
      root: "/restconf",
      path: "/data/example-jukebox:jukebox",
      query: "",
      host: "example.com",
      accept: "application/yang-data+json",
      contentType: "application/yang-data+json",
      body: ""
    },
    post: {
      method: "POST",
      root: "/restconf",
      path: "/data/example-jukebox:jukebox/library",
      query: "",
      host: "example.com",
      accept: "application/yang-data+json",
      contentType: "application/yang-data+json",
      body: "{\n  \"example-jukebox:artist\": \"Artist name\"\n}"
    }
  };

  function fail(code) {
    return { ok: false, error: code };
  }

  function joinPath(root, resource) {
    var left = String(root || "").trim();
    var right = String(resource || "").trim();
    if (!PATH_CHARS.test(left) || left.indexOf("..") >= 0 || left.indexOf("//") >= 0) return fail("root");
    if (!PATH_CHARS.test(right) || right.indexOf("..") >= 0) return fail("path");
    var joined = (left.replace(/\/+$/, "") + "/" + right.replace(/^\/+/, "")).replace(/\/{2,}/g, "/");
    if (!PATH_CHARS.test(joined) || joined.indexOf("//") >= 0) return fail("path");
    return { ok: true, path: joined };
  }

  function hostOk(value) {
    var host = String(value || "").trim();
    if (!host || host.length > 253) return false;
    if (host.charAt(0) === "[" && host.charAt(host.length - 1) === "]") {
      return /^[0-9A-Fa-f:]+$/.test(host.slice(1, -1)) && host.indexOf(" ") < 0;
    }
    if (!/^[A-Za-z0-9.-]+$/.test(host)) return false;
    if (host.indexOf("..") >= 0 || host.charAt(0) === "." || host.charAt(host.length - 1) === ".") return false;
    return true;
  }

  function queryOk(value) {
    var query = String(value || "").trim().replace(/^\?/, "");
    if (!query) return { ok: true, query: "" };
    if (query.length > 512 || /[\s#]/.test(query) || !/^[A-Za-z0-9._~:@!$&'()*+,;=%/?-]+$/.test(query)) return fail("query");
    return { ok: true, query: query };
  }

  function build(input) {
    input = input || {};
    var method = String(input.method || "").toUpperCase();
    if (!METHODS[method]) return fail("method");
    var path = joinPath(input.root, input.path);
    if (!path.ok) return path;
    var query = queryOk(input.query);
    if (!query.ok) return query;
    if (!hostOk(input.host)) return fail("host");
    var accept = String(input.accept || "");
    if (!MEDIA[accept]) return fail("accept");
    var contentType = String(input.contentType || "");
    var body = String(input.body == null ? "" : input.body);
    if (body && !BODY_METHODS[method]) return fail("body");
    if (BODY_METHODS[method] && body && !MEDIA[contentType]) return fail("contentType");
    if (body.length > 20000) return fail("body");
    var target = path.path + (query.query ? "?" + query.query : "");
    var lines = [
      method + " " + target + " HTTP/1.1",
      "Host: " + String(input.host).trim(),
      "Accept: " + accept
    ];
    if (BODY_METHODS[method] && body) {
      lines.push("Content-Type: " + contentType);
      lines.push("");
      lines.push(body.replace(/\s+$/, ""));
    }
    var text = lines.join("\n");
    if (!text.endsWith("\n")) text += "\n";
    return {
      ok: true,
      method: method,
      target: target,
      host: String(input.host).trim(),
      accept: accept,
      request: text
    };
  }

  return { PRESETS: PRESETS, build: build, METHODS: Object.keys(METHODS), MEDIA: Object.keys(MEDIA) };
});
