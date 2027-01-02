import { FileMdIcon } from "@phosphor-icons/react/dist/ssr";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getInterview, getLesson, getParts, getPlan, getReading, getSkills, slugs } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Flag, TechIcon } from "@/components/brand";
import { CopyButton } from "@/components/copy-button";
import { ArtHero, hasArt, quiet, Phrases } from "@/components/art";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Icon, type IconName } from "@/components/icons";
import { OriginCard } from "@/components/origin";
import { BlockView } from "@/components/lesson/blocks";
import { Sources } from "@/components/lesson/sources";
import { NextLinks } from "@/components/lesson/route";
import { CourseDrawer, OutlineToggle } from "@/components/lesson/course-nav";
import { Inline } from "@/components/lesson/inline";
import type { Block, SectionKind } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { DoneButton, Quiz } from "@/components/lesson/quiz";
import { TocAside, TocInline, type TocItem } from "@/components/lesson/toc";
import { ReadingList } from "@/components/reading-list";
import { conceptShare, countries } from "@/lib/jobs";
import { author, issueUrl, siteUrl } from "@/lib/site";
import { datesOf } from "@/lib/dates";
import { cardOf, contentLicense, courseId, crumbs, JsonLd, languageTag, maker, pageMeta, pageUrl } from "@/lib/seo";
import { cn } from "@/lib/utils";

const kind: Record<SectionKind, [IconName, string]> = { idea: ["idea", "text-data"], mechanism: ["loop", "text-model"], example: ["flask", "text-tool"], practice: ["hammer", "text-harness"], tools: ["tool", "text-human"] };
/** What a block is called in the contents on the right: moving pictures, exercises and notes. Text, tables and code are left out. */
function entry(b: Localized<Block>, practice: string, gate: string): Omit<TocItem, "id"> | undefined {
  switch (b.type) {
    case "scene": return { title: b.scene.title, icon: "play" };
    case "reread": case "trials": case "chart": return { title: b.data.title, icon: "play" };
    case "sorter": return { title: practice, icon: "checklist" };
    case "gate": return { title: gate, icon: "shield" };
    case "note": return { title: b.title.replaceAll("`", ""), icon: b.tone === "warn" ? "warning" : b.tone === "example" ? "flask" : "idea" };
  }
}
/** Lessons about skills and about Claude Code lead to every skill. Other lessons lead to the skills that name them. */
const skillLessons = ["skills", "claude-code-dissected"];
const partId = (section: string, i: number) => `${section}-${i + 1}`;

export const generateStaticParams = () => slugs.map((slug) => ({ slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: PageProps<"/[locale]/learn/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale, l = getLesson(slug, locale); if (!l) return {};
  const meta = await pageMeta(locale, `/learn/${slug}`, { title: l.meta.title, description: `${l.meta.question} ${l.body?.essence ?? ""}`.trim(), article: true });
  return { ...meta, alternates: { ...meta.alternates, types: { "text/markdown": `/${locale}/learn/${slug}.md` } } };
}
export default async function Page({ params }: PageProps<"/[locale]/learn/[slug]">) {
  const { locale: raw, slug } = await params, locale = raw as Locale; setRequestLocale(locale);
  const l = getLesson(slug, locale, true); if (!l) notFound();
  const t = await getTranslations("learn"), tn = await getTranslations("nav"), tc = await getTranslations("countries"), tk = await getTranslations("concepts"), tw = await getTranslations("widget"), tg = await getTranslations("gate"), ti = await getTranslations("interview"), questions = getInterview(locale).filter((q) => q.lessons.some((x) => x.slug === slug)), plan = getPlan(locale), body = l.body, read = getReading(locale, slug), md = `/${locale}/learn/${slug}.md`, dates = datesOf(`/learn/${slug}`), side = hasArt(slug) ? quiet(slug) : l.n % 2 ? "left" as const : "right" as const;
  const toc: TocItem[] = body ? [...body.sections.map((s) => ({ id: s.id, title: s.title, icon: kind[s.kind][0], tone: kind[s.kind][1], subs: s.blocks.flatMap((b, i) => { const x = entry(b, tw("practice"), tg("title")); return x ? [{ id: partId(s.id, i), ...x }] : []; }) })), { id: "tools", title: t("tools"), icon: "tool" }, { id: "quiz", title: t("quiz"), icon: "graduate" }, ...(read.length ? [{ id: "reading", title: t("reading"), icon: "books" as const }] : []), { id: "sources", title: t("sources"), icon: "file" }] : [];
  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_11rem] xl:gap-7 min-[94rem]:grid-cols-[minmax(0,1fr)_13rem] min-[94rem]:gap-12">
    <article className="w-full min-w-0 pb-4 lg:pb-6">
        <JsonLd data={[{ "@type": ["Article", "LearningResource"], headline: l.meta.title, description: body?.essence ?? l.meta.question, url: pageUrl(locale, `/learn/${slug}`), image: siteUrl + cardOf(locale, `/learn/${slug}`), inLanguage: languageTag[locale], learningResourceType: "Lesson", educationalLevel: l.meta.advanced ? "Advanced" : "Beginner", isAccessibleForFree: true, timeRequired: `PT${l.meta.minutes}M`, isPartOf: { "@id": courseId(locale) }, author: maker, license: contentLicense, datePublished: dates?.published, dateModified: dates?.modified, citation: body?.sources.map((s) => s.url) }, crumbs(locale, [[tn("learn"), "/learn"], [l.part.title, `/learn#${l.meta.part}`], [l.meta.title, `/learn/${slug}`]])]} />
        <div className="crumb-bar sticky top-header z-20 md:before:absolute md:before:inset-x-0 md:before:-top-6 md:before:h-6 md:before:bg-background -mx-4 mb-2 flex h-crumbs items-center justify-between gap-3 bg-background px-4 sm:-mx-1 sm:px-1">
          <OutlineToggle /><Breadcrumbs parts={[{ href: "/learn", label: tn("learn") }, { href: `/learn#${l.meta.part}`, label: l.part.title }, { label: `${l.no} ${l.meta.title}` }]} /><CourseDrawer parts={getParts(locale)} plan={plan} />
        </div>
        <header><ArtHero art={slug} side={side} icon={l.meta.icon} plate={l.partIndex} className="flex flex-col-reverse md:flex-col md:justify-center">
          <div className={cn("p-6 sm:p-9 md:min-h-72 md:w-[46%] md:content-center", side === "right" && "md:ml-auto")}>
            <p aria-hidden className="text-2xl font-semibold tabular-nums opacity-85">{l.no}</p><h1 className="mt-1 text-3xl sm:text-4xl"><Phrases text={l.meta.title} /></h1><p className="mt-3 text-lg text-balance">{l.meta.question}</p><p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium"><Icon name="timer" weight="bold" className="size-4.5" />{t("minutes", { n: l.meta.minutes })}<span aria-hidden>·</span><Link href="/about" className="hover:underline">{t("by", { name: author.name })}</Link>{dates ? <><span aria-hidden>·</span><time dateTime={dates.modified}>{t("updated", { date: new Intl.DateTimeFormat(locale === "en" ? "en-AU" : locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(dates.modified)) })}</time></> : null}{l.meta.advanced ? <span className="rounded-full border border-current px-2.5 py-0.5">{t("advanced")}</span> : null}</p></div>
        </ArtHero></header>
        {body ? (
          <>
            <div className="mt-6 flex flex-wrap items-start justify-between gap-x-10 gap-y-4"><div className="max-w-measure flex-1 basis-96"><p className="text-sm font-medium text-muted">{t("essence")}</p><p className="mt-1 text-2xl leading-snug font-semibold tracking-tight"><Inline text={body.essence} /></p></div>
              <div className="flex flex-wrap gap-1"><CopyButton from={md} label={t("copy")} done={t("copied")} /><a href={md} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted hover:text-foreground"><FileMdIcon aria-hidden className="size-4.5" />{t("markdown")}</a></div></div>
            {l.meta.needs?.length ? <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm"><span className="text-muted">{t("needs")}</span>{getParts(locale).flatMap((p) => p.lessons).filter((x) => l.meta.needs!.includes(x.slug)).map((x) => <Link key={x.slug} href={`/learn/${x.slug}`} className="flex items-center gap-1.5 rounded-full bg-surface-secondary px-3 py-1 hover:text-link"><Icon name={x.icon} className="size-4 text-data" />{x.no} {x.title}</Link>)}</p> : null}
            {l.origin ? <div className="mt-8"><OriginCard large origin={l.origin} /></div> : null}
            <div className="mt-6">            <TocInline items={toc} /></div>
            {body.sections.map((s, n) => { const k = s.kind; return <section key={s.id} aria-labelledby={s.id} className="mt-16"><p className={cn("flex items-center gap-2.5 text-sm font-medium", kind[k][1])}><span className="icon-tile size-8"><Icon name={kind[k][0]} weight="fill" className="size-5" /></span>{l.no}.{n + 1} {t(`kinds.${k}`)}{s.advanced ? <span className="rounded-full bg-surface-secondary px-2 py-0.5 text-xs font-medium text-muted">{t("advanced")}</span> : null}</p><h2 id={s.id} className="mt-3 mb-5 scroll-mt-12 text-3xl">{s.title}</h2><div className="space-y-5">{s.blocks.map((b, i) => <div key={i} id={partId(s.id, i)}><BlockView block={b} /></div>)}</div></section>; })}
            {l.meta.concept ? (
              <aside className="panel mt-14 p-5"><p className="font-medium">{t("demand", { skill: tk(l.meta.concept as "mcp") })}</p>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">{countries.map((c) => ({ c, n: conceptShare(l.meta.concept!, c) })).sort((a, b) => b.n - a.n).map(({ c, n }) => <li key={c}><Link href={`/insights/${c.toLowerCase()}`} className="flex items-center gap-2.5 hover:text-link"><Flag country={c} className="size-6" /><span className="text-sm leading-tight"><span className="block font-mono font-medium tabular-nums">{n}%</span><span className="text-xs text-muted">{tc(c as "AU")}</span></span></Link></li>)}</ul>
                <p className="mt-4 text-xs text-muted">{t("demandNote")}</p></aside>
            ) : null}
            <section className="mt-14" aria-labelledby="tools"><h2 id="tools" className="text-3xl">{t("tools")}</h2><p className="mt-1 mb-5 text-muted">{t("toolsNote")}</p>
              <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{body.tools.map((x) => <li key={x.name}><a href={x.url} className="panel flex h-full gap-3.5 p-4 transition-colors hover:border-foreground/40"><TechIcon id={x.brand} label={x.name} className="size-10" /><span><span className="block font-medium">{x.name}</span><span className="block text-sm text-muted">{x.text}</span></span></a></li>)}</ul>
              {getSkills(locale).filter((s) => skillLessons.includes(slug) || s.lessons.some((x) => x.slug === slug)).map((s) => <p key={s.slug} className="mt-5">{t("skillFor")}: <Link href={`/skills/${s.slug}`} className="prose-link font-medium">{s.title}</Link></p>)}</section>
            <section className="mt-14" aria-labelledby="quiz"><h2 id="quiz" className="text-3xl">{t("quiz")}</h2><p className="mt-1 mb-5 text-muted">{t("quizNote", { n: body.quiz.length })}</p><Quiz items={body.quiz} />{questions.length ? <div className="mt-6"><p className="text-sm font-medium">{ti("practise")}</p><ul className="mt-1">{questions.map((q) => <li key={q.slug}><Link href={`/interview/${q.slug}`} className="flex items-center gap-2.5 border-b border-border py-2.5 hover:text-link"><Icon name="chats" weight="fill" className="size-5 shrink-0 text-tool" />{q.title}</Link></li>)}</ul></div> : null}</section>
            {read.length ? <section className="mt-14" aria-labelledby="reading"><h2 id="reading" className="mb-5 text-3xl">{t("reading")}</h2><ReadingList items={read.slice(0, 3)} /></section> : null}
            <section className="mt-14" aria-labelledby="sources"><h2 id="sources" className="mb-4 text-3xl">{t("sources")}</h2><Sources items={body.sources} /></section>
          </>
        ) : <p className="panel mt-10 p-6 text-muted">{t("writing")}</p>}
        <div className="mt-14 flex flex-col items-center gap-3"><DoneButton slug={slug} />
          <a href={issueUrl(t("mistakeTitle", { lesson: `${l.no} ${l.meta.title}` }), t("mistakeBody", { url: pageUrl(locale, `/learn/${slug}`) }))} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted hover:text-foreground"><Icon name="flag" className="size-4.5" />{t("mistake")}</a></div>
        <NextLinks plan={plan} slug={slug} prev={l.prev} next={l.next} />
    </article>
    <TocAside items={toc} />
    </div>
  );
}
