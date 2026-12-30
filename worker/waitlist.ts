import { known, preferred } from "./language.ts";

type Statement = { bind: (...values: unknown[]) => { run: () => Promise<unknown> } };
export type WaitlistEnv = { DB: { prepare: (sql: string) => Statement }; WAITLIST_LIMIT: { limit: (o: { key: string }) => Promise<{ success: boolean }> } };
const answer = (status: number) => new Response(null, { status, headers: { "cache-control": "no-store" } });

/**
 * Adds an address to the waiting list (POST) or takes it off (DELETE). The body is JSON: {"email", "locale"}.
 * The answer is the same whether or not the address was already there, so nobody can use it to look somebody up.
 */
export async function waitlist(request: Request, env: WaitlistEnv): Promise<Response> {
  if (request.method !== "POST" && request.method !== "DELETE") return new Response("Method not allowed", { status: 405, headers: { allow: "POST, DELETE" } });
  // Only the site's own pages may send this. JSON also keeps plain forms on other sites out.
  if (request.headers.get("origin") !== new URL(request.url).origin || !request.headers.get("content-type")?.startsWith("application/json")) return answer(403);
  if (!(await env.WAITLIST_LIMIT.limit({ key: request.headers.get("cf-connecting-ip") ?? "" })).success) return answer(429);
  if (Number(request.headers.get("content-length") ?? Infinity) > 1024) return answer(400);
  const body = (await request.json().catch(() => null)) as { email?: unknown; locale?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return answer(400);
  if (request.method === "DELETE") await env.DB.prepare("DELETE FROM waitlist WHERE email = ?").bind(email).run();
  else await env.DB.prepare("INSERT INTO waitlist (email, locale, country) VALUES (?, ?, ?) ON CONFLICT (email) DO NOTHING").bind(email, typeof body?.locale === "string" && known(body.locale) ? body.locale : preferred(request), request.headers.get("cf-ipcountry")).run();
  return answer(204);
}
