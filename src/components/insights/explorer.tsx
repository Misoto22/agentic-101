"use client";
import { Button, DateField, DateRangePicker, Label, RangeCalendar } from "@heroui/react";
import { type CalendarDate, parseDate } from "@internationalized/date";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { I18nProvider } from "react-aria-components";
import { useLocale } from "next-intl";
import type { Row } from "@/lib/jobs";
import { Flag, TechIcon } from "@/components/brand";
import { conceptIcons, Icon, type IconName } from "@/components/icons";
import { Num, Pill, Ring, soft } from "@/components/motion";
import { Select } from "@/components/select";
import { Link } from "@/i18n/navigation";
import { Tip, Versus } from "./charts";

export type ExplorerData = { country: string; /** In the order the rows count them. */ directions: string[]; rows: Row[]; origin: string; to: string; concepts: { id: string; aliases: { name: string; count: number }[]; lesson: string }[]; stack: { id: string; label: string; category: string }[]; others: { id: string; shares: number[] }[] };
const catIcon: Record<string, IconName> = { languages: "code", agents: "robot", models: "brain", infra: "server", database: "database", backend: "stack", frontend: "desktop" };
const CATS = ["languages", "agents", "models", "infra", "database", "backend", "frontend"] as const, LEVELS = ["entry", "mid", "senior", "lead_"] as const;
const pct = (n: number, of: number) => (of ? Math.round((n / of) * 100) : 0);

function Dates({ value, onChange, min, max, label }: { value: { start: CalendarDate; end: CalendarDate }; onChange: (v: { start: CalendarDate; end: CalendarDate }) => void; min: CalendarDate; max: CalendarDate; label: string }) {
  return (
    <DateRangePicker className="w-full sm:w-76" value={value} onChange={(v) => v && onChange(v as { start: CalendarDate; end: CalendarDate })} minValue={min} maxValue={max}>
      <Label>{label}</Label>
      <DateField.Group fullWidth><DateField.Input slot="start">{(s) => <DateField.Segment segment={s} />}</DateField.Input><DateRangePicker.RangeSeparator /><DateField.Input slot="end">{(s) => <DateField.Segment segment={s} />}</DateField.Input><DateField.Suffix><DateRangePicker.Trigger><DateRangePicker.TriggerIndicator /></DateRangePicker.Trigger></DateField.Suffix></DateField.Group>
      <DateRangePicker.Popover><RangeCalendar aria-label={label}>
        <RangeCalendar.Header><RangeCalendar.Heading /><RangeCalendar.NavButton slot="previous" /><RangeCalendar.NavButton slot="next" /></RangeCalendar.Header>
        <RangeCalendar.Grid><RangeCalendar.GridHeader>{(d) => <RangeCalendar.HeaderCell>{d}</RangeCalendar.HeaderCell>}</RangeCalendar.GridHeader><RangeCalendar.GridBody>{(d) => <RangeCalendar.Cell date={d} />}</RangeCalendar.GridBody></RangeCalendar.Grid>
      </RangeCalendar></DateRangePicker.Popover>
    </DateRangePicker>
  );
}

export function Explorer({ data }: { data: ExplorerData }) {
  const t = useTranslations(), locale = useLocale(), day0 = parseDate(data.origin), max = parseDate(data.to), min = parseDate("2026-10-01"), full = { start: min, end: max };
  const [level, setLevel] = useState("all"), [role, setRole] = useState("all"), [range, setRange] = useState(full), [other, setOther] = useState(data.others[0].id);
  // Older posts that are still open count with the first day of the range.
  const rows = useMemo(() => { const a = range.start.compare(day0), b = range.end.compare(day0), first = range.start.compare(min) === 0; return data.rows.filter((r) => (level === "all" || r[3] === +level) && (role === "all" || r[2] === +role) && (first || r[1] >= a) && r[1] <= b); }, [data.rows, level, role, range, day0, min]);
  const count = (f: 5 | 6, n: number) => { const x = new Array<number>(n).fill(0); for (const r of rows) for (const i of r[f]) x[i]++; return x; };
  const cc = count(5, data.concepts.length), sc = count(6, data.stack.length), n = rows.length;
  const concepts = data.concepts.map((c, i) => ({ ...c, n: cc[i], p: pct(cc[i], n) })).sort((a, b) => b.n - a.n), top = Math.max(1, concepts[0]?.p);
  const stack = data.stack.map((s, i) => ({ ...s, n: sc[i], p: pct(sc[i], n) })).filter((s) => s.n > 0).sort((a, b) => b.n - a.n);
  const lv = LEVELS.map((k, i) => ({ k, n: rows.filter((r) => r[3] === i).length })), stated = rows.filter((r) => r[4] >= 0), years = [["0–1", 0, 1], ["2–3", 2, 3], ["4–5", 4, 5], ["6–8", 6, 8], ["9+", 9, 99]].map(([name, a, b]) => ({ name: String(name), posts: stated.filter((r) => r[4] >= +a && r[4] <= +b).length }));
  const cmp = data.others.find((o) => o.id === other)!, here = t(`countries.${data.country as "AU"}`), dirty = level !== "all" || role !== "all" || range.start.compare(min) !== 0 || range.end.compare(max) !== 0;
  return (
    <div className="filtered space-y-14">
      <div className="under-header relative z-20 -mx-4 flex flex-wrap items-end gap-3 border-b border-border bg-background px-4 py-3 lg:sticky lg:top-header lg:pt-6">
        <Select className="w-[calc(50%-0.4rem)] sm:w-38" label={t("insights.level")} value={level} onChange={setLevel} options={[{ id: "all", label: t("insights.allLevels") }, ...LEVELS.map((k, i) => ({ id: `${i}`, label: t(`insights.${k}`) }))]} />
        <Select className="w-[calc(50%-0.4rem)] sm:w-62" label={t("insights.role")} value={role} onChange={setRole} options={[{ id: "all", label: t("insights.allRoles") }, ...data.directions.map((label, i) => ({ id: `${i}`, label }))]} />
        <I18nProvider locale={locale === "zh" ? "zh-CN" : locale === "zh-Hant" ? "zh-HK" : "en-AU"}><Dates label={t("insights.dates")} value={range} onChange={setRange} min={min} max={max} /></I18nProvider>
        {dirty ? <Button variant="ghost" size="sm" onPress={() => { setLevel("all"); setRole("all"); setRange(full); }}>{t("insights.clear")}</Button> : null}
        <p className="ml-auto text-sm text-muted" aria-live="polite"><strong className="font-mono text-xl text-foreground tabular-nums"><Num value={n} /></strong> {t("insights.jobs")}{n > 0 && n < 50 ? <span className="block text-xs text-data">{t("insights.small")}</span> : null}</p>
      </div>
      {n === 0 ? <p className="panel p-8 text-center text-muted">{t("insights.noData")}</p> : <>
        <section aria-labelledby="skills"><h2 id="skills" className="text-3xl font-semibold">{t("insights.conceptsTitle")}</h2><p className="mt-1 mb-5 text-muted">{t("insights.conceptsText")}</p>
          <ul className="panel grid gap-x-10 gap-y-1 p-4 sm:p-5 lg:grid-cols-2">{concepts.map((c) => (
            <li key={c.id}><Tip tip={<><p className="font-medium">{t("insights.posts", { n: c.n })}</p><p className="mt-1 text-muted">{t("insights.merged")}</p><ul>{c.aliases.map((a) => <li key={a.name}>{a.name}</li>)}</ul></>}><Link href={`/learn/${c.lesson}`} className="grid grid-cols-[2.75rem_1fr] items-center gap-3.5 rounded-2xl p-2 hover:bg-surface-secondary"><Icon name={conceptIcons[c.id]} className="mx-auto size-7 text-foreground" /><span><span className="mb-1.5 flex justify-between text-sm"><span className="font-medium">{t(`concepts.${c.id as "mcp"}`)}</span><strong className="font-mono"><Num value={c.p} unit="%" /></strong></span><Pill className="h-2" track={false} share={(c.p / top) * 100} /></span></Link></Tip></li>))}</ul></section>
        <section aria-labelledby="stack"><h2 id="stack" className="text-3xl font-semibold">{t("insights.stackTitle")}</h2><p className="mt-1 mb-5 text-muted">{t("insights.stackText")}</p>
          <div className="space-y-4">{CATS.map((k) => { const items = stack.filter((s) => s.category === k); return items.length ? (
            <div key={k} className="panel reveal p-4 sm:p-6"><h3 className="mb-5 flex items-center gap-3 font-semibold"><span className="icon-tile size-9 text-chart-2"><Icon name={catIcon[k]} weight="fill" className="size-5" /></span>{t(`stack.${k}`)}</h3>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(5.75rem,1fr))] gap-x-2 gap-y-5">{items.map((s, i) => <li key={s.id}><Tip tip={<>{s.label}: {t("insights.posts", { n: s.n })}</>}><div className="lift flex flex-col items-center text-center"><Ring share={s.p} delay={Math.min(i, 10) * 0.05}><TechIcon id={s.id} label={s.label} className="size-13 rounded-full" /></Ring><span className="mt-2 line-clamp-2 text-xs leading-tight font-medium">{s.label}</span><span className="font-mono text-2xs text-muted tabular-nums">{s.p || "<1"}%</span></div></Tip></li>)}</ul></div>) : null; })}</div></section>
        <div className="grid gap-5 lg:grid-cols-2">
          <section aria-labelledby="levels" className="panel p-4 sm:p-5"><h2 id="levels" className="text-lg font-semibold">{t("insights.levelsTitle")}</h2>
            <ul className="mt-4 space-y-1">{lv.map((l, i) => <li key={l.k}><button type="button" aria-pressed={level === `${i}`} onClick={() => setLevel(level === `${i}` ? "all" : `${i}`)} className="grid w-full cursor-pointer grid-cols-[4.5rem_1fr_3rem] items-center gap-3 rounded-2xl px-2 py-2.5 text-left text-sm hover:bg-surface-secondary aria-pressed:bg-chart-2/10"><span>{t(`insights.${l.k}`)}</span><Pill track={false} className="h-6" share={pct(l.n, n)} color={`color-mix(in oklab, var(--chart-2) ${[45, 62, 80, 100][i]}%, var(--surface))`} /><strong className="text-right font-mono tabular-nums">{pct(l.n, n)}%</strong></button></li>)}</ul></section>
          <section aria-labelledby="years" className="panel p-4 sm:p-5"><div className="flex items-baseline justify-between gap-3"><h2 id="years" className="text-lg font-semibold">{t("insights.yearsTitle")}</h2><p className="text-xs text-muted">{t("insights.yearsNote", { n: stated.length })}</p></div>
            <ul className="mt-6 grid h-52 grid-cols-5 gap-3">{years.map((y) => { const p = pct(y.posts, stated.length), high = Math.max(1, ...years.map((q) => pct(q.posts, stated.length))); return <li key={y.name} className="h-full"><Tip className="h-full" tip={t("insights.posts", { n: y.posts })}><div className="flex h-full flex-col items-center justify-end text-sm"><strong className="mb-1.5 font-mono text-xs tabular-nums">{p}%</strong><motion.span initial={{ height: 0 }} whileInView={{ height: `${(p / high) * 70}%` }} viewport={{ once: true }} transition={soft} className="w-full max-w-12 rounded-full bg-linear-to-t from-chart-2/60 to-chart-2" /><span className="w-full pt-2.5 text-center text-xs text-muted">{y.name}</span></div></Tip></li>; })}</ul></section>
        </div>
        <section aria-labelledby="versus" className="panel p-4 sm:p-5"><div className="flex flex-wrap items-end justify-between gap-3"><h2 id="versus" className="text-lg font-semibold">{t("insights.compareTitle")}</h2><Select className="w-48" label={t("insights.against")} value={other} onChange={setOther} options={data.others.map((o) => ({ id: o.id, label: t(`countries.${o.id as "AU"}`), icon: <Flag country={o.id} className="size-4" /> }))} /></div>
          <div className="mt-6"><Versus a={{ id: data.country, label: here }} b={{ id: other, label: t(`countries.${other as "AU"}`) }} rows={concepts.slice(0, 10).map((c) => ({ id: c.id, name: t(`concepts.${c.id as "mcp"}`), a: c.p, b: cmp.shares[data.concepts.findIndex((x) => x.id === c.id)] }))} /></div></section>
      </>}
    </div>
  );
}
