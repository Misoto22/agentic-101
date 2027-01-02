import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { Explorer } from "@/components/insights/explorer";
import { getPlan } from "@/content";
import { conceptIds, conceptShare, countries, data, lessonFor, rowsOf, shares, marketSummary, firstPost } from "@/lib/jobs";
import { contentLicense, crumbs, JsonLd, languageTag, maker, pageMeta, pageUrl, searchTitle } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
export const generateStaticParams = () => countries.map((c) => ({ country: c.toLowerCase() }));
export const dynamicParams = false;
/** One sentence that answers "what do AI jobs here ask for", with its numbers. */
async function summary(locale: Locale, id: string) {
  const t = await getTranslations({ locale }), top = marketSummary(id), list = new Intl.ListFormat(locale === "en" ? "en-AU" : locale, { type: "conjunction" });
  const count = top.jobs, place = t(`countries.${id as "AU"}`), named = (n: number) => list.format(top.skills.slice(0, n).map((x) => `${t(`concepts.${x.id as "mcp"}`)} ${x.percent}%`));
  return { name: `${t(`countries.${id as "AU"}`)} · ${t("nav.insights")}`, text: t("insights.countryLead", { count, country: place, date: data.collected, skills: named(5) }), short: t("insights.countrySummary", { count, country: place, date: data.collected, skills: named(3) }) };
}
export async function generateMetadata({ params }: PageProps<"/[locale]/insights/[country]">) { const { locale, country } = await params, s = await summary(locale as Locale, country.toUpperCase()); return pageMeta(locale as Locale, `/insights/${country}`, { title: s.name, description: s.text, summary: s.short }); }
export default async function Page({ params }: PageProps<"/[locale]/insights/[country]">) {
  const { locale, country } = await params, id = country.toUpperCase(); setRequestLocale(locale as Locale); if (!countries.includes(id)) notFound();
  const t = await getTranslations(), rows = rowsOf(id), aims = getPlan(locale as Locale).aims, about = await summary(locale as Locale, id);
  const top = marketSummary(id).skills.filter((x) => x.id !== "mcp"), /* A name in the middle of a sentence. */ inside = (name: string) => name.replace(/^[A-Z](?=[a-z])/, (x) => (/^(Hong|Australia)/.test(name) ? x : x.toLowerCase())), skill = (i: number) => inside(t(`concepts.${top[i].id as "mcp"}`)).replace(/^(?=[A-Z])/, locale === "en" ? "" : " ");
  return (
    <>
      <JsonLd data={[{ "@type": "Dataset", name: searchTitle(locale as Locale, `/insights/${country}`) ?? about.name, description: about.text, url: pageUrl(locale as Locale, `/insights/${country}`), inLanguage: languageTag[locale as Locale], creator: maker, license: contentLicense, isAccessibleForFree: true, spatialCoverage: t(`countries.${id as "AU"}`), temporalCoverage: `${firstPost(id)}/${data.collected}`, dateModified: data.collected, distribution: { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${siteUrl}/api/market/${country}.json` } }, crumbs(locale as Locale, [[t("nav.insights"), "/insights"], [t(`countries.${id as "AU"}`), `/insights/${country}`]])]} />
      <p className="mb-8 max-w-measure text-lg text-pretty">{t("insights.finding", { date: data.collected, count: rows.length, country: inside(t(`countries.${id as "AU"}`)), first: `${top[0].percent}%`, firstSkill: skill(0), second: `${top[1].percent}%`, secondSkill: skill(1), third: `${top[2].percent}%`, thirdSkill: skill(2), mcp: `${conceptShare("mcp", id)}%` })}</p>
      <Explorer key={id} data={{ country: id, directions: data.directions.map((d) => aims.find((a) => a.id === d)!.short), rows, stack: data.stack, concepts: data.concepts.map((c) => ({ ...c, lesson: lessonFor[c.id] })), others: countries.filter((c) => c !== id).map((c) => ({ id: c, shares: shares(rowsOf(c), 5, conceptIds.length) })) }} />
      <p className="mt-12 max-w-measure text-xs text-muted">{t("insights.method1", { count: data.rows.length, date: data.collected })}</p>
    </>
  );
}
