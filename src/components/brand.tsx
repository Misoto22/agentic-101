import iconIds from "@/data/icon-ids.json";
import { cn } from "@/lib/utils";
import { picture } from "@/lib/picture";

const tile = "grid shrink-0 place-items-center overflow-hidden border border-tile-line bg-tile text-tile-ink";
const initials = (s: string) => (/^[A-Za-z]/.test(s) ? s.split(/[\s-]+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase() : s.slice(0, 1));
/* eslint-disable @next/next/no-img-element -- small local vector and webp files; no optimiser needed */

export function TechIcon({ id, label, className }: { id?: string; label: string; className?: string }) {
  const known = id && iconIds.includes(id);
  return (
    <span className={cn(tile, "size-9 rounded-lg", className)}>
      {known ? <img src={picture(`icons/${id}.svg`)} alt="" loading="lazy" className="size-[64%] object-contain" /> : <span aria-hidden className="font-mono text-2xs font-semibold">{initials(label)}</span>}
    </span>
  );
}
export function Flag({ country, className }: { country: string; className?: string }) {
  return <img src={picture(`flags/${country.toLowerCase()}.svg`)} alt="" loading="lazy" className={cn("size-5 shrink-0 rounded-full", className)} />;
}
