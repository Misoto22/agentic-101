import { slugs } from "@/content";
import { locales } from "@/i18n/routing";
import { countries } from "@/lib/jobs";
import { siteUrl } from "@/lib/site";
export default function sitemap() { return ["", "/learn", "/paths", "/history", "/insights", "/tools", "/reading", "/glossary", "/play", "/agents", ...slugs.map((s) => `/learn/${s}`), ...countries.map((c) => `/insights/${c.toLowerCase()}`)].flatMap((p) => locales.map((l) => ({ url: `${siteUrl}/${l}${p}` }))); }
