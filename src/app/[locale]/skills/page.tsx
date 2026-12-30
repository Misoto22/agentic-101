import { getTranslations, setRequestLocale } from "next-intl/server";
import { getSkills } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Banner, pick } from "@/components/art";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icons";
import { Count } from "@/components/skills/duel";
import { pageMeta } from "@/lib/seo";
import { installPlugin, pluginUrl } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/skills">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "skills" }); return pageMeta(locale, "/skills", { title: t("title"), description: t("lead") }); }
/** One row per skill, in the order a project needs them. What a skill does is on its own page. */
export default async function Page({ params }: PageProps<"/[locale]/skills">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale); const t = await getTranslations("skills"), tl = await getTranslations("learn"), items = getSkills(locale);
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <Banner side="right" art={pick("page-skills", "skills")} title={t("title")} text={t("lead")} />
      <section className="mt-14" aria-labelledby="skills"><h2 id="skills" className="text-3xl">{t("listTitle")}</h2><p className="mt-2 max-w-measure text-muted">{t("listText")}</p>
        <ol className="mt-8 space-y-3">{items.map((s) => (
          <li key={s.slug}><Link href={`/skills/${s.slug}`} className="lift grid gap-x-10 gap-y-5 rounded-3xl bg-surface-secondary p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_17rem] md:items-center">
            <span className="flex min-w-0 gap-4 sm:gap-5"><span className={`icon-tile size-12 ${s.tone}`}><Icon name={s.icon} weight="fill" className="size-7" /></span><span className="min-w-0"><span className="block text-sm text-muted">{s.when}</span><span className="mt-0.5 block text-xl leading-snug font-semibold">{s.title}</span><span className="mt-1.5 block max-w-measure text-muted">{s.text}</span></span></span>
            <span className="border-border max-md:border-t max-md:pt-4 md:border-l md:pl-8"><Count before={s.count.before} after={s.count.after} /><span className="mt-1.5 block text-sm text-muted">{s.count.label}</span></span>
          </Link></li>))}</ol></section>
      <section id="install" className="panel mt-14 grid scroll-mt-24 gap-x-10 gap-y-5 p-6 *:min-w-0 sm:p-8 lg:grid-cols-2 lg:items-center"><div><h2 className="text-2xl">{t("install")}</h2><p className="mt-2 text-muted">{t("installText")} <a href={pluginUrl} className="prose-link">{t("source")}</a></p></div>
        <div className="flex items-start gap-2 rounded-2xl bg-code-bg py-3 pr-2 pl-5"><code className="min-w-0 flex-1 py-1.5 text-sm leading-relaxed break-words whitespace-pre-wrap text-code-text">{installPlugin}</code><CopyButton iconOnly text={installPlugin} label={t("copy")} done={tl("copied")} /></div></section>
      <p className="mt-8 max-w-measure text-sm text-muted">{t("how")}</p>
    </div>
  );
}
