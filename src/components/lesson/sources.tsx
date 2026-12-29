import saved from "@/data/site-icons.json";
import { Icon } from "@/components/icons";
import { picture } from "@/lib/picture";

/** Where a lesson's facts come from, each with the mark of its site. */
export function Sources({ items }: { items: { label: string; url: string }[] }) {
  return (
    <ol className="overflow-hidden rounded-panel border border-(--panel-line)">{items.map((s, i) => { const host = new URL(s.url).hostname.replace(/^www\./, ""); return (
      <li key={s.url} className="border-b border-border last:border-0"><a href={s.url} className="group flex items-center gap-3.5 px-4 py-3 transition-colors hover:bg-surface-secondary sm:px-5"><span className="w-5 shrink-0 text-right text-sm text-muted tabular-nums">{i + 1}</span><span className="grid size-7 shrink-0 place-items-center overflow-hidden rounded-lg border border-black/5 bg-white">{saved.includes(host) ? <img src={picture(`sites/${host}.webp`)} alt="" loading="lazy" className="size-5 object-contain" /> : <Icon name="globe" className="size-5 text-plate-ink" />}</span><span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-6"><span className="leading-snug font-medium group-hover:text-link">{s.label}</span><span className="text-sm text-muted">{host}</span></span></a></li>); })}</ol>
  );
}
