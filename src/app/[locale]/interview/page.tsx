import { getTranslations, setRequestLocale } from "next-intl/server";
import { getInterview } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Banner, pick } from "@/components/art";
import { conceptIcons, Icon } from "@/components/icons";
import { Waitlist } from "@/components/interview/waitlist";
import { pageMeta } from "@/lib/seo";

const tones = ["text-model", "text-harness", "text-tool", "text-human", "text-data"];
export async function generateMetadata({ params }: PageProps<"/[locale]/interview">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "interview" }); return pageMeta(locale, "/interview", { description: t("lead") }); }
export default async function Page({ params }: PageProps<"/[locale]/interview">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale); const t = await getTranslations("interview"), tn = await getTranslations("nav"), tk = await getTranslations("concepts"), items = getInterview(locale);
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <Banner side="left" art={pick("page-interview", "evals")} title={tn("interview")} text={t("lead")} />
      <section className="mt-14" aria-labelledby="questions"><h2 id="questions" className="text-3xl">{t("listTitle", { n: items.length })}</h2><p className="mt-2 max-w-measure text-muted">{t("listText")}</p>
        <ol className="mt-8 grid gap-3 md:grid-cols-2">{items.map((q, i) => <li key={q.slug}><Link href={`/interview/${q.slug}`} className="lift flex h-full gap-4 rounded-3xl bg-surface-secondary p-5"><span className={`icon-tile size-12 ${tones[i % tones.length]}`}><Icon name={conceptIcons[q.concept]} weight="fill" className="size-7" /></span><span className="min-w-0"><span className="block text-sm text-muted">{tk(q.concept as "rag")}</span><span className="mt-0.5 block text-lg leading-snug font-semibold">{q.title}</span><span className="mt-2 block text-sm text-muted">{t("suits", { list: q.roles.map((r) => r.name).join(t("comma")) })}</span></span></Link></li>)}</ol></section>
      <Waitlist />
      <p className="mt-8 max-w-measure text-sm text-muted">{t("note")}</p>
    </div>
  );
}
