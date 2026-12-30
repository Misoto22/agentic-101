import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Banner, pick } from "@/components/art";
import { CopyButton } from "@/components/copy-button";
import { Icon, type IconName } from "@/components/icons";
import { pageMeta } from "@/lib/seo";
import { repoUrl, siteUrl } from "@/lib/site";
export async function generateMetadata({ params }: PageProps<"/[locale]/agents">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "agents" }); return pageMeta(locale, "/agents", { title: t("title"), description: t("lead") }); }
export default async function Page({ params }: PageProps<"/[locale]/agents">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale); const t = await getTranslations("agents"), tl = await getTranslations("learn");
  const Code = ({ text }: { text: string }) => <div className="mt-3 flex items-start gap-2 rounded-lg bg-code-bg py-1.5 pr-1.5 pl-4"><code className="min-w-0 flex-1 py-1.5 text-xs leading-relaxed break-words whitespace-pre-wrap text-code-text">{text}</code><CopyButton iconOnly text={text} label={t("copy")} done={tl("copied")} /></div>;
  const cards: { icon: IconName; title: string; text: string; code: string[] }[] = [
    { icon: "plug", title: t("mcpTitle"), text: t("mcpText"), code: [`claude mcp add --transport http agentic-101 ${siteUrl}/mcp`] },
    { icon: "file", title: t("mdTitle"), text: t("mdText"), code: [`${siteUrl}/llms.txt`, `${siteUrl}/${locale}/learn/agent-loop.md`] },
    { icon: "json", title: t("dataTitle"), text: t("dataText"), code: [`${siteUrl}/api/market/au.json`] },
    { icon: "message", title: t("promptTitle"), text: "", code: [t("prompt", { url: siteUrl })] },
  ];
  const skills: { name: string; title: string; text: string; ask?: string }[] = [
    { name: "research-similar", title: t("skillResearch"), text: t("skillResearchText"), ask: t("skillResearchAsk") },
    { name: "study-repo", title: t("skillStudy"), text: t("skillStudyText"), ask: t("skillStudyAsk") },
    { name: "review-project", title: t("skillReview"), text: t("skillReviewText") },
    { name: "improve-project", title: t("skillImprove"), text: t("skillImproveText") },
    { name: "write-resume", title: t("skillResume"), text: t("skillResumeText"), ask: t("skillResumeAsk") },
  ];
  return <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6"><Banner side="right" art={pick("page-agents", "context-window")} title={t("title")} text={t("lead")} />
    <section className="mt-14"><h2 className="flex items-center gap-3 text-xl font-semibold"><Icon name="notebook" className="size-7 text-model" />{t("skillsTitle")}</h2><p className="mt-1.5 max-w-prose text-muted">{t("skillsText")}</p>
      <div className="panel mt-5 p-5"><h3 className="text-lg font-semibold">{t("skillsInstall")}</h3><Code text={`claude plugin marketplace add ${repoUrl.replace("https://github.com/", "")}\nclaude plugin install agentic-101@agentic-101`} /><p className="mt-3 text-muted">{t("skillsNote")} <a href={`${repoUrl}/tree/main/plugins/agentic-101`} className="prose-link">{t("skillsSource")}</a></p></div>
      <div className="mt-5 grid gap-5 *:min-w-0 sm:grid-cols-2">{skills.map((s) => <section key={s.name} className="panel flex flex-col p-5 sm:first:col-span-2"><h3 className="text-lg font-semibold">{s.title}</h3><p className="mt-1.5 mb-auto text-muted">{s.text}</p><Code text={["/agentic-101:" + s.name, s.ask].filter(Boolean).join(" ")} /></section>)}</div></section>
    <div className="mt-12 grid gap-5 *:min-w-0 lg:grid-cols-2">{cards.map((c) => <section key={c.title} className="panel p-5"><h2 className="flex items-center gap-3 text-xl font-semibold"><Icon name={c.icon} className="size-7 text-model" />{c.title}</h2>{c.text ? <p className="mt-1.5 text-muted">{c.text}</p> : null}{c.code.map((x) => <Code key={x} text={x} />)}</section>)}</div>
    <h2 className="mt-12 mb-4 text-xl font-semibold">{t("toolsTitle")}</h2><dl className="panel divide-y divide-border">{([["search_lessons", "t1"], ["get_lesson", "t2"], ["get_market", "t3"]] as const).map(([n, k]) => <div key={n} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[12rem_1fr]"><dt><code className="prose-code">{n}</code></dt><dd className="text-muted">{t(k)}</dd></div>)}</dl></div>;
}
