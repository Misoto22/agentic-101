"use client";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { LocalLesson } from "@/content/types";
import { Icon } from "@/components/icons";
import { Steady } from "@/components/player";
import { asChoices, letter } from "@/lib/quiz";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { Burst, shake } from "@/components/burst";
import { Inline } from "./inline";
import { Button } from "@misoto22/folio";
import { useProgress } from "./progress";

type Item = LocalLesson["quiz"][number];
function Question({ item, n }: { item: Item; n: number }) {
  const t = useTranslations("learn"), { kind, options, right } = asChoices(item, [t("yes"), t("no")]), many = kind === "kindMany", [picks, setPicks] = useState<number[]>([]), [checked, setChecked] = useState(false);
  const ok = checked && picks.length === right.length && picks.every((i) => right.includes(i)), miss = t(many ? "wrongMany" : kind === "kindTrue" ? "wrongTrue" : "wrong");
  // Why each wrong pick does not hold. True or false has only one other answer, so its reason is the explanation itself.
  const notes = kind === "kindTrue" ? [item.why] : picks.filter((i) => !right.includes(i)).sort().map((i) => ("miss" in item ? item.miss[i] : "")), longest = "miss" in item ? Object.values(item.miss) : [item.why];
  // One choice is judged at once. With several, the reader says when they are done.
  const pick = (i: number) => { if (ok) return; if (many) { setChecked(false); setPicks((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i])); } else { setPicks([i]); setChecked(true); } };
  return (
    <div className="panel p-4 sm:p-5" role="group" aria-labelledby={`q-${n}`}>
      <p className="mb-1 flex items-center gap-2 text-xs text-muted"><span className="font-mono text-sm tabular-nums">{n}</span>{t(kind)}</p>
      <p id={`q-${n}`} className="mb-3 font-medium"><Inline text={item.q} /></p>
      <div role={many ? "group" : "radiogroup"} aria-labelledby={`q-${n}`} className={cn("grid gap-2", kind === "kindTrue" && "grid-cols-2")}>{options.map((o, i) => { const on = picks.includes(i), good = on && checked && right.includes(i), bad = on && checked && !right.includes(i); return (
        <motion.button key={i} type="button" role={many ? "checkbox" : "radio"} aria-checked={on} animate={good && ok ? { scale: [1, 1.015, 1], transition: { duration: 0.34 } } : bad ? shake : {}} onClick={() => pick(i)} className={cn("relative flex cursor-pointer items-start gap-3 rounded-xl border border-border px-3 py-2.5 text-left text-sm transition-colors hover:border-foreground", on && !checked && "border-accent bg-accent/8", good && "border-tool bg-tool/12", bad && "border-danger bg-danger/8")}>
          <span aria-hidden className={cn("grid size-6 shrink-0 place-items-center border border-border bg-background text-xs font-semibold text-muted transition-colors", many ? "rounded-md" : "rounded-full", on && !checked && "border-accent bg-accent text-place-ink", good && "border-tool bg-tool text-place-ink", bad && "border-danger text-danger")}>{letter(i)}</span>
          <span className="min-w-0 flex-1 pt-0.5"><Inline text={o} /></span>{good && ok ? <Burst size={1.6} /> : null}
        </motion.button>); })}</div>
      {many ? <Button size="sm" variant="secondary" className="mt-3" disabled={!picks.length || checked} onClick={() => setChecked(true)}>{t("checkAnswer")}</Button> : null}
      <Steady className="mt-3 text-sm" all={[<><strong>{t("correct")}</strong> <Inline text={item.why} /></>, ...(many ? [<><strong>{miss}</strong>{longest.map((x, i) => <span key={i} className="mt-1 block"><Inline text={x} /></span>)}</>] : longest.map((x) => <><strong>{miss}</strong> <Inline text={x} /></>))]}><div aria-live="polite">{!checked ? null : ok ? <><Icon name="check" className="mr-1.5 inline size-5 align-[-0.25em] text-tool" /><strong>{t("correct")}</strong> <Inline text={item.why} /></> : <><Icon name="wrong" className="mr-1.5 inline size-5 align-[-0.25em] text-danger" /><strong>{miss}</strong>{many ? notes.map((x, i) => <span key={i} className="mt-1 block"><Inline text={x} /></span>) : <> <Inline text={notes[0] ?? ""} /></>}</>}</div></Steady>
    </div>
  );
}
export const Quiz = ({ items }: { items: LocalLesson["quiz"] }) => <div className="space-y-4">{items.map((q, i) => <Question key={i} item={q} n={i + 1} />)}</div>;

export function DoneButton({ slug }: { slug: string }) {
  const t = useTranslations("learn"), { done, toggle } = useProgress(), is = done.includes(slug);
  return <Button className="min-w-40" variant={is ? "secondary" : "primary"} onClick={() => toggle(slug)}><Icon name="check" className="size-5" />{is ? t("isDone") : t("done")}</Button>;
}
