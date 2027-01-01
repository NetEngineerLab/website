"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
const result = engine.calculate({
  moduleName: "ietf-interfaces",
  prefix: "",
  nodePath: "interfaces/interface",
  keyName: "name",
  keyValue: "GigabitEthernet0/0",
  childPath: "enabled"
});
assert.equal(result.ok, true);
assert.equal(result.display.yangPath, "/ietf-interfaces:interfaces/interface[name='GigabitEthernet0/0']/enabled");
assert.equal(result.display.restconfPath, "/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0%2F0/enabled");
const prefixed = engine.calculate({
  moduleName: "ietf-interfaces",
  prefix: "if",
  nodePath: "interfaces/interface",
  keyName: "name",
  keyValue: "GigabitEthernet0/0",
  childPath: "enabled"
});
assert.equal(prefixed.display.yangPath, "/if:interfaces/interface[name='GigabitEthernet0/0']/enabled");
assert.equal(prefixed.display.restconfPath, "/restconf/data/if:interfaces/interface=GigabitEthernet0%2F0/enabled");
assert.equal(engine.encodeRestconfKey(",'\":\" /"), "%2C%27\"%3A\"%20%2F");
const quoted = engine.calculate({
  moduleName: "example-top",
  prefix: "",
  nodePath: "top/list1",
  keyName: "key1",
  keyValue: "a'b",
  childPath: ""
});
assert.equal(quoted.display.yangPath, "/example-top:top/list1[key1=\"a'b\"]");
assert.equal(engine.calculate({ moduleName: "", prefix: "", nodePath: "interfaces", keyName: "", keyValue: "", childPath: "" }).ok, false);
assert.equal(engine.calculate({ moduleName: "ietf-interfaces", prefix: "", nodePath: "interfaces", keyName: "", keyValue: "eth0", childPath: "" }).error, "key-pair");
console.log("yang-path-explorer engine tests PASS");
