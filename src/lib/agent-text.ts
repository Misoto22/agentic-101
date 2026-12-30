import { hasLocale } from "next-intl";
import { getInterview, getLesson, getParts, getPlan, slugs } from "@/content";
import { lessonMarkdown } from "@/content/markdown";
import { type Locale, routing } from "@/i18n/routing";
import { rank } from "./search";
import { siteUrl } from "./site";
export const asLocale = (l?: string | null): Locale => (hasLocale(routing.locales, l) ? l : "en");
export function lessonText(slug: string, locale: Locale) { const l = getLesson(slug, locale); return l && lessonMarkdown(l); }
const plan = getPlan("en"), name = (slug: string) => plan.lessons.find((l) => l.slug === slug)!.title;
export const llmsIndex = () => `# Agentic 101\n\n> A visual course on how AI agents work: model, harness, tools, memory, evals. Also data on what AI jobs ask for in Australia, mainland China and Hong Kong.\n\nAn agent is a model plus a harness. Lessons go from principles to tools. Replace /en/ with /zh/ (Simplified Chinese) or /zh-Hant/ (Traditional Chinese).\n\n${getParts("en").map((p) => `## ${p.title}\n\n${p.lessons.map((l) => `- [${l.title}](${siteUrl}/en/learn/${l.slug}.md): ${l.question}`).join("\n")}`).join("\n\n")}\n\n## Where to begin\n\nTwo questions decide it. First, what the reader knows now:\n\n${plan.now.map((x) => `- ${x.who}: ${x.advice} Basics to add: ${x.basics.map(name).join(", ") || "none"}.`).join("\n")}\n\nSecond, what they want to become. Add the basics above to this list:\n\n${plan.aims.map((x) => `- ${x.short}: ${x.focus} Lessons: ${x.learn.map(name).join(", ")}. Later: ${x.more.map(name).join(", ")}.`).join("\n")}\n\n## Other pages\n\n- [Paths by background](${siteUrl}/en/paths)\n- [History, from the Transformer paper to agents](${siteUrl}/en/history)\n- [Interview questions on building agents, with answers](${siteUrl}/en/interview): ${getInterview("en").map((q) => `[${q.title}](${siteUrl}/en/interview/${q.slug})`).join(", ")}\n- [Job market data](${siteUrl}/en/insights)\n- [Which tool sits in which layer](${siteUrl}/en/tools)\n\n## Data and tools\n\n- [All lessons in one file](${siteUrl}/llms-full.txt)\n- [Skill and tool shares by market](${siteUrl}/api/market/au.json): also cn.json, hk.json and all.json\n- [Model benchmarks and where to read their scores](${siteUrl}/api/benchmarks.json)\n- MCP server (Streamable HTTP): ${siteUrl}/mcp\n`;
export const allLessons = (locale: Locale) => slugs.map((s) => lessonText(s, locale)).join("\n---\n\n");
export function searchLessons(query: string, locale: Locale) {
  const all = slugs.map((slug) => { const l = getLesson(slug, locale)!; return { slug, title: l.meta.title, question: l.meta.question, url: `${siteUrl}/${locale}/learn/${slug}`, body: lessonMarkdown(l) }; });
  return rank(all.map((l) => ({ name: `${l.slug} ${l.title} ${l.question}`, body: l.body })), query, 0).slice(0, 6).map((i) => { const { body: _, ...lesson } = all[i]; return lesson; });
}
