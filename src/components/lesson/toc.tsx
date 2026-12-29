"use client";
import { Disclosure, Button } from "@heroui/react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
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
  <ol className="border-l-2 border-border text-sm">
    {items.map((i) => <li key={i.id}><a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined} className={cn("relative block py-1.5 pl-4 text-muted transition-colors hover:text-foreground", active === i.id && "font-medium text-foreground")}>{active === i.id ? <motion.span layoutId="toc" transition={{ type: "spring", stiffness: 260, damping: 28 }} className="absolute inset-y-1 -left-0.5 w-1 rounded-full bg-accent" /> : null}{i.kind ? <span className="block text-2xs text-muted">{i.kind}</span> : null}{i.title}</a></li>)}
  </ol>
);
export function TocInline({ items }: { items: TocItem[] }) {
  const t = useTranslations("learn");
  return (
    <Disclosure className="panel px-2 py-1 lg:hidden">
      <Disclosure.Heading><Button slot="trigger" variant="ghost" fullWidth className="justify-between">{t("onPage")}<Disclosure.Indicator /></Button></Disclosure.Heading>
      <Disclosure.Content><Disclosure.Body className="px-3 pb-3"><List items={items} /></Disclosure.Body></Disclosure.Content>
    </Disclosure>
  );
}
