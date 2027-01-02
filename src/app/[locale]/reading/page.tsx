import { getTranslations, setRequestLocale } from "next-intl/server";
import { getReading } from "@/content";
import type { Locale } from "@/i18n/routing";
import { Banner, pick } from "@/components/art";
import { ReadingList } from "@/components/reading-list";
import { pageMeta } from "@/lib/seo";
export async function generateMetadata({ params }: PageProps<"/[locale]/reading">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "reading" }); return pageMeta(locale, "/reading", { description: t("lead") }); }
export default async function Page({ params }: PageProps<"/[locale]/reading">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale); const t = await getTranslations("reading"), tn = await getTranslations("nav"), items = getReading(locale);
  return <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6"><Banner side="left" art={pick("page-reading", "memory")} title={tn("reading")} text={t("lead")} />
    {(["start", "build", "deep"] as const).map((k, i) => <section key={k} className="mt-20" aria-labelledby={k}><h2 id={k} className="mb-7 text-3xl font-semibold">{t(k)}</h2><ReadingList lead={i === 0} items={items.filter((r) => r.level === k)} /></section>)}</div>;
}
