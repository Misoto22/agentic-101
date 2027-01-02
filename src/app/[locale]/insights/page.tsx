import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { sectorZh } from "@/content/sectors";
import { localize } from "@/lib/localize";
import { AiShareChart, LevelShift, MarketTop, Movers, RoleShare, TrendChart } from "@/components/insights/charts";
import { Banner, pick, plates } from "@/components/art";
import { Icon, type IconName } from "@/components/icons";
import { conceptIds, countries, data, olderPosts, rows, rowsOf, shares } from "@/lib/jobs";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/insights">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "insights" }); return pageMeta(locale, "/insights", { description: t("lead", { count: rows.length }) }); }
const Source = ({ label, links }: { label: string; links: [string, string][] }) => <p className="mt-3 text-xs text-muted">{label}: {links.map(([n, u], i) => <span key={u}>{i ? ", " : ""}<a className="prose-link" href={u}>{n}</a></span>)}</p>;
export default async function Page({ params }: PageProps<"/[locale]/insights">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  const t = await getTranslations("insights"), tn = await getTranslations("nav"), tc = await getTranslations("countries"), total = shares(rows, 5, conceptIds.length), order = conceptIds.map((_, i) => i).sort((a, b) => total[b] - total[a]);
  const matrix = { concepts: order.map((i) => conceptIds[i]), countries: countries.map((id) => { const rs = rowsOf(id), s = shares(rs, 5, conceptIds.length); return { id, jobs: rs.length, shares: order.map((i) => s[i]) }; }) };
  const names = locale === "en" ? {} : localize(Object.fromEntries(Object.entries(sectorZh).map(([k, zh]) => [k, { en: k, zh }])), locale);
  const HL = "https://github.com/hiring-lab/job_postings_tracker";
  const sections: { id: string; icon: IconName; title: string; text?: string; body: React.ReactNode; note?: string; links?: [string, string][] }[] = [
    { id: "trend", icon: "chart", title: t("trendTitle"), body: <TrendChart />, links: [["Indeed Hiring Lab", HL]] },
    { id: "movers", icon: "scales", title: t("moversTitle"), text: t("moversText"), body: <Movers names={names} />, links: [["Indeed Hiring Lab", HL]] },
    { id: "levels", icon: "stairs", title: t("levelTitle"), body: <LevelShift />, links: [["Burning Glass Institute, Girls Who Code (Fortune)", "https://fortune.com/2026/12/08/young-workers-ai-entry-level-software-jobs-bar-going-up-burning-glass-girls-who-code/"], ["Indeed Hiring Lab", "https://hiringlab.indeed.com/2026/07/23/the-labor-market-is-tilting-toward-seniority/"]] },
    { id: "ai", icon: "sparkle", title: t("aiTitle"), text: t("aiText"), body: <AiShareChart />, links: [["Indeed Hiring Lab AI Tracker", "https://github.com/hiring-lab/ai-tracker"]] },
    { id: "roles", icon: "robot", title: t("spreadTitle"), text: t("spreadText"), body: <RoleShare />, note: t("partial") },
    { id: "markets", icon: "globe", title: t("compareTitle"), text: t("compareText"), body: <MarketTop data={matrix} />, note: `${t("period", { list: countries.map((c) => `${tc(c as "AU")} ${olderPosts(c)}/${rowsOf(c).length}`).join(locale === "en" ? ", " : "、") })} ${t("partial")}` },
  ];
  return (
    <>
      <Banner side="right" art={pick("page-insights", "how-a-model-works")} title={tn("insights")} text={t("lead", { count: rows.length })} />
      <ul className="mt-12 grid gap-4 md:grid-cols-3">{(["mean1", "mean2", "mean3"] as const).map((k, i) => <li key={k} className={`flex gap-4 rounded-panel p-5 font-medium text-plate-ink ${plates[[3, 0, 1][i]]}`}><Icon weight="fill" name={(["tree", "hammer", "compass"] as const)[i]} className="size-8 shrink-0" />{t(k)}</li>)}</ul>
      <div className="mt-20 space-y-20">{sections.map((s) => <section key={s.id} className="reveal" aria-labelledby={s.id}><h2 id={s.id} className="flex items-start gap-3 text-3xl font-semibold">{s.title}</h2>{s.text ? <p className="mt-2 text-muted">{s.text}</p> : null}<div className="mt-5">{s.body}</div>{s.links ? <Source label={t("source")} links={s.links} /> : null}{s.note ? <p className="mt-3 text-xs text-muted">{s.note}</p> : null}</section>)}
        <section id="method" className="border-t border-border pt-8 text-sm text-muted"><h2 className="mb-3 text-lg font-semibold text-foreground">{t("method")}</h2><ul className="max-w-measure list-disc space-y-1.5 pl-5"><li>{t("method1", { count: rows.length, date: data.collected })}</li><li>{t("method2")}</li><li>{t("method3")}</li></ul></section></div>
    </>
  );
}
