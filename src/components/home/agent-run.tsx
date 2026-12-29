"use client";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import type { RunStep } from "@/content";
import { Num, soft } from "@/components/motion";
import { Icon, type IconName } from "@/components/icons";
import { Caption, Controls, Steady, Typed, usePlayer } from "@/components/player";
import { toneVar } from "@/lib/tones";
import { cn } from "@/lib/utils";

const mark: Record<RunStep["show"]["kind"], [IconName, string]> = { ask: ["user", "text-human"], list: ["harness", "text-harness"], call: ["brain", "text-model"], result: ["tool", "text-tool"], answer: ["brain", "text-model"] };
const thick = (tokens: number) => 7 + Math.sqrt(tokens) * 0.55;

const said = (kind: RunStep["show"]["kind"]) => cn("mt-4 whitespace-pre-wrap", kind === "ask" || kind === "answer" ? "text-xl leading-relaxed font-medium" : "rounded-2xl bg-code-bg p-4 font-mono text-sm leading-relaxed text-code-text");

/** One request from start to finish. The context is a pile of slabs in space: every step lays more on top. */
export function AgentRun({ steps }: { steps: RunStep[] }) {
  const t = useTranslations("run"), ref = useRef<HTMLDivElement>(null), p = usePlayer(ref, steps.map((s) => 4200 + s.text.length * 26)), cur = steps[p.step], [turn, setTurn] = useState(-38), held = useRef<number | null>(null);
  const pile = steps.slice(0, p.step + 1).flatMap((s, i) => (s.add ?? []).map((a, j) => ({ ...a, key: `${i}-${j}`, fresh: i === p.step, order: j }))), used = pile.reduce((n, a) => n + a.tokens, 0);
  let z = 0; const slabs = pile.map((a) => { const h = thick(a.tokens), at = z; z += h + 5; return { ...a, h, at }; });
  const [icon, tone] = mark[cur.show.kind], reading = cur.show.kind === "call" || cur.show.kind === "answer";
  return (
    <div ref={ref}>
      <Caption p={p} steps={steps} />
      <div className="mt-6 grid gap-x-12 border-y border-border lg:grid-cols-[1.3fr_1fr]">
        <figure className="relative h-96 cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing sm:h-[27rem]" role="img" aria-label={t("pile")} onPointerDown={(e) => { held.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => { if (held.current == null) return; const d = e.clientX - held.current; held.current = e.clientX; setTurn((v) => v + d * 0.4); }} onPointerUp={() => { held.current = null; }} onPointerCancel={() => { held.current = null; }}>
          <div className="absolute inset-x-0 top-4 flex items-baseline justify-between text-sm"><span className="font-medium">{t("context")}</span><span className="text-muted tabular-nums">{t.rich("tokens", { n: () => <Num value={used} /> })}</span></div>
          <div className="absolute bottom-20 left-[38%] [perspective:1500px] sm:bottom-24"><div className="[transform-style:preserve-3d]" style={{ transform: `rotateX(62deg) rotateZ(${turn}deg)` }}>
            <div className="absolute -top-30 -left-30 size-60 rounded-3xl border border-border bg-surface-secondary" />
            <AnimatePresence>{slabs.map((s) => (
              <motion.div key={s.key} className="absolute -top-22 -left-22 size-44 [transform-style:preserve-3d]" initial={p.still ? false : { z: s.at + 190, opacity: 0 }} animate={{ z: s.at, opacity: 1 }} exit={{ opacity: 0 }} transition={{ ...soft, delay: s.fresh ? 0.5 + s.order * 0.55 : 0, opacity: { duration: 0.25, delay: s.fresh ? 0.5 + s.order * 0.55 : 0 } }}>
                {[["rotateX(-90deg)", "50% 100%", 0.78], ["rotateY(90deg)", "100% 50%", 0.62], ["rotateX(90deg)", "50% 0%", 0.62], ["rotateY(-90deg)", "0% 50%", 0.78]].map(([r, o, k], i) => <span key={i} className="absolute" style={{ ...(i % 2 ? { top: 0, bottom: 0, width: s.h, [i === 1 ? "right" : "left"]: 0 } : { left: 0, right: 0, height: s.h, [i === 0 ? "bottom" : "top"]: 0 }), transformOrigin: o as string, transform: r as string, background: `color-mix(in oklab, ${toneVar[s.tone]} ${(k as number) * 100}%, black)` }} />)}
                <motion.span className="absolute inset-0" style={{ background: toneVar[s.tone], z: s.h }} />
              </motion.div>))}</AnimatePresence>
          </div></div>
          <ul className="absolute top-14 right-0 flex w-40 flex-col-reverse gap-1.5 text-xs max-sm:top-10">{slabs.map((s) => <motion.li layout key={s.key} initial={p.still ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: s.fresh ? 0.7 + s.order * 0.55 : 0 }} className="flex items-baseline gap-2"><span className="size-2 shrink-0 rounded-xs" style={{ background: toneVar[s.tone] }} /><span className="flex-1">{s.label}</span><span className="text-muted tabular-nums">{s.tokens}</span></motion.li>)}</ul>
          <motion.p className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2 text-sm" initial={false} animate={{ opacity: reading ? 1 : 0 }}><Icon name="brain" weight="fill" className="size-5 text-model" />{t("reads")}</motion.p>
        </figure>
        <div className="flex min-h-64 flex-col justify-center border-border py-8 max-lg:border-t lg:border-l lg:pl-12">
          <Steady all={steps.map((s) => <><p className="h-8" /><p className={said(s.show.kind)}>{s.show.body}</p></>)}><motion.div key={p.step} initial={p.still ? false : { opacity: 0 }} animate={{ opacity: 1 }}>
            <p className={cn("flex items-center gap-2.5 text-sm font-medium", tone)}><span className="icon-tile size-8"><Icon name={icon} weight="fill" className="size-5" /></span>{cur.show.label}</p>
            <p className={said(cur.show.kind)}><Typed key={p.step} text={cur.show.body} still={p.still} delay={600} speed={cur.show.kind === "result" ? 12 : 30} /></p>
          </motion.div></Steady>
        </div>
      </div>
      <Controls p={p} steps={steps.map((s) => s.chip)} className="mt-5" />
      <p className="mt-3 text-xs text-muted">{t("note")}</p>
    </div>
  );
}
