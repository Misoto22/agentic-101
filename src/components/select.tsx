"use client";
import { Label, ListBox, Select as HeroSelect } from "@heroui/react";
import type { ReactNode } from "react";

export type Option = { id: string; label: string; icon?: ReactNode };
/** One select for the whole site, so no native menu is ever used. */
export function Select({ label, hideLabel, lead, options, value, onChange, className }: { label: string; hideLabel?: boolean; /** An icon that belongs to the select, not to one option. */ lead?: ReactNode; options: Option[]; value: string; onChange: (id: string) => void; className?: string }) {
  return (
    <HeroSelect className={className} aria-label={hideLabel ? label : undefined} value={value} onChange={(key) => key != null && onChange(String(key))}>
      {hideLabel ? null : <Label>{label}</Label>}
      <HeroSelect.Trigger>
        {lead}<HeroSelect.Value />
        <HeroSelect.Indicator />
      </HeroSelect.Trigger>
      <HeroSelect.Popover className="w-(--trigger-width) min-w-0">
        <ListBox>
          {options.map((o) => (
            <ListBox.Item key={o.id} id={o.id} textValue={o.label}>
              <span className="flex items-center gap-2 whitespace-nowrap">{o.icon}{o.label}</span>
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </HeroSelect.Popover>
    </HeroSelect>
  );
}
