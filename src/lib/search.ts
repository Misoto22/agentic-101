export type SearchItem = { kind: "page" | "lesson" | "section" | "term" | "action"; id: string; title: string; /** A second name, such as the English word. */ also?: string; text: string; href: string; icon?: string; was?: string; /** Extra words that find it. */ find?: string; run?: () => void };
const fold = (s: string) => s.toLowerCase().replace(/[\s\-_]+/g, " ").trim();
/** Lower is better; null means no match. Every word typed has to appear somewhere, and names count for more than descriptions. */
export function score(item: SearchItem, query: string): number | null {
  const names = [item.title, item.also ?? ""].map(fold), body = fold(`${item.text} ${item.find ?? ""}`), q = fold(query); let sum = 0;
  if (names.includes(q)) return 0;
  for (const w of q.split(" ")) { const best = Math.min(...names.map((n) => { const at = n.indexOf(w); return at === 0 ? 1 : at > 0 ? (/[a-z0-9]/.test(n[at - 1]) && /[a-z0-9]/.test(w[0]) ? 4 : 2) : 99; })); if (best < 99) sum += best; else if (body.includes(w)) sum += 8; else return null; }
  return sum + { term: 0, lesson: 0.2, page: 0.4, section: 0.9, action: 0.1 }[item.kind];
}
export const search = (items: SearchItem[], query: string, limit = 24) => items.map((item) => ({ item, s: score(item, query) })).filter((x): x is { item: SearchItem; s: number } => x.s !== null).sort((a, b) => a.s - b.s).slice(0, limit).map((x) => x.item);
