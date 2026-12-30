import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getSkills, skillSlugs } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icons";
import { Count, Duel } from "@/components/skills/duel";
import { crumbs, JsonLd, pageMeta } from "@/lib/seo";

export const generateStaticParams = () => skillSlugs.map((slug) => ({ slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: PageProps<"/[locale]/skills/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale, s = getSkills(locale).find((x) => x.slug === slug); if (!s) return {};
  return pageMeta(locale, `/skills/${slug}`, { title: s.title, description: s.text, article: true });
}
/** What the skill is for, how to call it, then the two answers side by side. */
export default async function Page({ params }: PageProps<"/[locale]/skills/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale; setRequestLocale(locale);
  const all = getSkills(locale), i = all.findIndex((x) => x.slug === slug), s = all[i]; if (!s) notFound();
  const t = await getTranslations("skills"), tl = await getTranslations("learn"), next = all[(i + 1) % all.length], command = [`/agentic-101:${s.slug}`, s.ask].filter(Boolean).join(" "), sec = (n: number) => t("seconds", { n: Math.round(n) });
  const facts: { label: string; before: string; after: string; plain?: boolean }[] = [{ label: s.count.label, before: s.count.before, after: s.count.after }, { label: t("time"), before: sec(s.before.seconds), after: sec(s.after.seconds), plain: true }, { label: t("cost"), before: `$${s.before.usd.toFixed(2)}`, after: `$${s.after.usd.toFixed(2)}`, plain: true }];
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <JsonLd data={[crumbs(locale, [[t("title"), "/skills"], [s.title, `/skills/${slug}`]])]} />
      <Breadcrumbs parts={[{ href: "/skills", label: "Skills" }, { label: s.title }]} />
      <header className="mt-6 grid gap-x-14 gap-y-6 *:min-w-0 lg:grid-cols-2 lg:items-end">
        <div><p className={`flex items-center gap-2.5 text-sm font-medium ${s.tone}`}><span className="icon-tile size-8"><Icon name={s.icon} weight="fill" className="size-5" /></span>{s.when}</p><h1 className="mt-3 text-3xl sm:text-4xl">{s.title}</h1><p className="mt-3 max-w-measure text-lg text-muted">{s.text}</p></div>
        <div><p className="text-sm font-medium">{t("use")}</p><div className="mt-2 flex items-start gap-2 rounded-2xl bg-code-bg py-2.5 pr-2 pl-5"><code className="min-w-0 flex-1 py-1.5 text-sm leading-relaxed break-words whitespace-pre-wrap text-code-text">{command}</code><CopyButton iconOnly text={command} label={t("copy")} done={tl("copied")} /></div><p className="mt-2 text-sm text-muted">{t("notInstalled")} <Link href="/skills#install" className="prose-link">{t("toInstall")}</Link></p></div>
      </header>
      <div className="mt-8"><Duel skill={s} /></div>
      <dl className="panel mt-4 grid divide-border max-sm:divide-y sm:grid-cols-3 sm:divide-x">{facts.map((f) => <div key={f.label} className="flex flex-col-reverse justify-end gap-1 p-5 sm:px-7"><dt className="text-sm text-muted">{f.label}</dt><dd><Count before={f.before} after={f.after} plain={f.plain} /></dd></div>)}</dl>
      <section className="mt-14"><h2 className="text-2xl">{t("changed")}</h2><ol className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-3">{s.changed.map((x) => <li key={x.title} className="border-t border-border pt-4"><h3 className="text-lg font-semibold">{x.title}</h3><p className="mt-1.5 text-muted">{x.text}</p></li>)}</ol></section>
      <div className="mt-14 grid gap-x-14 gap-y-10 *:min-w-0 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="space-y-8"><section><h2 className="text-2xl">{t("fair")}</h2><p className="mt-3 max-w-measure text-lg/8">{s.fair}</p></section><section className="text-sm text-muted"><h2 className="font-sans text-sm font-medium tracking-normal text-foreground">{t("howTitle")}</h2><p className="mt-1.5 max-w-measure">{t("how")}</p></section></div>
        <aside className="text-sm"><h2 className="font-sans text-sm font-medium tracking-normal text-muted">{t("lessons")}</h2><ul className="mt-2">{s.lessons.map((l) => <li key={l.slug} className="border-t border-border"><Link href={`/learn/${l.slug}`} className="flex items-center gap-2.5 py-2.5 font-medium hover:text-link"><Icon name={l.icon} weight="fill" className="size-5 shrink-0 text-harness" />{l.title}</Link></li>)}</ul></aside>
      </div>
      <Link href={`/skills/${next.slug}`} className="lift mt-14 flex items-center gap-4 rounded-3xl bg-surface-secondary p-5"><span className={`icon-tile size-12 ${next.tone}`}><Icon name={next.icon} weight="fill" className="size-7" /></span><span className="min-w-0 flex-1"><span className="block text-sm text-muted">{t("next")}</span><span className="block text-lg font-semibold">{next.title}</span></span><Icon name="right" weight="bold" className="size-5 text-muted" /></Link>
    </div>
  );
}
