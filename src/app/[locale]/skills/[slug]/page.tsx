import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getSkills, skillSlugs } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Art, Banner, quiet, Words } from "@/components/art";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CopyButton } from "@/components/copy-button";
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
  const t = await getTranslations("skills"), tl = await getTranslations("learn"), next = all[(i + 1) % all.length], command = [`/agentic-101:${s.slug}`, s.ask].filter(Boolean).join(" "), range = (r: readonly number[], digits = 0) => r.map((n) => n.toFixed(digits)).join("–"), { score } = s;
  const rows = [{ label: t("wins"), before: String(score.of - score.wins), after: String(score.wins) }, { label: t("time"), before: t("seconds", { n: range(score.seconds[0]) }), after: t("seconds", { n: range(score.seconds[1]) }) }, { label: t("cost"), before: `$${range(score.usd[0], 2)}`, after: `$${range(score.usd[1], 2)}` }];
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <JsonLd data={[crumbs(locale, [[t("title"), "/skills"], [s.title, `/skills/${slug}`]])]} />
      <Breadcrumbs parts={[{ href: "/skills", label: "Skills" }, { label: s.title }]} />
      <div className="mt-5"><Banner whole art={s.art} side={quiet(s.art)} title={<Words text={s.title} />} text={s.text} /></div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2"><p className="font-medium">{t("use")}</p><div className="flex min-w-0 flex-1 basis-80 items-start gap-2 rounded-2xl bg-code-bg py-2 pr-2 pl-5"><code className="min-w-0 flex-1 py-1.5 text-sm leading-relaxed break-words whitespace-pre-wrap text-code-text">{command}</code><CopyButton iconOnly text={command} label={t("copy")} done={tl("copied")} /></div><p className="text-sm text-muted">{t("notInstalled")} <Link href="/skills#install" className="prose-link">{t("toInstall")}</Link></p></div>
      <div className="mt-8"><Result question={s.question} on={s.on} plain={s.plain} html={skillPage(s.demo, locale)} title={s.demo.title} /></div>
      <section className="mt-20 grid gap-x-14 gap-y-6 *:min-w-0 lg:grid-cols-[1fr_2fr]"><h2 className="text-3xl">{t("changed")}</h2><ul className="grid gap-y-7">{s.points.map((x) => <li key={x.title}><h3 className="text-xl font-semibold">{x.title}</h3><p className="mt-1.5 max-w-measure text-muted">{x.text}</p></li>)}</ul></section>
      <section className="mt-20 grid gap-x-14 gap-y-6 *:min-w-0 lg:grid-cols-[1fr_2fr]"><div><h2 className="text-3xl">{t("tested")}</h2><p className="mt-3 text-muted">{score.verdict}</p></div>
        <div><div className="panel overflow-hidden"><table className="w-full tabular-nums"><thead><tr className="text-sm text-muted *:px-4 *:py-3 *:font-medium sm:*:px-6"><th className="text-left"><span className="sr-only">{t("tested")}</span></th><th className="text-right sm:w-40">{t("without")}</th><th className="text-right sm:w-40">{t("with")}</th></tr></thead>
          <tbody>{rows.map((x) => <tr key={x.label} className="border-t border-border *:px-4 *:py-3.5 sm:*:px-6"><th scope="row" className="text-left font-normal">{x.label}</th><td className="text-right whitespace-nowrap text-muted sm:text-lg">{x.before}</td><td className="text-right font-semibold whitespace-nowrap sm:text-lg">{x.after}</td></tr>)}</tbody></table></div>
          <h3 className="mt-10 text-xl font-semibold">{t("limits")}</h3><p className="mt-1.5 max-w-measure">{s.limits}</p>
          <h3 className="mt-8 text-xl font-semibold">{t("howTitle")}</h3><p className="mt-1.5 max-w-measure text-muted">{t("how")}</p></div>
      </section>
      <section className="mt-20"><h2 className="text-3xl">{t("lessons")}</h2><ul className="mt-6 grid gap-x-5 gap-y-8 *:min-w-0 sm:grid-cols-3">{s.lessons.map((l) => <li key={l.slug}><Link href={`/learn/${l.slug}`} className="group block"><span className="block aspect-[3/2] overflow-hidden rounded-panel"><Art id={l.slug} className="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" /></span><span className="mt-3 block text-lg font-semibold group-hover:text-link">{l.title}</span></Link></li>)}</ul></section>
      {next !== s && <p className="mt-16 text-lg">{t("next")} <Link href={`/skills/${next.slug}`} className="prose-link font-semibold">{next.title}</Link></p>}
    </div>
  );
}
