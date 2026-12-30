"use client";
import { ToggleButton, ToggleButtonGroup, Tooltip } from "@heroui/react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { motion, useInView } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { type ComponentProps, type ReactNode, useRef, useState } from "react";
import dynamic from "next/dynamic";
import trends from "@/data/trends.json";
import { Flag } from "@/components/brand";
import { conceptIcons, Icon, type IconName } from "@/components/icons";
import { Num, Pill, soft } from "@/components/motion";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const familyIcon: Record<string, IconName> = { fde: "rocket", agent: "robot", ai: "brain", data: "database", qa: "checklist", security: "shield", platform: "server", mobile: "message", frontend: "desktop", backend: "code", fullstack: "stack", product: "compass", software: "terminal" };
const signed = (n: number) => `${n > 0 ? "+" : n < 0 ? "\u2212" : ""}${Math.abs(n)}%`;

function Pick({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: { id: string; label: ReactNode }[]; label: string }) {
  return <ToggleButtonGroup aria-label={label} size="sm" selectionMode="single" disallowEmptySelection selectedKeys={[value]} onSelectionChange={(k) => { const v = [...k][0]; if (v) onChange(String(v)); }}>{options.map((o, i) => <ToggleButton key={o.id} id={o.id}>{i ? <ToggleButtonGroup.Separator /> : null}{o.label}</ToggleButton>)}</ToggleButtonGroup>;
}
/** A hover and focus tooltip whose trigger fills its box, so it can wrap cells and rows. */
export function Tip({ children, tip, label, className }: { children: ReactNode; tip: ReactNode; /** What the trigger says to a screen reader when it holds only a drawing. */ label?: string; className?: string }) {
  return <Tooltip><Tooltip.Trigger aria-label={label} className={cn("block w-full rounded-2xl", className)}>{children}</Tooltip.Trigger><Tooltip.Content className="max-w-72">{tip}</Tooltip.Content></Tooltip>;
}

/** Monthly averages, then a centred three-month mean. The window narrows at both ends, so the last point is the real last month. */
function smooth<T extends Record<string, number | string>>(rows: T[]): Record<string, number | string>[] {
  const keys = Object.keys(rows[0]).filter((k) => k !== "date"), months = new Map<string, T[]>();
  for (const r of rows) { const m = String(r.date).slice(0, 7); months.set(m, [...(months.get(m) ?? []), r]); }
  const mean = (x: number[]) => x.reduce((a, b) => a + b, 0) / x.length, flat = [...months].map(([m, rs]) => ({ date: `${m}-01`, v: keys.map((k) => mean(rs.map((r) => Number(r[k])))) }));
  return flat.map((r, i) => { const w = Math.min(1, i, flat.length - 1 - i), part = flat.slice(i - w, i + w + 1); return Object.fromEntries([["date", r.date], ...keys.map((k, j) => [k, Math.round(mean(part.map((x) => x.v[j])) * 100) / 100])]); });
}

type TrendProps = ComponentProps<(typeof import("./trend"))["default"]>;
/** The same numbers as a table: the first month of each year and the latest one. */
function TrendTable({ data, series, unit = "" }: TrendProps) {
  const t = useTranslations("insights"), rows = data.filter((d, i) => i === data.length - 1 || String(d.date).slice(0, 4) !== String(data[i - 1]?.date).slice(0, 4));
  return (
    <div className="h-full overflow-y-auto text-sm"><p className="mb-2 text-muted">{t("noChart")}</p>
      <table className="w-full tabular-nums"><thead><tr><th />{series.map((s) => <th key={s.key} scope="col" className="px-2 py-1 text-right font-medium">{s.label}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.date} className="border-t border-border"><th scope="row" className="py-1 text-left font-normal text-muted">{String(r.date).slice(0, 7)}</th>{series.map((s) => <td key={s.key} className="px-2 py-1 text-right">{Number(r[s.key]).toFixed(1)}{unit}</td>)}</tr>)}</tbody></table>
    </div>
  );
}
// Without the catch, a chart library that does not load would replace the whole page with the error page.
const Lines = dynamic<TrendProps>(() => import("./trend").catch(() => ({ default: TrendTable })), { ssr: false });
/** The chart library is large, so it loads when a chart is about to come into view. The box keeps its place. */
function Trend(props: TrendProps) {
  const ref = useRef<HTMLDivElement>(null), near = useInView(ref, { once: true, margin: "300px" });
  return <div ref={ref} style={{ height: props.height ?? 340 }}>{near ? <Lines {...props} /> : null}</div>;
}

export function TrendChart() {
  const t = useTranslations(), [where, setWhere] = useState<"US" | "AU">("AU");
  return (
    <div className="panel p-4 sm:p-6">
      <div className="mb-6 grid gap-3 sm:grid-cols-2">{(["AU", "US"] as const).map((k) => { const s = trends.sectors[k].find((x) => x.name === "Software Development")!, on = k === where; return (
        <button key={k} type="button" aria-pressed={on} onClick={() => setWhere(k)} className={cn("flex cursor-pointer items-center gap-4 lift rounded-3xl border-[1.5px] p-4 text-left", on ? "border-chart-1 bg-chart-1/7" : "border-transparent bg-surface-secondary")}>
          <Flag country={k} className="size-10" /><span className="min-w-0"><span className="block text-sm text-muted">{t(`countries.${k}`)}</span><span className="flex flex-wrap items-baseline gap-x-2"><strong className="font-display text-3xl font-semibold"><Num value={s.yoy} digits={1} sign unit="%" /></strong><span className="text-sm text-muted">{t("insights.yoy")}</span></span></span>
          <Icon name="chart" className={cn("ml-auto size-7 max-sm:hidden", s.yoy > 0 ? "text-chart-1" : "-scale-y-100 text-muted")} /></button>); })}</div>
      <Trend key={where} data={smooth(trends.series[where])} domain={where === "US" ? [50, 250] : [50, 250]} ticks={[50, 100, 150, 200, 250]} base={{ y: 100, label: t("insights.baseline") }} series={[{ key: "software", label: t("sectors.software"), color: "var(--chart-1)", main: true }, { key: "data", label: t("sectors.data"), color: "var(--chart-2)" }, { key: "infra", label: t("sectors.infra"), color: "var(--chart-3)" }, { key: "all", label: t("sectors.all"), color: "var(--chart-context)" }]} />
      <p className="mt-3 text-xs text-muted">{t("insights.trendText")}</p>
    </div>
  );
}
export function AiShareChart() {
  const t = useTranslations("countries");
  return <div className="panel p-4 sm:p-6"><Trend data={smooth(trends.aiShare)} height={320} unit="%" domain={[0, 12]} ticks={[0, 3, 6, 9, 12]} series={[{ key: "AU", label: t("AU"), color: "var(--chart-1)", flag: "AU", main: true }, { key: "GB", label: t("GB"), color: "var(--chart-2)", flag: "GB" }, { key: "US", label: t("US"), color: "var(--chart-3)", flag: "US" }, { key: "DE", label: t("DE"), color: "var(--chart-context)", flag: "DE" }]} /></div>;
}

const TECH = ["Software Development", "Data & Analytics", "IT Systems & Solutions", "IT Infrastructure, Operations & Support", "Scientific Research & Development", "Project Management", "Industrial Engineering", "Electrical Engineering", "Media & Communications", "Marketing"];
/** One row per field, one flag per country: the gap between the flags is the story. */
export function Movers({ names }: { names: Record<string, string> }) {
  const t = useTranslations(), [scope, setScope] = useState("tech"), au = new Map(trends.sectors.AU.map((s) => [s.name, s.yoy]));
  const both = trends.sectors.US.flatMap((s) => au.has(s.name) ? [{ name: s.name, us: s.yoy, au: au.get(s.name)! }] : []), gap = (r: { us: number; au: number }) => Math.abs(r.us - r.au);
  const rows = (scope === "tech" ? both.filter((r) => TECH.includes(r.name)) : [...both].sort((a, b) => gap(b) - gap(a)).slice(0, 16)).sort((a, b) => b.au - a.au);
  const lo = scope === "tech" ? -30 : -40, hi = scope === "tech" ? 50 : 60, x = (v: number) => ((v - lo) / (hi - lo)) * 100, ticks = Array.from({ length: (hi - lo) / 10 / 2 + 1 }, (_, i) => lo + i * 20).concat(0).filter((v, i, a) => a.indexOf(v) === i && (v === 0 || Math.abs(v) > 5));
  return (
    <div className="panel p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><Pick label={t("insights.filters")} value={scope} onChange={setScope} options={[{ id: "tech", label: t("insights.techOnly") }, { id: "all", label: t("insights.allFields") }]} />
        <ul className="flex gap-4 text-sm">{(["AU", "US"] as const).map((k) => <li key={k} className="flex items-center gap-1.5"><Flag country={k} />{t(`countries.${k}`)}</li>)}</ul></div>
      <div className="grid grid-cols-[7rem_1fr] gap-x-3 pr-5 sm:grid-cols-[13rem_1fr]">
        <span /><div className="relative h-6 text-2xs text-muted">{ticks.map((v) => <span key={v} className="absolute -translate-x-1/2 font-mono" style={{ left: `${x(v)}%` }}>{v ? signed(v) : "0"}</span>)}</div>
        {rows.map((r) => { const strong = r.name === "Software Development", a = Math.min(r.us, r.au), b = Math.max(r.us, r.au), name = names[r.name] ?? r.name; return (
          <div key={r.name} className={cn("col-span-2 grid grid-cols-subgrid items-center rounded-full", strong && "bg-chart-1/9 font-semibold")}><span className="py-1 pl-4 text-sm leading-tight">{name}</span>
            <Tip key={scope} label={`${name}: ${t("countries.US")} ${signed(r.us)}, ${t("countries.AU")} ${signed(r.au)}`} tip={<><p className="font-medium">{name}</p><p>{t("countries.US")} {signed(r.us)}</p><p>{t("countries.AU")} {signed(r.au)}</p></>}><div className="relative h-11">
              {ticks.map((v) => <span key={v} className={cn("absolute inset-y-0 w-px", v ? "bg-border/50" : "bg-muted")} style={{ left: `${x(v)}%` }} />)}
              <motion.span initial={{ left: `${x(0)}%`, width: 0 }} whileInView={{ left: `${x(a)}%`, width: `${x(b) - x(a)}%` }} viewport={{ once: true }} transition={soft} className={cn("absolute top-1/2 h-3 -translate-y-1/2 rounded-full", strong ? "bg-chart-1" : "bg-chart-empty")} />
              {([["AU", r.au], ["US", r.us]] as const).map(([k, v]) => <motion.span key={k} initial={{ left: `${x(0)}%` }} whileInView={{ left: `${x(v)}%` }} viewport={{ once: true }} transition={soft} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-3 ring-surface"><Flag country={k} className="block size-7" /></motion.span>)}
            </div></Tip></div>); })}
      </div>
    </div>
  );
}

/** 100 squares stand for 100 posts. */
function Waffle({ year, junior, senior }: { year: string; junior: number; senior: number }) {
  const t = useTranslations("insights"), j = Math.round(junior), s = Math.round(senior);
  return (
    <figure><figcaption className="mb-3 font-mono text-lg font-semibold">{year}</figcaption>
      <div role="img" aria-label={`${year}: ${t("juniorAsk")} ${junior}%, ${t("seniorAsk")} ${senior}%`} className="grid grid-cols-10 gap-1 sm:gap-1.5">{Array.from({ length: 100 }, (_, i) => <motion.span key={i} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: (Math.floor(i / 10) + (i % 10)) * 0.035 }} className={cn("aspect-square rounded-full", i < j ? "bg-chart-1" : i >= 100 - s ? "bg-chart-2" : "bg-chart-empty")} />)}</div>
      <dl className="mt-4 space-y-1 text-sm">{([["juniorAsk", junior, "bg-chart-1"], ["seniorAsk", senior, "bg-chart-2"]] as const).map(([k, v, c]) => <div key={k} className="flex items-center gap-2"><dt className="flex items-center gap-2"><span className={cn("size-3 rounded-full", c)} />{t(k)}</dt><dd className="ml-auto text-lg font-semibold tabular-nums">{v}%</dd></div>)}</dl>
    </figure>
  );
}
export function LevelShift() {
  const t = useTranslations("insights"), growth = [["senior", 13.5], ["mid", -6.7], ["entry", -6.3]] as const;
  return (
    <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
      <div className="panel p-4 sm:p-6"><h3 className="font-semibold">{t("perHundred")}</h3><p className="mb-5 text-sm text-muted">{t("levelText")}</p><div className="mx-auto grid max-w-xl grid-cols-2 gap-6 sm:gap-12"><Waffle year="2022" junior={19.3} senior={10.7} /><Waffle year="2026" junior={14.1} senior={15.9} /></div></div>
      <div className="panel flex flex-col p-4 sm:p-6"><p className="text-sm text-muted">{t("seniorGrowth")}</p>
        <ul className="my-auto divide-y divide-border">{growth.map(([k, v]) => <li key={k} className="py-5"><div className="flex items-end justify-between"><span className="font-medium">{t(k)}</span><strong className="font-display text-3xl font-semibold"><Num value={v} digits={1} sign unit="%" /></strong></div><div className="mt-3 grid grid-cols-[1fr_2fr] gap-1"><Pill flip track share={v < 0 ? (-v / 6.75) * 100 : 0} /><Pill share={v > 0 ? 100 : 0} color="var(--chart-2)" /></div></li>)}</ul></div>
    </div>
  );
}

/** One bar per role. The level is a filter, so only one question is on screen at a time and the rows never change places. */
export function RoleShare() {
  const t = useTranslations(), [level, setLevel] = useState("all"), at = trends.levels.indexOf(level);
  const cell = (f: number, l: number) => { const m = trends.mix.filter((x) => x[1] === f && (l < 0 || x[2] === l)), n = m.reduce((a, x) => a + x[3], 0); return { n, p: n ? Math.round((m.reduce((a, x) => a + x[4], 0) / n) * 100) : 0 }; };
  const order = trends.families.map((f, i) => ({ f, i, p: cell(i, -1).p })).sort((a, b) => b.p - a.p);
  return (
    <div className="panel p-4 sm:p-6">
      <div className="quiet-scroll -mx-1 mb-5 overflow-x-auto px-1 py-1"><Pick label={t("insights.level")} value={level} onChange={setLevel} options={[{ id: "all", label: t("insights.allLevels") }, ...trends.levels.map((l) => ({ id: l, label: t(`insights.${l as "entry"}`) }))]} /></div>
      <ul>{order.map(({ f, i }) => { const { n, p } = cell(i, at), few = n < 30, name = t(`families.${f as "ai"}`); return (
        <li key={f}><Tip tip={`${name}: ${n ? `${p}% · ` : ""}${t("insights.posts", { n })}`}><div className="grid h-10 grid-cols-[8.5rem_1fr_2.75rem] items-center gap-3 text-sm sm:grid-cols-[13rem_1fr_3rem]">
          <span className="flex min-w-0 items-center gap-2.5 text-left font-medium"><Icon name={familyIcon[f]} className="size-5 shrink-0 text-muted max-sm:hidden" /><span className="leading-tight">{name}</span></span>
          {few ? <span className="col-span-2 text-left text-xs text-muted">{t("insights.small")}</span> : <><Pill className="h-3" track={false} share={p} /><strong className="text-right font-mono tabular-nums">{p}%</strong></>}
        </div></Tip></li>); })}</ul>
    </div>
  );
}
export type Markets = { countries: { id: string; jobs: number; shares: number[] }[]; concepts: string[] };
/** The five skills each market mentions most, on one scale. The market's own page has the rest. */
export function MarketTop({ data }: { data: Markets }) {
  const t = useTranslations(), max = Math.max(...data.countries.flatMap((x) => x.shares));
  return (
    <ul className="grid gap-4 lg:grid-cols-3">{data.countries.map((x) => { const name = t(`countries.${x.id as "AU"}`), top = data.concepts.map((k, i) => ({ k, v: x.shares[i] })).sort((a, b) => b.v - a.v).slice(0, 5); return (
      <li key={x.id} className="panel flex flex-col p-5 sm:p-6">
        <div className="flex items-center gap-3"><Flag country={x.id} className="size-9" /><div><h3 className="text-lg leading-tight font-semibold">{name}</h3><p className="text-sm text-muted">{t("insights.posts", { n: x.jobs })}</p></div></div>
        <ol className="mt-6 space-y-4">{top.map(({ k, v }, i) => <li key={k} className="flex items-center gap-3"><Icon name={conceptIcons[k]} className="size-6 shrink-0 text-foreground" /><div className="min-w-0 flex-1"><p className="mb-1.5 flex items-baseline justify-between gap-3 text-sm"><span className="font-medium">{t(`concepts.${k as "mcp"}`)}</span><span className="font-mono tabular-nums">{v}%</span></p><Pill className="h-2" track={false} share={(v / max) * 100} delay={i * 0.04} /></div></li>)}</ol>
        <Link href={`/insights/${x.id.toLowerCase()}`} aria-label={`${name}: ${t("insights.openCountry")}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-link">{t("insights.openCountry")}<ArrowRightIcon aria-hidden weight="bold" className="size-4" /></Link>
      </li>); })}</ul>
  );
}
/** Two markets back to back, one skill per row. */
export function Versus({ rows, a, b }: { rows: { id: string; name: string; a: number; b: number }[]; a: { id: string; label: string }; b: { id: string; label: string } }) {
  const max = Math.max(1, ...rows.flatMap((r) => [r.a, r.b])), Bar = ({ v, win, left }: { v: number; win: boolean; left?: boolean }) => <span className={cn("flex items-center gap-2.5 px-2", left && "flex-row-reverse", !win && "opacity-55")}><Pill flip={left} track={false} className="h-4 flex-1" share={(v / max) * 100} color={left ? "var(--chart-1)" : "var(--chart-2)"} /><span className="w-9 text-center font-mono text-xs font-semibold tabular-nums">{v}%</span></span>;
  return (
    <div><div className="mb-3 grid grid-cols-[1fr_8rem_1fr] items-center sm:grid-cols-[1fr_13rem_1fr]"><span className="flex items-center justify-end gap-2 font-semibold">{a.label}<Flag country={a.id} className="size-7" /></span><span /><span className="flex items-center gap-2 font-semibold"><Flag country={b.id} className="size-7" />{b.label}</span></div>
      <ul>{rows.map((r) => <li key={r.id} className="grid h-12 grid-cols-[1fr_8rem_1fr] items-center rounded-full hover:bg-surface-secondary sm:grid-cols-[1fr_13rem_1fr]"><Bar v={r.a} win={r.a >= r.b} left /><span className="flex items-center justify-center gap-2 px-2 text-center text-xs font-medium sm:text-sm"><Icon name={conceptIcons[r.id]} className="size-5 shrink-0 text-muted" />{r.name}</span><Bar v={r.b} win={r.b >= r.a} /></li>)}</ul></div>
  );
}
