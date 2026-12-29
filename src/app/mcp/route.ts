import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import { slugs } from "@/content";
import { locales } from "@/i18n/routing";
import { lessonText, searchLessons } from "@/lib/agent-text";
import { countries, marketSummary } from "@/lib/jobs";

const language = z.enum(locales).default("en").describe("en, zh (Simplified Chinese) or zh-Hant (Traditional Chinese)");
const text = (v: unknown) => ({ content: [{ type: "text" as const, text: typeof v === "string" ? v : JSON.stringify(v, null, 1) }] });
const readOnly = { readOnlyHint: true, openWorldHint: false };
/** Read-only: three tools over the same content the pages show. */
const handler = createMcpHandler((server) => {
  server.registerTool("search_lessons", { title: "Search lessons", description: "Find lessons on a topic in agentic programming. Returns slugs to pass to get_lesson.", inputSchema: z.object({ query: z.string().min(1).max(200), language }), annotations: readOnly }, async ({ query, language }) => text(searchLessons(query, language)));
  server.registerTool("get_lesson", { title: "Read a lesson", description: "Read one full lesson as Markdown, with its example, quiz and sources.", inputSchema: z.object({ slug: z.enum(slugs as [string, ...string[]]), language }), annotations: readOnly }, async ({ slug, language }) => text(lessonText(slug, language) ?? "Not found"));
  server.registerTool("get_market", { title: "Job market data", description: "Share of AI-agent job posts that mention each skill and tool, for one market or all of them.", inputSchema: z.object({ country: z.enum(countries as [string, ...string[]]).optional() }), annotations: readOnly }, async ({ country }) => text(marketSummary(country)));
});
export { handler as GET, handler as POST };
