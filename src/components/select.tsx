"use client";
import { Field, Select as FolioSelect, SelectItem } from "@misoto22/folio";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Option = { id: string; label: string; icon?: ReactNode };
/** One select for the whole site, so no native menu is ever used. */
export function Select({ label, hideLabel, lead, options, value, onChange, className, bar }: { label: string; hideLabel?: boolean; /** An icon that belongs to the select, not to one option. */ lead?: ReactNode; options: Option[]; value: string; onChange: (id: string) => void; className?: string; /** In the header: the look of the search button and of the navigation panel. */ bar?: boolean }) {
  const now = options.find((o) => o.id === value), field = (
    <FolioSelect label={label} value={value} onValueChange={onChange} sideOffset={bar ? 16 : undefined} valueContent={<span className="flex min-w-0 items-center gap-2 whitespace-nowrap">{lead}{now?.icon}<span className="truncate">{now?.label}</span></span>}
      className={cn(hideLabel && className, bar && "h-9 min-h-9 items-center rounded-full border border-transparent bg-transparent py-0 text-muted shadow-none hover:bg-transparent hover:text-foreground xl:border-border xl:hover:bg-surface-secondary")} contentClassName={cn(bar && "rounded-3xl border border-border bg-background shadow-(--menu-shadow)")}>
      {options.map((o) => <SelectItem key={o.id} value={o.id} textValue={o.label} className={cn("whitespace-nowrap", bar && "rounded-2xl data-[highlighted]:bg-surface-secondary")}><span className="flex min-w-0 items-center gap-2">{o.icon}<span className="truncate">{o.label}</span></span></SelectItem>)}
    </FolioSelect>
  );
  return hideLabel ? field : <Field label={label} className={cn("gap-1", className)}>{field}</Field>;
}
