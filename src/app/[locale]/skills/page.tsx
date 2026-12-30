import { getTranslations, setRequestLocale } from "next-intl/server";
import { getSkills } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Art, Banner, pick, Words } from "@/components/art";
import { Icon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[locale]/skills">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "skills" }); return pageMeta(locale, "/skills", { title: t("title"), description: t("lead") }); }
/** What a skill is, and one card per skill. The page of each skill explains the rest. */
export default async function Page({ params }: PageProps<"/[locale]/skills">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale); const t = await getTranslations("skills"), items = getSkills(locale), alone = items.length === 1;
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <Banner whole side="right" art={pick("page-skills", "skills")} title={<Words text={t("title")} />} text={t("lead")} />
      <ul className={cn("mt-14 grid gap-x-10 gap-y-14 *:min-w-0", !alone && "lg:grid-cols-2")}>{items.map((s) => (
        <li key={s.slug}><Link href={`/skills/${s.slug}`} className={cn("group flex h-full flex-col gap-6", alone && "lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-14")}>
          <span className="block aspect-[3/2] overflow-hidden rounded-panel"><Art id={s.art} className="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" /></span>
          <span className="block"><span className="block text-2xl leading-snug font-semibold text-balance group-hover:text-link sm:text-3xl">{s.title}</span><span className="mt-3 block max-w-measure text-lg text-muted">{s.text}</span><span className="mt-6 flex items-center gap-1.5 font-medium text-link underline-offset-4 group-hover:underline">{t("open")}<Icon name="right" weight="bold" className="size-4" /></span></span>
        </Link></li>))}</ul>
    </div>
  );
}
