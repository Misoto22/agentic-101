import { getTranslations, setRequestLocale } from "next-intl/server";
import { getHandover, getLevels, getParts } from "@/content";
import type { Locale } from "@/i18n/routing";
import { Game } from "@/components/game/game";
import { languageLinks } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/play">) { const t = await getTranslations({ locale: (await params).locale as Locale, namespace: "play" }); return { title: t("title"), description: t("lead"), alternates: languageLinks("/play") }; }
export default async function Page({ params }: PageProps<"/[locale]/play">) {
  const locale = (await params).locale as Locale; setRequestLocale(locale);
  const t = await getTranslations("play"), levels = getLevels(locale), lessons = Object.fromEntries(getParts(locale).flatMap((p) => p.lessons).map((l) => [l.slug, l.title]));
  return (
    <div className="mx-auto max-w-page px-4 py-6 sm:px-8 lg:py-8">
      <h1 className="text-3xl sm:text-4xl">{t("title")}</h1><p className="mt-2 mb-5 max-w-measure text-muted">{t("lead")}</p>
      <Game levels={levels} lessons={lessons} handover={getHandover(locale)} />
      <section className="mt-16" aria-labelledby="read"><h2 id="read" className="text-3xl">{t("read")}</h2><p className="mt-2 max-w-measure text-muted">{t("readNote")}</p>
        <div className="mt-6 space-y-3">{levels.map((l) => <details key={l.id} className="group rounded-panel border border-border px-5 py-4"><summary className="cursor-pointer text-xl font-semibold">{l.title}</summary><ol className="mt-4 space-y-4">{l.steps.map((s, i) => <li key={i} className="grid grid-cols-[2rem_1fr]"><span className="text-muted tabular-nums">{i + 1}</span><div><p className="font-semibold">{s.title}</p><p className="mt-0.5 max-w-measure text-muted">{s.text}</p></div></li>)}</ol></details>)}</div></section>
    </div>
  );
}
