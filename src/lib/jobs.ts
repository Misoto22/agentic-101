import roles from "@/data/roles.json";
import trends from "@/data/trends.json";

/** [country, day, direction, level, minYears, concepts, stack] */
export type Row = [number, number, number, number, number, number[], number[]];
export const rows = roles.rows as unknown as Row[];
export const countries = roles.countries;
export const conceptIds = roles.concepts.map((c) => c.id);
export const data = { ...roles, trends };
export const rowsOf = (country?: string) => (country ? rows.filter((r) => countries[r[0]] === country) : rows);
/** Days count from `origin`. Some posts were published long before this site began to collect, most of them in mainland China. */
const dayOf = (date: string) => (Date.parse(date) - Date.parse(roles.origin)) / 864e5;
export const olderPosts = (country: string) => rowsOf(country).filter((r) => r[1] < dayOf("2026-10-01")).length;
export const firstPost = (country: string) => new Date(Date.parse(roles.origin) + Math.min(...rowsOf(country).map((r) => r[1])) * 864e5).toISOString().slice(0, 10);
export const pct = (n: number, of: number) => (of ? Math.round((n / of) * 100) : 0);
export const shares = (rs: Row[], field: 5 | 6, size: number) => { const n = new Array<number>(size).fill(0); for (const r of rs) for (const i of r[field]) n[i]++; return n.map((x) => pct(x, rs.length)); };
export const conceptShare = (id: string, country?: string) => { const rs = rowsOf(country), i = conceptIds.indexOf(id); return pct(rs.filter((r) => r[5].includes(i)).length, rs.length); };
/** Lesson that teaches each skill. */
export const lessonFor: Record<string, string> = { "tool-calling": "tool-calling", mcp: "mcp", rag: "rag", evals: "evals", orchestration: "subagents", context: "context-window", prompting: "prompting", guardrails: "permissions", "human-review": "permissions", observability: "observability", "cost-latency": "cost-and-latency", "fine-tuning": "fine-tuning", "ai-coding": "claude-code-dissected", delivery: "long-running" };
export function marketSummary(country?: string) {
  const rs = rowsOf(country), c = shares(rs, 5, roles.concepts.length), s = shares(rs, 6, roles.stack.length);
  const rank = <T,>(xs: T[]) => xs.sort((a, b) => (b as { percent: number }).percent - (a as { percent: number }).percent);
  return { country: country ?? "all", jobs: rs.length, collectedTo: roles.collected, note: "Share of AI job posts that mention each item: engineering, product, test and design posts that mention agents or language models.", skills: rank(roles.concepts.map((x, i) => ({ id: x.id, percent: c[i], alsoWrittenAs: x.aliases.map((a) => a.name) }))), tools: rank(roles.stack.map((x, i) => ({ id: x.id, name: x.label, category: x.category, percent: s[i] })).filter((x) => x.percent > 0)) };
}
