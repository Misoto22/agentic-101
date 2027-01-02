// Reads the built pages the way a search engine does, and stops the build when one would look wrong in search results.
// The texts come from several places (src/content/search-summaries.ts, lessons, job data), so only the finished page can be checked.
import { readFileSync } from "node:fs";

const pages = [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]), wrong = [], seen = new Map();
const text = (s = "") => s.replace(/&(amp|quot|lt|gt|#x27|#39);/g, (_, e) => ({ amp: "&", quot: '"', lt: "<", gt: ">" })[e] ?? "'");
/** A Chinese character takes the room of two letters. */
const width = (s) => [...s].reduce((n, c) => n + (c > "\u2e80" ? 2 : 1), 0);
for (const url of pages) {
  const path = new URL(url).pathname, html = readFileSync(`out${path}.html`, "utf8"), language = path.split("/")[1];
  const title = text(html.match(/<title>([^<]*)/)?.[1]), about = text(html.match(/<meta name="description" content="([^"]*)"/)?.[1]), canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (canonical !== url) wrong.push(`${path}: its canonical address is ${canonical}`);
  if (!title || width(title) > 70) wrong.push(`${path}: title of ${width(title)}, at most 70: ${title}`);
  if (width(about) < 50 || width(about) > 170) wrong.push(`${path}: description of ${width(about)}, between 50 and 170: ${about}`);
  for (const [kind, value] of [["title", title], ["description", about]]) { const key = `${language} ${kind} ${value}`; if (seen.has(key)) wrong.push(`${path}: same ${kind} as ${seen.get(key)}`); seen.set(key, path); }
}
if (!pages.length) wrong.push("The sitemap is empty.");
if (wrong.length) { console.error(wrong.join("\n")); process.exit(1); }
console.log(pages.length, "pages are ready for search results");
