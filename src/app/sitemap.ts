import type { MetadataRoute } from "next";
import { slugs } from "@/content";
import { locales } from "@/i18n/routing";
import { countries } from "@/lib/jobs";
import { languageLinks, siteUrl } from "@/lib/site";
export const dynamic = "force-static";

const paths = ["", "/learn", "/paths", "/history", "/insights", "/tools", "/reading", "/glossary", "/agents", ...slugs.map((s) => `/learn/${s}`), ...countries.map((c) => `/insights/${c.toLowerCase()}`)];
/** Every page in every language, each entry naming its translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((p) => locales.map((l) => ({ url: `${siteUrl}/${l}${p}`, alternates: { languages: Object.fromEntries(Object.entries(languageLinks(p, l).languages).map(([k, v]) => [k, siteUrl + v])) } })));
}
