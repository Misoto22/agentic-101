"use client";
import { motion } from "motion/react";
import type { SceneCard } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { Icon } from "@/components/icons";
import { Typed } from "@/components/player";
import { snap, soft } from "@/components/motion";
import { tint, toneVar } from "@/lib/tones";
import { cn } from "@/lib/utils";

const mark = { bad: "border-danger/50 bg-danger/10 text-danger", good: "border-tool/50 bg-tool/10 text-tool" };
/** What is being sent at this moment, as a person would picture it: a chat, a form that fills in, a reply. */
export function Card({ card: c, still, delay }: { card: Localized<SceneCard>; still: boolean; delay: number }) {
  const enter = (i: number) => ({ initial: still ? false as const : { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { ...snap, delay: delay + i * 0.35 } });
  return (
    <div className="space-y-3 p-5">
      <p className="text-xs text-muted">{c.title}</p>
      {c.chat ? <div className="space-y-2.5">{c.chat.map((m, i) => <motion.div key={i} {...enter(i)} className={cn("w-fit max-w-[90%]", m.by === "human" && "ml-auto")}>{m.who && m.who !== c.chat![i - 1]?.who ? <p className={cn("mb-1 text-xs text-muted", m.by === "human" && "text-right")}>{m.who}</p> : null}<p className={cn("rounded-2xl px-3.5 py-2 text-sm", m.by === "human" ? "rounded-br-md text-place-ink" : "rounded-bl-md border border-border bg-background")} style={m.by === "human" ? { background: toneVar.human } : undefined}>{m.text}</p></motion.div>)}</div> : null}
      {c.rows ? <motion.dl {...enter(0)} className="overflow-hidden rounded-2xl border bg-background" style={{ borderColor: tint(c.by, 55) }}>{c.rows.map((r, i) => (
        <div key={i} className={cn("flex flex-wrap items-baseline gap-x-3 gap-y-0.5 px-3.5 py-2.5 text-sm", i > 0 && "border-t border-border")}><dt className="shrink-0 text-xs text-muted">{r.name}</dt><dd className={cn("ml-auto max-w-full rounded-md border border-transparent px-1.5 font-medium", r.mark && mark[r.mark])}><Typed text={r.value} still={still} speed={45} delay={(delay + 0.3 + i * 0.4) * 1000} /></dd></div>))}</motion.dl> : null}
      {c.table ? <motion.div {...enter(0)} className="overflow-x-auto rounded-2xl border bg-background" style={{ borderColor: tint(c.by, 55) }}><table className="w-full text-left text-xs"><thead><tr>{c.table.head.map((h, i) => <th key={i} scope="col" className={cn("px-3 py-2 font-normal text-muted", h.length < 13 && "whitespace-nowrap")}>{h}</th>)}</tr></thead><tbody>{c.table.rows.map((r, i) => <motion.tr key={i} {...enter(i + 0.6)} className={cn("border-t border-border", r.mark && "font-medium", r.mark === "bad" && "bg-danger/10", r.mark === "good" && "bg-tool/10")}>{r.cells.map((x, k) => <td key={k} className={cn("px-3 py-2 align-top tabular-nums", x.length < 13 && "whitespace-nowrap")}>{x}</td>)}</motion.tr>)}</tbody></table></motion.div> : null}
      {c.bars ? <ul className="space-y-3">{c.bars.map((b, i) => <motion.li key={i} {...enter(i)} className="text-sm"><p className="flex justify-between gap-3"><span>{b.name}</span><b className={cn("font-medium tabular-nums", b.mark === "bad" && "text-danger")}>{b.shown}</b></p><span className="mt-1 flex h-2 rounded-r-sm bg-chart-empty/40"><motion.span className="rounded-r-sm" style={{ background: b.mark ? (b.mark === "bad" ? "var(--danger)" : "var(--tool)") : toneVar[c.by] }} initial={still ? false : { width: 0 }} animate={{ width: `${(b.value / Math.max(...c.bars!.map((x) => x.value))) * 100}%` }} transition={{ ...soft, delay: delay + 0.2 + i * 0.35 }} /></span></motion.li>)}</ul> : null}
      {c.verdict ? <motion.p {...enter((c.rows?.length ?? c.table?.rows.length ?? c.bars?.length ?? 0) + 0.5)} className={cn("flex items-start gap-2 rounded-2xl border px-3.5 py-2.5 text-sm", mark[c.verdict.good ? "good" : "bad"])}><Icon name={c.verdict.good ? "check" : "wrong"} weight="fill" className="mt-0.5 size-4.5 shrink-0" /><span className="text-foreground">{c.verdict.text}</span></motion.p> : null}
    </div>
  );
}
