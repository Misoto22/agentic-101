import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getInterview, getInterviewCase, interviewSlugs } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Flag } from "@/components/brand";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Byline } from "@/components/byline";
import { conceptIcons, Icon } from "@/components/icons";
import { Case } from "@/components/interview/case";
import { Compare } from "@/components/interview/compare";
import { Reveal } from "@/components/interview/reveal";
import { Rubric } from "@/components/interview/rubric";
import { Waitlist } from "@/components/interview/waitlist";
import { conceptShare, countries } from "@/lib/jobs";
import { cardOf, contentLicense, crumbs, JsonLd, languageTag, maker, pageMeta, pageUrl } from "@/lib/seo";
import { datesOf } from "@/lib/dates";
import { siteUrl } from "@/lib/site";

export const generateStaticParams = () => interviewSlugs.map((slug) => ({ slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: PageProps<"/[locale]/interview/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale, q = getInterview(locale).find((x) => x.slug === slug); if (!q) return {};
  return pageMeta(locale, `/interview/${slug}`, { title: q.title, description: q.ask, article: true });
}
/** The question stands alone first. The case plays below it. The answer is on the page but closed, so that a reader can try before looking. */
export default async function Page({ params }: PageProps<"/[locale]/interview/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale; setRequestLocale(locale);
  const all = getInterview(locale), i = all.findIndex((x) => x.slug === slug), q = all[i]; if (!q) notFound();
  const t = await getTranslations("interview"), tn = await getTranslations("nav"), tl = await getTranslations("learn"), tc = await getTranslations("countries"), tk = await getTranslations("concepts"), next = all[(i + 1) % all.length], c = getInterviewCase(slug, locale), dates = datesOf(`/interview/${slug}`);
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <JsonLd data={[{ "@type": "LearningResource", name: q.title, description: q.ask, url: pageUrl(locale, `/interview/${slug}`), inLanguage: languageTag[locale], image: siteUrl + cardOf(locale, `/interview/${slug}`), learningResourceType: "Practice problem", isAccessibleForFree: true, author: maker, license: contentLicense, datePublished: dates?.published, dateModified: dates?.modified }, crumbs(locale, [[tn("interview"), "/interview"], [q.title, `/interview/${slug}`]])]} />
      <Breadcrumbs parts={[{ href: "/interview", label: tn("interview") }, { label: q.title }]} />
      <div className="mt-6 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <article className="min-w-0">
          <p className="flex items-center gap-2.5 text-sm font-medium text-model"><span className="icon-tile size-8"><Icon name={conceptIcons[q.concept]} weight="fill" className="size-5" /></span>{tk(q.concept as "rag")}</p>
          <h1 className="mt-3 text-3xl sm:text-4xl">{q.title}</h1>
          <Byline path={`/interview/${slug}`} className="mt-3" />
          <p className="mt-6 rounded-panel bg-surface-secondary p-6 text-lg leading-relaxed sm:p-8">{q.ask}</p>
          <div className="mt-5"><Case steps={c.steps} /></div>
          <p className="mt-8 mb-4 text-muted">{t("tryFirst")}</p>
          <Reveal show={t("show")} hide={t("hide")}>
            <div className="space-y-12 pt-10">
              <section><h2 className="text-2xl">{t("looks")}</h2><p className="mt-3 max-w-measure text-lg/8">{q.looks}</p></section>
              <section><h2 className="text-2xl">{t("strong")}</h2><ol className="panel mt-4 divide-y divide-border px-5 sm:px-7">{q.strong.map((x, n) => <li key={x} className="flex gap-4 py-4 sm:gap-5"><span aria-hidden className="w-5 shrink-0 text-xl leading-7 font-semibold text-tool tabular-nums">{n + 1}</span><span className="min-w-0 max-w-measure">{x}</span></li>)}</ol></section>
              <section><h2 className="text-2xl">{t("weak")}</h2><p className="mt-1 mb-4 text-muted">{t("weakText")}</p><Compare weak={{ say: q.weak.say, then: c.weak }} better={{ say: c.say, then: c.better }} why={q.weak.why} /></section>
              <section><h2 className="text-2xl">{t("rubric")}</h2><p className="mt-1 mb-4 text-muted">{t("rubricText")}</p><Rubric points={q.rubric} /></section>
              <section><h2 className="text-2xl">{t("follow")}</h2><div className="panel mt-4 p-5 sm:px-7"><p className="mb-3 text-lg font-medium">{q.follow.q}</p><Reveal small show={t("hint")} hide={t("hintHide")}><p className="max-w-measure pt-3">{q.follow.hint}</p></Reveal></div></section>
            </div>
          </Reveal>
        </article>
        <aside className="space-y-8 text-sm">
          <section><h2 className="font-sans text-sm font-medium tracking-normal text-muted">{t("lessons")}</h2><ul className="mt-2">{q.lessons.map((l) => <li key={l.slug} className="border-t border-border"><Link href={`/learn/${l.slug}`} className="flex items-center gap-2.5 py-2.5 font-medium hover:text-link"><Icon name={l.icon} weight="fill" className="size-5 shrink-0 text-harness" />{l.title}</Link></li>)}</ul></section>
          <section><h2 className="font-sans text-sm font-medium tracking-normal text-muted">{t("roles")}</h2><ul className="mt-2">{q.roles.map((r) => <li key={r.id} className="border-t border-border"><Link href={`/paths#${r.id}`} className="flex items-center gap-2.5 py-2.5 font-medium hover:text-link"><Icon name={r.icon} weight="fill" className="size-5 shrink-0 text-model" />{r.name}</Link></li>)}</ul></section>
          <section><h2 className="font-sans text-sm font-medium tracking-normal text-muted">{tl("demand", { skill: tk(q.concept as "rag") })}</h2><ul className="mt-2">{countries.map((c) => <li key={c} className="border-t border-border"><Link href={`/insights/${c.toLowerCase()}`} className="flex items-center gap-2.5 py-2.5 hover:text-link"><Flag country={c} className="size-5" />{tc(c as "AU")}<span className="ml-auto font-mono font-medium tabular-nums">{conceptShare(q.concept, c)}%</span></Link></li>)}</ul><p className="mt-2 text-xs text-muted">{tl("demandNote")}</p></section>
        </aside>
      </div>
      <Link href={`/interview/${next.slug}`} className="lift mt-14 flex items-center gap-4 rounded-3xl bg-surface-secondary p-5"><span className="min-w-0 flex-1"><span className="block text-sm text-muted">{t("next")}</span><span className="block text-lg font-semibold">{next.title}</span></span><Icon name="right" weight="bold" className="size-5 text-muted" /></Link>
      <Waitlist />
    </div>
  );
}
