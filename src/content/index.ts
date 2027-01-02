import { division } from "./division";
import reading from "@/data/reading.json";
import { type Localized, localize, type Text } from "@/lib/localize";
import type { Locale } from "@/i18n/routing";
import { course, parts } from "./course";
import { bodies } from "./lessons";
import type { SearchItem } from "@/lib/search";
import { ui } from "@/messages/ui";
import { block } from "./markdown";
import { toolMap } from "./tool-map";
import { glossary } from "./glossary";
import { markLesson } from "@/lib/mark-terms";
import { origins } from "./origins";
import { orbs, recipes } from "./orbs";
import { paths } from "./paths";
import { about, privacy } from "./about";
import { eras, history } from "./history";
import { skills } from "./skills";
import { starts } from "./starts";
import { interview } from "./interview";
import { interviewCases } from "./interview-cases";
import type { LocalLesson } from "./types";
import { attention, run } from "./run";

export const slugs = course.map((l) => l.slug);
/** The outline: part 2, lesson 2.3, and the sections inside that lesson. */
const no = (slug: string) => { const m = course.find((l) => l.slug === slug)!, p = parts.findIndex((x) => x.id === m.part); return `${p}.${course.filter((l) => l.part === m.part).findIndex((l) => l.slug === slug) + 1}`; };
export const getParts = (locale: Locale) => localize(parts, locale).map((p) => ({ ...p, lessons: localize(course.filter((l) => l.part === p.id), locale).map((l) => ({ ...l, n: slugs.indexOf(l.slug) + 1, no: no(l.slug), sections: localize((bodies[l.slug]?.sections ?? []).map((s) => ({ id: s.id, title: s.title })), locale) })) }));
export const getAbout = (locale: Locale) => localize(about, locale);
export const getPrivacy = (locale: Locale) => localize(privacy, locale);
export const getHistory = (locale: Locale) => localize(history, locale);
export type HistoryItem = ReturnType<typeof getHistory>[number];
export const getEras = (locale: Locale) => localize(eras, locale);
export type Era = ReturnType<typeof getEras>[number];
export const getPaths = (locale: Locale) => localize(paths, locale);
export const getOrbs = (locale: Locale) => localize(orbs as readonly (Omit<(typeof orbs)[number], "label"> & { label: Text })[], locale);
export type Orb = ReturnType<typeof getOrbs>[number];
/** What each path is made of, with the names a reader sees. */
export const getRecipes = (locale: Locale) => recipes.map((r) => { const p = localize(paths.find((x) => x.id === r.id)!, locale); return { id: r.id, made: r.made, why: localize(r.why, locale), icon: p.icon, name: p.to }; });
export type Recipe = ReturnType<typeof getRecipes>[number];
export type Origin = Localized<(typeof origins)[number]>;
export type LocalPart = ReturnType<typeof getParts>[number];

/** `hints` marks glossary words for the page; agents get the plain text. */
export function getLesson(slug: string, locale: Locale, hints = false) {
  const n = slugs.indexOf(slug), meta = course[n];
  if (!meta) return null;
  const near = (i: number) => (course[i] ? { slug: course[i].slug, title: localize(course[i].title, locale) } : null);
  return { meta: localize(meta, locale), n: n + 1, no: no(slug), partIndex: parts.findIndex((p) => p.id === meta.part), origin: localize(origins.find((o) => o.lesson === slug) ?? null, locale), body: bodies[slug] ? localize(hints ? markLesson(bodies[slug]) : bodies[slug], locale) : null, prev: near(n - 1), next: near(n + 1), part: localize(parts.find((p) => p.id === meta.part)!, locale) };
}
export const getReading = (locale: Locale, slug?: string) => localize(slug ? reading.filter((r) => r.lessons.includes(slug)) : reading, locale);
export type Reading = ReturnType<typeof getReading>[number];

export const interviewSlugs = interview.map((q) => q.slug);
/** Interview questions, with the names of the lessons and directions they belong to. */
export const getInterview = (locale: Locale) => localize(interview, locale).map((q) => ({ ...q, lessons: localize(course.filter((l) => q.lessons.includes(l.slug)), locale).map((l) => ({ slug: l.slug, title: l.title, icon: l.icon })), roles: localize(paths.filter((p) => q.directions.includes(p.id)), locale).map((p) => ({ id: p.id, name: p.to, icon: p.icon })) }));

export const getInterviewCase = (slug: string, locale: Locale) => localize(interviewCases[slug], locale);

export const skillSlugs = skills.map((s) => s.slug);
/** The skills of our Claude Code plugin, with the lessons behind each. */
export const getSkills = (locale: Locale) => localize(skills, locale).map((s) => ({ ...s, lessons: localize(course.filter((l) => s.lessons.includes(l.slug)), locale).map((l) => ({ slug: l.slug, title: l.title, icon: l.icon })) }));
export type LocalSkill = ReturnType<typeof getSkills>[number];

/** Everything a page needs to build a reader's route: what they know, what they aim for, and every lesson in course order. */
export const getPlan = (locale: Locale) => ({
  now: localize(starts, locale),
  aims: localize(paths, locale).map((p) => ({ id: p.id as string, icon: p.icon, short: p.to, from: p.from, focus: p.focus, code: p.code, learn: p.learn, more: p.more })),
  lessons: localize(course, locale).map((l) => ({ slug: l.slug, no: no(l.slug), title: l.title, minutes: l.minutes })),
});
export type Plan = ReturnType<typeof getPlan>;
const idOf = (en: string) => en.replace(/\(.*?\)/g, "").split(":")[0].trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
/** Every glossary entry, under the part of the course that explains it. `also` is the English word next to a Chinese one; `was` is its everyday origin. */
export function getGlossary(locale: Locale) {
  const defined = new Map(course.flatMap((l) => (bodies[l.slug]?.sections ?? []).flatMap((s) => s.blocks).flatMap((b) => (b.type === "terms" ? b.items : [])).map((x) => [idOf(x.term.en), { term: x.term, text: x.text, slug: l.slug }] as const)).reverse());
  const entries = glossary.map((g) => {
    const d = defined.get(g.id), o = origins.find((x) => idOf(x.word) === g.id), slug = d?.slug ?? o?.lesson, text = d?.text ?? o?.now;
    if (!slug || !text) throw new Error(`glossary: nothing explains "${g.id}"`);
    const en = (d?.term.en ?? o!.word).split(":")[0], name = g.name ?? { en: en[0].toUpperCase() + en.slice(1), zh: d?.term.zh.split("：")[0] ?? g.words.zh[0] }, term = localize(name, locale), l = course.find((x) => x.slug === slug)!;
    return { id: g.id, term, also: locale === "en" || term.toLowerCase().includes(en.toLowerCase()) ? "" : en, text: localize(text, locale), was: o ? localize(o.was, locale) : "", part: l.part, lesson: { slug, no: no(slug), title: localize(l.title, locale) } };
  });
  return localize(parts, locale).map((p) => ({ id: p.id, icon: p.icon, title: p.title, terms: entries.filter((e) => e.part === p.id) })).filter((g) => g.terms.length);
}
/** The words of one section, without marks or code, so that a search reaches what a lesson says and not only what it is called. */
const plain = (blocks: LocalLesson["sections"][number]["blocks"]) => blocks.filter((b) => b.type !== "code").map(block).join(" ").replace(/```[\s\S]*?```/g, " ").replace(/\]\([^)]*\)/g, " ").replace(/[*`#>|[\]]|---/g, "").replace(/\s+/g, " ").trim();
/** Everything Command K can find: pages, lessons with their text and tools, and the glossary. */
export function getSearch(locale: Locale): SearchItem[] {
  const words = (slug: string) => { const b = bodies[slug]; return b ? localize({ essence: b.essence, tools: b.tools, sections: b.sections }, locale) : null; };
  const pages = (["learn", "glossary", "paths", "interview", "insights", "history", "tools", "reading", "skills", "agents"] as const).map((k) => ({ kind: "page" as const, id: k, title: localize(k === "learn" ? ui.nav.wholeMap : ui.nav[k], locale), text: localize(k === "learn" ? ui.nav.about.learn : ui.nav.about[k], locale), href: `/${k}`, ...(k === "tools" ? { find: toolMap.flatMap((x) => x.tools).map((x) => x.name).join(" ") } : k === "skills" ? { find: getSkills(locale).map((x) => `${x.slug} ${x.title} ${x.text}`).join(" ") } : {}) }));
  const lessons = getParts(locale).flatMap((p) => p.lessons.flatMap((l) => { const w = words(l.slug); return [{ kind: "lesson" as const, id: l.slug, title: `${l.no} ${l.title}`, text: l.question, href: `/learn/${l.slug}`, icon: l.icon, find: w ? `${w.essence} ${w.tools.map((x) => x.name).join(" ")}` : "" }, ...l.sections.map((s) => ({ kind: "section" as const, id: `${l.slug}-${s.id}`, title: s.title, text: `${l.no} ${l.title}`, href: `/learn/${l.slug}#${s.id}`, find: plain(w?.sections.find((x) => x.id === s.id)?.blocks ?? []) }))]; }));
  const questions = getInterview(locale).map((q) => ({ kind: "question" as const, id: q.slug, title: q.title, text: q.ask, href: `/interview/${q.slug}`, find: q.strong.join(" ") }));
  return [...pages, ...lessons, ...questions, ...getGlossary(locale).flatMap((g) => g.terms).map((x) => ({ kind: "term" as const, id: x.id, title: x.term, ...(x.also ? { also: x.also } : {}), text: x.text, href: `/glossary#${x.id}`, ...(x.was ? { was: x.was } : {}) }))];
}
export type GlossaryEntry = GlossaryGroup["terms"][number];
export type GlossaryGroup = ReturnType<typeof getGlossary>[number];
export const getDivision = (locale: Locale) => localize(division, locale);
export type Division = ReturnType<typeof getDivision>[number];
export const getRun = (locale: Locale) => localize(run, locale);
export type RunStep = ReturnType<typeof getRun>[number];
export function getAttention(locale: Locale) { const k = locale === "en" ? "en" : "zh"; return { words: attention.words[k].map((w) => localize({ en: w, zh: w }, locale)), start: attention.start[k], look: attention.look[k] }; }
