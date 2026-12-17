export type Deps = {
  allowedOrigins: string[];
  takeQuota: (req: Request) => Promise<string>;
  callJev: (key: string, body: string) => Promise<Response>;
};
const MAX_BODY = 2_100_000;

// 방문자의 Jev 키를 전달만 한다. 키와 사진은 저장하거나 로그에 남기지 않는다.
export async function handle(req: Request, deps: Deps): Promise<Response> {
  const origin = req.headers.get("origin") ?? "";
  const allowed = deps.allowedOrigins.includes(origin);
  const headers: Record<string, string> = { "Content-Type": "application/json", "Cache-Control": "no-store", Vary: "Origin" };
  if (allowed) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Headers"] = "content-type, x-jev-key";
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
  }
  const fail = (status: number, relay: string) => new Response(JSON.stringify({ relay }), { status, headers });

  if (!allowed) return fail(403, "허용되지 않은 사이트에서 온 요청입니다.");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return fail(405, "POST 요청만 받습니다.");
  const key = req.headers.get("x-jev-key") ?? "";
  if (!/^[\x21-\x7e]{10,300}$/.test(key)) return fail(400, "Jev API 키를 넣어 주세요.");
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return fail(413, "사진 용량이 너무 큽니다.");
  const body = await req.text();
  if (body.length > MAX_BODY) return fail(413, "사진 용량이 너무 큽니다.");

  try {
    const quota = await deps.takeQuota(req);
    if (quota === "ip") return fail(429, "한 시간에 판정할 수 있는 횟수를 다 썼습니다. 다음 정각 이후에 다시 시도해 주세요.");
    if (quota !== "ok") return fail(429, "오늘 판정 횟수를 모두 썼습니다. 내일 다시 시도해 주세요.");
  } catch {
    return fail(503, "사용량을 확인하지 못해 판정을 멈췄습니다. 잠시 뒤 다시 시도해 주세요.");
  }
  try {
    const res = await deps.callJev(key, body);
    return new Response(await res.text(), { status: res.status, headers });
  } catch {
    return fail(502, "Jev에 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요.");
  }
}
