import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@heroui/styles";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getOrbs, getParts, getPaths, getRecipes, getRoutes } from "@/content";
import data from "@/data/paths.json";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Banner, pick } from "@/components/art";
import { Flag } from "@/components/brand";
import { Icon } from "@/components/icons";
import { FollowRoute } from "@/components/lesson/route";
import { OrbMix } from "@/components/paths/orb-mix";
import { countries, pct } from "@/lib/jobs";
import { languageLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

const tones = ["text-model", "text-harness", "text-tool", "text-data", "text-human", "text-neutral"];
export async function generateMetadata({ params }: PageProps<"/[locale]/paths">) { const t = await getTranslations({ locale: (await params).locale as Locale, namespace: "paths" }); return { title: t("title"), description: t("lead"), alternates: languageLinks("/paths") }; }
export default async function Page({ params }: PageProps<"/[locale]/paths">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  const t = await getTranslations("paths"), tc = await getTranslations("countries"), lessons = new Map(getParts(locale).flatMap((p) => p.lessons).map((l) => [l.slug, l])), routes = getRoutes(locale), tr = await getTranslations("route"), orbs = getOrbs(locale), recipes = getRecipes(locale), titles = Object.values(data.designEngineerTitles).reduce((a, b) => a + b, 0);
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
                <p className="mt-4 text-sm font-medium">{t("keep")}</p><p className="text-muted">{p.keep}</p>
                <div className="mt-6 rounded-2xl bg-surface-secondary p-5"><p className="text-sm font-medium">{t("build")}</p><p className="mt-1">{p.build}</p></div>
              </div>
              <div>
                <p className="mb-3 text-sm font-medium">{t("learn")}</p>
                <ol className="overflow-hidden rounded-panel border border-(--panel-line)">
                  {p.learn.map((s, k) => { const l = lessons.get(s)!; return <li key={s} className="border-b border-border last:border-0"><Link href={`/learn/${s}`} className="group flex items-center gap-4 px-4 py-3 transition-colors hover:bg-surface-secondary"><span className="w-4 text-center text-sm text-muted tabular-nums">{k + 1}</span><Icon name={l.icon} weight="fill" className={cn("size-6 shrink-0", tones[i])} /><span className="min-w-0 flex-1"><span className="block font-medium">{l.title}</span><span className="block text-sm text-muted">{l.question}</span></span><ArrowRightIcon aria-hidden className="size-4 text-muted transition-transform group-hover:translate-x-1" /></Link></li>; })}
                </ol>
                <FollowRoute id={p.id} first={routes.find((r) => r.id === p.id)!.lessons[0].slug} className={cn(buttonVariants({ variant: "primary" }), "mt-4")}>{tr("follow")}</FollowRoute>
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
