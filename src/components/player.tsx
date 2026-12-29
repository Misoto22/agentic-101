"use client";
import { Button } from "@heroui/react";
import { ArrowCounterClockwiseIcon, PauseIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Steps through a story while it is on screen. `ms` says how long each step stays. */
export function usePlayer(ref: RefObject<HTMLElement | null>, ms: number[]) {
  const seen = useInView(ref, { amount: 0.4 }), still = useReducedMotion() ?? false, last = ms.length - 1;
  const [step, setStep] = useState(0), [playing, setPlaying] = useState(false), started = useRef(false), [take, setTake] = useState(0), [ready, setReady] = useState(false);
  // The server does not know that a reader wants less motion, so the first page is the same for everyone.
  useEffect(() => setReady(true), []);
  useEffect(() => { if (seen && !started.current && !still) { started.current = true; setTake(1); setPlaying(true); } }, [seen, still]);
  const wait = ms[step];
  useEffect(() => {
    if (!playing || !seen) return;
    const id = setTimeout(() => (step === last ? setPlaying(false) : setStep(step + 1)), wait);
    return () => clearTimeout(id);
  }, [playing, seen, step, last, wait]);
  const go = (n: number) => { started.current = true; setTake((x) => x || 1); setPlaying(false); setStep(Math.max(0, Math.min(last, n))); };
  const replay = () => { started.current = true; setTake((x) => x + 1); setStep(0); setPlaying(true); };
  const toggle = () => { if (playing) setPlaying(false); else if (step === last) replay(); else { started.current = true; setTake((x) => x || 1); setPlaying(true); } };
  // `take` is 0 until the story begins and grows with every replay, so a first step is not over before anyone sees it.
  return { step, take, begun: take > 0 || (still && ready), playing, still, running: playing && seen, wait, go, toggle, replay };
}
export type Player = ReturnType<typeof usePlayer>;
const pad = (n: number) => `${n}`.padStart(2, "0");

/** Holds the room of the tallest version, so nothing below moves when the content changes. */
export const Steady = ({ all, children, className }: { all: ReactNode[]; children: ReactNode; className?: string }) => <div className={cn("grid", className)}>{all.map((x, i) => <div key={i} aria-hidden inert className="invisible min-w-0 [grid-area:1/1]">{x}</div>)}<div className="min-w-0 [grid-area:1/1]">{children}</div></div>;
/** The narration: which step this is, what happens, and why. */
export function Caption({ p, steps, className }: { p: Player; steps: { title: string; text: ReactNode }[]; className?: string }) {
  const words = (s: { title: string; text: ReactNode }) => <><p className="mt-1.5 text-2xl leading-snug font-semibold tracking-tight">{s.title}</p><div className="mt-2 max-w-measure text-muted">{s.text}</div></>;
  return (
    <div className={className} aria-live={p.playing ? "off" : "polite"}>
      <p className="font-mono text-xs text-muted tabular-nums"><b className="text-accent">{pad(p.step + 1)}</b> / {pad(steps.length)}</p>
      <Steady all={steps.map(words)}><motion.div key={p.step} initial={p.still ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>{words(steps[p.step])}</motion.div></Steady>
    </div>
  );
}
/** Play, replay and one named chip per step. A thin line shows the time left in the current step. */
export function Controls({ p, steps, className }: { p: Player; steps: string[]; className?: string }) {
  const t = useTranslations("scene");
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <div className="flex gap-1.5">
        <Button isIconOnly size="sm" variant="secondary" aria-label={p.playing ? t("pause") : t("play")} onPress={p.toggle}>{p.playing ? <PauseIcon aria-hidden weight="fill" className="size-4" /> : <PlayIcon aria-hidden weight="fill" className="size-4" />}</Button>
        <Button isIconOnly size="sm" variant="ghost" aria-label={t("replay")} onPress={p.replay}><ArrowCounterClockwiseIcon aria-hidden weight="bold" className="size-4" /></Button>
      </div>
      <ol className="flex flex-1 flex-wrap gap-x-4 gap-y-1">{steps.map((s, i) => (
        <li key={i} className="max-sm:flex-1"><button type="button" onClick={() => p.go(i)} aria-label={[t("step", { n: i + 1, total: steps.length }), s].filter(Boolean).join(": ")} aria-current={i === p.step ? "step" : undefined} className={cn("block w-full cursor-pointer py-1.5 text-left text-sm transition-colors hover:text-foreground", i === p.step ? "font-medium" : "text-muted")}>
          <span className="flex items-baseline gap-1.5 whitespace-nowrap"><span className="font-mono text-2xs tabular-nums">{pad(i + 1)}</span><span className="max-sm:hidden">{s}</span></span>
          <span className="mt-1 block h-0.5 overflow-hidden rounded-full bg-border">{i < p.step ? <span className="block h-full bg-accent" /> : i === p.step ? <motion.span key={`${p.step}-${p.running}`} className="block h-full bg-accent" initial={{ width: p.running ? "0%" : "100%" }} animate={{ width: "100%" }} transition={{ duration: p.running ? p.wait / 1000 : 0, ease: "linear" }} /> : null}</span>
        </button></li>
      ))}</ol>
    </div>
  );
}
/** Text that appears as if it were typed or streamed. Screen readers get it whole. */
export function Typed({ text, still, speed = 28, delay = 0, className }: { text: string; still?: boolean; speed?: number; delay?: number; className?: string }) {
  const [n, setN] = useState(still ? text.length : 0);
  useEffect(() => {
    if (still) { setN(text.length); return; }
    let raf = 0; const start = performance.now() + delay;
    const tick = (now: number) => { const k = Math.max(0, Math.floor((now - start) / speed)); setN(Math.min(text.length, k)); if (k < text.length) raf = requestAnimationFrame(tick); };
    setN(0); raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [text, still, speed, delay]);
  return <span className={className}><span className="sr-only">{text}</span><span aria-hidden>{text.slice(0, n)}{n < text.length ? <span className="ml-px inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-accent" /> : null}<span className="invisible">{text.slice(n)}</span></span></span>;
}
