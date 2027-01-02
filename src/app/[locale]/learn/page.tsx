import { getTranslations, setRequestLocale } from "next-intl/server";
import { getParts, getPlan } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { PartBanner } from "@/components/art";
import { CourseMap } from "@/components/map/course-map";
import { OnRoute, RouteBar } from "@/components/lesson/route";
import { courseId, JsonLd, languageTag, maker, pageMeta, pageUrl } from "@/lib/seo";
import { Picture } from "@/components/picture";
import { mapImage } from "@/lib/picture";

export async function generateMetadata({ params }: PageProps<"/[locale]/learn">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "learn" }); return pageMeta(locale, "/learn", { description: t("lead") }); }
export default async function Page({ params }: PageProps<"/[locale]/learn">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  const t = await getTranslations("learn"), tm = await getTranslations("map"), tn = await getTranslations("nav"), parts = getParts(locale), plan = getPlan(locale), ts = await getTranslations("site"), minutes = parts.flatMap((p) => p.lessons).reduce((n, l) => n + l.minutes, 0);
  return (
    <div className="py-4 lg:py-6">
      <JsonLd data={{ "@type": "Course", "@id": courseId(locale), name: ts("name"), description: ts("description"), url: pageUrl(locale, "/learn"), inLanguage: languageTag[locale], provider: maker, educationalLevel: "Beginner", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "AUD", category: "Free" }, hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `PT${minutes}M` }, syllabusSections: parts.map((p) => ({ "@type": "Syllabus", name: p.title, description: p.text })), hasPart: parts.flatMap((p) => p.lessons).map((l) => ({ "@type": "LearningResource", name: l.title, url: pageUrl(locale, `/learn/${l.slug}`) })) }} />
      <CourseMap parts={parts} plan={plan}><h1 className="text-4xl sm:text-5xl">{tn("learn")}</h1><p className="mt-3 max-w-measure text-lg text-muted">{tm("text")}</p></CourseMap>
      <RouteBar plan={plan} total={parts.reduce((n, p) => n + p.lessons.length, 0)} />
      <p className="mt-6 text-sm text-muted">{t("advancedNote")}</p>
      <div className="mt-8 space-y-20">
        {parts.map((p, i) => (
          <OnRoute as="section" plan={plan} slugs={p.lessons.map((l) => l.slug)} key={p.id} id={p.id} aria-labelledby={`h-${p.id}`}>
            <PartBanner id={p.id} no={i} title={p.title} text={p.text} side={i % 2 ? "right" : "left"} plate={i} icon={p.icon} />
            <ol className="mt-5 grid gap-x-10 md:grid-cols-2">
              {p.lessons.map((l) => <OnRoute as="li" plan={plan} slugs={[l.slug]} key={l.slug} className="border-b border-border"><Link href={`/learn/${l.slug}`} className="group flex h-full items-center gap-5 py-4"><span className="size-18 shrink-0"><Picture {...mapImage(l.slug, 72)} alt="" loading="lazy" className="size-full object-contain transition-transform duration-300 ease-out group-hover:scale-110" /></span><span className="min-w-0 flex-1"><span className="flex items-baseline gap-2.5 text-lg leading-snug font-semibold tracking-tight group-hover:text-link"><span className="font-normal text-muted tabular-nums">{l.no}</span><span>{l.title}</span>{l.advanced ? <span className="rounded-full bg-surface-secondary px-2 py-0.5 text-xs font-medium tracking-normal text-muted">{t("advanced")}</span> : null}</span><span className="mt-1 block text-muted">{l.question}</span></span><span className="shrink-0 text-sm text-muted tabular-nums">{t("minutes", { n: l.minutes })}</span></Link></OnRoute>)}
            </ol>
          </OnRoute>
        ))}
      </div>
    </div>
  );
}
