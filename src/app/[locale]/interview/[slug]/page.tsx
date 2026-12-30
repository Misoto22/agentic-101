import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getInterview, interviewSlugs } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Flag } from "@/components/brand";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { conceptIcons, Icon } from "@/components/icons";
import { Rubric } from "@/components/interview/rubric";
import { Waitlist } from "@/components/interview/waitlist";
import { conceptShare, countries } from "@/lib/jobs";
import { crumbs, JsonLd, languageTag, maker, pageMeta, pageUrl } from "@/lib/seo";

export const generateStaticParams = () => interviewSlugs.map((slug) => ({ slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: PageProps<"/[locale]/interview/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale, q = getInterview(locale).find((x) => x.slug === slug); if (!q) return {};
  return pageMeta(locale, `/interview/${slug}`, { title: q.title, description: q.ask, article: true });
}
const Summary = ({ children }: { children: React.ReactNode }) => <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-accent-foreground [&::-webkit-details-marker]:hidden">{children}<Icon name="right" weight="bold" className="size-4 rotate-90 transition-transform group-open:-rotate-90" /></summary>;
/** The question stands alone first. The answer is on the page but closed, so that a reader can try before looking. */
export default async function Page({ params }: PageProps<"/[locale]/interview/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale; setRequestLocale(locale);
  const all = getInterview(locale), i = all.findIndex((x) => x.slug === slug), q = all[i]; if (!q) notFound();
  const t = await getTranslations("interview"), tl = await getTranslations("learn"), tc = await getTranslations("countries"), tk = await getTranslations("concepts"), next = all[(i + 1) % all.length];
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <JsonLd data={[{ "@type": "LearningResource", name: q.title, description: q.ask, url: pageUrl(locale, `/interview/${slug}`), inLanguage: languageTag[locale], learningResourceType: "Practice problem", isAccessibleForFree: true, author: maker }, crumbs(locale, [[t("title"), "/interview"], [q.title, `/interview/${slug}`]])]} />
      <Breadcrumbs parts={[{ href: "/interview", label: t("title") }, { label: q.title }]} />
      <div className="mt-6 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <article className="min-w-0">
          <p className="flex items-center gap-2.5 text-sm font-medium text-model"><span className="icon-tile size-8"><Icon name={conceptIcons[q.concept]} weight="fill" className="size-5" /></span>{tk(q.concept as "rag")}</p>
          <h1 className="mt-3 text-3xl sm:text-4xl">{q.title}</h1>
          <p className="mt-6 rounded-panel bg-surface-secondary p-6 text-lg leading-relaxed sm:p-8">{q.ask}</p>
          <p className="mt-6 text-muted">{t("tryFirst")}</p>
          <details className="group mt-4"><Summary>{t("show")}</Summary>
            <div className="mt-8 space-y-10">
              <section><h2 className="text-2xl">{t("looks")}</h2><p className="mt-3">{q.looks}</p></section>
              <section><h2 className="text-2xl">{t("strong")}</h2><ol className="mt-4 space-y-3">{q.strong.map((x, n) => <li key={x} className="flex gap-3.5"><span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-tool text-xs font-semibold text-place-ink">{n + 1}</span><span className="min-w-0">{x}</span></li>)}</ol></section>
              <section><h2 className="text-2xl">{t("weak")}</h2><div className="mt-4 rounded-2xl border-l-4 border-danger bg-danger/8 px-5 py-4"><p className="font-medium">{q.weak.say}</p><p className="mt-1.5">{q.weak.why}</p></div></section>
              <section><h2 className="text-2xl">{t("rubric")}</h2><p className="mt-1 mb-4 text-muted">{t("rubricText")}</p><Rubric points={q.rubric} /></section>
              <section><h2 className="text-2xl">{t("follow")}</h2><p className="mt-3 font-medium">{q.follow.q}</p><details className="mt-2"><summary className="w-fit cursor-pointer text-link">{t("hint")}</summary><p className="mt-2">{q.follow.hint}</p></details></section>
            </div>
          </details>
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
