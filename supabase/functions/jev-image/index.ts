import { handle } from "./handler.ts";

const env = (name: string, fallback = "") => Deno.env.get(name) || fallback;
const IP_HOURLY = 20;
const DAILY = 300;

async function hashIp(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  const bytes = new TextEncoder().encode(env("SUPABASE_SERVICE_ROLE_KEY") + ip);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest).slice(0, 16), (b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve((req) =>
  handle(req, {
    allowedOrigins: env("JEV_IMAGE_ORIGINS", "https://blog.metaphr.dev,http://blog.metaphr.dev,https://ksthink.github.io").split(","),
    model: env("JEV_IMAGE_MODEL", "jev-1.16.0"),
    async takeQuota(r) {
      const key = env("SUPABASE_SERVICE_ROLE_KEY");
      const res = await fetch(`${env("SUPABASE_URL")}/rest/v1/rpc/jev_image_take_quota`, {
        method: "POST",
        headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ p_ip_hash: await hashIp(r), p_ip_hourly: IP_HOURLY, p_daily: DAILY }),
      });
      if (!res.ok) throw new Error(`quota ${res.status}`);
      return await res.json();
    },
    callJev: (body) =>
      fetch("https://api.typesafe.ai/v1/systemone", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env("TYPESAFE_API_KEY")}`,
          "Content-Type": "application/json",
          "TypeSafe-Danger-Zone-Images": "true",
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(20_000),
      }),
  })
);
