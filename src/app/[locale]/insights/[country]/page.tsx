import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { Flag } from "@/components/brand";
import { Explorer } from "@/components/insights/explorer";
import { getPlan } from "@/content";
import { conceptIds, countries, data, lessonFor, rowsOf, shares } from "@/lib/jobs";
import { languageLinks } from "@/lib/site";
export const generateStaticParams = () => countries.map((c) => ({ country: c.toLowerCase() }));
export const dynamicParams = false;
export async function generateMetadata({ params }: PageProps<"/[locale]/insights/[country]">) { const { locale, country } = await params, t = await getTranslations({ locale: locale as Locale }); return { title: `${t(`countries.${country.toUpperCase() as "AU"}`)} · ${t("nav.insights")}`, alternates: languageLinks(`/insights/${country}`) }; }
export default async function Page({ params }: PageProps<"/[locale]/insights/[country]">) {
  const { locale, country } = await params, id = country.toUpperCase(); setRequestLocale(locale as Locale); if (!countries.includes(id)) notFound();
  const t = await getTranslations(), rows = rowsOf(id), aims = getPlan(locale as Locale).aims;
  return (
    <>
      <div className="mb-8 flex items-center gap-4"><Flag country={id} className="size-12" /><div><h1 className="text-3xl font-semibold sm:text-4xl">{t(`countries.${id as "AU"}`)}</h1><p className="mt-1 text-sm text-muted">{t("insights.partial")}</p></div></div>
      <Explorer key={id} data={{ country: id, directions: data.directions.map((d) => aims.find((a) => a.id === d)!.short), rows, origin: data.origin, to: data.collected, stack: data.stack, concepts: data.concepts.map((c) => ({ ...c, lesson: lessonFor[c.id] })), others: countries.filter((c) => c !== id).map((c) => ({ id: c, shares: shares(rowsOf(c), 5, conceptIds.length) })) }} />
      <p className="mt-12 max-w-measure text-xs text-muted">{t("insights.method1", { count: data.rows.length, date: data.collected })}</p>
    </>
  );
}
