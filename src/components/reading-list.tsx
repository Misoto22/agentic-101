import type { Reading } from "@/content";
import { cn } from "@/lib/utils";
import { Cover } from "./cover";
/** Articles as cards, each with the publisher's own preview image. The first can be shown large. */
export function ReadingList({ items, lead, className }: { items: Reading[]; lead?: boolean; className?: string }) {
  return (
    <ul className={cn("grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((r, i) => { const big = lead && i === 0; return (
        <li key={r.id} className={cn(big && "sm:col-span-2 lg:col-span-3")}><a href={r.url} className={cn("group block", big && "grid items-center gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10")}>
          <span className="block aspect-[1.91] overflow-hidden rounded-2xl border border-(--panel-line) bg-surface-secondary"><Cover src={r.image} fallback="memory" /></span>
          <span className={cn("block", !big && "mt-4")}><span className="block text-xs text-muted">{r.publisher}{r.date ? ` · ${r.date}` : ""}</span><span className={cn("mt-1 block font-display leading-snug font-bold group-hover:text-link", big ? "text-3xl" : "text-lg")}>{r.title}</span><span className={cn("mt-2 block text-muted", big ? "text-base" : "text-sm")}>{r.takeaway}</span></span>
        </a></li>); })}
    </ul>
  );
}
