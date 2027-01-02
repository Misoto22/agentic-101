import { setRequestLocale } from "next-intl/server";
import { getAbout } from "@/content";
import type { Locale } from "@/i18n/routing";
import { TextPage } from "@/components/text-page";
import { data } from "@/lib/jobs";
import { JsonLd, languageTag, maker, pageMeta, pageUrl, site } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) { const locale = (await params).locale as Locale, { title, lead } = getAbout(locale); return pageMeta(locale, "/about", { title, description: lead }); }
export default async function Page({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  const about = getAbout(locale), fill = (x: string) => x.replace("{count}", String(data.rows.length)).replace("{date}", data.collected);
  const page = { ...about, sections: about.sections.map((s) => ({ ...s, text: s.text.map(fill) })) };
  return <><JsonLd data={{ "@type": "AboutPage", name: page.title, description: page.lead, url: pageUrl(locale, "/about"), inLanguage: languageTag[locale], about: { "@id": site["@id"] }, author: maker }} /><TextPage page={page} /></>;
}
