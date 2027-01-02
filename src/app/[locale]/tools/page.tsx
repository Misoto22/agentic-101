import { getTranslations, setRequestLocale } from "next-intl/server";
import { getLesson } from "@/content";
import { toolMap } from "@/content/tool-map";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { TechIcon } from "@/components/brand";
import { Icon } from "@/components/icons";
import { Banner, pick } from "@/components/art";
import { localize } from "@/lib/localize";
import { pageMeta } from "@/lib/seo";
export async function generateMetadata({ params }: PageProps<"/[locale]/tools">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "tools" }); return pageMeta(locale, "/tools", { description: t("lead") }); }
/** One hue per layer, only to tell neighbours apart. */
const hues = ["text-model", "text-harness", "text-tool", "text-human", "text-data"];
export default async function Page({ params }: PageProps<"/[locale]/tools">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale); const t = await getTranslations("tools"), tn = await getTranslations("nav"), layers = localize(toolMap, locale);
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <Banner side="left" art={pick("page-tools", "tool-calling")} title={tn("tools")} text={t("lead")} />
      <div className="mt-16 space-y-14">{layers.map((l, i) => <section key={l.id} aria-labelledby={l.id} className="reveal">
        <div className="mb-5 flex gap-4"><span className={`icon-tile size-12 ${hues[i % hues.length]}`}><Icon name={l.icon} weight="fill" className="size-7" /></span><div className="max-w-measure"><h2 id={l.id} className="text-2xl font-semibold">{l.title}</h2><p className="text-muted">{l.idea} <Link href={`/learn/${l.lesson}`} className="prose-link whitespace-nowrap">{getLesson(l.lesson, locale)?.meta.title}</Link></p></div></div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{l.tools.map((x) => <li key={x.name}><a href={x.url} className="lift flex h-full gap-3.5 rounded-3xl bg-surface-secondary p-4"><TechIcon id={x.brand} label={x.name} className="size-12 rounded-2xl" /><span className="min-w-0"><span className="block font-medium">{x.name}</span><span className="block text-sm text-muted">{x.text}</span></span></a></li>)}</ul></section>)}</div>
    </div>
  );
}
