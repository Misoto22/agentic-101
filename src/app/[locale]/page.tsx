import { getTranslations, setRequestLocale } from "next-intl/server";
import { getParts, getPlan, getRun, slugs } from "@/content";
import type { Locale } from "@/i18n/routing";
import { AgentRun } from "@/components/home/agent-run";
import { Icon, type IconName } from "@/components/icons";
import { CourseMap } from "@/components/map/course-map";
import { JsonLd, languageTag, maker, pageMeta, pageUrl } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "site" }); return pageMeta(locale, "", { summary: t("summary", { lessons: slugs.length }) }); }
const Sticker = ({ icon, tone, tilt }: { icon: IconName; tone: string; tilt?: string }) => <span className="sticker" style={{ "--sticker-color": tone, ...(tilt && { "--tilt": tilt }) } as React.CSSProperties}><Icon name={icon} weight="fill" className="size-[0.68em]" /></span>;
/** The map is the home page: everything on the site can be reached from it. */
export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  const t = await getTranslations("home"), ts = await getTranslations("site"), parts = getParts(locale), lessons = parts.flatMap((p) => p.lessons), hours = Math.round(lessons.reduce((n, l) => n + l.minutes, 0) / 60);
  return (
    <div className="mx-auto max-w-page px-4 sm:px-8">
      <JsonLd data={[{ "@type": "WebSite", "@id": `${siteUrl}/#site`, name: ts("name"), url: pageUrl(locale), description: ts("description"), inLanguage: languageTag[locale], publisher: { "@id": maker["@id"] } }, maker]} />
      <CourseMap parts={parts} plan={getPlan(locale)}>
        <div className="pt-6 text-center lg:pt-9"><h1 className="mx-auto max-w-4xl text-4xl leading-[1.15] sm:text-5xl lg:text-6xl">{t.rich("headline", { brain: () => <Sticker icon="brain" tone="var(--model)" />, road: () => <Sticker icon="compass" tone="var(--harness)" tilt="8deg" />, soft: (c) => <span className="inline-block text-muted">{c}</span>, br: () => " " })}</h1><p className="mx-auto mt-4 max-w-measure text-lg text-balance text-muted">{t("about", { lessons: lessons.length, hours })}</p></div>
      </CourseMap>
      <section className="pt-24" aria-labelledby="run"><h2 id="run" className="mb-8 text-3xl sm:text-4xl">{t("runTitle")}</h2><AgentRun steps={getRun(locale)} /></section>
    </div>
  );
}
