import { getTranslations, setRequestLocale } from "next-intl/server";
import { getSkills } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Banner, pick } from "@/components/art";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";
import { installPlugin, pluginUrl } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/skills">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "skills" }); return pageMeta(locale, "/skills", { title: t("title"), description: t("lead") }); }
/** One card per skill: what you hand over, and what came back without and with it. */
export default async function Page({ params }: PageProps<"/[locale]/skills">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale); const t = await getTranslations("skills"), tl = await getTranslations("learn"), items = getSkills(locale);
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <Banner side="right" art={pick("page-skills", "skills")} title={t("title")} text={t("lead")} />
      <section className="mt-14" aria-labelledby="skills"><h2 id="skills" className="text-3xl">{t("listTitle")}</h2><p className="mt-2 max-w-measure text-muted">{t("listText")}</p>
        <ul className="mt-8 grid gap-4 *:min-w-0 lg:grid-cols-2">{items.map((s) => (
          <li key={s.slug}><Link href={`/skills/${s.slug}`} className="lift flex h-full flex-col rounded-3xl bg-surface-secondary p-6 sm:p-8">
            <span className="flex items-center gap-4"><span className={`icon-tile size-12 ${s.tone}`}><Icon name={s.icon} weight="fill" className="size-7" /></span><span className="text-xl leading-snug font-semibold sm:text-2xl">{s.title}</span></span>
            <span className="mt-4 text-muted"><span className="font-medium text-foreground">{t("give")}</span> {s.give}</span>
            <span className="mt-6 grid flex-1 content-end gap-3">
              <span className="rounded-2xl border border-border p-4"><span className="block text-sm text-muted">{t("without")}</span><span className="mt-0.5 block text-muted">{s.without}</span></span>
              <span className={`rounded-2xl border-2 border-current bg-surface p-4 ${s.tone}`}><span className="block text-sm font-medium">{t("with")}</span><span className="mt-0.5 block text-lg leading-snug font-semibold text-foreground">{s.with}</span></span>
            </span>
            <span className="mt-6 flex items-center justify-between gap-4 text-sm"><span className="text-muted">{t("record", { wins: s.score.wins, of: s.score.of })}</span><span className="flex shrink-0 items-center gap-1.5 font-medium">{t("watch")}<Icon name="right" weight="bold" className="size-4" /></span></span>
          </Link></li>))}</ul></section>
      <section id="install" className="panel mt-14 grid scroll-mt-24 gap-x-10 gap-y-5 p-6 *:min-w-0 sm:p-8 lg:grid-cols-2 lg:items-center"><div><h2 className="text-2xl">{t("install")}</h2><p className="mt-2 text-muted">{t("installText")} <a href={pluginUrl} className="prose-link">{t("source")}</a></p></div>
        <div className="flex items-start gap-2 rounded-2xl bg-code-bg py-3 pr-2 pl-5"><code className="min-w-0 flex-1 py-1.5 text-sm leading-relaxed break-words whitespace-pre-wrap text-code-text">{installPlugin}</code><CopyButton iconOnly text={installPlugin} label={t("copy")} done={tl("copied")} /></div></section>
      <section className="mt-12"><h2 className="text-xl">{t("howTitle")}</h2><p className="mt-2 max-w-measure text-muted">{t("how")}</p></section>
    </div>
  );
}
