import { getTranslations, setRequestLocale } from "next-intl/server";
import { getSkills } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Art, Banner, pick, Words } from "@/components/art";
import { Icon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[locale]/skills">) { const locale = (await params).locale as Locale, t = await getTranslations({ locale, namespace: "skills" }); return pageMeta(locale, "/skills", { description: t("lead") }); }
/** One colour per group. */
const tones = { learn: "text-model", make: "text-harness", found: "text-human" };
/** What a skill is, and one card per skill, in three groups. The page of each skill explains the rest. */
export default async function Page({ params }: PageProps<"/[locale]/skills">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale); const t = await getTranslations("skills"), tn = await getTranslations("nav"), all = getSkills(locale);
  return (
    <div className="mx-auto max-w-page px-4 py-4 sm:px-8 lg:py-6">
      <Banner whole side="right" art={pick("page-skills", "skills")} title={<Words text={tn("skills")} />} text={t("lead")} />
      {(["learn", "make", "found"] as const).map((g) => { const items = all.filter((s) => s.group === g), alone = items.length === 1; return (
        <section key={g} className="mt-16 lg:mt-20" aria-labelledby={`g-${g}`}><h2 id={`g-${g}`} className="text-3xl">{t(`groups.${g}.title`)}</h2><p className="mt-2 max-w-measure text-lg text-muted">{t(`groups.${g}.text`)}</p>
          {/* Two large cards, then three smaller ones, so that five fill their rows. */}
          <ul className={cn("mt-8 grid gap-x-8 gap-y-12 *:min-w-0", !alone && "sm:grid-cols-2 lg:grid-cols-6")}>{items.map((s, i) => (
            <li key={s.slug} className={cn(!alone && (i < 2 ? "lg:col-span-3" : "lg:col-span-2"))}><Link href={`/skills/${s.slug}`} className={cn("group flex h-full flex-col gap-5", alone && "lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-14")}>
              <span className="relative block"><span className="block aspect-[3/2] overflow-hidden rounded-panel"><Art id={s.art} className="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" /></span>
                {/* What a person would say to get it. */}
                <span className="absolute right-4 -bottom-5 max-w-[85%] rounded-2xl rounded-br-md bg-foreground px-4 py-2.5 leading-snug font-medium text-background shadow-lg">{s.say}</span></span>
              <span className="flex flex-1 gap-4 pt-4"><span className={cn("icon-tile size-12 shrink-0", tones[g])}><Icon name={s.icon} weight="fill" className="size-7" /></span><span className="flex min-w-0 flex-1 flex-col">{(s.stage || s.by) && <span className="mb-1 flex items-center gap-2 font-medium text-muted">{s.stage ?? t("by", { skill: s.slug, name: s.by!.name })}{s.trial && <span className="rounded-full bg-surface-secondary px-2.5 py-0.5 text-sm">{t("trial")}</span>}</span>}<span className={cn("block leading-snug font-semibold text-balance group-hover:text-link", alone || i < 2 ? "text-2xl sm:text-3xl" : "text-2xl")}><Words text={s.title} /></span><span className="mt-3 block max-w-measure text-muted">{s.text}</span></span></span>
            </Link></li>))}</ul></section>); })}
    </div>
  );
}
