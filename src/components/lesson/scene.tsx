"use client";
import { AnimatePresence, motion } from "motion/react";
import { useRef } from "react";
import type { Scene } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { Icon } from "@/components/icons";
import { toneVar } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { along, curve, pathOf, snap, Stream } from "@/components/motion";
import { Caption, Controls, Steady, usePlayer } from "@/components/player";
import { Inline } from "./inline";

type S = Localized<Scene>;
/** One drawing of the scene. `tall` swaps rows and columns, for phones. */
function Stage({ scene, step, tall, still }: { scene: S; step: number; tall: boolean; still: boolean }) {
  const cur = scene.steps[step], cols = tall ? scene.rows : scene.cols, rows = tall ? scene.cols : scene.rows;
  const at = (id: string) => { const n = scene.nodes.find((x) => x.id === id)!; const [c, r] = tall ? [n.row, n.col] : [n.col, n.row]; return { x: ((c - 0.5) / cols) * 100, y: ((r - 0.5) / rows) * 100 }; };
  // A link that passes over other nodes bends around them.
  const link = (a: string, b: string) => { const p = at(a), q = at(b), far = Math.abs(p.x - q.x) > 150 / cols || Math.abs(p.y - q.y) > 150 / rows, bow = far ? (Math.abs(p.y - q.y) < 1 ? (p.y > 50 ? -1 : 1) * 58 / rows : Math.abs(p.x - q.x) < 1 ? (p.x > 50 ? -1 : 1) * 58 / cols : 0) : 0; return curve(p, q, bow); };
  return (
    <div className={cn("relative", tall ? "sm:hidden" : "hidden sm:block")} style={{ height: `${rows * (tall ? 7.25 : 9.5)}rem` }}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {scene.edges.map(([a, b]) => {
          const live = cur.flow?.some((f) => (f.from === a && f.to === b) || (f.from === b && f.to === a));
          const d = pathOf(link(a, b)); return (
            <g key={a + b} fill="none" strokeLinecap="round"><path d={d} vectorEffect="non-scaling-stroke" stroke="var(--road)" strokeWidth="1.5" />
              {live ? <motion.path d={d} vectorEffect="non-scaling-stroke" stroke="var(--accent)" strokeWidth="2" initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} /> : null}</g>);
        })}
      </svg>
      {scene.nodes.map((n) => {
        const p = at(n.id), on = cur.on.includes(n.id);
        return (
          <motion.div key={n.id} className="absolute flex w-26 flex-col items-center sm:w-34" style={{ left: `${p.x}%`, top: `${p.y}%`, x: "-50%", y: "-50%" }} initial={false} transition={snap} animate={{ scale: on ? 1.06 : 1, opacity: on ? 1 : 0.55 }}>
            <motion.span className="grid size-12 place-items-center rounded-2xl text-place-ink sm:size-14" style={{ background: toneVar[n.tone] }} animate={still || !on ? { y: 0 } : { y: [0, -4, 0] }} transition={{ duration: 0.55, ease: "easeOut" }}><Icon name={n.icon} weight="fill" className="size-6 sm:size-7" /></motion.span>
            <span className={cn("mt-2 rounded-full bg-background px-2 text-center text-xs leading-snug font-medium", !on && "text-muted")}>{n.label}</span>
          </motion.div>
        );
      })}
      <AnimatePresence>
        {cur.flow?.map((f, i) => {
          const c = link(f.from, f.to), path = along(c, 12, 0.5), tone = scene.nodes.find((n) => n.id === f.from)!.tone, left = path.map((q) => `${q.x}%`), top = path.map((q) => `${q.y}%`), mid = { left: left[12], top: top[12] };
          return (
            <motion.div key={`${step}-${i}`} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
              <Stream points={c} color={toneVar[tone]} delay={0.5 + i * 0.25} />
              <motion.span className="absolute z-10 flex items-center gap-1.5 rounded-lg border bg-background px-2 py-1 text-xs font-medium whitespace-nowrap" style={{ x: "-50%", y: "-50%", borderColor: toneVar[tone] }}
                initial={still ? { ...mid, opacity: 1 } : { left: left[0], top: top[0], opacity: 0, scale: 0.6 }} animate={still ? { ...mid, opacity: 1 } : { left, top, opacity: 1, scale: 1 }} transition={{ duration: 0.85, ease: [0.3, 0.9, 0.3, 1], delay: i * 0.25, scale: { ...snap, delay: 0.3 + i * 0.25 } }}>
                <Icon name="package" weight="fill" className="size-4" />{f.label}
              </motion.span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export function ScenePlayer({ scene }: { scene: S }) {
  const ref = useRef<HTMLElement>(null), p = usePlayer(ref, scene.steps.map((s) => 2600 + Math.min(4200, (s.text.length + (s.panel ? 60 : 0)) * 28))), hasPanel = scene.steps.some((s) => s.panel);
  // A step without a panel keeps the last one in view.
  const shown = scene.steps.findLastIndex((s, i) => i <= p.step && s.panel), panel = scene.steps[shown]?.panel;
  return (
    <figure ref={ref} className="panel overflow-hidden" aria-label={scene.title}>
      <Caption p={p} steps={scene.steps.map((s) => ({ title: s.title, text: <Inline text={s.text} /> }))} className="p-5 pb-4 sm:p-7 sm:pb-5" />
      <div className={cn("border-y border-border", hasPanel && "lg:grid lg:grid-cols-[1.45fr_1fr]")}>
        <div className="blueprint grid items-center"><Stage scene={scene} step={p.step} tall={false} still={p.still} /><Stage scene={scene} step={p.step} tall still={p.still} /></div>
        {hasPanel ? (
          <div className="min-w-0 border-border bg-code-bg max-lg:border-t lg:border-l"><Steady all={scene.steps.map((s) => s.panel ? <><p className="px-5 pt-4 text-xs">{s.panel.title}</p><pre className="overflow-x-auto px-5 pt-2 pb-5 text-xs leading-relaxed">{s.panel.code}</pre></> : null)}>
            {panel ? <div key={shown}><p className="px-5 pt-4 text-xs text-muted">{panel.title}</p><pre className="overflow-x-auto px-5 pt-2 pb-5 text-xs leading-relaxed text-code-text"><code>{panel.code.split("\n").map((l, i) => <motion.span key={i} className="block min-h-[1lh]" initial={p.still ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, delay: 0.5 + i * 0.09 }}>{l}</motion.span>)}</code></pre></div> : null}</Steady>
          </div>
        ) : null}
      </div>
      <Controls p={p} steps={scene.steps.map((s) => s.title)} className="p-4 sm:px-7 sm:py-5" />
    </figure>
  );
}
