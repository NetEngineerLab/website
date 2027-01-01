#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const engine = require("../js/engine.js");

const getConfig = engine.build(engine.PRESETS["get-config"]);
assert.equal(getConfig.ok, true);
assert.match(getConfig.rpc, /xmlns="urn:ietf:params:xml:ns:netconf:base:1.0"/);
assert.match(getConfig.rpc, /message-id="101"/);
assert.match(getConfig.rpc, /<get-config>[\s\S]*<source>\s*<running\/>\s*<\/source>[\s\S]*<\/get-config>/);
assert.doesNotMatch(getConfig.rpc, /<filter/);

const get = engine.build(engine.PRESETS.get);
assert.match(get.rpc, /<filter type="subtree">/);
assert.match(get.rpc, /http:\/\/example.com\/schema\/1.2\/config/);
assert.match(get.rpc, /<users\/>/);

const edit = engine.build(engine.PRESETS["edit-config"]);
assert.match(edit.rpc, /<target>\s*<candidate\/>\s*<\/target>/);
assert.match(edit.rpc, /<default-operation>merge<\/default-operation>/);
assert.match(edit.rpc, /<test-option>test-then-set<\/test-option>/);
assert.match(edit.rpc, /<error-option>stop-on-error<\/error-option>/);
assert.match(edit.rpc, /<config>[\s\S]*<users\/>[\s\S]*<\/config>/);

const textConfig = engine.build(Object.assign({}, engine.PRESETS["edit-config"], {
  config: "<name>alice &amp; bob</name>"
}));
assert.equal(textConfig.ok, true);
assert.match(textConfig.rpc, /<name>alice &amp; bob<\/name>/);
assert.equal(engine.build(Object.assign({}, engine.PRESETS["edit-config"], { config: "<name>alice & bob</name>" })).error, "config");

const copy = engine.build({ operation: "copy-config", messageId: "101", source: "running", target: "startup" });
assert.match(copy.rpc, /<copy-config>[\s\S]*<target>\s*<startup\/>\s*<\/target>[\s\S]*<source>\s*<running\/>\s*<\/source>/);
assert.equal(engine.build({ operation: "copy-config", messageId: "101", source: "running", target: "running" }).error, "sameDatastore");
assert.equal(engine.build({ operation: "delete-config", messageId: "101", target: "running" }).error, "deleteTarget");

const kill = engine.build({ operation: "kill-session", messageId: "7", sessionId: "4" });
assert.match(kill.rpc, /<kill-session>\s*<session-id>4<\/session-id>\s*<\/kill-session>/);

const commit = engine.build({ operation: "commit", messageId: "101", confirmed: false });
assert.match(commit.rpc, /<commit\/>/);
const confirmed = engine.build({ operation: "commit", messageId: "101", confirmed: true, confirmTimeout: "" });
assert.match(confirmed.rpc, /<confirmed\/>/);
assert.match(confirmed.rpc, /<confirm-timeout>600<\/confirm-timeout>/);

const escaped = engine.build({ operation: "close-session", messageId: "a<b" });
assert.equal(escaped.ok, false);
const quoted = engine.build({ operation: "close-session", messageId: "rpc-1" });
assert.match(quoted.rpc, /message-id="rpc-1"/);
assert.match(quoted.rpc, /<close-session\/>/);

assert.equal(engine.build({ operation: "get", messageId: "101", filter: "<open>" }).error, "filter");
assert.equal(engine.build({ operation: "edit-config", messageId: "101", target: "candidate", config: "" }).error, "config");

console.log("netconf rpc engine PASS");
