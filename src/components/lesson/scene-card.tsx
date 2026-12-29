"use client";
import { motion } from "motion/react";
import type { SceneCard } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { Icon } from "@/components/icons";
import { Typed } from "@/components/player";
import { snap } from "@/components/motion";
import { tint, toneVar } from "@/lib/tones";
import { cn } from "@/lib/utils";

const mark = { bad: "border-danger/50 bg-danger/10 text-danger", good: "border-tool/50 bg-tool/10 text-tool" };
/** What is being sent at this moment, as a person would picture it: a chat, a form that fills in, a reply. */
export function Card({ card: c, still, delay }: { card: Localized<SceneCard>; still: boolean; delay: number }) {
  const enter = (i: number) => ({ initial: still ? false as const : { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { ...snap, delay: delay + i * 0.35 } });
  return (
    <div className="p-5">
      <p className="mb-3 text-xs text-muted">{c.title}</p>
      {c.chat ? <div className="space-y-2.5">{c.chat.map((m, i) => <motion.p key={i} {...enter(i)} className={cn("w-fit max-w-[90%] rounded-2xl px-3.5 py-2 text-sm", m.by === "human" ? "ml-auto rounded-br-md text-place-ink" : "rounded-bl-md border border-border bg-background")} style={m.by === "human" ? { background: toneVar.human } : undefined}>{m.text}</motion.p>)}</div> : null}
      {c.rows ? <motion.dl {...enter(0)} className="overflow-hidden rounded-2xl border bg-background" style={{ borderColor: tint(c.by, 55) }}>{c.rows.map((r, i) => (
        <div key={i} className={cn("flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm", i > 0 && "border-t border-border")}><dt className="shrink-0 text-xs text-muted">{r.name}</dt><dd className={cn("rounded-md border border-transparent px-1.5 text-right font-medium", r.mark && mark[r.mark])}><Typed text={r.value} still={still} speed={45} delay={(delay + 0.3 + i * 0.4) * 1000} /></dd></div>))}</motion.dl> : null}
      {c.verdict ? <motion.p {...enter((c.rows?.length ?? 0) + 0.5)} className={cn("mt-3 flex items-start gap-2 rounded-2xl border px-3.5 py-2.5 text-sm", mark[c.verdict.good ? "good" : "bad"])}><Icon name={c.verdict.good ? "check" : "wrong"} weight="fill" className="mt-0.5 size-4.5 shrink-0" /><span className="text-foreground">{c.verdict.text}</span></motion.p> : null}
    </div>
  );
}
