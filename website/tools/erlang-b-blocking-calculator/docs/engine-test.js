"use strict";
const assert = require("assert");
const engine = require("../js/engine.js");
function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= 1e-12, label + " " + actual + " != " + expected);
}
function erlangB(circuits, offered) {
  let blocking = 1;
  for (let n = 1; n <= circuits; n += 1) blocking = offered * blocking / (n + offered * blocking);
  return blocking;
}
const result = engine.calculate({ circuits: 10, offeredErlang: 5 });
assert.equal(result.ok, true);
const blocking = erlangB(10, 5);
close(result.values.blocking, blocking, "blocking");
close(result.values.gosPercent, blocking * 100, "gos");
close(result.values.carriedErlang, 5 * (1 - blocking), "carried");
close(result.values.lostErlang, 5 * blocking, "lost");
assert.ok(blocking > 0.018 && blocking < 0.019);
const changed = engine.calculate({ circuits: 20, offeredErlang: 5 });
assert.equal(changed.ok, true);
assert.ok(changed.values.blocking < result.values.blocking);
assert.equal(engine.calculate({ circuits: 0, offeredErlang: 5 }).ok, false);
assert.equal(engine.calculate({ circuits: 10, offeredErlang: 0 }).ok, false);
assert.equal(engine.calculate({ circuits: 10.5, offeredErlang: 5 }).ok, false);
assert.equal(engine.calculate({ circuits: 10, offeredErlang: "" }).ok, false);
console.log("erlang-b-blocking-calculator engine tests PASS");
