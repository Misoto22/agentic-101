import { createHash } from "node:crypto";

/** What a page says: its title, its description and the text of its article. Code, pictures and the menus around it do not count, because they change with every build or on every page at once. */
export function pageHash(/** @type {string} */ html) {
  const body = (html.match(/<article\b[\s\S]*<\/article>/) ?? html.match(/<main\b[\s\S]*<\/main>/))?.[0] ?? "";
  const text = body.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!text) throw new Error("A page without text.");
  return createHash("sha256").update([html.match(/<title>([^<]*)/)?.[1], html.match(/<meta name="description" content="([^"]*)"/)?.[1], text].join("\n")).digest("hex").slice(0, 16);
}
/** Addresses that are new, or say something else than before. Each list holds the hash of every page by its address. */
export const changedPages = (/** @type {Record<string, string>} */ now, /** @type {Record<string, string>} */ before = {}) => Object.keys(now).filter((url) => now[url] !== before[url]);
