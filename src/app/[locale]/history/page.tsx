import { getTranslations, setRequestLocale } from "next-intl/server";
import { getAttention, getDivision, getEras, getHistory } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Banner, pick } from "@/components/art";
import { Byline } from "@/components/byline";
import { Attention } from "@/components/history/attention";
import { Division } from "@/components/history/division";
import { EventTable } from "@/components/history/event-table";
import { Timeline } from "@/components/history/timeline";
import { Icon, type IconName } from "@/components/icons";
import { datesOf } from "@/lib/dates";
import { cardOf, contentLicense, JsonLd, languageTag, maker, pageMeta, pageUrl, searchTitle } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const reasons = [["brain", "brain", "text-model", "/learn/how-a-model-works"], ["hands", "hand", "text-harness", "/learn/anatomy-of-a-harness"], ["person", "user", "text-human", "/learn/permissions"]] as const satisfies readonly (readonly [string, IconName, string, string])[];
export async function generateMetadata({ params }: PageProps<"/[locale]/history">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "history" }); return pageMeta(locale, "/history", { description: t("lead") }); }
export default async function Page({ params }: PageProps<"/[locale]/history">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  const t = await getTranslations("history"), tn = await getTranslations("nav"), items = getHistory(locale), eras = getEras(locale), dates = datesOf("/history");
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <JsonLd data={{ "@type": "Article", headline: searchTitle(locale, "/history"), description: t("lead"), url: pageUrl(locale, "/history"), image: siteUrl + cardOf(locale, "/history"), inLanguage: languageTag[locale], author: maker, license: contentLicense, datePublished: dates?.published, dateModified: dates?.modified }} />
      <Banner side="left" art={pick("page-history", "model-vs-harness")} title={tn("history")} text={t("lead")} />
      <Byline path="/history" className="mt-4" />
      <section className="mt-16" aria-labelledby="paper"><Attention data={getAttention(locale)} /></section>
      <section className="mt-20" aria-label={tn("history")}><Timeline items={items} eras={eras} /></section>
      <section className="mt-20" aria-labelledby="who"><h2 id="who" className="text-3xl sm:text-4xl">{t("whoTitle")}</h2>
        <p className="mt-2 max-w-measure text-lg text-muted">{t("whoText")}</p><Division films={getDivision(locale)} eras={eras} /></section>
      <section className="mt-20" aria-labelledby="why"><h2 id="why" className="text-3xl sm:text-4xl">{t("whyTitle")}</h2><p className="mt-2 max-w-measure text-lg text-muted">{t("whyText")}</p>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">{reasons.map(([k, icon, color, href]) => <li key={k}><span className={cn("icon-tile size-14", color)}><Icon name={icon} weight="fill" className="size-8" /></span><h3 className="mt-4 text-2xl">{t(`${k}.title`)}</h3><p className="mt-2 text-muted">{t(`${k}.text`)}</p><Link href={href} className="prose-link mt-3 inline-block">{t(`${k}.link`)}</Link></li>)}</ul></section>
      <section className="mt-20" aria-labelledby="list"><h2 id="list" className="text-3xl sm:text-4xl">{t("listTitle")}</h2><p className="mt-2 max-w-measure text-lg text-muted">{t("listText")}</p><EventTable items={items} eras={eras} /></section>
    </div>
  );
}
