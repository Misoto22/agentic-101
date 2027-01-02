import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { InsightNav } from "@/components/insights/nav";
import { PlaceHead } from "@/components/insights/place";
import { countries, data, olderPosts } from "@/lib/jobs";
export default async function Layout({ children, params }: LayoutProps<"/[locale]/insights">) {
  setRequestLocale((await params).locale as Locale); const t = await getTranslations("insights"), tn = await getTranslations("nav");
  return <div className="mx-auto max-w-page px-4 py-8 sm:px-8 lg:py-10"><InsightNav label={tn("insights")} overview={t("overview")} countries={countries} /><PlaceHead places={countries.map((id) => ({ id, note: t("collected", { date: data.collected, older: olderPosts(id) }) }))} />{children}</div>;
}
