import type { MetadataRoute } from "next";
import { interviewSlugs, skillSlugs, slugs } from "@/content";
import { locales } from "@/i18n/routing";
import { datesOf } from "@/lib/dates";
import { countries } from "@/lib/jobs";
import { languageLinks, siteUrl } from "@/lib/site";
export const dynamic = "force-static";

const paths = ["", "/learn", "/paths", "/interview", "/history", "/insights", "/tools", "/reading", "/glossary", "/skills", "/agents", "/about", "/privacy", ...skillSlugs.map((s) => `/skills/${s}`), ...slugs.map((s) => `/learn/${s}`), ...interviewSlugs.map((s) => `/interview/${s}`), ...countries.map((c) => `/insights/${c.toLowerCase()}`)];
/** Every page in every language, each entry naming its translations and, where the content has a date, its last change. */
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((p) => locales.map((l) => ({ url: `${siteUrl}/${l}${p}`, lastModified: datesOf(p)?.modified, alternates: { languages: Object.fromEntries(Object.entries(languageLinks(p, l).languages).map(([k, v]) => [k, siteUrl + v])) } })));
}
