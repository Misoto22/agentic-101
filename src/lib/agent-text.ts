import { hasLocale } from "next-intl";
import { getLesson, getParts, getStarts, slugs } from "@/content";
import { lessonMarkdown } from "@/content/markdown";
import { type Locale, routing } from "@/i18n/routing";
import { siteUrl } from "./site";
export const asLocale = (l?: string | null): Locale => (hasLocale(routing.locales, l) ? l : "en");
export function lessonText(slug: string, locale: Locale) { const l = getLesson(slug, locale); return l && lessonMarkdown(l); }
export const llmsIndex = () => `# Agentic Atlas\n\n> A visual course on how AI agents work: model, harness, tools, memory, evals. Also data on what agent jobs ask for in Australia, mainland China and Hong Kong.\n\nAn agent is a model plus a harness. Lessons go from principles to tools. Replace /en/ with /zh/ (Simplified Chinese) or /zh-Hant/ (Traditional Chinese).\n\n${getParts("en").map((p) => `## ${p.title}\n\n${p.lessons.map((l) => `- [${l.title}](${siteUrl}/en/learn/${l.slug}.md): ${l.question}`).join("\n")}`).join("\n\n")}\n\n## Where to begin\n\n${getStarts("en").map((x) => `- ${x.who}: ${x.advice} Order: ${x.lessons.map((l) => l.title).join(", ")}.`).join("\n")}\n\n## Other pages\n\n- [Paths by background](${siteUrl}/en/paths)\n- [History, from the Transformer paper to agents](${siteUrl}/en/history)\n- [Job market data](${siteUrl}/en/insights)\n- [Which tool sits in which layer](${siteUrl}/en/tools)\n\n## Data and tools\n\n- [All lessons in one file](${siteUrl}/llms-full.txt)\n- [Skill and tool shares by market](${siteUrl}/api/market?country=AU): country is AU, CN or HK; leave it out for all\n- [Model benchmark scores with sources](${siteUrl}/api/benchmarks)\n- MCP server (Streamable HTTP): ${siteUrl}/mcp\n`;
export const allLessons = (locale: Locale) => slugs.map((s) => lessonText(s, locale)).join("\n---\n\n");
export function searchLessons(query: string, locale: Locale) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return slugs.map((slug) => { const l = getLesson(slug, locale)!, head = `${slug} ${l.meta.title} ${l.meta.question}`.toLowerCase(), text = lessonMarkdown(l).toLowerCase(); return { slug, title: l.meta.title, question: l.meta.question, url: `${siteUrl}/${locale}/learn/${slug}`, score: words.reduce((n, w) => n + (head.includes(w) ? 10 : 0) + Math.min(5, text.split(w).length - 1), 0) }; }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 6).map(({ score: _, ...x }) => x);
}
