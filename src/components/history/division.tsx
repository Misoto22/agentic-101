"use client";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import type { Division as Film, Era } from "@/content";
import { Icon } from "@/components/icons";
import { Ide, Window, fade } from "./windows";
import { Controls, Steady, usePlayer } from "@/components/player";
import { cn } from "@/lib/utils";

const ease = { type: "spring", stiffness: 170, damping: 24 } as const;

function Stage({ film, era }: { film: Film; era?: Era }) {
  const t = useTranslations("division"), th = useTranslations("history"), ref = useRef<HTMLDivElement>(null), p = usePlayer(ref, film.frames.map((f) => 2300 + f.does.length * 45)), f = film.frames[p.step];
  // The second window stays open behind the editor with whatever it showed last.
  const side = f.side ?? film.frames.slice(0, p.step).findLast((x) => x.side)?.side, docked = side?.kind === "chat" && !!side.docked, mine = f.who === "you";
  return (
    <div ref={ref}>
      <div aria-live={p.playing ? "off" : "polite"}><Steady all={film.frames.map((x) => <div className="flex gap-3.5"><span className="size-9 shrink-0" /><div><p className="text-sm">AI</p><p className="max-w-3xl text-xl leading-snug font-medium text-balance">{x.does}</p></div></div>)}><motion.div key={p.step} initial={p.still ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-3.5"><span className={cn("icon-tile mt-0.5 size-9", mine ? "text-human" : "text-model")}><Icon name={mine ? "user" : "brain"} weight="fill" className="size-5.5" /></span><div><p className={cn("text-sm font-medium", mine ? "text-human" : "text-model")}>{mine ? t("you") : "AI"}</p><p className="max-w-3xl text-xl leading-snug font-medium text-balance">{f.does}</p></div></motion.div></Steady></div>
      <LayoutGroup><div className={cn("relative mt-4 grid gap-5 lg:h-[27rem]", !docked && side && "lg:grid-cols-[1.3fr_1fr]")}>
        <motion.div layout="position" animate={{ scale: f.at === "code" || docked ? 1 : 0.975, opacity: f.at === "code" || docked ? 1 : 0.78 }} transition={ease} className={cn("min-h-0 min-w-0 max-lg:h-[25rem]", f.at !== "code" && !docked && "max-lg:hidden")}><Ide f={f} chat={docked ? side : undefined} /></motion.div>
        {side && !docked ? <motion.div animate={{ scale: f.at === "side" ? 1 : 0.975, opacity: f.at === "side" ? 1 : 0.78 }} transition={ease} className={cn("min-h-0 min-w-0 max-lg:h-[25rem]", f.at !== "side" && "max-lg:hidden")}><motion.div key={side.kind} {...fade} className="h-full"><Window s={side} /></motion.div></motion.div> : null}
        {/* The hand that does this step, and what it is carrying. */}
        <motion.div aria-hidden initial={false} animate={{ left: f.at === "code" ? (side && !docked ? "36%" : "44%") : docked ? "86%" : "78%", top: f.at === "code" ? "46%" : "52%" }} transition={p.still ? { duration: 0 } : { type: "spring", stiffness: 60, damping: 14 }} className="pointer-events-none absolute z-10 max-lg:hidden"><svg viewBox="0 0 20 24" className={cn("w-6 drop-shadow-md transition-colors", mine ? "text-human" : "text-model")}><path d="M2 1.5 18 13l-7.2 1.2L6.8 21z" fill="currentColor" stroke="var(--background)" strokeWidth="1.6" strokeLinejoin="round" /></svg><AnimatePresence>{f.carry ? <motion.span key={f.carry} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} className="absolute top-6 left-4 flex items-center gap-1.5 rounded-lg bg-foreground px-2.5 py-1 text-xs whitespace-nowrap text-background"><Icon name="file" className="size-4" />{f.carry}</motion.span> : null}</AnimatePresence></motion.div>
      </div></LayoutGroup>
      <div className="mt-5 grid items-center gap-x-10 gap-y-4 lg:grid-cols-[1.25fr_1fr]"><Controls p={p} steps={film.frames.map(() => "")} />
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm">{(["you", "ai"] as const).map((w) => <span key={w} className="flex items-center gap-2"><span className="text-muted">{w === "you" ? t("you") : "AI"}</span><span className="flex gap-1">{film.frames.map((x, i) => x.who === w ? <i key={i} className={cn("size-2.5 rounded-xs transition-opacity duration-300", w === "you" ? "bg-human" : "bg-model", i > p.step && "opacity-20")} /> : null)}</span></span>)}</p></div>
      {era ? <dl className="mt-6 grid gap-x-10 gap-y-3 border-t border-border pt-5 md:grid-cols-2">{([["you", era.you, "text-human", "user"], ["ai", era.ai, "text-model", "brain"]] as const).map(([k, text, tone, icon]) => <div key={k} className="flex gap-3"><Icon name={icon} weight="fill" className={cn("mt-0.5 size-5 shrink-0", tone)} /><div><dt className="sr-only">{k === "you" ? th("you") : "AI"}</dt><dd>{text}</dd></div></div>)}</dl> : null}
    </div>
  );
}
/** One bug, six periods: watch how many of the steps a person still does by hand. */
export function Division({ films, eras }: { films: Film[]; eras: Era[] }) {
  const t = useTranslations("division"), [at, setAt] = useState(0), film = films[at];
  return (
    <div className="mt-8">
      <div role="group" aria-label={t("pick")} className="mb-8 grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3 lg:grid-cols-6">{films.map((x, i) => { const e = eras.find((e) => e.id === x.id); return <button key={x.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={cn("cursor-pointer border-t-2 pt-2.5 text-left transition-colors", i === at ? "border-accent" : "border-border text-muted hover:border-foreground/40 hover:text-foreground")}><span className="block text-xs text-muted tabular-nums">{e ? `${e.from.slice(0, 4)} –` : `– ${eras[0].from.slice(0, 4)}`}</span><span className="block leading-snug font-semibold">{x.short}</span></button>; })}</div>
      <Stage key={film.id} film={film} era={eras.find((e) => e.id === film.id)} />
      <p className="mt-5 text-xs text-muted">{t("note")}</p>
    </div>
  );
}
