"use client";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import type { TrialsData } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { Icon } from "@/components/icons";
import { Pill, snap } from "@/components/motion";
import { Caption, Controls, usePlayer } from "@/components/player";
import { cn } from "@/lib/utils";
import { Inline } from "./inline";

/** The same few customers served again and again. A tile shows what the shop's records say, and its colour whether that is right. */
export function Trials({ data }: { data: Localized<TrialsData> }) {
  const t = useTranslations("trials"), ref = useRef<HTMLElement>(null), total = data.tasks[0].runs.length;
  const before = (i: number) => (i ? data.steps[i - 1].shown : 0), beat = 0.3, p = usePlayer(ref, data.steps.map((s, i) => 3400 + s.text.length * 34 + (s.shown - before(i)) * beat * 1000)), cur = data.steps[p.step], old = before(p.step);
  const Mark = ({ paid }: { paid: boolean }) => <Icon name={paid ? "money" : "minus"} weight="bold" className="size-3.5" />;
  return (
    <figure ref={ref} className="panel overflow-hidden" aria-label={data.title}>
      <Caption p={p} steps={data.steps.map((s) => ({ title: s.title, text: <Inline text={s.text} /> }))} className="p-5 pb-4 sm:p-7 sm:pb-5" />
      <ul className="divide-y divide-border border-y border-border">{data.tasks.map((k, row) => {
        const right = [...k.runs].filter((r) => r === "1").length, last = p.begun ? cur.shown - 1 : -1, paid = (n: number) => (k.runs[n] === "1") === k.refund, ok = k.runs[last] === "1";
        return (
          <li key={row} className="grid gap-x-8 gap-y-3 px-5 py-4 sm:px-7 lg:grid-cols-[1fr_19rem] lg:items-center">
            <div className="min-w-0">
              <div className="flex items-start gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-human text-place-ink"><Icon name="user" weight="fill" className="size-5" /></span><div><p className="text-xs text-muted">{k.who}{" · "}<b className="font-medium text-foreground">{k.fact}</b></p><p className="mt-1 w-fit rounded-2xl rounded-tl-md bg-surface-secondary px-3 py-1.5 text-sm">{k.ask}</p></div></div>
              <p className="mt-2 flex min-h-6 flex-wrap items-center gap-x-4 gap-y-1 pl-12 text-xs text-muted"><span>{t("should")}{" "}<b className="font-medium text-foreground">{t(k.refund ? "refund" : "refuse")}</b></span></p>
            </div>
            <div className="max-lg:pl-12">
              <ol className="grid max-w-76 grid-cols-10 gap-1">{[...k.runs].map((r, n) => { const on = n <= last, good = r === "1", wait = n >= old ? 0.6 + (n - old) * beat + row * (cur.shown === 1 ? 0.6 : 0.07) : 0; return (
                <li key={n} className="relative aspect-square rounded-md bg-surface-tertiary">{on ? <motion.span key={p.take} role="img" aria-label={t("trial", { n: n + 1, what: t(paid(n) ? "paid" : "unpaid"), ok: t(good ? "right" : "wrong") })} className={cn("absolute inset-0 grid place-items-center rounded-md", good ? "bg-tool/18 text-tool" : "bg-danger text-place-ink")} initial={p.still ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ ...snap, delay: wait }}><Mark paid={paid(n)} /></motion.span> : null}</li>); })}</ol>
              {/* One place under the tiles: first what was said and what is on record, later how often it went right. */}
              <div className="mt-2 min-h-11 max-w-76 text-xs">{cur.rates ? <><Pill key={p.take} share={(right / total) * 100} color={right / total < 0.5 ? "var(--danger)" : "var(--tool)"} delay={0.2 + row * 0.2} /><p className="mt-1.5 flex flex-wrap justify-between gap-x-3"><b className="font-medium">{t("rate", { n: right, total })}</b><span className="text-muted">{t("row", { n: Math.round((right / total) ** 3 * 100) })}</span></p></>
                : last === 0 ? <motion.p key={p.take} initial={p.still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + row * 0.6 }} className="flex flex-wrap gap-x-4 text-muted"><span>{t("says")}{" "}{t("done")}</span><span>{t("books")}{" "}<b className={cn("font-medium", ok ? "text-tool" : "text-danger")}>{t(paid(0) ? "paid" : "unpaid")}</b></span></motion.p> : null}</div>
            </div>
          </li>
        );
      })}</ul>
      <p className="flex flex-wrap gap-x-5 gap-y-1 px-5 pt-4 text-xs text-muted sm:px-7"><span className="flex items-center gap-1.5"><Mark paid />{t("paid")}</span><span className="flex items-center gap-1.5"><Mark paid={false} />{t("unpaid")}</span><span className="flex items-center gap-1.5"><span className="size-3 rounded-xs bg-tool/25" />{t("right")}</span><span className="flex items-center gap-1.5"><span className="size-3 rounded-xs bg-danger" />{t("wrong")}</span></p>
      <Controls p={p} steps={data.steps.map((s) => s.title)} className="p-4 sm:px-7 sm:py-5" />
    </figure>
  );
}
