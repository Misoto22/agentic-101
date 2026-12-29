import { glossary } from "../content/glossary.ts";
import type { LessonBody } from "../content/types.ts";
type Lang = "en" | "zh";
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Longest spelling first, so "context window" wins over "context". Latin words must stand alone; English ones may take a plural s. */
const words = (lang: Lang) => {
  const all = glossary.flatMap((g) => g.words[lang].map((w) => ({ w, id: g.id, once: g.once ?? false }))).sort((a, b) => b.w.length - a.w.length);
  const latin = (w: string) => /^[\x20-\x7e]+$/.test(w);
  return { ids: new Map(all.map((x) => [x.w.toLowerCase(), x])), find: new RegExp(all.map(({ w }) => (latin(w) ? `(?<![\\w./-])${escape(w)}${lang === "en" ? "s?" : ""}(?![\\w/-]|\\.\\w)` : escape(w))).join("|"), "gi") };
};
const table = { en: words("en"), zh: words("zh") };
/** Code, links and bold text stay as they are. */
const fixed = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

/** Wraps the first mention of each glossary term as [[id|word]]. `seen` remembers what the reader has met already. */
export function markText(text: string, lang: Lang, seen: Set<string>, common: Set<string>) {
  const { ids, find } = table[lang];
  return text.split(fixed).map((part, i) => (i % 2 ? part : part.replace(find, (hit) => { const k = hit.toLowerCase(), x = ids.get(k) ?? ids.get(k.replace(/s$/, "")); if (!x || seen.has(x.id) || common.has(x.id)) return hit; (x.once ? common : seen).add(x.id); return `[[${x.id}|${hit}]]`; }))).join("");
}
/** Marks the running text of a lesson: once per section, and very common words once per lesson. */
export function markLesson(body: LessonBody): LessonBody {
  const common = { en: new Set<string>(), zh: new Set<string>() };
  return { ...body, sections: body.sections.map((s) => {
    const seen = { en: new Set<string>(), zh: new Set<string>() };
    // A term that this section defines in a list of its own needs no hint next to it.
    for (const b of s.blocks) if (b.type === "terms") for (const x of b.items) for (const l of ["en", "zh"] as const) { const id = table[l].ids.get(x.term[l].split(/[（(：:]/)[0].trim().toLowerCase())?.id; if (id) seen[l].add(id); }
    const mark = <T extends { en: string; zh: string }>(t: T) => ({ en: markText(t.en, "en", seen.en, common.en), zh: markText(t.zh, "zh", seen.zh, common.zh) });
    return { ...s, blocks: s.blocks.map((b) => (b.type === "p" || b.type === "note" ? { ...b, text: mark(b.text) } : b.type === "list" ? { ...b, items: b.items.map(mark) } : b)) };
  }) };
}
