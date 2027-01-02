"use client";
import { Button } from "@misoto22/folio";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { soft } from "@/components/motion";
import { cn } from "@/lib/utils";

const PAPER = "https://arxiv.org/abs/1706.03762";
/** The 2017 paper, and its one idea made visible: a word looks at the other words, some more than others. */
export function Attention({ data }: { data: { words: string[]; start: number; look: Record<number, number[]> } }) {
  const t = useTranslations("history"), en = useLocale() === "en", [at, setAt] = useState(data.start), row = data.look[at] ?? [], box = useRef<HTMLDivElement>(null), words = useRef<(HTMLButtonElement | null)[]>([]), [mid, setMid] = useState<{ x: number; y: number }[]>([]);
  useEffect(() => {
    const el = box.current; if (!el) return; let here = true;
    // The fonts can be ready after the reader has left this page.
    const read = () => { if (!here) return; const b = el.getBoundingClientRect(); setMid(words.current.slice(0, data.words.length).filter((w) => w !== null).map((w) => { const r = w.getBoundingClientRect(); return { x: r.x - b.x + r.width / 2, y: r.y - b.y }; })); };
    const ro = new ResizeObserver(read); ro.observe(el); void document.fonts.ready.then(read); return () => { here = false; ro.disconnect(); };
  }, [data]);
  return (
    <div className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[1fr_1.25fr]">
      <div><p className="font-mono text-sm text-model">2017-06-12</p><h2 id="paper" className="mt-1 text-3xl sm:text-4xl">{t("paper.title")}</h2><p className="mt-4 text-lg text-muted">{t("paper.text")}</p><Button href={PAPER} variant="secondary" className="mt-6">{t("paper.read")}</Button></div>
      <figure className="panel p-5 sm:p-8">
        <figcaption className="text-muted">{t("paper.how")}</figcaption>
        <div ref={box} className={cn("relative mt-6 flex flex-wrap gap-y-20 pt-24 pb-2 text-lg sm:text-xl", en ? "gap-x-1" : "gap-x-0")}>
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible text-model">{mid.length ? row.map((v, i) => { const a = mid[at], b = mid[i]; if (!v || !a || !b) return null; const top = Math.min(a.y, b.y) - Math.min(84, 26 + Math.abs(a.x - b.x) * 0.3); return <motion.path key={`${at}-${i}`} d={`M${a.x} ${a.y}C${a.x} ${top} ${b.x} ${top} ${b.x} ${b.y}`} fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth={1 + v * 2} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.2 + v * 0.8 }} transition={soft} />; }) : null}</svg>
          {data.words.map((w, i) => { const can = i in data.look, v = row[i] ?? 0; return <button key={i} ref={(el) => { words.current[i] = el; }} type="button" disabled={!can} aria-pressed={can ? i === at : undefined} onClick={() => setAt(i)} onMouseEnter={() => can && setAt(i)} style={i === at ? undefined : { background: `color-mix(in oklab, var(--model) ${Math.round(v * 42)}%, transparent)` }} className={cn("rounded-lg px-1.5 py-0.5 transition-colors duration-300 sm:px-2", can && "cursor-pointer underline decoration-dotted decoration-1 underline-offset-[6px]", i === at && "bg-model text-place-ink no-underline")}>{w}</button>; })}
        </div>
        <p className="mt-5 text-xs text-muted">{t("paper.note")}</p>
      </figure>
    </div>
  );
}
