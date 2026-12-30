"use client";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePathname } from "@/i18n/navigation";
import { Flag } from "@/components/brand";
import { Picture } from "@/components/picture";
import { mapImage, placeImage } from "@/lib/picture";
import { cn } from "@/lib/utils";
import { useStill } from "@/lib/still";

const parts = ["back", "front", "pass"] as const;
const file = (id: string, part: (typeof parts)[number]) => placeImage(`${id.toLowerCase()}-${part}`);
const Moving = motion.create(Picture);
/** Goes under the ground quickly, comes up with a little spring. */
const sink = { duration: 0.28, ease: "easeIn" } as const, rise = { type: "spring", stiffness: 80, damping: 14 } as const;
/** Fetched and decoded before they rise, so that nothing pops in half way up. A picture that fails holds nothing up. */
const ready = (id: string) => Promise.all(parts.map((p) => { const img = new Image(); const { srcSet, sizes } = file(id, p); img.sizes = sizes; img.srcset = srcSet; return img.decode().catch(() => {}); }));

/**
 * The head of a market's page: its name in the sky over its landmarks. When another market is chosen, the old
 * landmarks sink into the water and the new ones rise, back to front, while a boat comes in.
 * It sits in the layout, because it has to outlive the page it leaves.
 */
export function PlaceHead({ places }: { places: { id: string; note: string }[] }) {
  const t = useTranslations(), path = usePathname(), still = useStill(), now = places.find((p) => path === `/insights/${p.id.toLowerCase()}`)?.id;
  const [shown, setShown] = useState(now), up = shown === now;
  useEffect(() => {
    if (!now || shown === now) return;
    let on = true; const wait = still || !shown ? 0 : sink.duration * 1000;
    void Promise.all([Promise.race([ready(now), new Promise((r) => setTimeout(r, 1500))]), new Promise((r) => setTimeout(r, wait))]).then(() => { if (on) setShown(now); });
    return () => { on = false; };
  }, [now, shown, still]);
  // Leaving for the overview: the next visit starts from the ground again.
  useEffect(() => { if (!now) setShown(undefined); }, [now]);
  if (!now) return null;
  const piece = (part: "back" | "front", order: number, className: string) => <Moving {...file(shown!, part)} alt="" initial={{ y: "102%" }} animate={{ y: up ? 0 : "102%" }} transition={up ? { ...rise, delay: order * 0.12 } : sink} className={cn("absolute bottom-0 max-w-none object-contain object-bottom", className)} />;
  return (
    <header className="place relative isolate mb-8 h-84 overflow-hidden rounded-panel sm:h-88">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {([["a", "left-[46%] top-[9%] w-24 max-lg:hidden"], ["b", "left-[70%] top-[4%] w-32 max-lg:w-24"], ["b", "left-[90%] top-[20%] w-20"]] as const).map(([id, at], i) => <Picture key={at} {...mapImage(`cloud-${id}`, 128)} alt="" className={cn("map-drift place-cloud absolute max-sm:hidden", at)} style={{ animationDelay: `${i * -7}s` }} />)}
        {shown ? <div key={shown} className="absolute inset-0">
          <div className="absolute inset-x-0 top-0 bottom-10 overflow-hidden">
            {piece("back", 0, cn("h-29 w-full object-left-bottom sm:left-[24%] sm:h-34 sm:w-[52%] sm:object-bottom lg:left-[30%] lg:h-56 lg:w-[44%]", shown === "CN" && "max-sm:left-[36%]"))}
            {piece("front", 1, cn("right-2 h-28 w-[54%] object-right-bottom sm:right-6 sm:h-60 sm:w-[36%] lg:right-10", shown === "CN" && "lg:right-[16%]"))}
          </div>
        </div> : null}
        <div className="place-water absolute inset-x-0 bottom-0 h-10" />
        {shown ? <Moving key={`${shown}-pass`} {...file(shown, "pass")} alt="" initial={{ x: "-140%", opacity: 0 }} animate={up ? { x: 0, opacity: 1 } : { x: "-140%", opacity: 0 }} transition={up ? { duration: 1.6, ease: "easeOut" } : sink} className="absolute bottom-6.5 left-[6%] h-10 max-w-none sm:h-16" /> : null}
      </div>
      <div className="p-5 sm:p-8"><h1 className="flex items-center gap-3 text-3xl font-semibold sm:text-4xl"><Flag country={now} className="size-9 sm:size-11" />{t(`countries.${now as "AU"}`)}</h1><p className="mt-2 max-w-sm text-sm">{t("insights.partial")}</p><p className="mt-0.5 max-w-sm text-sm">{places.find((p) => p.id === now)!.note}</p></div>
    </header>
  );
}
