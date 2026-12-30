"use client";
import { Button } from "@heroui/react";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { LocalSkill } from "@/content";
import { Icon } from "@/components/icons";
import { snap, soft } from "@/components/motion";
import { Typed } from "@/components/player";
import { cn } from "@/lib/utils";

type Answer = LocalSkill["before"]; type Row = Answer["rows"][number];
/** Seconds between two lines. The plain answer plays to its end before the other one starts. */
const BEAT = 0.55;
type Play = { on: boolean; still: boolean };
const enter = ({ on, still }: Play, delay: number, from: object = { y: 10 }) => ({ initial: still ? false as const : { opacity: 0, ...from }, animate: on || still ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined, transition: { ...snap, delay } });

/** Six bullets with their scores. The two that the model forgot drop out. */
function Scores({ all, play, at }: { all: (number | null)[]; play: Play; at: number }) {
  const t = useTranslations("skills"), kept = [...all.keys()].sort((a, b) => (all[b] ?? 0) - (all[a] ?? 0) || a - b).slice(0, 3);
  return (
    <span className="mt-3 grid grid-cols-6 gap-1.5">{all.map((n, i) => { const keep = kept.includes(i); return (
      <span key={i} className="text-center text-2xs"><motion.span {...enter(play, at + i * 0.08, { y: -8 })} className="block"><motion.span initial={play.still ? false : { y: 0, rotate: 0 }} animate={play.on || play.still ? (keep ? {} : { y: 5, rotate: i % 2 ? 4 : -4 }) : undefined} transition={{ ...soft, delay: at + 0.9 }} className={cn("grid h-10 place-items-center rounded-lg border font-mono text-sm tabular-nums", keep ? "border-tool/50 bg-tool/10" : n === null ? "border-dashed border-danger/60 bg-danger/10 text-danger" : "border-border text-muted")}>{n ?? "?"}</motion.span></motion.span><span className={cn("mt-2 block", keep ? "text-tool" : n === null ? "text-danger" : "text-muted")}>{keep ? t("kept") : t("removed")}</span></span>); })}</span>
  );
}
function Line({ row: r, play, at }: { row: Row; play: Play; at: number }) {
  const out = r.state === "out";
  return (
    <motion.li {...enter(play, at)} className="flex gap-3 py-3">
      <span className={cn("mt-px grid size-7 shrink-0 place-items-center rounded-lg", r.state === "good" ? "bg-tool/15 text-tool" : r.state === "gap" ? "border border-dashed border-muted/60 text-muted" : "bg-surface-secondary text-muted")}><Icon name={r.icon} weight={r.state === "good" ? "fill" : "regular"} className="size-4" /></span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1"><span className={cn("relative min-w-0 leading-snug", out ? "text-muted" : "font-medium")}>{r.text}{out ? <motion.span aria-hidden initial={play.still ? false : { scaleX: 0 }} animate={play.on || play.still ? { scaleX: 1 } : undefined} transition={{ duration: 0.4, delay: at + 0.45 }} className="absolute inset-x-0 top-1/2 h-px origin-left bg-muted" /> : null}</span>{r.code ? <code className="ml-auto rounded-md bg-tool/10 px-1.5 py-0.5 font-mono text-xs break-all text-tool">{r.code}</code> : null}{r.bar ? <span className="ml-auto text-sm font-medium tabular-nums">{r.bar.shown}</span> : null}</span>
        {r.bar ? <span className="mt-1.5 flex h-2 overflow-hidden rounded-full bg-chart-empty/40"><motion.span className="rounded-full bg-tool" initial={play.still ? false : { width: 0 }} animate={play.on || play.still ? { width: `${r.bar.share}%` } : undefined} transition={{ ...soft, delay: at + 0.2 }} /></span> : null}
        {r.scores ? <Scores all={r.scores} play={play} at={at + 0.3} /> : null}
        {r.note ? <span className="mt-1 block text-sm text-muted">{r.note}</span> : null}
      </span>
    </motion.li>
  );
}
function Lane({ answer: a, good, play, at }: { answer: Answer; good?: boolean; play: Play; at: number }) {
  const t = useTranslations("skills");
  return (
    <div className={cn("flex min-w-0 flex-col rounded-3xl border bg-surface p-5 sm:p-6", good ? "border-tool/60" : "border-border")}>
      <p className={cn("flex items-center gap-2 font-semibold", good ? "text-tool" : "text-muted")}><Icon name={good ? "puzzle" : "message"} weight="fill" className="size-5" />{t(good ? "with" : "without")}</p>
      <ul className="mt-2 mb-4 divide-y divide-border">{a.rows.map((r, i) => <Line key={i} row={r} play={play} at={at + i * BEAT} />)}</ul>
      <motion.p {...enter(play, at + a.rows.length * BEAT + 0.2)} className={cn("mt-auto rounded-2xl px-4 py-3 font-medium", good ? "bg-tool/10" : "bg-surface-secondary")}>{a.end}</motion.p>
    </div>
  );
}
/** The same question on top, and the two answers it got. Everything is on the page from the start for readers who want less motion. */
export function Duel({ skill: s }: { skill: LocalSkill }) {
  const t = useTranslations("skills"), ref = useRef<HTMLElement>(null), seen = useInView(ref, { once: true, amount: 0.25 }), less = useReducedMotion() ?? false, [ready, setReady] = useState(false), [take, setTake] = useState(0);
  useEffect(() => setReady(true), []);
  const still = less && ready, speed = 22, from = Math.min(s.question.length * speed, 1800) / 1000 + 0.4, play = { on: seen, still };
  return (
    <figure ref={ref} aria-label={t("stage")} className="panel overflow-hidden">
      <div className="flex items-start gap-4 p-5 sm:p-7"><div className="min-w-0 flex-1"><p className="text-sm text-muted">{t("asked")}</p><p key={`q${take}-${seen}`} className="mt-1.5 text-lg leading-snug font-medium sm:text-xl"><Typed text={s.question} still={still || !seen} speed={Math.min(speed, 1800 / s.question.length)} /></p>
        <p className="mt-2 text-sm text-muted">{s.on.url ? <a href={s.on.url} target="_blank" rel="noopener" className="prose-link">{t("on", { name: s.on.name })}</a> : t("on", { name: s.on.name })}{s.on.commit ? <code className="ml-2 font-mono text-xs">{s.on.commit}</code> : null}</p></div>
        {still ? null : <Button isIconOnly size="sm" variant="ghost" aria-label={t("replay")} onPress={() => setTake((n) => n + 1)}><ArrowCounterClockwiseIcon aria-hidden weight="bold" className="size-4" /></Button>}</div>
      <div key={`${take}-${still}`} className="blueprint grid gap-4 border-t border-border p-4 sm:p-7 lg:grid-cols-2 lg:gap-6"><Lane answer={s.before} play={play} at={from} /><Lane good answer={s.after} play={play} at={from + (s.before.rows.length + 1) * BEAT + 0.4} /></div>
    </figure>
  );
}
/** One number without and with the skill. `plain` is for numbers where more is not better. */
export function Count({ before, after, plain }: { before: string; after: string; plain?: boolean }) {
  const t = useTranslations("skills"), ref = useRef<HTMLSpanElement>(null), on = useInView(ref, { once: true, amount: 0.8 }), less = useReducedMotion() ?? false, [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const play = { on, still: less && ready }, small = "block text-xs font-normal", num = "block text-3xl font-semibold tabular-nums";
  return (
    <span ref={ref} className="flex items-end gap-4"><span className="text-muted"><span className={small}>{t("without")}</span><span className={num}>{before}</span></span>
      <motion.span aria-hidden key={`a${play.still}`} {...enter(play, 0.25, { x: -14 })} className="mb-2 text-muted"><Icon name="right" weight="bold" className="size-5" /></motion.span>
      <motion.span key={`b${play.still}`} {...enter(play, 0.5, { scale: 0.6 })} className={cn("origin-bottom-left", plain ? "text-foreground" : "text-tool")}><span className={small}>{t("with")}</span><span className={num}>{after}</span></motion.span></span>
  );
}
