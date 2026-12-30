"use client";
import { motion } from "motion/react";
import { useRef } from "react";
import type { ChartData } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { soft } from "@/components/motion";
import { Caption, Controls, usePlayer } from "@/components/player";
import { toneVar } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { Inline } from "./inline";

const color = { bad: "var(--danger)", good: "var(--tool)" };
/** Bars that change from step to step: a size, a score, or a stretch of time when a bar has a `from`. Every value is also written out. */
export function Chart({ data }: { data: Localized<ChartData> }) {
  const ref = useRef<HTMLElement>(null), p = usePlayer(ref, data.steps.map((s) => 3600 + s.text.length * 34)), cur = data.steps[p.step], limit = cur.limit;
  const order = cur.bars.map((b, i) => (b?.from == null ? i : cur.bars.filter((x) => x && (x.from ?? 0) < b.from!).length));
  return (
    <figure ref={ref} className="panel overflow-hidden" aria-label={data.title}>
      <Caption p={p} steps={data.steps.map((s) => ({ title: s.title, text: <Inline text={s.text} /> }))} className="p-5 pb-4 sm:p-7 sm:pb-5" />
      <div className="border-y border-border px-5 py-5 sm:px-7">
        <p className="text-xs text-muted">{cur.axis}</p>
        {data.steps.some((s) => s.limit) ? <div className="sm:grid sm:grid-cols-[13rem_1fr_7rem] sm:gap-x-5"><p className="relative mt-3 h-5 text-xs font-medium sm:col-start-2">{limit ? <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${(limit.at / cur.max) * 100}%` }}>{limit.label}</span> : null}</p></div> : null}
        <ul className={cn("space-y-4 sm:space-y-0", !data.steps.some((s) => s.limit) && "mt-3")}>{data.rows.map((r, i) => { const b = p.begun ? cur.bars[i] : null; return (
          <li key={i} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 text-sm sm:grid-cols-[13rem_1fr_7rem] sm:gap-x-5">
            <div className={cn("min-w-0 transition-opacity duration-300 sm:py-2.5", !cur.bars[i] && "opacity-45")}><p className="font-medium">{r.label}</p>{r.sub ? <p className="text-xs text-muted">{r.sub}</p> : null}</div>
            <div className="relative h-5 max-sm:col-span-2 max-sm:row-start-2 sm:h-full sm:min-h-11">
              <span aria-hidden className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 rounded-r-md bg-chart-empty/35" />
              <motion.span key={p.take} aria-hidden className="absolute top-1/2 h-5 rounded-r-md" initial={p.still ? false : { left: `${((b?.from ?? 0) / cur.max) * 100}%`, width: 0, y: "-50%" }} animate={{ left: `${((b?.from ?? 0) / cur.max) * 100}%`, width: `${b ? ((b.to - (b.from ?? 0)) / cur.max) * 100 : 0}%`, y: "-50%", background: b?.mark ? color[b.mark] : toneVar[r.tone] }} transition={{ ...soft, delay: p.still ? 0 : 0.2 + order[i] * 0.25 }} />
              {limit ? <span aria-hidden className="absolute -inset-y-1 border-l-2 border-dashed border-foreground sm:inset-y-0" style={{ left: `${(limit.at / cur.max) * 100}%` }} /> : null}
            </div>
            <p className="font-medium tabular-nums max-sm:text-right">{b ? <motion.span key={`${p.take}-${p.step}`} initial={p.still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + order[i] * 0.25 }} className={cn("inline-block", b.mark === "bad" && "text-danger")}>{b.shown}</motion.span> : null}</p>
          </li>); })}</ul>
      </div>
      <Controls p={p} steps={data.steps.map((s) => s.title)} className="p-4 sm:px-7 sm:py-5" />
      {data.note ? <p className="-mt-1 px-4 pb-4 text-xs text-muted sm:px-7 sm:pb-5">{data.note}</p> : null}
    </figure>
  );
}
