import { buttonVariants } from "@heroui/styles";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getSkills, skillSlugs } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Art, Banner, quiet, Words } from "@/components/art";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icons";
import { Made } from "@/components/skills/made";
import { crumbs, JsonLd, pageMeta } from "@/lib/seo";
import { claudeCodeUrl, installPlugin, pluginUrl } from "@/lib/site";
import { skillPage } from "@/lib/skill-page";
import { cn } from "@/lib/utils";

export const generateStaticParams = () => skillSlugs.map((slug) => ({ slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: PageProps<"/[locale]/skills/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale, s = getSkills(locale).find((x) => x.slug === slug); if (!s) return {};
  return pageMeta(locale, `/skills/${slug}`, { title: s.title, description: s.text, article: true });
}
/** What a person writes, as in a chat. */
const Bubble = ({ children, className }: { children: React.ReactNode; className?: string }) => <p className={cn("ml-auto w-fit rounded-2xl rounded-br-md bg-foreground px-4 py-2.5 text-background", className)}>{children}</p>;
/** What this is and how to use it, then one example without and with the skill, then installing it. Scores come last. */
export default async function Page({ params }: PageProps<"/[locale]/skills/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale; setRequestLocale(locale);
  const all = getSkills(locale), i = all.findIndex((x) => x.slug === slug), s = all[i]; if (!s) notFound();
  const t = await getTranslations("skills"), tl = await getTranslations("learn"), next = all[(i + 1) % all.length], range = (r: readonly number[], digits = 0) => r.map((n) => n.toFixed(digits)).join("–"), { score, steps, example: ex } = s;
  const rows = [{ label: t("wins"), before: String(score.of - score.wins), after: String(score.wins) }, { label: t("time"), before: t("seconds", { n: range(score.seconds[0]) }), after: t("seconds", { n: range(score.seconds[1]) }) }, { label: t("cost"), before: `$${range(score.usd[0], 2)}`, after: `$${range(score.usd[1], 2)}` }];
  const mocks = [
    <ul key="open" className="space-y-2">{steps.open.items.map((x, n) => <li key={x} className={cn("flex items-center gap-3 rounded-xl px-3.5 py-2.5", n ? "text-muted" : "bg-background font-medium")}><Icon name="folder" weight="fill" className="size-5 shrink-0 text-data" />{x}</li>)}</ul>,
    <div key="ask" className="space-y-2">{steps.ask.items.map((x) => <Bubble key={x}>{x}</Bubble>)}</div>,
    <p key="read" className="w-fit rounded-2xl rounded-bl-md bg-background px-4 py-3 text-lg leading-snug font-semibold text-pretty">{steps.read.answer}</p>,
  ];
  const sides = [{ name: t("without"), ...ex.plain, made: false }, { name: t("with"), ...ex.made, made: true }];
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <JsonLd data={[crumbs(locale, [["Skills", "/skills"], [s.title, `/skills/${slug}`]])]} />
      <Breadcrumbs parts={[{ href: "/skills", label: "Skills" }, { label: s.title }]} />
      <div className="mt-5"><Banner whole art={s.art} side={quiet(s.art)} title={<Words text={s.title} />} text={s.text}><div className="mt-6 flex flex-wrap gap-3"><a href="#example" className={buttonVariants({ className: "bg-white text-plate-ink" })}>{t("toExample")}</a><a href="#install" className={buttonVariants({ className: "border border-current bg-transparent text-current" })}>{t("toInstall")}</a></div></Banner></div>
      <section className="mt-10" aria-labelledby="use"><h2 id="use" className="text-3xl">{t("use")}</h2><p className="mt-2 max-w-measure text-muted">{t("what")}</p>
        <ol className="mt-7 grid gap-5 *:min-w-0 lg:grid-cols-3">{[steps.open, steps.ask, steps.read].map((x, n) => (
          <li key={x.title} className="flex flex-col"><div className="grid min-h-52 flex-1 content-center rounded-panel bg-surface-secondary p-5 sm:p-6">{mocks[n]}</div><h3 className="mt-4 text-xl font-semibold"><span className="mr-2.5 text-muted tabular-nums">{n + 1}</span>{x.title}</h3><p className="mt-1 text-muted lg:min-h-14">{x.text}</p></li>))}</ol></section>
      <section id="example" className="mt-20 scroll-mt-24"><h2 className="text-3xl">{t("example")}</h2><p className="mt-3 max-w-measure text-lg">{ex.story} <a href={ex.project.url} target="_blank" rel="noopener" className="prose-link text-base">{ex.project.name}</a></p>
        <div className="mt-8"><p className="mb-1.5 text-right text-sm text-muted">{t("lin")}</p><Bubble className="px-5 py-3 text-lg font-medium">{ex.question}</Bubble></div>
        <div className="mt-6 grid gap-5 *:min-w-0 lg:grid-cols-2">{sides.map((x) => (
          <div key={x.name} className={cn("flex flex-col rounded-panel p-6 sm:p-8", x.made ? "panel" : "bg-surface-secondary")}><h3 className="text-xl font-semibold">{x.name}</h3>
            <div className={cn("mt-4 mb-7 space-y-3.5", !x.made && "text-muted")}>{x.quotes.map((q) => <p key={q}>{q}</p>)}</div>
            <p className="mt-auto border-t border-border pt-5 text-lg leading-snug font-semibold text-pretty">{x.result}</p></div>))}</div>
        <p className="mt-4 max-w-measure text-sm text-muted">{ex.fair}</p>
        <h3 className="mt-14 text-2xl font-semibold">{t("page")}</h3><p className="mt-2 max-w-measure text-muted">{ex.page}</p>
        <div className="panel mt-6 overflow-hidden"><Made html={skillPage(s.demo, locale)} title={s.demo.title} /></div></section>
      <section className="mt-20" aria-labelledby="fits"><h2 id="fits" className="text-3xl">{t("fits")}</h2>
        <div className="mt-6 grid gap-x-14 gap-y-8 *:min-w-0 lg:grid-cols-2">{[{ name: t("good"), items: s.good, ok: true }, { name: t("poor"), items: s.poor, ok: false }].map((x) => <div key={x.name}><h3 className="text-xl font-semibold">{x.name}</h3><ul className="mt-3 space-y-2.5">{x.items.map((y) => <li key={y} className="flex items-start gap-3"><Icon name={x.ok ? "check" : "minus"} weight={x.ok ? "fill" : "bold"} className={cn("mt-1 size-5 shrink-0", x.ok ? "text-tool" : "text-muted")} />{y}</li>)}</ul></div>)}</div></section>
      <section id="install" className="panel mt-20 scroll-mt-24 p-6 sm:p-9"><h2 className="text-3xl">{t("install")}</h2><p className="mt-2 text-muted">{t("need")} <a href={claudeCodeUrl} target="_blank" rel="noopener" className="prose-link">{t("getCode")}</a></p>
        <ol className="mt-6 grid gap-x-10 gap-y-7 *:min-w-0 lg:grid-cols-2">{[{ text: t("one"), code: installPlugin }, { text: t("two"), code: `claude\n> ${ex.question}`, ask: true }].map((x, n) => <li key={x.text}><p className="flex gap-2.5 lg:min-h-14"><span className="font-semibold text-muted tabular-nums">{n + 1}</span>{x.text}</p><div className="mt-3 flex items-start gap-2 rounded-2xl bg-code-bg py-3 pr-2 pl-5"><code className="min-w-0 flex-1 py-1.5 text-sm leading-relaxed break-words whitespace-pre-wrap text-code-text">{x.code}</code>{x.ask ? null : <CopyButton iconOnly text={x.code} label={t("copy")} done={tl("copied")} />}</div></li>)}</ol>
        <p className="mt-6 text-sm text-muted">{t("privacy")} <a href={pluginUrl} className="prose-link">{t("source")}</a></p></section>
      <section className="mt-20 grid gap-x-14 gap-y-6 *:min-w-0 lg:grid-cols-[1fr_2fr]"><div><h2 className="text-3xl">{t("tested")}</h2></div>
        <div><p className="max-w-measure text-lg">{score.verdict}</p><div className="panel mt-6 overflow-hidden"><table className="w-full tabular-nums"><thead><tr className="text-sm text-muted *:px-4 *:py-3 *:font-medium sm:*:px-6"><th className="text-left"><span className="sr-only">{t("tested")}</span></th><th className="text-right sm:w-40">{t("plainShort")}</th><th className="text-right sm:w-40">{t("madeShort")}</th></tr></thead>
          <tbody>{rows.map((x) => <tr key={x.label} className="border-t border-border *:px-4 *:py-3.5 sm:*:px-6"><th scope="row" className="text-left font-normal">{x.label}</th><td className="text-right whitespace-nowrap text-muted sm:text-lg">{x.before}</td><td className="text-right font-semibold whitespace-nowrap sm:text-lg">{x.after}</td></tr>)}</tbody></table></div>
          <details className="mt-5"><summary className="cursor-pointer font-medium text-link">{t("howTitle")}</summary><p className="mt-2 max-w-measure text-muted">{t("how")}</p></details></div>
      </section>
      <section className="mt-20"><h2 className="text-3xl">{t("lessons")}</h2><ul className="mt-6 grid gap-x-5 gap-y-8 *:min-w-0 sm:grid-cols-3">{s.lessons.map((l) => <li key={l.slug}><Link href={`/learn/${l.slug}`} className="group block"><span className="block aspect-[3/2] overflow-hidden rounded-panel"><Art id={l.slug} className="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" /></span><span className="mt-3 block text-lg font-semibold group-hover:text-link">{l.title}</span></Link></li>)}</ul></section>
      {next !== s && <p className="mt-16 text-lg">{t("next")} <Link href={`/skills/${next.slug}`} className="prose-link font-semibold">{next.title}</Link></p>}
    </div>
  );
}
