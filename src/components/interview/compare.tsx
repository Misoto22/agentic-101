"use client";
import { Button } from "@heroui/react";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr";
import { motion, useInView } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { snap } from "@/components/motion";
import { cn } from "@/lib/utils";
import { useStill } from "@/lib/still";

type Lane = { say: string; then: string[]; good: boolean };
/** Seconds between two events. The weak answer plays to its end before the better one starts. */
const BEAT = 1.1;
function Answer({ lane, play, still, at }: { lane: Lane; play: boolean; still: boolean; at: number }) {
  const t = useTranslations("interview.compare"), ink = lane.good ? "text-tool" : "text-danger", last = lane.then.length - 1;
  const enter = (i: number, from: object) => ({ initial: still ? false as const : { opacity: 0, ...from }, animate: play || still ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined, transition: { ...snap, delay: at + i * BEAT } });
  return (
    <div className="p-5 sm:p-7 md:row-span-4 md:grid md:grid-rows-subgrid md:gap-y-0">
      <p className={cn("flex items-center gap-2 text-sm font-semibold", ink)}><Icon name={lane.good ? "check" : "wrong"} weight="fill" className="size-5" />{t(lane.good ? "better" : "weak")}</p>
      <motion.p {...enter(0, { y: 10, scale: 0.96 })} className="mt-3 origin-bottom-left self-start rounded-3xl rounded-bl-md bg-surface-secondary px-5 py-4 text-lg leading-snug font-medium">{lane.say}</motion.p>
      <p className="mt-6 text-xs text-muted">{t("then")}</p>
      <ol className="mt-3">{lane.then.map((x, i) => (
        <li key={i} className="relative flex gap-3.5 pb-5 last:pb-0">
          {i < last ? <motion.span aria-hidden initial={still ? false : { scaleY: 0 }} animate={play || still ? { scaleY: 1 } : undefined} transition={{ duration: 0.6, delay: at + (i + 1.4) * BEAT, ease: "easeInOut" }} className="absolute top-7 bottom-0 left-3 w-px origin-top bg-border" /> : null}
          <motion.span aria-hidden {...enter(i + 1, { scale: 0.4 })} className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full", i === last ? ink : "border border-border bg-background")}>{i === last ? <Icon name={lane.good ? "check" : "wrong"} weight="fill" className="size-6" /> : <span className="size-1.5 rounded-full bg-muted" />}</motion.span>
          <motion.span {...enter(i + 1, { x: -8 })} className={cn("min-w-0", i === last && "font-medium")}>{x}</motion.span>
        </li>))}</ol>
    </div>
  );
}
/** A weak answer next to a better one, each followed to where it leads. */
export function Compare({ weak, better, why }: { weak: Omit<Lane, "good">; better: Omit<Lane, "good">; why: string }) {
  const t = useTranslations("interview.compare"), ref = useRef<HTMLDivElement>(null), seen = useInView(ref, { once: true, amount: 0.35 }), still = useStill(), [take, setTake] = useState(0);
  return (
    <div ref={ref} className="panel overflow-hidden">
      <div key={take} className="grid divide-border max-md:divide-y md:grid-cols-2 md:grid-rows-[auto_auto_auto_1fr] md:divide-x"><Answer lane={{ ...weak, good: false }} play={seen} still={still} at={0.1} /><Answer lane={{ ...better, good: true }} play={seen} still={still} at={0.1 + (weak.then.length + 1) * BEAT} /></div>
      <div className="flex items-start gap-4 border-t border-border bg-surface-secondary px-5 py-4 sm:px-7"><p className="min-w-0 flex-1"><b className="font-semibold">{t("why")}</b> {why}</p>{still ? null : <Button isIconOnly size="sm" variant="ghost" aria-label={t("replay")} onPress={() => setTake((n) => n + 1)}><ArrowCounterClockwiseIcon aria-hidden weight="bold" className="size-4" /></Button>}</div>
    </div>
  );
}
