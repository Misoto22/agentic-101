import { getTranslations, setRequestLocale } from "next-intl/server";
import { getSkills } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Art, Banner, pick, Words } from "@/components/art";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { installPlugin, pluginUrl } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/skills">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "skills" }); return pageMeta(locale, "/skills", { title: t("title"), description: t("lead") }); }
/** One card per skill: what you hand over, and what came back without and with it. */
export default async function Page({ params }: PageProps<"/[locale]/skills">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale); const t = await getTranslations("skills"), tl = await getTranslations("learn"), items = getSkills(locale), alone = items.length === 1;
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <Banner whole side="right" art={pick("page-skills", "skills")} title={<Words text={t("title")} />} text={t("lead")} />
      <section className="mt-14" aria-labelledby="skills"><h2 id="skills" className="text-3xl">{t("listTitle")}</h2><p className="mt-2 max-w-measure text-muted">{t("listText")}</p>
        <ul className={cn("mt-10 grid gap-x-10 gap-y-14 *:min-w-0", !alone && "lg:grid-cols-3")}>{items.map((s) => (
          <li key={s.slug}><Link href={`/skills/${s.slug}`} className={cn("group flex h-full flex-col", alone && "lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-14")}>
            <span className="block aspect-[3/2] overflow-hidden rounded-panel"><Art id={s.art} className="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" /></span>
            <span className={cn("flex grow flex-col", alone && "lg:-mt-6")}><span className="mt-6 text-2xl leading-snug font-semibold text-balance group-hover:text-link sm:text-3xl">{s.title}</span>
            <span className="mt-3 text-muted">{t("give")} {s.give}</span>
            <span className="mt-6 text-muted"><span className="block text-sm">{t("without")}</span><span className="block text-lg">{s.without}</span></span>
            <span className="mt-4 block"><span className="block text-sm text-muted">{t("with")}</span><span className="block text-xl leading-snug font-semibold text-pretty">{s.with}</span></span>
            <span className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-6"><span className="flex items-center gap-1.5 font-medium text-link underline-offset-4 group-hover:underline">{t("watch")}<Icon name="right" weight="bold" className="size-4" /></span><span className="text-sm text-muted">{t("record", { wins: s.score.wins, of: s.score.of })}</span></span></span>
          </Link></li>))}</ul></section>
      <section id="install" className="panel mt-14 grid scroll-mt-24 gap-x-10 gap-y-5 p-6 *:min-w-0 sm:p-8 lg:grid-cols-2 lg:items-center"><div><h2 className="text-2xl">{t("install")}</h2><p className="mt-2 text-muted">{t("installText")} <a href={pluginUrl} className="prose-link">{t("source")}</a></p></div>
        <div className="flex items-start gap-2 rounded-2xl bg-code-bg py-3 pr-2 pl-5"><code className="min-w-0 flex-1 py-1.5 text-sm leading-relaxed break-words whitespace-pre-wrap text-code-text">{installPlugin}</code><CopyButton iconOnly text={installPlugin} label={t("copy")} done={tl("copied")} /></div></section>
      <section className="mt-12"><h2 className="text-xl">{t("howTitle")}</h2><p className="mt-2 max-w-measure text-muted">{t("how")}</p></section>
    </div>
  );
}
