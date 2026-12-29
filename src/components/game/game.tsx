"use client";
import { Button } from "@heroui/react";
import { useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { door } from "@/lib/walk";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";
import type { Controls, Item, LocalLevel } from "./world";

const World = dynamic(() => import("./world").then((m) => m.World), { ssr: false });
const KEY = "atlas-play", moves: Record<string, string> = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
type Handover = { step: string; before: string; now: string }[];
const canDraw = () => { try { return Boolean(document.createElement("canvas").getContext("webgl2")); } catch { return false; } };

/** The game: a town to walk around in, and a card that says what just happened. */
export function Game({ levels, lessons, handover }: { levels: LocalLevel[]; lessons: Record<string, string>; handover: Handover }) {
  const t = useTranslations("play"), still = useReducedMotion() ?? false, { resolvedTheme } = useTheme(), frame = useRef<HTMLDivElement>(null), card = useRef<HTMLDivElement>(null), controls = useRef<Controls>({ goal: null, keys: new Set() });
  const [pick, setPick] = useState(0), [stage, setStage] = useState<"menu" | "walk" | "talk" | "end">("menu"), [at, setAt] = useState(0), [items, setItems] = useState<Item[]>([]), [answer, setAnswer] = useState<number | null>(null), [won, setWon] = useState<string[]>([]), [run, setRun] = useState(true), [able, setAble] = useState(true);
  const level = levels[pick], step = level.steps[at], solved = !step.choice || (answer !== null && step.choice.options[answer].ok);
  const passed = level.steps.slice(0, stage === "talk" || stage === "end" ? at + 1 : at), site = [...passed].reverse().find((s) => s.site !== undefined)?.site ?? 0, carry = stage === "menu" ? undefined : level.steps[at - 1]?.carry;
  useEffect(() => { setAble(canDraw()); try { setWon(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch { /* nothing saved */ } }, []);
  useEffect(() => { const io = new IntersectionObserver(([e]) => setRun(e.isIntersecting)); io.observe(frame.current!); return () => io.disconnect(); }, []);
  useEffect(() => { if (stage === "talk" || stage === "end") card.current?.focus({ preventScroll: true }); if (stage === "walk") frame.current?.focus({ preventScroll: true }); }, [stage, at]);
  const scatter = useCallback((l: LocalLevel, i: number) => { const s = l.steps[i], d = door(l.stations.find((x) => x.id === s.at)!); setItems((s.collect ?? []).map((label, k) => ({ label, got: false, x: d.x + (k - 1) * 1.9, z: d.z + (k === 1 ? 1.5 : 0.5) }))); }, []);
  const begin = (i: number) => { controls.current.goal = null; setPick(i); setAt(0); setAnswer(null); scatter(levels[i], 0); setStage("walk"); };
  const next = () => { setAnswer(null); if (at + 1 < level.steps.length) { setAt(at + 1); scatter(level, at + 1); setStage("walk"); return; } setStage("end"); const all = [...new Set([...won, level.id])]; setWon(all); try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* storage blocked */ } };
  const lead = () => { const x = items.find((i) => !i.got); controls.current.goal = x ? { x: x.x, z: x.z } : door(level.stations.find((s) => s.id === step.at)!); };
  const world = useMemo(() => ({ onArrive: () => setStage("talk"), onItem: (i: number) => setItems((all) => all.map((x, k) => (k === i ? { ...x, got: true } : x))), onWalk: (to: { x: number; z: number }) => { controls.current.goal = to; } }), []);
  const label = level.stations.find((s) => s.id === step.at)!.label, left = items.filter((x) => !x.got).length;
  return (
    <div ref={frame} tabIndex={-1} className="relative isolate h-[min(48rem,calc(100dvh-7rem))] min-h-[34rem] overflow-hidden rounded-panel bg-(image:--sky) outline-none select-none" onBlur={() => controls.current.keys.clear()}
      onKeyDown={(e) => { const m = moves[e.code]; if (m && stage === "walk") { e.preventDefault(); controls.current.keys.add(m); } }} onKeyUp={(e) => { const m = moves[e.code]; if (m) controls.current.keys.delete(m); }}>
      {able ? <div className="absolute inset-0" aria-hidden><World level={level} night={resolvedTheme === "dark"} still={still} frozen={stage !== "walk"} target={stage === "walk" ? step.at : null} here={stage === "talk" ? step.at : null} items={items} carry={carry} site={site} controls={controls} run={run} {...world} /></div> : <p className="absolute inset-x-6 top-6 z-10 rounded-2xl bg-background p-4">{t("noWebgl")}</p>}

      {stage === "menu" ? <div className="absolute inset-0 z-20 overflow-y-auto bg-background/55 p-4 backdrop-blur-[3px] sm:p-8"><div className="mx-auto grid min-h-full max-w-4xl content-center gap-4"><h2 className="text-center text-3xl sm:text-4xl">{t("choose")}</h2><p className="mb-2 text-center text-balance">{t("how")}</p>
        <ul className="grid gap-4 md:grid-cols-3">{levels.map((l, i) => <li key={l.id}><button type="button" onClick={() => begin(i)} disabled={!able} className="flex h-full w-full cursor-pointer flex-col rounded-3xl bg-background p-5 text-left shadow-(--menu-shadow) transition-transform duration-300 hover:-translate-y-1"><span className="flex items-center justify-between text-sm font-medium text-muted">{t("level", { n: i + 1 })}{won.includes(l.id) ? <span className="flex items-center gap-1 text-tool"><Icon name="check" weight="fill" className="size-4.5" />{t("won")}</span> : null}</span><span className="mt-2 text-2xl leading-tight font-semibold">{l.title}</span><span className="mt-2 flex-1 text-muted">{l.text}</span><span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground">{t("start")}<Icon name="right" weight="bold" className="size-4" /></span></button></li>)}</ul></div></div> : null}

      {stage === "walk" ? <>
        <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-start justify-between gap-3 sm:inset-x-5 sm:top-5"><div className="max-w-md rounded-2xl bg-background p-3.5 shadow-(--sticker-shadow) sm:p-4"><p className="text-sm text-muted">{at === 0 ? level.role : t("step", { n: at + 1, total: level.steps.length })}</p><p className="mt-1 text-lg leading-snug font-semibold" aria-live="polite">{left ? t("collect", { n: left, place: label }) : carry ? t("bring", { what: carry, place: label }) : t("goto", { place: label })}</p></div><button type="button" onClick={() => setStage("menu")} className="pointer-events-auto cursor-pointer rounded-full bg-background px-4 py-2 text-sm font-medium shadow-(--sticker-shadow)">{t("levels")}</button></div>
        <div className="absolute inset-x-3 bottom-4 z-20 flex flex-wrap items-center justify-center gap-3"><Button size="lg" onPress={lead}>{t("walk")}</Button><span className="rounded-full bg-background px-4 py-2 text-sm shadow-(--sticker-shadow) max-sm:hidden">{t("keys")}</span></div>
      </> : null}

      {stage === "talk" ? <div ref={card} tabIndex={-1} role="group" aria-label={step.title} className="absolute z-20 flex flex-col overflow-y-auto rounded-3xl bg-background p-5 shadow-(--menu-shadow) outline-none select-text max-md:inset-x-3 max-md:bottom-3 max-md:max-h-[62%] md:top-5 md:right-5 md:max-h-[calc(100%-2.5rem)] md:w-96 md:p-6">
        <p className="text-sm font-medium text-muted">{label} · {t("step", { n: at + 1, total: level.steps.length })}</p><h2 className="mt-1.5 text-2xl leading-snug">{step.title}</h2><p className="mt-2 leading-relaxed">{step.text}</p>
        {step.real ? <figure className="mt-4 overflow-hidden rounded-2xl bg-code-bg"><figcaption className="px-4 pt-3 text-xs text-muted">{t("real")}</figcaption><pre className="whitespace-pre-wrap px-4 pt-1.5 pb-3.5 text-xs leading-relaxed">{step.real}</pre></figure> : null}
        {step.choice ? <div className="mt-4"><p className="font-semibold">{step.choice.ask}</p><div className="mt-2.5 grid gap-2">{step.choice.options.map((o, i) => <button key={i} type="button" aria-pressed={answer === i} onClick={() => setAnswer(i)} className={cn("cursor-pointer rounded-xl border border-border px-3.5 py-2.5 text-left text-sm transition-colors hover:border-foreground", answer === i && (o.ok ? "border-tool bg-tool/12" : "border-danger bg-danger/8"))}>{o.label}</button>)}</div>{answer !== null ? <p className="mt-3 text-sm leading-relaxed" aria-live="polite"><Icon name={step.choice.options[answer].ok ? "check" : "wrong"} weight="fill" className={cn("mr-1.5 inline size-5 align-[-0.25em]", step.choice.options[answer].ok ? "text-tool" : "text-danger")} />{step.choice.options[answer].why}</p> : null}</div> : null}
        <Button className="mt-5 shrink-0" fullWidth size="lg" isDisabled={!solved} onPress={next}>{at + 1 < level.steps.length ? (step.carry ? t("take", { what: step.carry }) : t("next")) : t("finish")}</Button></div> : null}

      {stage === "end" ? <div ref={card} tabIndex={-1} className="absolute inset-0 z-20 overflow-y-auto bg-background/60 p-4 backdrop-blur-[3px] outline-none sm:p-8"><div className="mx-auto grid min-h-full max-w-2xl grid-cols-[minmax(0,1fr)] content-center"><div className="min-w-0 rounded-3xl bg-background p-6 shadow-(--menu-shadow) sm:p-8"><p className="text-sm font-medium text-tool">{t("won")}</p><h2 className="mt-1 text-3xl">{level.title}</h2>
        <ul className="mt-4 space-y-2.5">{level.learned.map((x) => <li key={x} className="flex gap-2.5 text-lg leading-snug"><Icon name="check" weight="fill" className="mt-0.5 size-5.5 shrink-0 text-tool" />{x}</li>)}</ul>
        {level.id === "with-ai" ? <div className="mt-6 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-border text-muted"><th className="py-2 pr-4 font-medium">{t("work")}</th><th className="py-2 pr-4 font-medium">{t("before")}</th><th className="py-2 font-medium">{t("now")}</th></tr></thead><tbody>{handover.map((h) => <tr key={h.step} className="border-b border-border last:border-0"><th className="py-2 pr-4 font-semibold whitespace-nowrap">{h.step}</th><td className="py-2 pr-4 text-muted">{h.before}</td><td className="py-2">{h.now}</td></tr>)}</tbody></table></div> : null}
        <p className="mt-6 text-sm text-muted">{t("more")}</p><ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1">{level.lessons.map((s) => <li key={s}><Link href={`/learn/${s}`} className="prose-link">{lessons[s]}</Link></li>)}</ul>
        <div className="mt-7 flex flex-wrap gap-3">{pick + 1 < levels.length ? <Button size="lg" onPress={() => begin(pick + 1)}>{t("nextLevel", { title: levels[pick + 1].title })}</Button> : null}<Button size="lg" variant="secondary" onPress={() => begin(pick)}>{t("again")}</Button><Button size="lg" variant="ghost" onPress={() => setStage("menu")}>{t("levels")}</Button></div></div></div></div> : null}
    </div>
  );
}
