import { Button } from "@misoto22/folio";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getSkills, skillSlugs } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Art, Banner, quiet, Words } from "@/components/art";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { TechIcon } from "@/components/brand";
import { Icon } from "@/components/icons";
import { CodeFrame } from "@/components/lesson/code-frame";
import { Compare } from "@/components/skills/compare";
import { HowItWorks } from "@/components/skills/how";
import { Inside } from "@/components/skills/inside";
import { Made } from "@/components/skills/made";
import { Source } from "@/components/skills/source";
import { Slider } from "@/components/skills/slider";
import { crumbs, JsonLd, pageMeta } from "@/lib/seo";
import { claudeCodeUrl, installPlugin, pluginUrl, repoUrl } from "@/lib/site";
import { skillPage } from "@/lib/skill-page";
import { cn } from "@/lib/utils";

export const generateStaticParams = () => skillSlugs.map((slug) => ({ slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: PageProps<"/[locale]/skills/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale, s = getSkills(locale).find((x) => x.slug === slug); if (!s) return {};
  return pageMeta(locale, `/skills/${slug}`, { title: s.title, description: s.text, article: true });
}
/** One question with both answers first, then how the skill works and what is in it. Installing and scores come last. */
export default async function Page({ params }: PageProps<"/[locale]/skills/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale; setRequestLocale(locale);
  const all = getSkills(locale), s = all.find((x) => x.slug === slug); if (!s) notFound();
  const t = await getTranslations("skills"), tn = await getTranslations("nav"), { score, example: ex, demo, how } = s, others = all.filter((x) => x !== s), h2 = "text-3xl sm:text-4xl", gap = "mt-24 lg:mt-32";
  // product-playbook brings look-before-build with it.
  const set = s.plugin === "product-playbook" ? all.filter((x) => x.group === "make") : [], range = (r: readonly number[], digits = 0) => r.map((n) => n.toFixed(digits)).join("–");
  const rows = score ? [{ label: t("wins"), before: String(score.of - score.wins), after: String(score.wins) }, { label: t("time"), before: t("seconds", { n: range(score.seconds[0]) }), after: t("seconds", { n: range(score.seconds[1]) }) }, { label: t("cost"), before: `$${range(score.usd[0], 2)}`, after: `$${range(score.usd[1], 2)}` }] : [];
  const folder = `agentic-101/plugins/${s.plugin}`;
  const ways: { title: string; brands: string[]; note: React.ReactNode; steps: { text: string; title: string; code: string; lang: "bash" | "text" }[] }[] = [
    { title: t("inClaude"), brands: ["claude-code"], note: <>{t("need")} <a href={claudeCodeUrl} target="_blank" rel="noopener" className="prose-link">{t("getCode")}</a></>, steps: [{ text: t(s.by ? "oneOther" : "one"), title: t("install"), code: s.by?.install ?? installPlugin(s.plugin!), lang: "bash" }, { text: s.start, title: t("start"), code: `claude "${ex.question}"`, lang: "bash" }] },
    { title: t("inOthers"), brands: ["codex", "cursor"], note: t("untested"), steps: s.by ? [{ text: s.by.elsewhere.text, title: t("install"), code: s.by.elsewhere.code, lang: s.by.elsewhere.code.startsWith("npx") ? "bash" : "text" }] : [{ text: t("clone"), title: t("download"), code: `git clone ${repoUrl}`, lang: "bash" }, { text: t("pointTo"), title: t("message"), code: t("pointText", { file: `${folder}/skills/${s.slug}/SKILL.md`, root: "${CLAUDE_PLUGIN_ROOT}", plugin: folder }), lang: "text" }] },
  ];
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <JsonLd data={[crumbs(locale, [[tn("skills"), "/skills"], [s.title, `/skills/${slug}`]])]} />
      <Breadcrumbs parts={[{ href: "/skills", label: tn("skills") }, { label: s.title }]} />
      <div className="mt-5"><Banner whole art={s.art} side={quiet(s.art)} title={<Words text={s.title} />} text={s.text}><div className="mt-6 flex flex-wrap items-center gap-3"><Button href="#example" className="bg-white text-plate-ink">{t("toExample")}</Button><Button href="#install" className="border border-current bg-transparent text-current">{t("toInstall")}</Button>{s.trial && <span className="px-1 text-sm font-medium">{t("trial")}</span>}<Source url={s.by?.url ?? pluginUrl(s.plugin!)} name={s.by ? t("by", { skill: s.slug, name: s.by.name }) : "GitHub"} className="px-1 text-sm" /></div></Banner></div>

      <section id="example" className="mt-16 scroll-mt-24 lg:mt-24" aria-labelledby="asked"><h2 id="asked" className={h2}>{t("asked")}</h2>
        <div className="mt-6 grid items-end gap-x-14 gap-y-6 *:min-w-0 lg:grid-cols-2"><p className="max-w-measure text-lg">{ex.story}{ex.project && <Source url={ex.project.url} name={ex.project.name} className="mt-4 flex w-fit text-base" />}</p>
          <p className="ml-auto w-fit rounded-3xl rounded-br-md bg-foreground px-5 py-3.5 text-lg font-medium text-background">{ex.question}</p></div>
        {ex.shots && <div className="mt-8"><Slider shots={ex.shots} plain={t("without")} made={t("with")} label={t("drag")} /></div>}
        <div className="mt-8"><Compare rows={ex.rows} plain={ex.heads?.plain ?? t("without")} made={ex.heads?.made ?? t("with")} /></div>
        <div className="mt-7 grid gap-x-14 gap-y-3 lg:grid-cols-[1.3fr_1fr]"><p className="text-2xl leading-snug font-semibold text-balance"><Words text={ex.verdict} /></p><p className="text-sm text-muted">{ex.seconds && <>{t("took", { a: ex.seconds[0], b: ex.seconds[1] })} </>}{ex.fair}</p></div>
        {demo && <><h3 className="mt-16 text-2xl font-semibold">{t("page")}</h3><p className="mt-2 max-w-measure text-muted">{ex.page}</p><div className="panel mt-6 overflow-hidden"><Made html={skillPage(demo, locale)} title={demo.title} /></div></>}</section>

      <section className={gap} aria-labelledby="how"><h2 id="how" className={h2}><Words text={how.title} /></h2><p className="mt-3 mb-8 max-w-measure text-lg text-muted">{how.text}</p><HowItWorks how={how} /></section>
      <section className={gap} aria-labelledby="inside"><h2 id="inside" className={h2}>{t("inside")}</h2><p className="mt-3 mb-8 max-w-measure text-lg text-muted">{t("what")}</p><Inside inside={s.inside} slug={s.slug} /></section>

      <section className={gap} aria-labelledby="fits"><h2 id="fits" className={h2}>{t("fits")}</h2>
        <div className="mt-8 grid gap-x-10 gap-y-9 *:min-w-0 lg:grid-cols-3">{[{ name: t("good"), items: s.good }, { name: t("poor"), items: s.poor }].map((x, n) => <div key={x.name}><h3 className={cn("border-t-4 pt-4 text-xl font-semibold", n ? "border-border" : "border-tool")}>{x.name}</h3><ul className={cn("mt-3 space-y-3", n && "text-muted")}>{x.items.map((y) => <li key={y}>{y}</li>)}</ul></div>)}
          <div><h3 className="border-t-4 border-foreground pt-4 text-xl font-semibold">{t("asks")}</h3><ul className="mt-4 space-y-2.5">{s.asks.map((x) => <li key={x} className="w-fit rounded-2xl rounded-bl-md bg-surface-secondary px-4 py-2.5">{x}</li>)}</ul></div></div></section>

      <section id="install" className={cn("panel scroll-mt-24 p-6 sm:p-9", gap)}><h2 className={h2}>{t("install")}</h2>
        {ways.map((w, i) => <div key={w.title} className={cn(i ? "mt-10 border-t border-border pt-8" : "mt-6")}><h3 className="flex items-center gap-3 text-xl font-semibold"><span className="flex shrink-0 gap-1.5">{w.brands.map((b) => <TechIcon key={b} id={b} label={b} />)}</span>{w.title}</h3><p className="mt-2 max-w-measure text-muted">{w.note}</p>
          <ol className="mt-5 grid gap-x-10 gap-y-7 *:min-w-0 lg:grid-cols-2">{w.steps.map((x, n) => <li key={x.title}><p className="flex gap-2.5">{w.steps.length > 1 && <span className="font-semibold text-muted tabular-nums">{n + 1}</span>}{x.text}</p><div className="mt-3"><CodeFrame title={x.title} code={x.code} lang={x.lang} /></div></li>)}</ol></div>)}
        {set.length > 0 && <p className="mt-6">{t("together", { names: set.map((x) => `“${x.title}”`).join(locale === "en" ? ", " : "") })}</p>}
        <p className="mt-6 text-sm text-muted">{s.by ? t("other", { name: s.by.name }) : t("privacy")}</p><Source url={s.by?.url ?? pluginUrl(s.plugin!)} name={s.by ? new URL(s.by.url).pathname.slice(1) : `Misoto22/agentic-101/${s.plugin}`} className="mt-4" /></section>

      <section className={cn("grid gap-x-14 gap-y-6 *:min-w-0 lg:grid-cols-[1fr_2fr]", gap)}><div><h2 className={h2}>{t("tested")}</h2></div>
        <div><p className="max-w-measure text-lg">{score?.verdict ?? s.tested}</p>{score && <><div className="panel mt-6 overflow-hidden"><table className="w-full tabular-nums"><thead><tr className="text-sm text-muted *:px-4 *:py-3 *:font-medium sm:*:px-6"><th className="text-left"><span className="sr-only">{t("tested")}</span></th><th className="text-right sm:w-40">{t("plainShort")}</th><th className="text-right sm:w-40">{t("madeShort")}</th></tr></thead>
          <tbody>{rows.map((x) => <tr key={x.label} className="border-t border-border *:px-4 *:py-3.5 sm:*:px-6"><th scope="row" className="text-left font-normal">{x.label}</th><td className="text-right whitespace-nowrap text-muted sm:text-lg">{x.before}</td><td className="text-right font-semibold whitespace-nowrap sm:text-lg">{x.after}</td></tr>)}</tbody></table></div>
          <details className="mt-5"><summary className="cursor-pointer font-medium text-link">{t("howTitle")}</summary><p className="mt-2 max-w-measure text-muted">{t("how")}</p></details></>}</div>
      </section>

      <div className={cn("grid gap-x-14 gap-y-12 *:min-w-0 lg:grid-cols-2", gap)}>{[{ name: t("others"), items: others.map((x) => ({ href: `/skills/${x.slug}`, art: x.art, title: x.title })) }, { name: t("lessons"), items: s.lessons.map((l) => ({ href: `/learn/${l.slug}`, art: l.slug, title: l.title })) }].map((g) => (
        <section key={g.name}><h2 className="text-2xl">{g.name}</h2><ul className="mt-4 divide-y divide-border">{g.items.map((x) => <li key={x.href}><Link href={x.href} className="group flex items-center gap-4 py-3"><span className="block aspect-[3/2] w-24 shrink-0 overflow-hidden rounded-xl"><Art id={x.art} /></span><span className="min-w-0 flex-1 text-lg font-medium group-hover:text-link">{x.title}</span><Icon name="right" weight="bold" className="size-4 shrink-0 text-muted" /></Link></li>)}</ul></section>))}</div>
    </div>
  );
}
