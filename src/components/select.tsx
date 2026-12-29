"use client";
import { Label, ListBox, Select as HeroSelect } from "@heroui/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Option = { id: string; label: string; icon?: ReactNode };
/** One select for the whole site, so no native menu is ever used. */
export function Select({ label, hideLabel, lead, options, value, onChange, className, bar }: { label: string; hideLabel?: boolean; /** An icon that belongs to the select, not to one option. */ lead?: ReactNode; options: Option[]; value: string; onChange: (id: string) => void; className?: string; /** In the header: the look of the search button and of the navigation panel. */ bar?: boolean }) {
  return (
    <HeroSelect className={className} aria-label={hideLabel ? label : undefined} value={value} onChange={(key) => key != null && onChange(String(key))}>
      {hideLabel ? null : <Label>{label}</Label>}
      <HeroSelect.Trigger className={cn(bar && "h-9 min-h-9 items-center rounded-full border border-transparent bg-transparent py-0 text-muted shadow-none hover:bg-transparent hover:text-foreground xl:border-border xl:hover:bg-surface-secondary")}>
        {lead}<HeroSelect.Value className={cn("min-w-0 overflow-hidden", bar && "text-inherit")} />
        <HeroSelect.Indicator />
      </HeroSelect.Trigger>
      <HeroSelect.Popover offset={bar ? 16 : undefined} className={cn("w-auto min-w-(--trigger-width)", bar && "rounded-3xl border border-border bg-background p-1.5 shadow-(--menu-shadow)")}>
        <ListBox>
          {options.map((o) => (
            <ListBox.Item key={o.id} id={o.id} textValue={o.label} className={cn(bar && "rounded-2xl hover:bg-surface-secondary")}>
              <span className="flex min-w-0 items-center gap-2 whitespace-nowrap">{o.icon}<span className="truncate">{o.label}</span></span>
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </HeroSelect.Popover>
    </HeroSelect>
  );
}
