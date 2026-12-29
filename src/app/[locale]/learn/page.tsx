import { getTranslations, setRequestLocale } from "next-intl/server";
import { getParts, getRoutes } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { PartBanner } from "@/components/art";
import { CourseMap } from "@/components/map/course-map";
import { OnRoute, RouteBar } from "@/components/lesson/route";
import { languageLinks } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/learn">) { const t = await getTranslations({ locale: (await params).locale as Locale, namespace: "learn" }); return { title: t("title"), description: t("lead"), alternates: languageLinks("/learn") }; }
export default async function Page({ params }: PageProps<"/[locale]/learn">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  const t = await getTranslations("learn"), tm = await getTranslations("map"), parts = getParts(locale), routes = getRoutes(locale);
  return (
    <div className="py-4 lg:py-6">
      <CourseMap parts={parts} routes={routes}><h1 className="text-4xl sm:text-5xl">{tm("title")}</h1><p className="mt-3 max-w-measure text-lg text-muted">{tm("text")}</p></CourseMap>
      <RouteBar routes={routes} total={parts.reduce((n, p) => n + p.lessons.length, 0)} />
      <div className="mt-8 space-y-20">
        {parts.map((p, i) => (
          <OnRoute as="section" routes={routes} slugs={p.lessons.map((l) => l.slug)} key={p.id} id={p.id} aria-labelledby={`h-${p.id}`}>
            <PartBanner id={p.id} no={i} title={p.title} text={p.text} side={i % 2 ? "right" : "left"} plate={i} icon={p.icon} />
            <ol className="mt-5 grid gap-x-10 md:grid-cols-2">
              {p.lessons.map((l) => <OnRoute as="li" routes={routes} slugs={[l.slug]} key={l.slug} className="border-b border-border"><Link href={`/learn/${l.slug}`} className="group flex h-full items-center gap-5 py-4"><span className="size-18 shrink-0"><img src={`/map/${l.slug}.webp`} alt="" loading="lazy" className="size-full object-contain transition-transform duration-300 ease-out group-hover:scale-110" /></span><span className="min-w-0 flex-1"><span className="flex items-baseline gap-2.5 text-lg leading-snug font-semibold tracking-tight group-hover:text-link"><span className="font-normal text-muted tabular-nums">{l.no}</span>{l.title}</span><span className="mt-1 block text-muted">{l.question}</span></span><span className="shrink-0 text-sm text-muted tabular-nums">{t("minutes", { n: l.minutes })}</span></Link></OnRoute>)}
            </ol>
          </OnRoute>
        ))}
      </div>
    </div>
  );
}
