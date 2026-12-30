import { known, preferred } from "./language";
import { waitlist, type WaitlistEnv } from "./waitlist";

/** The built site. Cloudflare serves its files on its own; this Worker only sees requests that match none of them. */
type Env = { ASSETS: { fetch: (request: Request | URL | string) => Promise<Response> } } & WaitlistEnv;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url), first = url.pathname.split("/")[1];
    // Loaded only when asked for: it carries the text of every lesson.
    if (url.pathname === "/mcp") return (await import("./mcp")).mcp(request);
    if (url.pathname === "/api/waitlist") return waitlist(request, env);
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: { allow: "GET, HEAD" } });
    const locale = known(first) ? first : preferred(request);
    if (!known(first)) {
      // An address without a language, such as / or /learn/mcp, leads to the same page in the reader's language.
      const page = new URL(`/${locale}${url.pathname === "/" ? "" : url.pathname}`, url);
      if ((await env.ASSETS.fetch(page)).ok) return new Response(null, { status: 302, headers: { location: page.pathname + url.search, vary: "accept-language, cookie", "cache-control": "private, no-store" } });
    }
    const missing = await env.ASSETS.fetch(new URL(`/${locale}/404`, url));
    return new Response(request.method === "HEAD" ? null : missing.body, { status: 404, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
  },
};
