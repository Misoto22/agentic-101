/** Must match src/i18n/routing.ts. Kept apart so that it loads without the rest of the site. */
const locales = ["en", "zh", "zh-Hant"] as const;
type Locale = (typeof locales)[number];
export const known = (l?: string | null): l is Locale => (locales as readonly string[]).includes(l ?? "");

/** The language chosen before, or the first one the browser asks for that the site speaks. */
export function preferred(request: Request): Locale {
  const chosen = request.headers.get("cookie")?.match(/(?:^|;\s*)NEXT_LOCALE=([^;]+)/)?.[1];
  if (known(chosen)) return chosen;
  const asked = (request.headers.get("accept-language") ?? "").split(",").map((x) => { const [tag, q] = x.trim().split(";q="); return { tag: tag.toLowerCase(), q: q === undefined ? 1 : Number(q) || 0 }; }).sort((a, b) => b.q - a.q);
  for (const { tag } of asked) {
    if (/^zh-hans\b/.test(tag)) return "zh";
    if (/^zh\b.*(hant|tw|hk|mo)\b/.test(tag)) return "zh-Hant";
    if (/^zh\b/.test(tag)) return "zh";
    if (/^en\b/.test(tag)) return "en";
  }
  return "en";
}
