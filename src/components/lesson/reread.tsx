"use client";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import type { RereadData } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { Icon } from "@/components/icons";
import { Num, soft } from "@/components/motion";
import { Caption, Controls, usePlayer } from "@/components/player";
import { tint, toneVar } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { Inline } from "./inline";

/** Pixels: the least a slip needs for its label, one thousand tokens on a wide screen, and the space between two slips. Phones set a smaller `--k`. */
const LEAST = 30, PER_K = 8.5, GAP = 4;
/** The same length as CSS: so many labels and gaps, plus so many thousands of tokens. */
const size = (slips: number, gaps: number, k: number) => `calc(${slips * LEAST + gaps * GAP}px + ${round(k)} * var(--k))`;
const tall = (k: number) => LEAST + k * PER_K, sum = (a: { k: number }[]) => a.reduce((n, x) => n + x.k, 0), round = (n: number) => Number(n.toFixed(1));

/** A pile of papers that the model reads from the top on every call, next to what all that reading adds up to. */
export function Reread({ data }: { data: Localized<RereadData> }) {
  const t = useTranslations("reread"), ref = useRef<HTMLElement>(null), p = usePlayer(ref, data.steps.map((s) => 5200 + s.text.length * 34)), cur = data.steps[p.step], calls = Math.max(...data.pieces.map((x) => x.call));
  const pile = data.pieces.filter((x) => x.call <= cur.call), pieces = pile.map((x, i) => ({ ...x, i, above: sum(pile.slice(0, i)), top: pile.slice(0, i).reduce((n, y) => n + tall(y.k) + GAP, 0), h: tall(x.k) })), end = pieces.at(-1)!.top + pieces.at(-1)!.h;
  const reads = Array.from({ length: calls }, (_, i) => { const n = i + 1, all = sum(data.pieces.filter((x) => x.call <= n)); return { n, all: round(all), fresh: round(sum(data.pieces.filter((x) => x.call === n))) }; }), most = reads.at(-1)!.all, done = reads.slice(0, cur.call);
  const start = 1.1, secs = 1 + end / 210, take = `${p.take}-${p.step}`, moving = p.begun && !p.still && !cur.find, share = ((sum(pile.filter((x) => x.mine)) / sum(pile)) * 100).toFixed(1);
  return (
    <figure ref={ref} className="panel overflow-hidden" aria-label={data.title}>
      <Caption p={p} steps={data.steps.map((s) => ({ title: s.title, text: <Inline text={s.text} /> }))} className="p-5 pb-4 sm:p-7 sm:pb-5" />
      <div className="border-y border-border md:grid md:grid-cols-[1.3fr_1fr]">
        <div className="blueprint p-5 sm:px-7">
          <p className="mb-3 text-xs text-muted">{t("pile")}</p>
          <div className="relative ml-11 [--k:4px] sm:[--k:8.5px]" style={{ height: size(data.pieces.length, data.pieces.length, sum(data.pieces)) }}>
            {pieces.map((x) => {
              const fresh = x.call === cur.call && !cur.find, dim = cur.find && !x.mine;
              return (
                <motion.div key={`${p.take}-${x.label}`} className="absolute inset-x-0 overflow-hidden rounded-lg border" style={{ top: size(x.i, x.i, x.above), height: size(1, 0, x.k), borderColor: tint(x.tone, 60), background: tint(x.tone, 16) }} initial={p.still || !p.begun ? false : { opacity: 0, x: 60 }} animate={{ opacity: dim ? 0.35 : 1, x: 0, scale: cur.find && x.mine ? 1.03 : 1 }} transition={{ ...soft, stiffness: 120 }}>
                  {moving ? <motion.span key={take} aria-hidden className="absolute inset-0" style={{ background: toneVar.model }} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.3, 0] }} transition={{ duration: 0.3 + (x.h / end) * secs, delay: start + (x.top / end) * secs }} /> : null}
                  <span className="relative flex h-7 items-center gap-2 px-2.5 text-xs font-medium"><span className="size-2 shrink-0 rounded-xs" style={{ background: toneVar[x.tone] }} /><span className="truncate">{x.label}</span><span className="ml-auto shrink-0 font-normal text-muted tabular-nums">{cur.find ? null : <span className={cn("mr-2", fresh ? "font-medium text-link" : "max-sm:hidden")}>{t(fresh ? "fresh" : "again")}</span>}{x.k}k</span></span>
                </motion.div>
              );
            })}
            {moving ? <div aria-hidden className="pointer-events-none absolute top-0 right-0 -left-11 z-10" style={{ height: size(pile.length, pile.length - 1, sum(pile)) }}><motion.div key={take} className="absolute inset-x-0 flex items-center" initial={{ top: "0%", opacity: 0 }} animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }} transition={{ duration: secs, delay: start, ease: "linear", opacity: { duration: secs + 0.3, delay: start, times: [0, 0.05, 0.92, 1] } }}><span className="grid size-9 -translate-y-1/2 place-items-center rounded-xl bg-model text-place-ink"><Icon name="brain" weight="fill" className="size-5" /></span><span className="h-0.5 flex-1 -translate-y-1/2 bg-model" /></motion.div></div> : null}
          </div>
        </div>
        <div className="flex flex-col border-border bg-surface-secondary p-5 max-md:border-t sm:px-7 md:border-l">
          <p className="text-xs text-muted">{t("chart")}</p>
          <ol className="mt-auto flex items-end gap-3 [--chart:6.5rem] sm:pt-6 sm:[--chart:12rem]">{reads.map((r) => { const on = r.n <= cur.call, now = r.n === cur.call && moving, wait = now ? start + secs * 0.8 : 0; return (
            <li key={r.n} aria-label={on ? t("bar", { n: r.n, all: r.all, fresh: r.fresh }) : undefined} className="flex-1 text-center text-xs"><div aria-hidden className="flex flex-col justify-end" style={{ height: "calc(var(--chart) + 1.5rem)" }}>
              {on ? <motion.div key={`${p.take}`} className="origin-bottom" initial={p.still ? false : { scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }} transition={{ ...soft, delay: wait }}><p className="mb-1 font-medium tabular-nums">{r.all}k</p><div className="rounded-t-md bg-accent" style={{ height: `calc(${r.fresh / most} * var(--chart))` }} /><div className="mt-0.5" style={{ height: `calc(${(r.all - r.fresh) / most} * var(--chart))`, background: "repeating-linear-gradient(135deg, var(--chart-context) 0 2px, transparent 2px 6px)" }} /></motion.div> : null}
            </div><p className="border-t border-border pt-1.5 text-muted">{t("call", { n: r.n })}</p></li>); })}</ol>
          <p className="mt-3 flex gap-4 text-xs text-muted"><span className="flex items-center gap-1.5"><span className="size-2.5 rounded-xs bg-accent" />{t("fresh")}</span><span className="flex items-center gap-1.5"><span className="size-2.5 rounded-xs" style={{ background: "repeating-linear-gradient(135deg, var(--chart-context) 0 2px, transparent 2px 4px)" }} />{t("again")}</span></p>
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4"><div><dt className="text-xs text-muted">{t("now")}</dt><dd className="text-2xl font-semibold"><Num value={sum(pile)} digits={1} unit="k" /></dd></div><div><dt className="text-xs text-muted">{t("total")}</dt><dd className="text-2xl font-semibold text-accent"><Num value={sum(done.map((r) => ({ k: r.all })))} digits={1} unit="k" /></dd></div></dl>
          <motion.p className="mt-3 text-sm font-medium" initial={false} animate={{ opacity: cur.find ? 1 : 0 }} aria-hidden={!cur.find}>{t("share", { n: share })}</motion.p>
        </div>
      </div>
      <Controls p={p} steps={data.steps.map((s) => s.title)} className="p-4 pb-2 sm:px-7 sm:pt-5" />
      <p className="px-4 pb-4 text-xs text-muted sm:px-7 sm:pb-5">{t("note")}</p>
    </figure>
  );
}
