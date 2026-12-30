"use client";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Burst, pop } from "@/components/burst";
import { Icon } from "@/components/icons";
import { snap } from "@/components/motion";
import { cn } from "@/lib/utils";

/** The reader marks their own answer, one point for each thing it covered. Nothing is saved. */
export function Rubric({ points }: { points: string[] }) {
  const t = useTranslations("interview"), [got, setGot] = useState<number[]>([]), full = got.length === points.length;
  return (
    <fieldset className="panel p-3 sm:p-4">
      <legend className="sr-only">{t("rubric")}</legend>
      <ul className="grid gap-2 sm:grid-cols-2">{points.map((p, i) => { const on = got.includes(i); return (
        <li key={p}><label className={cn("flex h-full cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-focus", on ? "border-tool bg-tool/10" : "border-border hover:border-foreground")}>
          <input type="checkbox" checked={on} onChange={() => setGot((g) => (on ? g.filter((x) => x !== i) : [...g, i]))} className="sr-only" />
          <motion.span aria-hidden initial={false} animate={on ? pop : {}} className={cn("grid size-6 shrink-0 place-items-center rounded-full", on ? "text-tool" : "border border-border")}>{on ? <Icon name="check" weight="fill" className="size-6" /> : null}</motion.span><span>{p}</span></label></li>); })}</ul>
      <div className="relative mt-4 flex items-center gap-4 px-2 pb-1">
        <span aria-hidden className="flex flex-1 gap-1.5">{points.map((_, i) => <span key={i} className="h-2 flex-1 overflow-hidden rounded-full bg-chart-empty/50"><motion.span className="block h-full origin-left rounded-full bg-tool" initial={false} animate={{ scaleX: i < got.length ? 1 : 0 }} transition={snap} /></span>)}</span>
        <p role="status" className="font-semibold tabular-nums">{t("score", { n: got.length, total: points.length })}</p>{full ? <Burst size={1.6} /> : null}
      </div>
    </fieldset>
  );
}
