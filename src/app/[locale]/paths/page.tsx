import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@heroui/styles";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getInterview, getOrbs, getParts, getPaths, getRecipes, getPlan } from "@/content";
import data from "@/data/paths.json";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Banner, pick } from "@/components/art";
import { Flag } from "@/components/brand";
import { Icon } from "@/components/icons";
import { FollowRoute } from "@/components/lesson/route";
import { OrbMix } from "@/components/paths/orb-mix";
import { countries, pct } from "@/lib/jobs";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

const tones = ["text-model", "text-harness", "text-tool", "text-data", "text-human", "text-neutral"];
export async function generateMetadata({ params }: PageProps<"/[locale]/paths">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "paths" }); return pageMeta(locale, "/paths", { title: t("title"), description: t("lead") }); }
export default async function Page({ params }: PageProps<"/[locale]/paths">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  const t = await getTranslations("paths"), tc = await getTranslations("countries"), lessons = new Map(getParts(locale).flatMap((p) => p.lessons).map((l) => [l.slug, l])), plan = getPlan(locale), tcon = await getTranslations("concepts"), tr = await getTranslations("route"), ti = await getTranslations("interview"), questions = getInterview(locale), orbs = getOrbs(locale), recipes = getRecipes(locale), titles = Object.values(data.designEngineerTitles).reduce((a, b) => a + b, 0);
  return (
    <div className="mx-auto max-w-page px-4 py-6 sm:px-8 lg:py-8">
      <Banner art={pick("page-paths", "permissions")} title={t("title")} text={t("lead")} />
      <section aria-labelledby="mix" className="mt-14"><h2 id="mix" className="text-3xl">{t("mix")}</h2><p className="mt-2 max-w-measure text-muted">{t("mixText")}</p><OrbMix orbs={orbs} recipes={recipes} /></section>
      <h2 className="mt-20 text-3xl">{t("listTitle")}</h2><p className="mt-2 max-w-measure text-muted">{t("listText")}</p>
      <ol className="mt-12 space-y-16">
        {getPaths(locale).map((p, i) => {
          const by = data.paths[p.id], all = Object.values(by), n = all.reduce((a, x) => a + x.posts, 0), ai = pct(all.reduce((a, x) => a + x.ai, 0), n);
          return (
            <li key={p.id} id={p.id} className="scroll-mt-24"><section aria-labelledby={`h-${p.id}`} className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.25fr]">
              <div>
                <span className={cn("icon-tile size-12", tones[i])}><Icon name={p.icon} weight="fill" className="size-7" /></span>
                <p className="mt-4 text-muted">{p.from}</p>
                <h3 id={`h-${p.id}`} className="flex items-center gap-2.5 text-3xl"><ArrowRightIcon aria-hidden weight="bold" className={cn("size-6 shrink-0", tones[i])} />{p.to}</h3>
                <ul aria-label={t("madeOf")} className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">{recipes.find((r) => r.id === p.id)!.made.map((m) => <li key={m} className="flex items-center gap-1.5"><span aria-hidden className="size-3 rounded-full" style={{ background: `var(--orb-${m})` }} />{orbs.find((o) => o.id === m)!.label}</li>)}</ul>
                <p className="mt-4 text-sm font-medium">{t("keep")}</p><p className="text-muted">{p.keep}</p><p className="mt-3">{p.focus}</p>
                <p className="mt-5 text-sm font-medium">{t("needs")}</p>
                <dl className="mt-2 grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1.5 text-sm">{data.needs[p.id].top.map((x) => <div key={x.id} className="contents"><dt>{tcon(x.id as "rag")}</dt><dd aria-hidden className="h-1.5 rounded-full bg-surface-tertiary"><span className={cn("block h-full rounded-full bg-current", tones[i])} style={{ width: `${x.share}%` }} /></dd><dd className="text-right text-muted tabular-nums">{x.share}%</dd></div>)}</dl>
                <p className="mt-2 text-xs text-muted">{t("needsNote", { n: data.needs[p.id].posts })}</p>
                <div className="mt-6 rounded-2xl bg-surface-secondary p-5"><p className="text-sm font-medium">{t("build")}</p><p className="mt-1">{p.build}</p></div>
              </div>
              <div>
                <p className="mb-3 text-sm font-medium">{t("learn")}</p>
                <ol className="grid gap-x-8 sm:grid-cols-2">
                  {p.learn.map((s, k) => { const l = lessons.get(s)!; return <li key={s}><Link href={`/learn/${s}`} className="flex items-center gap-3 border-t border-border py-2 hover:text-link"><span className="w-5 text-sm text-muted tabular-nums">{k + 1}</span><Icon name={l.icon} weight="fill" className={cn("size-5 shrink-0", tones[i])} /><span className="min-w-0 flex-1 font-medium">{l.title}</span></Link></li>; })}
                </ol>
                <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted"><span className="font-medium text-foreground">{tr("more")}</span>{p.more.map((s) => <Link key={s} href={`/learn/${s}`} className="hover:text-link">{lessons.get(s)!.title}</Link>)}</p>
                <p className="mt-5 text-sm font-medium">{ti("practise")}</p><ul className="mt-1.5 space-y-1.5 text-sm">{questions.filter((q) => q.directions.includes(p.id)).slice(0, 3).map((q) => <li key={q.slug}><Link href={`/interview/${q.slug}`} className="flex items-center gap-2 hover:text-link"><Icon name="chats" weight="fill" className={cn("size-4 shrink-0", tones[i])} />{q.title}</Link></li>)}</ul>
                <FollowRoute plan={plan} aim={p.id} className={cn(buttonVariants({ variant: "primary" }), "mt-5")}>{tr("follow")}</FollowRoute>
                <div className="mt-6 flex flex-wrap items-end gap-x-8 gap-y-3">
                  <p><span className="block text-3xl font-semibold tracking-tight tabular-nums">{ai}%</span><span className="text-sm text-muted">{t("ai")}</span></p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">{countries.map((c) => { const x = by[c as "AU"]; return <li key={c} className="flex items-center gap-2"><Flag country={c} className="size-5" />{tc(c as "AU")}<span className="font-medium tabular-nums">{pct(x.ai, x.posts)}%</span><span className="text-muted tabular-nums">({x.posts})</span></li>; })}</ul>
                </div>
                {p.note ? <p className="mt-4 text-sm text-muted">{p.note.replace("{n}", String(titles))}</p> : null}
              </div>
            </section></li>
          );
        })}
      </ol>
      <p className="mt-16 max-w-measure text-sm text-muted">{t("method")}</p>
    </div>
  );
}
