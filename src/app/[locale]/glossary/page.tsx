import { getTranslations, setRequestLocale } from "next-intl/server";
import { getGlossary } from "@/content";
import type { Locale } from "@/i18n/routing";
import { GlossaryList } from "@/components/glossary/glossary-list";
import { JsonLd, languageTag, pageMeta, pageUrl } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/glossary">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "glossary" }); return pageMeta(locale, "/glossary", { description: t("lead") }); }
export default async function Page({ params }: PageProps<"/[locale]/glossary">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  const t = await getTranslations("glossary"), tn = await getTranslations("nav"), groups = getGlossary(locale);
  return (
    <div className="mx-auto max-w-page px-4 py-10 sm:px-8 lg:py-14">
      <JsonLd data={{ "@type": "DefinedTermSet", name: tn("glossary"), url: pageUrl(locale, "/glossary"), inLanguage: languageTag[locale], hasDefinedTerm: groups.flatMap((g) => g.terms).map((x) => ({ "@type": "DefinedTerm", name: x.term, description: x.text, url: pageUrl(locale, `/glossary#${x.id}`) })) }} />
      <h1 className="text-4xl sm:text-5xl">{tn("glossary")}</h1><p className="mt-3 max-w-measure text-lg text-muted">{t("lead")}</p>
      <GlossaryList groups={groups} />
    </div>
  );
}
