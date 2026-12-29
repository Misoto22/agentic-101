import { getTranslations } from "next-intl/server";
import type { Era, HistoryItem } from "@/content";
import { TechIcon } from "@/components/brand";
import { Icon, type IconName } from "@/components/icons";
import { cn } from "@/lib/utils";

const lanes = [["harness", "harness", "text-harness"], ["model", "brain", "text-model"], ["media", "eye", "text-human"]] as const satisfies readonly (readonly [HistoryItem["lane"], IconName, string])[];

/** Every event in a grid: periods down, threads across. The text opens on demand. */
export async function EventTable({ items, eras }: { items: HistoryItem[]; eras: Era[] }) {
  const t = await getTranslations("history"), first = eras[0].from;
  const rows = [{ id: "before", title: t("before"), span: `– ${first.slice(0, 4)}`, items: items.filter((x) => x.date < first) }, ...eras.map((e, i) => ({ id: e.id, title: e.title, span: `${e.from.slice(0, 4)} – ${i === eras.length - 1 ? "" : e.to.slice(0, 4)}`, items: items.filter((x) => x.date >= e.from && (i === eras.length - 1 || x.date < e.to)) }))];
  return (
    <div className="mt-8">
      <div aria-hidden className="hidden grid-cols-[9rem_repeat(3,1fr)] gap-x-8 pb-3 lg:grid"><span />{lanes.map(([l, icon, tone]) => <p key={l} className="flex items-center gap-2 font-semibold"><Icon name={icon} weight="fill" className={cn("size-5", tone)} />{t(`lanes.${l}`)}</p>)}</div>
      {rows.filter((r) => r.items.length).map((r) => (
        <section key={r.id} className="grid gap-x-8 gap-y-5 border-t border-border py-6 lg:grid-cols-[9rem_repeat(3,1fr)]">
          <div><h3 className="text-lg leading-snug">{r.title}</h3><p className="text-sm text-muted tabular-nums">{r.span}</p></div>
          {lanes.map(([l, icon, tone]) => { const mine = r.items.filter((x) => x.lane === l); return (
            <div key={l} className={cn(!mine.length && "max-lg:hidden")}><p className="mb-1.5 flex items-center gap-1.5 text-sm text-muted lg:hidden"><Icon name={icon} weight="fill" className={cn("size-4", tone)} />{t(`lanes.${l}`)}</p>
              <ul className="space-y-0.5">{mine.map((x) => <li key={x.id}><details className="group -mx-2 rounded-xl px-2 py-1.5 open:bg-surface-secondary hover:bg-surface-secondary">
                <summary className="flex cursor-pointer list-none items-center gap-2.5 [&::-webkit-details-marker]:hidden"><TechIcon id={x.brand} label={x.name} className="size-7 rounded-md" /><span className="min-w-0 flex-1 leading-snug font-medium">{x.name}</span><span className="text-xs text-muted tabular-nums">{x.date.slice(0, 7)}</span></summary>
                <p className="mt-2 pb-1 text-sm text-muted">{x.what} <a href={x.source.url} className="prose-link">{t("source")}</a></p></details></li>)}</ul></div>); })}
        </section>
      ))}
    </div>
  );
}
