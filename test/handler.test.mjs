// node --experimental-strip-types --test test/handler.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { handle } from "../supabase/functions/jev-image/handler.ts";

const origin = "https://ksthink.github.io";
const run = async (body, over = {}, from = origin) => {
  const sent = [];
  const res = await handle(new Request("http://x/", { method: "POST", headers: { origin: from }, body: JSON.stringify(body) }), {
    allowedOrigins: [origin], model: "jev-1.16.0", takeQuota: async () => "ok",
    callJev: async (b) => {
      sent.push(b);
      const keys = Object.keys(b.questions.pick.criteria);
      return Response.json({ model: b.model, usage: { input_tokens: 9 }, answers: {
        fits: { type: "noul", noul: 0.9 },
        pick: { type: "choice", choice: keys[0], confidence: 0.8, probabilities: Object.fromEntries(keys.map((k, i) => [k, i ? 0 : 1])) } } });
    }, ...over });
  return { status: res.status, data: await res.json(), sent };
};
const image = "/9j/AAAA";

test("동물 판정", async () => {
  const r = await run({ mode: "animal", image });
  assert.equal(r.status, 200);
  assert.deepEqual(r.data.results[0], { id: "dog", p: 1 });
  assert.equal(r.sent[0].assets[r.sent[0].state.photo].data_base64, image);
});
test("닮은꼴과 직접 만든 후보", async () => {
  assert.equal((await run({ mode: "pair", pair: "shiba-bread", image })).data.results.length, 2);
  assert.equal((await run({ mode: "custom", image, options: [{ name: "책" }, { name: "컵" }] })).data.results[1].id, "컵");
});
test("잘못된 요청은 Jev를 부르지 않는다", async () => {
  for (const b of [{ mode: "animal" }, { mode: "animal", image: "iVBOR" }, { mode: "pair", pair: "toString", image }, { mode: "x", image },
    { mode: "custom", image, options: [{ name: "a" }] }, { mode: "custom", image, options: [{ name: "a" }, { name: "a" }] }, null]) {
    const r = await run(b);
    assert.equal(r.status, 400);
    assert.equal(r.sent.length, 0);
  }
});
test("출처, 횟수 제한, 장애", async () => {
  assert.equal((await run({ mode: "animal", image }, {}, "https://evil.example")).status, 403);
  for (const [q, s] of [[async () => "ip", 429], [async () => "daily", 429], [async () => { throw Error(); }, 503]]) {
    const r = await run({ mode: "animal", image }, { takeQuota: q });
    assert.equal(r.status, s);
    assert.equal(r.sent.length, 0);
  }
  assert.equal((await run({ mode: "animal", image }, { callJev: async () => new Response("no", { status: 401 }) })).status, 502);
});
