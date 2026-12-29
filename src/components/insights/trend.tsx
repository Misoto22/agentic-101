"use client";
import { useLocale } from "next-intl";
import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, ResponsiveContainer, Tooltip as ChartTip, XAxis, YAxis } from "recharts";
import { Flag } from "@/components/brand";

type Series = { key: string; label: string; color: string; flag?: string; main?: boolean };
/** Lines named at their right end, so nobody has to match colours to a legend. */
export default function Trend({ data, series, domain, ticks, unit = "", height = 340, base }: { data: Record<string, number | string>[]; series: Series[]; domain: [number, number]; ticks: number[]; unit?: string; height?: number; base?: { y: number; label: string } }) {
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
