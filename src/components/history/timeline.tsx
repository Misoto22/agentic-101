"use client";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { TechIcon } from "@/components/brand";
import { Icon, type IconName } from "@/components/icons";
import type { Era, HistoryItem } from "@/content";
import { cn } from "@/lib/utils";

const lanes = [["harness", "harness", "text-harness"], ["model", "brain", "text-model"], ["media", "eye", "text-human"]] as const satisfies readonly (readonly [HistoryItem["lane"], IconName, string])[];
const year = (d: string) => { const [y, m = "1", day = "1"] = d.split("-"); return Number(y) + (Number(m) - 1) / 12 + (Number(day) - 1) / 365; };

/** Three threads on one time axis. Every dot sits at its real date. */
export function Timeline({ items, eras }: { items: HistoryItem[]; eras: Era[] }) {
  const t = useTranslations("history"), [id, setId] = useState(items.find((x) => x.big && x.lane === "harness")?.id ?? items[0].id), cur = items.find((x) => x.id === id)!;
  const from = Math.floor(Math.min(...items.map((x) => year(x.date)))), to = Math.ceil(Math.max(...items.map((x) => year(x.date)))), at = (y: number) => 2 + ((y - from) / (to - from)) * 96;
  const move = (d: number) => setId(items[(items.indexOf(cur) + d + items.length) % items.length].id);
  const tone = lanes.find(([l]) => l === cur.lane)!;
  return (
    <div>
      <div className="overflow-x-auto pb-2"><div className="relative min-w-5xl">
        <ol className="relative h-14">{eras.map((e, i) => { const a = at(Math.max(from, year(e.from))), b = at(Math.min(to, year(e.to))); return <li key={e.id} style={{ left: `${a}%`, width: `calc(${b - a}% - 4px)` }} className={cn("absolute inset-y-0 flex items-center justify-center overflow-hidden rounded-xl px-2 text-center text-xs leading-tight font-medium", i % 2 ? "bg-surface-tertiary" : "bg-surface-secondary")}>{e.title}</li>; })}</ol>
        {lanes.map(([lane, icon, color]) => {
          const mine = items.filter((x) => x.lane === lane), pts = mine.map((x, i) => [at(year(x.date)), i % 2 ? 72 : 28] as const);
          const d = pts.reduce((p, [x, y], i) => { if (!i) return `M${x} ${y}`; const [px, py] = pts[i - 1], m = (px + x) / 2; return `${p}C${m} ${py} ${m} ${y} ${x} ${y}`; }, "");
          return (
            <div key={lane} className={cn("relative mt-3 h-32", color)}>
              <p className="absolute top-0 left-0 z-10 flex items-center gap-2 text-sm font-semibold"><span className="icon-tile size-7"><Icon name={icon} weight="fill" className="size-4.5" /></span><span className="text-foreground">{t(`lanes.${lane}`)}</span></p>
              <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full"><motion.path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={{ opacity: 0 }} whileInView={{ opacity: 0.45 }} viewport={{ once: true }} transition={{ duration: 0.8 }} /></svg>
              {mine.map((x, i) => (
                <button key={x.id} type="button" aria-pressed={x.id === id} aria-label={`${x.date} ${x.name}`} title={x.name} onClick={() => setId(x.id)} onMouseEnter={() => setId(x.id)} style={{ left: `${pts[i][0]}%`, top: `${pts[i][1]}%` }} className={cn("absolute grid -translate-1/2 cursor-pointer place-items-center rounded-full border-[1.5px] bg-background transition-transform duration-300 outline-none hover:z-20 hover:scale-125 focus-visible:ring-2 focus-visible:ring-focus", x.id === id ? "z-20 scale-125 border-current" : "border-current/50", x.big ? "size-10" : "size-6")}>
                  {x.big && x.brand ? <TechIcon id={x.brand} label={x.name} className="size-7 rounded-full border-0" /> : <span className={cn("rounded-full bg-current", x.big ? "size-4" : "size-2")} />}
                </button>
              ))}
            </div>
          );
        })}
        <ol className="relative mt-2 h-6 border-t border-border">{Array.from({ length: to - from }, (_, i) => <li key={i} style={{ left: `${at(from + i)}%` }} className="absolute top-1.5 text-xs text-muted tabular-nums">{from + i}</li>)}</ol>
      </div></div>
      <div className="panel mt-5 flex min-h-44 items-start gap-4 p-5 sm:p-7">
        <AnimatePresence mode="wait" initial={false}><motion.div key={cur.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }} className="flex min-w-0 flex-1 gap-4 sm:gap-6">
          <TechIcon id={cur.brand} label={cur.name} className="size-12 rounded-2xl sm:size-16" />
          <div className="min-w-0"><p className={cn("text-sm font-medium", tone[2])}>{cur.date} · {t(`lanes.${cur.lane}`)}</p><h3 className="mt-0.5 text-2xl">{cur.name}</h3><p className="mt-2 max-w-measure">{cur.what}</p><p className="max-w-measure text-muted">{cur.why}</p><a href={cur.source.url} className="prose-link mt-2 inline-block text-sm">{cur.source.label}</a></div>
        </motion.div></AnimatePresence>
        <div className="flex gap-1">{([[-1, "previous", "←"], [1, "next", "→"]] as const).map(([d, k, a]) => <button key={k} type="button" aria-label={t(k)} onClick={() => move(d)} className="grid size-9 cursor-pointer place-items-center rounded-full bg-surface-tertiary transition-colors hover:bg-border">{a}</button>)}</div>
      </div>
    </div>
  );
}
