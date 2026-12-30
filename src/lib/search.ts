export type SearchItem = { kind: "page" | "lesson" | "section" | "question" | "term" | "action"; id: string; title: string; /** A second name, such as the English word. */ also?: string; text: string; href: string; icon?: string; was?: string; /** Extra words that find it. */ find?: string; run?: () => void };
const fold = (s: string) => s.toLowerCase().replace(/[\s\-_]+/g, " ").trim();
/** Lower is better; null means no match. Every word typed has to appear somewhere, and names count for more than descriptions. */
export function score(item: SearchItem, query: string): number | null {
  const names = [item.title, item.also ?? ""].map(fold), body = fold(item.text), more = fold(item.find ?? ""), q = fold(query); let sum = 0;
  if (names.includes(q)) return 0;
  for (const w of q.split(" ")) { const best = Math.min(...names.map((n) => { const at = n.indexOf(w); return at === 0 ? 1 : at > 0 ? (/[a-z0-9]/.test(n[at - 1]) && /[a-z0-9]/.test(w[0]) ? 4 : 2) : 99; })); if (best < 99) sum += best; else if (body.includes(w)) sum += 8; else if (more.includes(w)) sum += 12; else return null; }
  return sum + { term: 0, lesson: 0.2, page: 0.4, section: 0.9, question: 0.6, action: 0.1 }[item.kind];
}
export const search = (items: SearchItem[], query: string, limit = 24) => items.map((item) => ({ item, s: score(item, query) })).filter((x): x is { item: SearchItem; s: number } => x.s !== null).sort((a, b) => a.s - b.s).slice(0, limit).map((x) => x.item);

/** A sentence cut into what can be looked up: Latin words, and each pair of neighbouring Chinese characters, because Chinese has no spaces. */
export const pieces = (s: string) => [...new Set((fold(s).match(/[a-z0-9.+#]+|[\u3400-\u9fff]+/g) ?? []).flatMap((w) => (/[\u3400-\u9fff]/.test(w) && w.length > 2 ? Array.from({ length: w.length - 1 }, (_, i) => w.slice(i, i + 2)) : [w.replace(/\.+$/, "")])).filter(Boolean))];
/** For whole questions, where not every word has to match (BM25). Rare pieces count for more than common ones, a long text gains little from repeating a word, and a match in a name counts as three. Returns positions, best first. */
export function rank(docs: { name: string; body: string }[], query: string, least = 0.4): number[] {
  const all = docs.map((d) => ({ name: fold(d.name), body: fold(d.body) })), mean = all.reduce((n, d) => n + d.body.length, 0) / all.length || 1;
  const times = (text: string, w: string) => (/^[a-z0-9]/.test(w) ? (text.match(new RegExp(`(?<![a-z0-9])${w.replace(/[.+#]/g, "\\$&")}`, "g"))?.length ?? 0) : text.split(w).length - 1);
  const words = pieces(query).map((w) => {
    const hits = all.map((d) => times(d.name, w) * 3 + times(d.body, w)), n = hits.filter(Boolean).length;
    // A Chinese pair found nowhere is usually the end of one word and the start of the next.
    return { hits, weight: !n && !/^[a-z0-9]/.test(w) ? 0 : Math.log((docs.length + 1) / (n + 0.5)) };
  });
  const total = words.reduce((n, w) => n + w.weight, 0);
  return all.map((d, i) => ({ i, found: words.reduce((n, w) => n + (w.hits[i] ? w.weight : 0), 0), s: words.reduce((n, w) => n + (w.weight * w.hits[i] * 2.2) / (w.hits[i] + 0.3 + (0.9 * d.body.length) / mean), 0) })).filter((x) => x.found > 0 && x.found >= total * least).sort((a, b) => b.s - a.s).map((x) => x.i);
}
/** Exact matches first; when there are none, the closest ones to a question. */
export function find(items: SearchItem[], query: string): SearchItem[] {
  const exact = search(items, query); if (exact.some((x) => x.kind !== "action")) return exact;
  const pool = items.filter((x) => x.kind !== "action"); return [...exact, ...rank(pool.map((x) => ({ name: `${x.title} ${x.also ?? ""} ${x.kind === "lesson" ? x.text : ""}`, body: `${x.text} ${x.find ?? ""}` })), query).slice(0, 8).map((i) => pool[i])];
}
