import { isUnsafe } from "./safety";
const AASA = { applinks: { details: [{ appIDs: ["ABCDE12345.example.tidewatch"], components: [{ "/": "/s/*" }] }] } };
export default {
  async fetch(request: Request, env: { DB: D1Database }) {
    const { pathname } = new URL(request.url);
    if (pathname === "/.well-known/apple-app-site-association") return Response.json(AASA);
    if (pathname === "/v1/tides") {
      console.log("tides", request.url);
      return Response.json(await env.DB.prepare("SELECT * FROM tides").all());
    }
    if (pathname === "/v1/unsafe") return Response.json({ unsafe: isUnsafe(2.2, 10) });
    if (pathname === "/v1/account" && request.method === "DELETE") return new Response("Not implemented", { status: 501 });
    return new Response("Not found", { status: 404 });
  },
};
