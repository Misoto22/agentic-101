import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { slugs } from "@/content";
import { glossary } from "@/content/glossary";
import { searchSummaries } from "@/content/search-summaries";
import { searchTitles } from "@/content/search-titles";
import type { Text } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { datesOf } from "./dates";
import { data } from "./jobs";
import { localize } from "./localize";
import { menu } from "./menu";
import { author, languageLinks, siteUrl } from "./site";

/** Language tags: what a page declares, and what share cards expect. */
export const languageTag: Record<Locale, string> = { en: "en", zh: "zh-Hans", "zh-Hant": "zh-Hant" };
const cardLocale: Record<Locale, string> = { en: "en_US", zh: "zh_CN", "zh-Hant": "zh_HK" };
export const pageUrl = (locale: Locale, path = "") => `${siteUrl}/${locale}${path}`;
/** Every page has its own share card in every language, drawn by scripts/cards.mjs. */
export const cardOf = (locale: string, path: string) => `/og/${locale}/${path.slice(1).replaceAll("/", "-") || "home"}.jpg`;

const fill = (text: Text | undefined, locale: Locale) => text && localize(text, locale).replace("{lessons}", `${slugs.length}`).replace("{terms}", `${glossary.length}`).replace("{year}", data.collected.slice(0, 4));
/** The title of a page in search results, without the site's name. */
export const searchTitle = (locale: Locale, path: string) => fill(searchTitles[path], locale);

/** Everything a search engine or a share card needs to know about one page. A page of the menu is called what the menu calls it. `summary` replaces the description in search results only. */
export async function pageMeta(locale: Locale, path: string, { title, description, summary, article }: { title?: string; description?: string; summary?: string; article?: boolean } = {}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "site" }), about = description ?? t("description"), page = menu.flatMap((g) => [...g.pages]).find((p) => path === `/${p}`), name = title ?? (page && (await getTranslations({ locale, namespace: "nav" }))(page)) ?? `${t("name")} · ${t("tagline")}`;
  const images = [{ url: cardOf(locale, path), width: 1200, height: 630, alt: name }];
  return {
    title: path ? searchTitle(locale, path) ?? name : { absolute: `${t("name")} · ${t("searchTitle")}` }, description: summary ?? fill(searchSummaries[path], locale) ?? about, alternates: languageLinks(path, locale),
    openGraph: { title: name, description: about, url: `/${locale}${path}`, siteName: t("name"), ...(article ? { type: "article" as const, publishedTime: datesOf(path)?.published, modifiedTime: datesOf(path)?.modified } : { type: "website" as const }), locale: cardLocale[locale], alternateLocale: Object.values(cardLocale).filter((l) => l !== cardLocale[locale]), images },
    twitter: { card: "summary_large_image", title: name, description: about, images },
  };
}

/** Terms of the course text and of our own job counts (NOTICE.md). */
export const contentLicense = "https://creativecommons.org/licenses/by-sa/4.0/";
type Thing = Record<string, unknown>;
/** Facts about the page in the schema.org vocabulary, for search and answer engines. */
export const JsonLd = ({ data }: { data: Thing | Thing[] }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [data].flat() }).replace(/</g, "\\u003c") }} />;
/** The site as a whole. Google takes the site's name from its root address, which leads to a home page, so every language names the same site. */
export const site = { "@type": "WebSite", "@id": `${siteUrl}/#site`, name: "Agentic 101", alternateName: ["Agentic101", new URL(siteUrl).host], url: `${siteUrl}/`, inLanguage: Object.values(languageTag), publisher: { "@id": `${siteUrl}/#author` } };
export const maker = { "@type": "Person", "@id": `${siteUrl}/#author`, name: author.name, url: author.links.find((l) => l.id === "website")!.url, sameAs: author.links.map((l) => l.url) };
export const courseId = (locale: Locale) => `${pageUrl(locale, "/learn")}#course`;
export const crumbs = (locale: Locale, items: [label: string, path: string][]) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: pageUrl(locale, path) })) });
