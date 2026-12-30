import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getSkills, skillSlugs } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icons";
import { Result } from "@/components/skills/result";
import { crumbs, JsonLd, pageMeta } from "@/lib/seo";
import { skillPage } from "@/lib/skill-page";

export const generateStaticParams = () => skillSlugs.map((slug) => ({ slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: PageProps<"/[locale]/skills/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale, s = getSkills(locale).find((x) => x.slug === slug); if (!s) return {};
  return pageMeta(locale, `/skills/${slug}`, { title: s.title, description: s.text, article: true });
}
/** What the skill does, then one question with what came back without and with it, then how it did in blind tests. */
export default async function Page({ params }: PageProps<"/[locale]/skills/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale; setRequestLocale(locale);
  const all = getSkills(locale), i = all.findIndex((x) => x.slug === slug), s = all[i]; if (!s) notFound();
  const t = await getTranslations("skills"), tl = await getTranslations("learn"), next = all[(i + 1) % all.length], command = [`/agentic-101:${s.slug}`, s.ask].filter(Boolean).join(" "), sec = (n: number) => t("seconds", { n: Math.round(n) }), { score } = s;
  const price = [{ label: t("time"), before: sec(score.seconds[0]), after: sec(score.seconds[1]) }, { label: t("cost"), before: `$${score.usd[0].toFixed(2)}`, after: `$${score.usd[1].toFixed(2)}` }];
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <JsonLd data={[crumbs(locale, [[t("title"), "/skills"], [s.title, `/skills/${slug}`]])]} />
      <Breadcrumbs parts={[{ href: "/skills", label: "Skills" }, { label: s.title }]} />
      <header className="mt-6 grid gap-x-14 gap-y-6 *:min-w-0 lg:grid-cols-2 lg:items-end">
        <div><span className={`icon-tile size-12 ${s.tone}`}><Icon name={s.icon} weight="fill" className="size-7" /></span><h1 className="mt-4 text-3xl sm:text-4xl">{s.title}</h1><p className="mt-3 max-w-measure text-lg text-muted">{s.text}</p></div>
        <div><p className="text-sm font-medium">{t("use")}</p><div className="mt-2 flex items-start gap-2 rounded-2xl bg-code-bg py-2.5 pr-2 pl-5"><code className="min-w-0 flex-1 py-1.5 text-sm leading-relaxed break-words whitespace-pre-wrap text-code-text">{command}</code><CopyButton iconOnly text={command} label={t("copy")} done={tl("copied")} /></div><p className="mt-2 text-sm text-muted">{t("notInstalled")} <Link href="/skills#install" className="prose-link">{t("toInstall")}</Link></p></div>
      </header>
      <div className="mt-8"><Result question={s.question} on={s.on} plain={s.plain} html={skillPage(s.demo, locale)} title={s.demo.title} /></div>
      <section className="mt-14"><h2 className="text-2xl">{t("changed")}</h2><ol className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-3">{s.points.map((x) => <li key={x.title} className="border-t border-border pt-4"><Icon name={x.icon} weight="fill" className={`size-7 ${s.tone}`} /><h3 className="mt-3 text-lg font-semibold">{x.title}</h3><p className="mt-1.5 text-muted">{x.text}</p></li>)}</ol></section>
      <section className="panel mt-14 grid gap-x-14 gap-y-8 p-6 *:min-w-0 sm:p-8 lg:grid-cols-2">
        <div><h2 className="text-2xl">{t("tested")}</h2><p className="mt-5 text-5xl font-semibold tabular-nums">{score.wins}<span className="text-2xl text-muted"> / {score.of}</span></p><p className="mt-1 text-muted">{t("wins")}</p>
          <div aria-hidden className="mt-4 flex flex-wrap gap-1.5">{Array.from({ length: score.of }, (_, k) => <span key={k} className={`size-4 rounded-full ${k < score.wins ? "bg-tool" : "border-2 border-muted/60"}`} />)}</div>
          <p className="mt-5 text-sm text-muted">{score.verdict}</p></div>
        <div><h2 className="text-2xl">{t("limits")}</h2><p className="mt-3 max-w-measure">{s.limits}</p>
          <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-border pt-5">{price.map((x) => <div key={x.label}><dt className="text-sm text-muted">{x.label}</dt><dd className="mt-1 text-lg font-semibold tabular-nums"><span className="text-muted">{x.before}</span> → {x.after}</dd></div>)}</dl></div>
        <div className="text-sm text-muted lg:col-span-2"><h3 className="font-sans font-medium tracking-normal text-foreground">{t("howTitle")}</h3><p className="mt-1">{t("how")}</p></div>
      </section>
      <section className="mt-12"><h2 className="font-sans text-sm font-medium tracking-normal text-muted">{t("lessons")}</h2><ul className="mt-3 flex flex-wrap gap-2 text-sm">{s.lessons.map((l) => <li key={l.slug}><Link href={`/learn/${l.slug}`} className="flex items-center gap-2 rounded-full border border-border px-4 py-2 font-medium hover:text-link"><Icon name={l.icon} weight="fill" className="size-4 shrink-0 text-harness" />{l.title}</Link></li>)}</ul></section>
      <Link href={`/skills/${next.slug}`} className="lift mt-12 flex items-center gap-4 rounded-3xl bg-surface-secondary p-5"><span className={`icon-tile size-12 ${next.tone}`}><Icon name={next.icon} weight="fill" className="size-7" /></span><span className="min-w-0 flex-1"><span className="block text-sm text-muted">{t("next")}</span><span className="block text-lg font-semibold">{next.title}</span></span><Icon name="right" weight="bold" className="size-5 text-muted" /></Link>
    </div>
  );
}
