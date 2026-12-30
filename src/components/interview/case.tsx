"use client";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import type { InterviewCase } from "@/content/interview-cases";
import type { SceneCard } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { Caption, Controls, type Player, Steady, usePlayer } from "@/components/player";
import { Card } from "@/components/lesson/scene-card";
import { cn } from "@/lib/utils";

type Steps = Localized<InterviewCase>["steps"]; type Side = "left" | "right";
/** Milliseconds until a card has finished drawing itself, so no step ends in the middle of a line. */
const drawn = (c?: Localized<SceneCard>) => !c ? 0 : 900 + Math.max(0, ...(c.rows ?? []).map((r, i) => 300 + i * 400 + r.value.length * 45), 350 * ((c.chat?.length ?? 0) + (c.table?.rows.length ?? 0) + (c.bars?.length ?? 0))) + (c.verdict ? 500 : 0);

/** One screen of the case. It stays as it was until a step changes it, and stands in the middle until the other one appears. */
function Screen({ steps, side, p }: { steps: Steps; side: Side; p: Player }) {
  const from = steps.findLastIndex((s, i) => i <= p.step && s[side]), card = steps[from]?.[side], alone = !steps.some((s, i) => i <= p.step && s[side === "left" ? "right" : "left"]), on = steps[p.step].focus === side;
  return (
    <motion.div initial={false} animate={{ opacity: card ? (on ? 1 : 0.5) : 0, scale: on ? 1 : 0.97 }} transition={{ duration: p.still ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }} className={cn("min-w-0 self-center overflow-hidden rounded-3xl border bg-surface shadow-(--panel-shadow) max-md:[grid-area:1/1]", !p.still && "transition-[translate] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]", alone && (side === "left" ? "md:translate-x-[calc(50%+0.75rem)]" : "md:-translate-x-[calc(50%+0.75rem)]"), on ? "border-accent/60" : "border-border max-md:invisible")}>
      <Steady all={steps.map((s) => (s[side] ? <Card card={s[side]} still delay={0} /> : null))}>{card && p.begun ? <Card key={`${p.take}-${from}`} card={card} still={p.still} delay={0.35} /> : null}</Steady>
    </motion.div>
  );
}
/** Plays the situation behind a question, up to the moment the reader has to answer. */
export function Case({ steps }: { steps: Steps }) {
  const t = useTranslations("interview"), ref = useRef<HTMLElement>(null), p = usePlayer(ref, steps.map((s) => Math.max(drawn(s[s.focus]) + 1800, 2600 + s.text.length * 45)));
  return (
    <figure ref={ref} aria-label={t("case")} className="panel overflow-hidden">
      <Caption p={p} steps={steps} className="p-5 pb-4 sm:px-7 sm:pt-6" />
      <div className="blueprint grid gap-4 border-y border-border p-4 sm:p-7 md:grid-cols-2 md:gap-6"><Screen steps={steps} side="left" p={p} /><Screen steps={steps} side="right" p={p} /></div>
      <Controls p={p} steps={steps.map((s) => s.title)} className="p-4 sm:px-7 sm:py-5" />
    </figure>
  );
}
