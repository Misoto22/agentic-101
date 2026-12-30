/** Addresses in a sitemap that are new, or have another date than in the sitemap before it. */
export function changedPages(/** @type {string} */ now, /** @type {string} */ before = "") {
  const read = (/** @type {string} */ xml) => new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => /** @type {[string, string]} */ ([u.match(/<loc>([^<]+)</)?.[1] ?? "", u.match(/<lastmod>([^<]+)</)?.[1] ?? ""])));
  const old = read(before);
  return [...read(now)].filter(([url, date]) => old.get(url) !== date).map(([url]) => url);
}
