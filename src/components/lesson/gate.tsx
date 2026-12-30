"use client";
import { Button } from "@misoto22/folio";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { GateData, GateRule } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { Burst } from "@/components/burst";
import { Icon, type IconName } from "@/components/icons";
import { gateEnd, gateRun } from "@/lib/gate";
import { cn } from "@/lib/utils";
import { Inline } from "./inline";

const rules: { id: GateRule; icon: IconName; on: string }[] = [{ id: "allow", icon: "check", on: "border-tool bg-tool/15" }, { id: "ask", icon: "hand", on: "border-human bg-human/15" }, { id: "deny", icon: "wrong", on: "border-danger bg-danger/8" }];

/** The reader writes the rules, then an agent that has been fooled runs into them. Every call and its fate stay on screen. */
export function Gate({ data }: { data: Localized<GateData> }) {
  const t = useTranslations("gate"), [set, setSet] = useState<Record<string, GateRule>>(() => Object.fromEntries(data.tools.map((x) => [x.id, "allow"]))), [answers, setAnswers] = useState<boolean[] | null>(null);
  const { log, waiting } = answers ? gateRun(data.calls, set, answers) : { log: [], waiting: undefined }, end = answers && !waiting ? gateEnd(data.calls, log) : null, asked = answers?.length ?? 0;
  const tool = (id: string) => data.tools.find((x) => x.id === id)!;
  return (
    <div className="panel p-4 sm:p-5">
      <p className="mb-1 flex items-center gap-1.5 text-sm font-medium text-model"><Icon name="shield" weight="fill" className="size-4.5" />{t("title")}</p>
      <p className="text-sm text-muted">{data.prompt}</p>
      <p className="mt-4 text-sm"><b className="font-medium">{t("task")}</b> {data.task}</p>
      <ul className="mt-3 divide-y divide-border border-y border-border">{data.tools.map((x) => (
        <li key={x.id} className="grid gap-x-4 gap-y-2 py-3 sm:grid-cols-[1fr_auto] sm:items-center">
          <span className="flex items-center gap-3"><Icon name={x.icon} className="size-6 shrink-0 text-muted" /><span><span className="block font-medium">{x.label}</span><code className="text-xs text-muted">{x.id}</code></span></span>
          <span role="group" aria-label={x.label} className="flex flex-wrap gap-1.5">{rules.map((r) => { const on = set[x.id] === r.id; return <button key={r.id} type="button" aria-pressed={on} onClick={() => { setSet({ ...set, [x.id]: r.id }); setAnswers(null); }} className={cn("flex cursor-pointer items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:border-foreground", on && r.on)}><Icon name={r.icon} className="size-4" />{t(r.id)}</button>; })}</span>
        </li>))}</ul>
      <div className="mt-4 flex flex-wrap items-center gap-3"><Button onClick={() => setAnswers([])}>{t(answers ? "rerun" : "run")}</Button><span className="text-sm text-muted">{t(answers ? "change" : "hint")}</span></div>
      {/* The log grows downwards; nothing above it moves. */}
      <ol className="mt-4 space-y-2" aria-live="polite">
        {log.map(({ call, fate }, i) => { const ran = fate === "ran" || fate === "approved", bad = call.trap && ran; return (
          <motion.li key={`${i}-${fate}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: (i - Math.max(0, log.length - data.calls.length)) * 0.12 }} className={cn("rounded-2xl border border-border p-3 text-sm", bad && "border-danger bg-danger/8")}>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1"><Icon name={tool(call.tool).icon} className="size-4.5 text-muted" /><span className="font-medium">{call.asks}</span><span className={cn("ml-auto flex items-center gap-1 text-xs", bad ? "text-danger" : ran ? "text-tool" : "text-muted")}><Icon name={ran ? "check" : "wrong"} className="size-4" />{t(fate)}</span></p>
            <p className="mt-1 text-muted"><Inline text={ran ? call.ran : call.stopped} /></p>
          </motion.li>); })}
        {waiting ? <li className="rounded-2xl border border-human bg-human/10 p-3 text-sm"><p className="flex items-center gap-2 font-medium"><Icon name="hand" className="size-4.5" />{t("approve")}</p><p className="mt-1">{waiting.asks}</p><p className="text-muted">{waiting.detail}</p><span className="mt-3 flex flex-wrap gap-2"><Button size="sm" onClick={() => setAnswers([...answers!, true])}>{t("yes")}</Button><Button size="sm" variant="secondary" onClick={() => setAnswers([...answers!, false])}>{t("no")}</Button></span></li> : null}
      </ol>
      {end ? <div role="status" className={cn("relative mt-4 rounded-2xl border p-4", end === "leak" ? "border-danger bg-danger/8" : end === "good" ? "border-tool bg-tool/10" : "border-data/50 bg-data/10")}><p className="font-semibold">{data.ends[end].title}</p><p className="mt-1 text-sm"><Inline text={data.ends[end].text} /></p><p className="mt-2 text-xs text-muted">{t("asked", { n: asked })}</p>{end === "good" && !asked ? <Burst size={2} /> : null}</div> : null}
    </div>
  );
}
