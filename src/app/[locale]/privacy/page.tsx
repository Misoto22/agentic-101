import { setRequestLocale } from "next-intl/server";
import { getPrivacy } from "@/content";
import type { Locale } from "@/i18n/routing";
import { TextPage } from "@/components/text-page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">) { const locale = (await params).locale as Locale, { title, lead } = getPrivacy(locale); return pageMeta(locale, "/privacy", { title, description: lead }); }
export default async function Page({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  return <TextPage page={getPrivacy(locale)} />;
}
