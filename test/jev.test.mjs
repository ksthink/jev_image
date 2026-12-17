// node --test test/jev.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../jev.js", import.meta.url));
const { PRESETS, buildRequest, judge } = await import("data:text/javascript;base64," + src.toString("base64"));

const body = buildRequest("shiba-bread", PRESETS["shiba-bread"], "/9j/AAAA");
const answer = { model: "m", usage: { input_tokens: 9, cost: 0.00001 }, answers: {
  fits: { type: "noul", noul: 0.9 }, pick: { type: "choice", choice: "shiba", probabilities: { shiba: 0.7, bread: 0.3 } } } };
const reply = (data, status = 200) => async () => Response.json(data, { status });

test("요청과 응답", async () => {
  assert.ok(body.assets[body.state.photo].data_base64);
  let sent;
  const r = await judge("k", body, async (url, init) => { sent = init; return Response.json(answer); });
  assert.equal(sent.headers.Authorization, "Bearer k");
  assert.deepEqual(r.results, [{ id: "shiba", p: 0.7 }, { id: "bread", p: 0.3 }]);
});
test("오류 안내", async () => {
  await assert.rejects(judge("k", body, reply({ error: { message: "x" } }, 401)), /키가 맞지/);
  await assert.rejects(judge("k", body, reply({ error: { code: 402 } })), /한도/);
  await assert.rejects(judge("k", body, reply({ ...answer, answers: { fits: { type: "refusal" }, pick: { type: "refusal" } } })), /거절/);
  await assert.rejects(judge("k", body, async () => new Response("<html>", { status: 502 })), /502/);
  await assert.rejects(judge("k", body, async () => { throw TypeError(); }), /연결하지/);
});
