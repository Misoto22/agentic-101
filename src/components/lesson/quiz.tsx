"use client";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { LocalLesson } from "@/content/types";
import { Icon } from "@/components/icons";
import { Steady } from "@/components/player";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { Burst, shake } from "@/components/burst";
import { Inline } from "./inline";
import { Button } from "@heroui/react";
import { useProgress } from "./progress";

function Question({ item, n }: { item: LocalLesson["quiz"][number]; n: number }) {
  const t = useTranslations("learn"), [pick, setPick] = useState<number | null>(null), ok = pick === item.answer;
  return (
    <div className="panel p-4 sm:p-5">
      <p className="mb-3 font-medium"><span className="mr-2 font-mono text-sm text-muted">{n}</span><Inline text={item.q} /></p>
      <div className="grid gap-2">{item.options.map((o, i) => <motion.button key={i} type="button" aria-pressed={pick === i} animate={pick === i ? (ok ? { scale: [1, 1.015, 1], transition: { duration: 0.34 } } : shake) : {}} onClick={() => setPick(i)} className={cn("relative cursor-pointer rounded-lg border border-border px-3.5 py-2.5 text-left text-sm transition-colors hover:border-foreground", pick === i && (ok ? "border-tool bg-tool/12" : "border-danger bg-danger/8"))}><Inline text={o} />{pick === i && ok ? <Burst size={1.6} /> : null}</motion.button>)}</div>
      <Steady className="mt-3 text-sm" all={[<><strong>{t("correct")}</strong> <Inline text={item.why} /></>, t("wrong")]}><p aria-live="polite">{pick == null ? null : ok ? <><Icon name="check" className="mr-1.5 inline size-5 align-[-0.25em] text-tool" /><strong>{t("correct")}</strong> <Inline text={item.why} /></> : <><Icon name="wrong" className="mr-1.5 inline size-5 align-[-0.25em] text-danger" />{t("wrong")}</>}</p></Steady>
    </div>
  );
}
export const Quiz = ({ items }: { items: LocalLesson["quiz"] }) => <div className="space-y-4">{items.map((q, i) => <Question key={i} item={q} n={i + 1} />)}</div>;

export function DoneButton({ slug }: { slug: string }) {
  const t = useTranslations("learn"), { done, toggle } = useProgress(), is = done.includes(slug);
  return <Button className="min-w-40" variant={is ? "secondary" : "primary"} onPress={() => toggle(slug)}><Icon name="check" className="size-5" />{is ? t("isDone") : t("done")}</Button>;
}
