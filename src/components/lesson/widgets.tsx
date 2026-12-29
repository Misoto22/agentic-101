"use client";
import { Button, Label, Slider, Switch } from "@heroui/react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import type raw from "@/data/benchmarks.json";
import type { ContextData, PartsData, SorterData, TokenData, VectorData } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { TechIcon } from "@/components/brand";
import { Icon, type IconName } from "@/components/icons";
import { Select } from "@/components/select";
import { tint, toneVar } from "@/lib/tones";
import { Steady } from "@/components/player";
import { soft } from "@/components/motion";
import { cn } from "@/lib/utils";
import { Burst, pop, shake } from "@/components/burst";
import { Inline } from "./inline";
import { Space } from "./space";

const Frame = ({ children, className }: { children: React.ReactNode; className?: string }) => <div className={cn("panel p-4 sm:p-5", className)}>{children}</div>;

/** Practice at the end of an idea. A wrong pick can be changed at any time; only the right one opens the reason. */
export function Sorter({ data }: { data: Localized<SorterData> }) {
  const t = useTranslations("widget"), [picks, setPicks] = useState<Record<number, string>>({}), [slips, setSlips] = useState<number[]>([]), [round, setRound] = useState(0);
  const solved = data.items.filter((x, i) => picks[i] === x.bin).length, all = solved === data.items.length, first = data.items.length - slips.length;
  const choose = (i: number, bin: string) => { if (bin !== data.items[i].bin && !slips.includes(i)) setSlips([...slips, i]); setPicks({ ...picks, [i]: bin }); };
  return (
    <Frame>
      <div className="mb-4 flex items-center justify-between gap-6"><p className="text-sm text-muted">{data.prompt}</p><p className="flex shrink-0 gap-1" role="img" aria-label={t("solved", { n: solved, total: data.items.length })}>{data.items.map((x, i) => <span key={i} className={cn("size-2.5 rounded-full transition-colors duration-300", picks[i] === x.bin ? "bg-tool" : "bg-surface-tertiary")} />)}</p></div>
      <ul className="divide-y divide-border">
        {data.items.map((item, i) => {
          const pick = picks[i], ok = pick === item.bin;
          return (
            <li key={i} className="grid gap-x-4 gap-y-2.5 py-3 sm:grid-cols-[1fr_auto] sm:items-center">
              <span className="flex items-center gap-3 font-medium">{item.brand ? <TechIcon id={item.brand} label={item.label} className="size-8" /> : item.icon ? <Icon name={item.icon} className="size-6 text-muted" /> : null}{item.label}</span>
              <span className="flex flex-wrap gap-1.5">
                {data.bins.map((b) => {
                  const on = pick === b.id;
                  return <motion.button key={b.id} type="button" aria-pressed={on} whileTap={{ scale: 0.94 }} animate={on ? (ok ? pop : shake) : {}} onClick={() => choose(i, b.id)} className={cn("relative cursor-pointer rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:border-foreground", on && !ok && "border-danger bg-danger/8 text-danger")} style={on && ok ? { background: tint(b.tone, 20), borderColor: toneVar[b.tone] } : undefined}>{b.label}{on && ok ? <Burst key={round} /> : null}</motion.button>;
                })}
              </span>
              <Steady className="text-sm text-muted sm:col-span-2" all={[<><Icon name="check" className="mr-1.5 inline size-4.5" /><Inline text={item.why} /></>]}><p aria-live="polite">{!pick ? null : ok ? <><Icon name="check" className="mr-1.5 inline size-4.5 align-[-0.2em] text-tool" /><Inline text={item.why} /></> : <><Icon name="wrong" className="mr-1.5 inline size-4.5 align-[-0.2em] text-danger" />{t("again")}</>}</p></Steady>
            </li>
          );
        })}
      </ul>
      <div className="relative mt-3 flex min-h-9 flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm"><span aria-live="polite" className={cn(all && "text-base font-semibold")}>{all ? t("sortDone", { right: first, total: data.items.length }) : t("solved", { n: solved, total: data.items.length })}</span><Button size="sm" variant="secondary" isDisabled={!Object.keys(picks).length} onPress={() => { setPicks({}); setSlips([]); setRound(round + 1); }}>{t("reset")}</Button>{all ? <Burst size={2.4} /> : null}</div>
    </Frame>
  );
}

export function TokenPicker({ data }: { data: Localized<TokenData> }) {
  const t = useTranslations("widget"), [p, setP] = useState(0), [temp, setTemp] = useState(1), [picked, setPicked] = useState<number | null>(null), prompt = data.prompts[p];
  const probs = useMemo(() => { const w = prompt.options.map((o) => Math.pow(o.weight, 1 / Math.max(0.05, temp))), s = w.reduce((a, b) => a + b, 0); return w.map((x) => x / s); }, [prompt, temp]);
  const sample = () => { let r = Math.random(); setPicked(Math.max(0, probs.findIndex((x) => (r -= x) <= 0))); };
  return (
    <Frame className="space-y-5">
      {data.prompts.length > 1 ? <Select label={t("prompt")} value={`${p}`} onChange={(v) => { setP(+v); setPicked(null); }} options={data.prompts.map((x, i) => ({ id: `${i}`, label: x.text }))} /> : null}
      <p className="font-mono text-sm sm:text-base">{prompt.text}<span className={cn("ml-1 rounded px-1.5 py-0.5", picked == null ? "border border-dashed border-border text-muted" : "bg-model text-background")}>{picked == null ? "?" : prompt.options[picked].token}</span></p>
      <ul className="space-y-2">
        {prompt.options.map((o, i) => (
          <li key={o.token} className="grid grid-cols-[6.5rem_1fr_3rem] items-center gap-3 text-sm"><code className={cn("truncate", picked === i && "font-semibold text-model")}>{o.token}</code><span className="h-1.5 overflow-hidden rounded-full bg-surface-tertiary"><motion.span className="block h-full rounded-full bg-model" initial={false} transition={soft} animate={{ width: `${probs[i] * 100}%` }} style={{ opacity: picked == null || picked === i ? 1 : 0.4 }} /></span><span className="text-right font-mono text-xs tabular-nums">{(probs[i] * 100).toFixed(probs[i] < 0.1 ? 1 : 0)}%</span></li>
        ))}
      </ul>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Slider className="w-full max-w-xs" minValue={0} maxValue={2} step={0.1} value={temp} onChange={(v) => { setTemp(v as number); setPicked(null); }}><Label>{t("temperature")}</Label><Slider.Output /><Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track></Slider>
        <Button onPress={sample}>{t("sample")}</Button>
      </div>
      <p className="text-xs text-muted">{t("tokenNote")}</p>
    </Frame>
  );
}

export function ContextMeter({ data }: { data: Localized<ContextData> }) {
  const t = useTranslations("widget"), canCompact = data.segments.some((s) => s.compactTo != null), [turns, setTurns] = useState(3), [compact, setCompact] = useState(false);
  const { sizes, did } = useMemo(() => {
    const now = data.segments.map((s) => s.base); let hit = false;
    for (let i = 0; i < turns; i++) {
      data.segments.forEach((s, k) => { now[k] += s.perTurn; });
      if (compact && now.reduce((a, b) => a + b, 0) > data.limit * 0.85) { hit = true; data.segments.forEach((s, k) => { if (s.compactTo != null) now[k] = Math.min(now[k], s.compactTo); }); }
    }
    return { sizes: now, did: hit };
  }, [data, turns, compact]);
  const used = Math.round(sizes.reduce((a, b) => a + b, 0)), over = used > data.limit, scale = Math.max(used, data.limit);
  const most = Math.ceil((data.limit * 1.25) / Math.max(1, data.segments.reduce((a, s) => a + s.perTurn, 0)));
  return (
    <Frame className="space-y-5">
      <div className="flex items-baseline justify-between gap-3"><p className="font-mono text-sm tabular-nums">{t("used", { used, limit: data.limit })}</p><p className={cn("text-sm", over ? "font-medium text-danger" : "text-muted")}>{over ? t("full") : did ? t("compacted") : ""}</p></div>
      <div className="relative">
        <div className="flex h-2.5 overflow-hidden rounded-full bg-surface-tertiary">{data.segments.map((s, i) => <motion.div key={s.id} initial={false} animate={{ width: `${(sizes[i] / scale) * 100}%` }} transition={soft} title={`${s.label}: ${Math.round(sizes[i])}k`} className="h-full border-r border-surface last:border-0" style={{ background: toneVar[s.tone] }} />)}</div>
        {over ? <span aria-hidden className="absolute -inset-y-1 w-0.5 bg-danger" style={{ left: `${(data.limit / scale) * 100}%` }} /> : null}
      </div>
      <ul className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">{data.segments.map((s, i) => <li key={s.id} className="flex items-center gap-2"><span className="size-2.5 rounded-sm" style={{ background: toneVar[s.tone] }} /><span className="flex-1">{s.label}</span><span className="font-mono text-xs text-muted tabular-nums">{Math.round(sizes[i])}k</span></li>)}</ul>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <Slider className="w-full max-w-sm" minValue={0} maxValue={most} step={1} value={turns} onChange={(v) => setTurns(v as number)}><Label>{t("turns")}</Label><Slider.Output /><Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track></Slider>
        {canCompact ? <Switch isSelected={compact} onChange={setCompact}><Switch.Content><Switch.Control><Switch.Thumb /></Switch.Control>{t("compact")}</Switch.Content></Switch> : null}
      </div>
    </Frame>
  );
}

export function PartsMap({ data }: { data: Localized<PartsData> }) {
  const t = useTranslations("widget"), [id, setId] = useState(data.parts[0].id), cur = data.parts.find((p) => p.id === id)!;
  return (
    <Frame className="grid gap-5 md:grid-cols-[1.15fr_1fr]">
      <div className="rounded-[1.75rem] border border-harness/50 p-3">
        <div className="mb-3 flex items-center justify-center gap-2 rounded-full px-3 py-4 font-medium" style={{ background: tint("model", 18), color: "var(--foreground)" }}><Icon name="brain" className="size-6 text-model" />{data.center}</div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3">{data.parts.map((p) => <button key={p.id} type="button" aria-pressed={p.id === id} onClick={() => setId(p.id)} onMouseEnter={() => setId(p.id)} className={cn("flex cursor-pointer flex-col items-start gap-1.5 rounded-2xl border border-border p-2.5 text-left text-xs font-medium transition-colors", p.id === id && "border-harness bg-harness/12")}><Icon name={p.icon} className="size-5.5 text-harness" />{p.label}</button>)}</div>
      </div>
      <Steady className="self-center" all={data.parts.map((x) => <div className="space-y-4"><p className="h-7" /><div><p className="mb-0.5 text-xs">-</p><p className="text-sm">{x.does}</p></div><div><p className="mb-0.5 text-xs">-</p><p className="text-sm">{x.without}</p></div></div>)}><motion.div key={id} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="space-y-4" aria-live="polite">
        <p className="flex items-center gap-2.5 text-lg font-semibold"><Icon name={cur.icon} className="size-7 text-harness" />{cur.label}</p>
        <div><p className="mb-0.5 text-xs font-medium text-tool">{t("does")}</p><p className="text-sm">{cur.does}</p></div>
        <div><p className="mb-0.5 text-xs font-medium text-danger">{t("without")}</p><p className="text-sm">{cur.without}</p></div>
      </motion.div></Steady>
    </Frame>
  );
}

export function VectorMap({ data }: { data: Localized<VectorData> }) {
  const t = useTranslations("widget"), [q, setQ] = useState(0), [k, setK] = useState(3), query = data.queries[q];
  const top = useMemo(() => data.docs.map((d, i) => ({ i, d: Math.hypot(d.x - query.x, d.y - query.y) })).sort((a, b) => a.d - b.d).slice(0, k).map((r) => r.i), [data, query, k]);
  return (
    <Frame className="grid gap-6 md:grid-cols-[1.35fr_1fr]">
      <figure><Space docs={data.docs} query={query} top={top} label={t("nearest")} /><figcaption className="mt-2 text-xs text-muted">{t("drag")}</figcaption></figure>
      <div className="space-y-5 self-center">
        <Select label={t("question")} value={`${q}`} onChange={(v) => setQ(+v)} options={data.queries.map((x, i) => ({ id: `${i}`, label: x.label }))} />
        <Slider minValue={1} maxValue={Math.min(6, data.docs.length)} step={1} value={k} onChange={(v) => setK(v as number)}><Label>{t("topk")}</Label><Slider.Output /><Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track></Slider>
        <div><p className="mb-1.5 text-sm font-medium">{t("nearest")}</p><ol className="space-y-1.5 text-sm">{top.map((i, n) => <motion.li key={i} layout transition={soft} className="flex gap-2.5"><span className="font-mono text-xs leading-6 text-muted">{n + 1}</span>{data.docs[i].label}</motion.li>)}</ol></div>
        <p className="text-xs text-muted">{t("vectorNote")}</p>
      </div>
    </Frame>
  );
}

const dimIcon: Record<string, IconName> = { "agentic-coding": "code", "terminal-use": "terminal", "tool-use": "tool", "hard-reasoning": "brain", "long-context": "stack", documents: "file", cost: "money" };
const vendorIcon: Record<string, string> = { Anthropic: "claude", OpenAI: "openai", Google: "gemini", "Moonshot AI": "kimi", Moonshot: "kimi", DeepSeek: "deepseek", Alibaba: "qwen" };
export function Benchmarks({ data: benchmarks }: { data: Localized<typeof raw> }) {
  const t = useTranslations("widget");
  const [id, setId] = useState(benchmarks.dimensions[0].id), dim = benchmarks.dimensions.find((d) => d.id === id)!, usd = dim.benchmark.unit === "USD", low = dim.benchmark.higherIsBetter === false;
  const rows = [...dim.scores].filter((s) => s.value != null).sort((a, b) => (low ? a.value - b.value : b.value - a.value)), max = usd ? Math.max(...rows.map((r) => r.value)) : 100;
  return (
    <Frame className="space-y-5">
      <div role="group" aria-label={t("dimension")} className="flex flex-wrap gap-1.5">{benchmarks.dimensions.map((d) => <button key={d.id} type="button" aria-pressed={d.id === id} onClick={() => setId(d.id)} className={cn("flex cursor-pointer items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5 text-sm transition-colors hover:border-foreground", d.id === id && "border-model bg-model/14 font-medium")}><Icon name={dimIcon[d.id] ?? "gauge"} className="size-4.5 text-model" />{d.name}</button>)}</div>
      <div><p className="text-sm">{dim.plain}</p><p className="mt-1 text-xs text-muted"><a className="prose-link" href={dim.benchmark.url}>{dim.benchmark.name} {dim.benchmark.version}</a>{" · "}{dim.benchmark.measures}{" · "}{low ? t("lower") : t("higher")}</p></div>
      <ul className="space-y-2.5">{rows.map((r) => { const m = benchmarks.models.find((x) => x.id === r.model)!; return (
        <li key={r.model} className="grid grid-cols-[2rem_1fr] items-center gap-3" title={r.note}><TechIcon id={vendorIcon[m.vendor]} label={m.vendor} className="size-8" />
          <div><div className="mb-1 flex items-baseline justify-between gap-2 text-sm"><span>{m.name}{m.openWeights ? <span className="ml-2 text-2xs text-muted">{t("open")}</span> : null}</span><a href={r.source} title={r.kind === "independent" ? t("independent") : t("vendor")} className="font-mono text-xs tabular-nums hover:text-link">{usd ? `$${r.value.toFixed(2)}` : `${r.value}%`}</a></div><span className="block h-1.5 overflow-hidden rounded-full bg-surface-tertiary"><motion.span className="block h-full rounded-full bg-model" initial={false} transition={soft} animate={{ width: `${(r.value / max) * 100}%` }} /></span></div></li>); })}</ul>
      <div className="border-t border-border pt-4 text-xs text-muted"><p className="mb-1 font-medium text-foreground">{t("limits")}</p><ul className="list-disc space-y-1 pl-4">{benchmarks.caveats.map((c, i) => <li key={i}>{c}</li>)}</ul><p className="mt-2">{t("benchAsOf", { date: benchmarks.asOf })}</p></div>
    </Frame>
  );
}
