import { llmsIndex } from "@/lib/agent-text";
export const dynamic = "force-static";
export const GET = () => new Response(llmsIndex(), { headers: { "content-type": "text/plain; charset=utf-8" } });
