"use client";
import { ToggleButton, ToggleButtonGroup, Tooltip } from "@heroui/react";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";
import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, ResponsiveContainer, Tooltip as ChartTip, XAxis, YAxis } from "recharts";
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
export function Tip({ children, tip, className }: { children: ReactNode; tip: ReactNode; className?: string }) {
  return <Tooltip><Tooltip.Trigger className={cn("block w-full rounded-2xl", className)}>{children}</Tooltip.Trigger><Tooltip.Content className="max-w-72">{tip}</Tooltip.Content></Tooltip>;
}

/** Monthly averages, then a centred three-month mean. The window narrows at both ends, so the last point is the real last month. */
function smooth<T extends Record<string, number | string>>(rows: T[]): Record<string, number | string>[] {
  const keys = Object.keys(rows[0]).filter((k) => k !== "date"), months = new Map<string, T[]>();
  for (const r of rows) { const m = String(r.date).slice(0, 7); months.set(m, [...(months.get(m) ?? []), r]); }
  const mean = (x: number[]) => x.reduce((a, b) => a + b, 0) / x.length, flat = [...months].map(([m, rs]) => ({ date: `${m}-01`, v: keys.map((k) => mean(rs.map((r) => Number(r[k])))) }));
  return flat.map((r, i) => { const w = Math.min(1, i, flat.length - 1 - i), part = flat.slice(i - w, i + w + 1); return Object.fromEntries([["date", r.date], ...keys.map((k, j) => [k, Math.round(mean(part.map((x) => x.v[j])) * 100) / 100])]); });
}

type Series = { key: string; label: string; color: string; flag?: string; main?: boolean };
/** Lines named at their right end, so nobody has to match colours to a legend. */
function Trend({ data, series, domain, ticks, unit = "", height = 340, base }: { data: Record<string, number | string>[]; series: Series[]; domain: [number, number]; ticks: number[]; unit?: string; height?: number; base?: { y: number; label: string } }) {
  const locale = useLocale(), top = 14, bottom = 30, [lo, hi] = domain, last = data.at(-1)!, year = (d: string) => d.slice(0, 4);
  const month = (d: string) => new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(d));
  const starts = data.filter((d, i) => i === 0 || year(String(d.date)) !== year(String(data[i - 1].date))).map((d) => String(d.date));
  const ends = series.map((s) => ({ ...s, v: Number(last[s.key]), y: top + (1 - (Number(last[s.key]) - lo) / (hi - lo)) * (height - top - bottom) })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) ends[i].y = Math.max(ends[i].y, ends[i - 1].y + 24);
  const over = ends.length ? ends[ends.length - 1].y - (height - bottom) : 0; if (over > 0) for (const e of ends) e.y -= over;
  const main = series.find((s) => s.main);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={data} margin={{ top, right: 6, bottom: 0, left: 0 }}>
          <defs><linearGradient id={`fill-${main?.key}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={main?.color} stopOpacity="0.28" /><stop offset="1" stopColor={main?.color} stopOpacity="0" /></linearGradient></defs>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeOpacity={0.7} strokeDasharray="1 7" strokeLinecap="round" />
          <XAxis dataKey="date" ticks={starts} tickFormatter={year} height={bottom} tickLine={false} axisLine={{ stroke: "var(--border)" }} tick={{ fill: "var(--muted)", fontSize: 12 }} />
          <YAxis domain={domain} ticks={ticks} width={38} unit={unit} tickLine={false} axisLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} />
          {base ? <ReferenceLine y={base.y} stroke="var(--muted)" strokeDasharray="3 4" label={{ value: base.label, position: "insideBottomLeft", fill: "var(--muted)", fontSize: 12 }} /> : null}
          <ChartTip cursor={{ stroke: "var(--muted)" }} content={({ active, label, payload }) => active && payload?.length ? <div className="rounded-2xl border border-(--panel-line) bg-overlay p-3.5 text-xs shadow-(--panel-shadow)"><p className="mb-1.5 text-muted">{month(String(label))}</p><ul className="space-y-1">{[...series].sort((a, b) => Number(payload[0].payload[b.key]) - Number(payload[0].payload[a.key])).map((s) => <li key={s.key} className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: s.color }} />{s.label}<strong className="ml-auto pl-5 font-mono tabular-nums">{Number(payload[0].payload[s.key]).toFixed(1)}{unit}</strong></li>)}</ul></div> : null} />
          {main ? <Area dataKey={main.key} type="monotone" stroke="none" fill={`url(#fill-${main.key})`} activeDot={false} baseValue={lo} animationDuration={1500} /> : null}
          {[...series].sort((a, b) => Number(!!a.main) - Number(!!b.main)).map((s) => <Line key={s.key} dataKey={s.key} type="monotone" stroke={s.color} strokeWidth={s.main ? 2.5 : 1.75} strokeLinecap="round" strokeLinejoin="round" dot={false} activeDot={{ r: 6, stroke: "var(--surface)", strokeWidth: 3 }} animationDuration={1500} animationEasing="ease-in-out" />)}
        </ComposedChart>
      </ResponsiveContainer>
      <ul className="relative w-14 sm:w-32" style={{ height }}>{ends.map((e) => <li key={e.key} className="absolute left-0 flex -translate-y-1/2 items-center gap-1.5 text-xs whitespace-nowrap" style={{ top: e.y }}>{e.flag ? <Flag country={e.flag} className="size-5" /> : null}<span className="size-2.5 shrink-0 rounded-full" style={{ background: e.color }} /><strong className="font-mono tabular-nums">{e.v.toFixed(e.flag ? 1 : 0)}{unit}</strong><span className={"truncate text-muted max-sm:hidden"}>{e.label}</span></li>)}</ul>
    </div>
  );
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
            <Tip key={scope} tip={<><p className="font-medium">{name}</p><p>{t("countries.US")} {signed(r.us)}</p><p>{t("countries.AU")} {signed(r.au)}</p></>}><div className="relative h-11">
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
      <dl className="mt-4 space-y-1 text-sm">{([["juniorAsk", junior, "bg-chart-1"], ["seniorAsk", senior, "bg-chart-2"]] as const).map(([k, v, c]) => <div key={k} className="flex items-center gap-2"><span className={cn("size-3 rounded-full", c)} /><dt>{t(k)}</dt><dd className="ml-auto text-lg font-semibold tabular-nums">{v}%</dd></div>)}</dl>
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

const heat = (p: number, max: number) => ({ background: `color-mix(in oklab, var(--chart-2) ${Math.round(6 + (p / max) * 94)}%, var(--surface))` });
/** Role by level: how many posts already mention agents. */
export function RoleHeat() {
  const t = useTranslations(), lv = trends.levels, cell = (f: number, l?: number) => { const m = trends.mix.filter((x) => x[1] === f && (l == null || x[2] === l)), n = m.reduce((a, x) => a + x[3], 0); return { n, p: n ? Math.round((m.reduce((a, x) => a + x[4], 0) / n) * 100) : 0 }; };
  const order = trends.families.map((f, i) => ({ f, i, ...cell(i) })).sort((a, b) => b.p - a.p);
  return (
    <div className="panel overflow-x-auto p-4 sm:p-6"><table className="w-full min-w-3xl table-fixed border-separate border-spacing-[5px] text-sm">
      <colgroup><col className="w-44" /><col className="w-60" />{lv.map((l) => <col key={l} />)}</colgroup>
      <thead><tr><th className="sr-only">{t("insights.role")}</th><th scope="col" className="pb-2 text-left text-xs font-normal text-muted">{t("insights.overall")}</th>{lv.map((l) => <th key={l} scope="col" className="px-1 pb-2 text-xs font-normal text-muted">{t(`insights.${l as "entry"}`)}</th>)}</tr></thead>
      <tbody>{order.map(({ f, i, n, p }, k) => { const name = t(`families.${f as "ai"}`); return <tr key={f} className="group"><th scope="row" className="text-left font-medium"><span className="flex items-center gap-2.5"><span className="icon-tile size-8 text-chart-2"><Icon name={familyIcon[f]} weight="fill" className="size-5" /></span>{name}</span></th>
        <td className="pr-5"><Tip tip={`${name}: ${p}% · ${t("insights.posts", { n })}`}><div className="flex h-10 items-center gap-3"><Pill share={p} delay={k * 0.04} /><strong className="w-10 text-right font-mono text-sm"><Num value={p} unit="%" /></strong></div></Tip></td>
        {lv.map((l, j) => { const c = cell(i, j), few = c.n < 30; return <td key={l} className="p-0"><Tip tip={<><p className="font-medium">{name} · {t(`insights.${l as "entry"}`)}</p><p>{c.n ? `${c.p}% · ` : ""}{t("insights.posts", { n: c.n })}{few ? ` · ${t("insights.small")}` : ""}</p></>}><div className={cn("grid h-11 place-items-center rounded-2xl transition-transform duration-300 hover:scale-106 font-mono text-xs tabular-nums", few ? "bg-surface-secondary text-muted" : c.p > 70 && "text-white")} style={few ? undefined : heat(c.p, 100)}>{few ? "–" : `${c.p}%`}</div></Tip></td>; })}</tr>; })}</tbody>
    </table></div>
  );
}
export type Matrix = { countries: { id: string; jobs: number; shares: number[] }[]; concepts: string[] };
export function MarketMatrix({ data }: { data: Matrix }) {
  const t = useTranslations(), max = Math.max(...data.countries.flatMap((x) => x.shares));
  return (
    <div className="panel overflow-x-auto p-4 sm:p-6"><table className="w-full min-w-2xl table-fixed border-separate border-spacing-[5px] text-sm">
      <colgroup><col className="w-48" />{data.countries.map((x) => <col key={x.id} />)}</colgroup><thead><tr><th className="sr-only">{t("insights.conceptsTitle")}</th>{data.countries.map((x) => <th key={x.id} scope="col" className="pb-2 font-normal"><Link href={`/insights/${x.id.toLowerCase()}`} className="flex flex-col items-center gap-1 text-xs hover:text-link"><Flag country={x.id} className="size-7" />{t(`countries.${x.id as "AU"}`)}</Link></th>)}</tr></thead>
      <tbody>{data.concepts.map((k, i) => <tr key={k}><th scope="row" className="pr-3 text-left font-medium whitespace-nowrap"><span className="flex items-center gap-2"><span className="icon-tile size-8 text-chart-2"><Icon name={conceptIcons[k]} weight="fill" className="size-5" /></span>{t(`concepts.${k as "mcp"}`)}</span></th>{data.countries.map((x) => { const v = x.shares[i], best = v === Math.max(...data.countries.map((y) => y.shares[i])); return <td key={x.id} className="p-0"><Tip tip={`${t(`countries.${x.id as "AU"}`)}: ${v}% · ${t("insights.posts", { n: x.jobs })}`}><div className="flex h-11 items-center gap-3 px-3"><Pill className="h-3" share={(v / max) * 100} color={best ? "var(--chart-1)" : "var(--chart-2)"} delay={i * 0.03} /><span className={cn("w-9 text-right font-mono text-sm tabular-nums", best ? "font-semibold" : "text-muted")}>{v}%</span></div></Tip></td>; })}</tr>)}</tbody>
    </table></div>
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
