import { allLessons } from "@/lib/agent-text";
export const dynamic = "force-static";
export const GET = () => new Response(allLessons("en"), { headers: { "content-type": "text/plain; charset=utf-8" } });
