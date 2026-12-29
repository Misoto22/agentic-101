import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";
import type { Origin } from "@/content";
import { cn } from "@/lib/utils";
import { Art, hasArt } from "./art";
/** The everyday meaning of a word next to its meaning here. */
export function OriginCard({ origin: o, large }: { origin: Origin; large?: boolean }) {
  const t = useTranslations("learn"), art = large && hasArt(o.art);
  return (
    <figure className={cn("overflow-hidden rounded-panel bg-surface-secondary", art && "md:grid md:grid-cols-[1fr_1.15fr]")}>
      {art ? <div className="aspect-[3/2] md:aspect-auto"><Art id={o.art!} /></div> : null}
      <figcaption className={cn("p-5", large && "sm:p-7")}>
        {large ? <p className="text-sm font-medium text-harness">{t("origin")}</p> : null}
        <p className={cn("font-display font-semibold tracking-tight", large ? "mt-1 text-3xl" : "text-xl")} lang="en">{o.word}</p>
        <dl className={cn("mt-4 grid gap-4", large && !art && "sm:grid-cols-2 sm:gap-8")}>
          <div><dt className="text-sm font-medium text-muted">{t("wasLabel")}</dt><dd className={cn("mt-1", !large && "text-sm")}>{o.was}</dd></div>
          <div><dt className="flex items-center gap-1.5 text-sm font-medium text-link"><ArrowRightIcon aria-hidden weight="bold" />{t("nowLabel")}</dt><dd className={cn("mt-1", !large && "text-sm")}>{o.now}</dd></div>
        </dl>
      </figcaption>
    </figure>
  );
}
