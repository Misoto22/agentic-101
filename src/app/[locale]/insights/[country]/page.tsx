import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { Flag } from "@/components/brand";
import { Explorer } from "@/components/insights/explorer";
import { getPlan } from "@/content";
import { conceptIds, countries, data, lessonFor, rowsOf, shares, marketSummary } from "@/lib/jobs";
import { crumbs, JsonLd, languageTag, maker, pageMeta, pageUrl } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
export const generateStaticParams = () => countries.map((c) => ({ country: c.toLowerCase() }));
export const dynamicParams = false;
/** One sentence that answers "what do AI jobs here ask for", with its numbers. */
async function summary(locale: Locale, id: string) {
  const t = await getTranslations({ locale }), top = marketSummary(id), list = new Intl.ListFormat(locale === "en" ? "en-AU" : locale, { type: "conjunction" });
  return { name: `${t(`countries.${id as "AU"}`)} · ${t("nav.insights")}`, text: t("insights.countryLead", { count: top.jobs, country: t(`countries.${id as "AU"}`), skills: list.format(top.skills.slice(0, 5).map((x) => `${t(`concepts.${x.id as "mcp"}`)} ${x.percent}%`)) }) };
}
export async function generateMetadata({ params }: PageProps<"/[locale]/insights/[country]">) { const { locale, country } = await params, s = await summary(locale as Locale, country.toUpperCase()); return pageMeta(locale as Locale, `/insights/${country}`, { title: s.name, description: s.text }); }
export default async function Page({ params }: PageProps<"/[locale]/insights/[country]">) {
  const { locale, country } = await params, id = country.toUpperCase(); setRequestLocale(locale as Locale); if (!countries.includes(id)) notFound();
  const t = await getTranslations(), rows = rowsOf(id), aims = getPlan(locale as Locale).aims, about = await summary(locale as Locale, id);
  // Row days count from `origin`. Posts from before October 2026 are in the numbers too, so the page says how many there are.
  const october = (Date.parse("2026-10-01") - Date.parse(data.origin)) / 864e5, older = rows.filter((r) => r[1] < october).length;
  return (
    <>
      <JsonLd data={[{ "@type": "Dataset", name: about.name, description: about.text, url: pageUrl(locale as Locale, `/insights/${country}`), inLanguage: languageTag[locale as Locale], creator: maker, isAccessibleForFree: true, spatialCoverage: t(`countries.${id as "AU"}`), temporalCoverage: `${data.origin}/${data.collected}`, dateModified: data.collected, distribution: { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${siteUrl}/api/market/${country}.json` } }, crumbs(locale as Locale, [[t("nav.insights"), "/insights"], [t(`countries.${id as "AU"}`), `/insights/${country}`]])]} />
      <div className="mb-8 flex items-center gap-4"><Flag country={id} className="size-12" /><div><h1 className="text-3xl font-semibold sm:text-4xl">{t(`countries.${id as "AU"}`)}</h1><p className="mt-1 text-sm text-muted">{t("insights.partial")}</p><p className="mt-1 text-sm text-muted">{t("insights.collected", { date: data.collected, older })}</p></div></div>
      <Explorer key={id} data={{ country: id, directions: data.directions.map((d) => aims.find((a) => a.id === d)!.short), rows, stack: data.stack, concepts: data.concepts.map((c) => ({ ...c, lesson: lessonFor[c.id] })), others: countries.filter((c) => c !== id).map((c) => ({ id: c, shares: shares(rowsOf(c), 5, conceptIds.length) })) }} />
      <p className="mt-12 max-w-measure text-xs text-muted">{t("insights.method1", { count: data.rows.length, date: data.collected })}</p>
    </>
  );
}
