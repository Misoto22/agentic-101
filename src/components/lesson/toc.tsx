"use client";
import { Disclosure, Button } from "@heroui/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Glide } from "@/components/glide";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; title: string; kind?: string };
export function useActive(items: TocItem[]) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);
  useEffect(() => {
    const on = () => { const line = innerHeight * 0.3; let now: string | undefined = items[0]?.id; for (const i of items) { const el = document.getElementById(i.id); if (el && el.getBoundingClientRect().top <= line) now = i.id; } if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = items.at(-1)?.id; setActive(now); };
    on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on);
  }, [items]);
  return active;
}
const List = ({ items, active }: { items: TocItem[]; active?: string }) => (
  <ol className="relative border-l-2 border-border text-sm">
    {items.map((i) => <li key={i.id} data-on={active === i.id || undefined}><a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined} className={cn("block py-1.5 pl-4 text-muted transition-colors hover:text-foreground", active === i.id && "font-medium text-foreground")}>{i.kind ? <span className="block text-2xs text-muted">{i.kind}</span> : null}{i.title}</a></li>)}
    <Glide on={active} className="-ml-0.5 max-w-1 scale-y-80 rounded-full bg-accent" />
  </ol>
);
/** Beside the lesson, once the window has room for a third column. On narrower windows the course contents list the sections, and below that `TocInline` does. */
export function TocAside({ items }: { items: TocItem[] }) {
  const t = useTranslations("learn"), active = useActive(items);
  return (
    <aside className="quiet-scroll sticky top-header hidden h-[calc(100dvh-var(--header-height))] overflow-y-auto py-3 toc:block">
      <nav aria-label={t("onPage")}><p className="mb-3 text-sm font-semibold">{t("onPage")}</p><List items={items} active={active} /></nav>
    </aside>
  );
}
export function TocInline({ items }: { items: TocItem[] }) {
  const t = useTranslations("learn");
  return (
    <Disclosure className="panel px-2 py-1 lg:hidden">
      <Disclosure.Heading level={2}><Button slot="trigger" variant="ghost" fullWidth className="justify-between">{t("onPage")}<Disclosure.Indicator /></Button></Disclosure.Heading>
      <Disclosure.Content><Disclosure.Body className="px-3 pb-3"><List items={items} /></Disclosure.Body></Disclosure.Content>
    </Disclosure>
  );
}
