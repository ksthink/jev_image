// node --experimental-strip-types --test test/jev.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../jev.js", import.meta.url));
import { handle } from "../supabase/functions/jev-image/handler.ts";
const KEY = "test-key-0000";
const { PRESETS, PLANTS, buildRequest, buildPlantRequest, buildCauseRequest, judge, rank } = await import("data:text/javascript;base64," + src.toString("base64"));

const body = buildRequest("shiba-bread", PRESETS["shiba-bread"], "/9j/AAAA");
const answer = { model: "m", usage: { input_tokens: 9, cost: 0.00001 }, answers: {
  fits: { type: "noul", noul: 0.9 }, pick: { type: "choice", choice: "shiba", probabilities: { shiba: 0.7, bread: 0.3 } } } };
const reply = (data, status = 200) => async () => Response.json(data, { status });

test("요청과 응답", async () => {
  assert.ok(body.assets[body.state.photo].data_base64);
  let sent;
  const r = await judge(KEY, body, async (url, init) => { sent = init; return Response.json(answer); });
  assert.equal(sent.headers["x-jev-key"], KEY);
  assert.deepEqual(rank(r.answers.pick, PRESETS["shiba-bread"]).map((x) => [x.name, x.p]), [["시바견", 0.7], ["식빵", 0.3]]);
});
test("오류 안내", async () => {
  await assert.rejects(judge(KEY, body, reply({ error: { message: "x" } }, 401)), /키가 맞지/);
  await assert.rejects(judge(KEY, body, reply({}, 402)), /한도/);
  await assert.rejects(judge(KEY, body, reply({ ...answer, answers: { fits: { type: "refusal" }, pick: { type: "refusal" } } })), /거절/);
  await assert.rejects(judge(KEY, body, async () => new Response("<html>", { status: 502 })), /502/);
  await assert.rejects(judge(KEY, body, async () => { throw TypeError(); }), /연결하지/);
});
test("중계 함수", async () => {
  const origin = "https://blog.metaphr.dev";
  const send = async (over = {}, quota = async () => "ok") => {
    const calls = [];
    const req = new Request("http://x/", { method: "POST", body: "{}", ...over, headers: { origin, "x-jev-key": KEY, ...over.headers } });
    const res = await handle(req, { allowedOrigins: [origin], takeQuota: quota, callJev: async (k, b) => { calls.push([k, b]); return Response.json({ detail: "no" }, { status: 403 }); } });
    return { res, calls };
  };
  const ok = await send();
  assert.equal(ok.res.status, 403);
  assert.deepEqual(await ok.res.json(), { detail: "no" });
  assert.deepEqual(ok.calls, [[KEY, "{}"]]);
  for (const [over, quota, status] of [
    [{ headers: { origin: "https://evil.example" } }, undefined, 403],
    [{ headers: { "x-jev-key": "" } }, undefined, 400],
    [{ body: "a".repeat(2_200_000) }, undefined, 413],
    [{}, async () => "ip", 429], [{}, async () => "daily", 429], [{}, async () => { throw Error(); }, 503],
  ]) {
    const r = await send(over, quota);
    assert.equal(r.res.status, status);
    assert.equal(r.calls.length, 0);
  }
});
for (const kind of Object.keys(PLANTS)) test(`${kind} 세 단계 요청`, () => {
  const plant = PLANTS[kind];
  const photos = { main: "/9j/A", detail: "/9j/B", whole: "/9j/C" };
  for (const set of [photos, { main: "/9j/A" }]) {
    for (const req of [buildPlantRequest(kind, set), buildCauseRequest(kind, set, "rose"), buildCauseRequest(kind, set, null)]) {
      const refs = Object.keys(req.assets);
      assert.equal(refs.length, Object.keys(set).length);
      for (const ref of refs) assert.equal(JSON.stringify(req).split(`"${ref}"`).length - 1, 2); // assets 키와 state에 한 번씩
    }
  }
  assert.deepEqual(Object.keys(buildPlantRequest(kind, photos).questions), ["fits", "pick", "health"]);
  assert.ok(plant.fits.includes("`" + plant.parts.main[0] + "`"));
  for (const list of [plant.options, plant.health, plant.causes]) {
    assert.ok(list.length <= 255 && new Set(list.map(([id]) => id)).size === list.length);
  }
  for (const id of ["problem", "unclear"]) assert.ok(plant.health.some((x) => x[0] === id));
  assert.ok(plant.causes.every((c) => c.length === 4) && plant.causes.at(-1)[0] === "unclear");
});
test("화면에 보이는 이름이 겹치지 않는다", () => {
  for (const { options } of Object.values(PLANTS)) assert.equal(new Set(options.map(([, name]) => name)).size, options.length);
  assert.ok(PLANTS.foliage.options.some(([, name]) => name === "황칠나무"));
});
