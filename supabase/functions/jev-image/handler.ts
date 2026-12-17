export type Option = { id: string; desc: string };
export type Deps = {
  allowedOrigins: string[];
  takeQuota: (req: Request) => Promise<"ok" | "ip" | "daily">;
  callJev: (body: unknown) => Promise<Response>;
  model: string;
};

const MAX_BASE64 = 2_000_000; // 약 1.5MB. 화면에서 긴 변 1,024px로 줄여 보낸다.

const ANIMALS: Option[] = [
  { id: "dog", desc: "Domestic dog of any breed" },
  { id: "cat", desc: "Domestic cat of any breed" },
  { id: "rabbit", desc: "Rabbit or hare" },
  { id: "bird", desc: "Any bird" },
  { id: "hamster", desc: "Hamster" },
  { id: "other", desc: "Any animal not covered by the other options" },
];
const PAIRS: Record<string, Option[]> = {
  "chihuahua-muffin": [
    { id: "chihuahua", desc: "A chihuahua, a real live dog" },
    { id: "muffin", desc: "A muffin, baked food" },
  ],
  "poodle-chicken": [
    { id: "poodle", desc: "A poodle or similar curly-haired dog" },
    { id: "chicken", desc: "Fried chicken, cooked food" },
  ],
  "shiba-bread": [
    { id: "shiba", desc: "A Shiba Inu, a real live dog" },
    { id: "bread", desc: "Bread, baked food" },
  ],
};

class BadRequest extends Error {}

function customOptions(raw: unknown): Option[] {
  if (!Array.isArray(raw) || raw.length < 2 || raw.length > 8) {
    throw new BadRequest("후보는 2개에서 8개까지 넣을 수 있습니다.");
  }
  const options = raw.map((o) => ({
    id: String(o?.name ?? "").trim().slice(0, 30),
    desc: String(o?.desc ?? "").trim().slice(0, 120),
  }));
  if (options.some((o) => !o.id)) throw new BadRequest("이름이 빈 후보가 있습니다.");
  if (new Set(options.map((o) => o.id)).size !== options.length) {
    throw new BadRequest("이름이 같은 후보가 있습니다.");
  }
  return options.map((o) => ({ id: o.id, desc: o.desc || o.id }));
}

export function buildRequest(input: any, model: string) {
  const image = input?.image;
  if (typeof image !== "string" || !image.startsWith("/9j/") || !/^[A-Za-z0-9+/]+=*$/.test(image)) {
    throw new BadRequest("사진을 읽을 수 없습니다. 다른 사진을 골라 주세요.");
  }
  if (image.length > MAX_BASE64) throw new BadRequest("사진 용량이 너무 큽니다.");

  let options: Option[];
  let gate: string;
  let ask: string;
  if (input.mode === "animal") {
    options = ANIMALS;
    gate = "Is there an animal in `photo`?";
    ask = "Which animal is the main subject of `photo`?";
  } else if (input.mode === "pair" && Object.hasOwn(PAIRS, input.pair)) {
    options = PAIRS[input.pair];
    gate = `Does \`photo\` show at least one of these: ${options.map((o) => o.desc).join("; ")}?`;
    ask = "What is the main subject of `photo`?";
  } else if (input.mode === "custom") {
    options = customOptions(input.options);
    gate = "Does at least one of the listed options describe `photo`? Options: " +
      JSON.stringify(options.map((o) => ({ name: o.id, description: o.desc })));
    ask = "Which option best describes `photo`?";
  } else {
    throw new BadRequest("알 수 없는 분류입니다.");
  }

  return {
    ids: options.map((o) => o.id),
    body: {
      model,
      state: { photo: "upload-photo-1" },
      assets: { "upload-photo-1": { type: "image", format: "jpg", data_base64: image } },
      questions: {
        fits: { type: "noul", instructions: gate },
        pick: {
          type: "choice",
          instructions: ask,
          criteria: Object.fromEntries(options.map((o) => [o.id, o.desc])),
        },
      },
    },
  };
}

export async function handle(req: Request, deps: Deps): Promise<Response> {
  const origin = req.headers.get("origin") ?? "";
  const allowed = deps.allowedOrigins.includes(origin);
  const headers: Record<string, string> = { "Content-Type": "application/json", Vary: "Origin" };
  if (allowed) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Headers"] = "content-type";
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
  }
  const reply = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers });

  if (!allowed) return reply(403, { error: "허용되지 않은 사이트에서 온 요청입니다." });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return reply(405, { error: "POST 요청만 받습니다." });
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BASE64 + 20_000) {
    return reply(413, { error: "사진 용량이 너무 큽니다." });
  }

  let built;
  try {
    built = buildRequest(await req.json(), deps.model);
  } catch (e) {
    return reply(400, { error: e instanceof BadRequest ? e.message : "요청 형식이 올바르지 않습니다." });
  }

  try {
    const quota = await deps.takeQuota(req);
    if (quota === "ip") return reply(429, { error: "한 시간에 판정할 수 있는 횟수를 다 썼습니다. 다음 정각 이후에 다시 시도해 주세요." });
    if (quota === "daily") return reply(429, { error: "오늘 준비한 판정 횟수를 모두 썼습니다. 내일 다시 시도해 주세요." });
  } catch (e) {
    console.error("quota", e);
    return reply(503, { error: "사용량을 확인하지 못해 판정을 멈췄습니다. 잠시 뒤 다시 시도해 주세요." });
  }

  try {
    const started = performance.now();
    const res = await deps.callJev(built.body);
    const ms = Math.round(performance.now() - started);
    if (!res.ok) {
      console.error("jev", res.status, (await res.text()).slice(0, 500));
      return reply(502, { error: `Jev가 요청을 처리하지 못했습니다. (${res.status})` });
    }
    const data = await res.json();
    const { fits, pick } = data.answers;
    return reply(200, {
      model: data.model,
      fits: fits.noul,
      confidence: pick.confidence,
      results: built.ids.map((id) => ({ id, p: pick.probabilities[id] ?? 0 })),
      inputTokens: data.usage?.input_tokens ?? null,
      ms,
    });
  } catch (e) {
    console.error("jev", e);
    return reply(502, { error: "Jev에 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요." });
  }
}
