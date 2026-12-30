"use client";
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@misoto22/folio";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Glide } from "@/components/glide";
import { Icon, type IconName } from "@/components/icons";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; title: string; icon?: IconName; /** Class that colours the icon. */ tone?: string; /** Titled figures, exercises and notes inside the section. */ subs?: TocItem[] };
/** The last item whose top has passed the reading line. A section counts from 30% of the window; what is inside it counts once it is at the top. */
export function useActive(items: TocItem[]) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);
  useEffect(() => {
    const on = () => {
      const line = innerHeight * 0.3, top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 8, past = (id: string, y: number) => { const el = document.getElementById(id); return Boolean(el && el.getBoundingClientRect().top <= y); };
      let now: string | undefined = items[0]?.id;
      for (const i of items) if (past(i.id, line)) { now = i.id; for (const s of i.subs ?? []) if (past(s.id, top)) now = s.id; }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = items.at(-1)?.id;
      setActive(now);
    };
    on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on);
  }, [items]);
  return active;
}
const Row = ({ item: i, on, sub }: { item: TocItem; on: boolean; sub?: boolean }) => (
  <a href={`#${i.id}`} aria-current={on ? "location" : undefined} className={cn("flex text-muted transition-colors hover:text-foreground", sub ? "gap-1.5 py-1 pl-9 text-xs" : "gap-2 py-1.5 pl-3.5", on && "font-medium text-foreground")}>
    {i.icon ? <span className={cn("flex h-lh shrink-0 items-center", i.tone)}><Icon name={i.icon} weight="fill" className={sub ? "size-3.5" : "size-4"} /></span> : null}<span className="min-w-0">{i.title}</span>
  </a>
);
/** With `active`, only the section being read shows what is inside it. Without, every section does. */
const List = ({ items, active }: { items: TocItem[]; active?: string }) => (
  <ol className="relative isolate text-sm">
    {items.map((i) => { const open = !active || active === i.id || Boolean(i.subs?.some((s) => s.id === active)); return (
      <li key={i.id}>
        <div data-on={active === i.id || undefined}><Row item={i} on={active === i.id} /></div>
        {i.subs?.length ? <div inert={!open} className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}><ol className="min-h-0 overflow-hidden">{i.subs.map((s) => <li key={s.id} data-on={active === s.id || undefined}><Row sub item={s} on={active === s.id} /></li>)}</ol></div> : null}
      </li>
    ); })}
    <Glide on={active} className="-z-10 rounded-xl bg-surface-tertiary" />
  </ol>
);
/** Beside the lesson, once the window has room for a third column. On narrower windows the course contents list the sections, and below that `TocInline` does. */
export function TocAside({ items }: { items: TocItem[] }) {
  const t = useTranslations("learn"), active = useActive(items);
  return (
    <aside className="quiet-scroll sticky top-header hidden h-[calc(100dvh-var(--header-height))] overflow-y-auto py-3 xl:block">
      <nav aria-label={t("onPage")}><p className="mb-3 text-sm font-semibold">{t("onPage")}</p><List items={items} active={active} /></nav>
    </aside>
  );
}
export function TocInline({ items }: { items: TocItem[] }) {
  const t = useTranslations("learn");
  return (
    <Collapsible className="panel px-2 py-1 lg:hidden">
      <h2><CollapsibleTrigger asChild><Button variant="ghost" fullWidth className="group justify-between">{t("onPage")}<CaretDownIcon aria-hidden className="size-4 transition-transform duration-250 group-data-[state=open]:-rotate-180 motion-reduce:transition-none" /></Button></CollapsibleTrigger></h2>
      <CollapsibleContent><div className="px-5 pt-2 pb-5"><List items={items} /></div></CollapsibleContent>
    </Collapsible>
  );
}
