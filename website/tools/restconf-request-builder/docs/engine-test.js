#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const get = engine.build(engine.PRESETS.get);
assert.equal(get.ok, true);
assert.equal(get.request, [
  "GET /restconf/data/example-jukebox:jukebox HTTP/1.1",
  "Host: example.com",
  "Accept: application/yang-data+json",
  ""
].join("\n"));

const query = engine.build(Object.assign({}, engine.PRESETS.get, { query: "?content=config", accept: "application/yang-data+xml" }));
assert.match(query.request, /^GET \/restconf\/data\/example-jukebox:jukebox\?content=config HTTP\/1.1/);
assert.match(query.request, /Accept: application\/yang-data\+xml/);
assert.doesNotMatch(query.request, /Content-Type/);

const post = engine.build(engine.PRESETS.post);
assert.match(post.request, /^POST \/restconf\/data\/example-jukebox:jukebox\/library HTTP\/1.1/);
assert.match(post.request, /Content-Type: application\/yang-data\+json/);
assert.match(post.request, /"example-jukebox:artist": "Artist name"/);

assert.equal(engine.build(Object.assign({}, engine.PRESETS.get, { body: "{}" })).error, "body");
assert.equal(engine.build(Object.assign({}, engine.PRESETS.get, { path: "/../secret" })).error, "path");
assert.equal(engine.build(Object.assign({}, engine.PRESETS.get, { host: "http://device" })).error, "host");
assert.equal(engine.build(Object.assign({}, engine.PRESETS.get, { root: "restconf" })).error, "root");

console.log("restconf request engine PASS");
