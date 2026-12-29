"use client";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Flag } from "@/components/brand";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";
export function InsightNav({ label, overview, countries }: { label: string; overview: string; countries: string[] }) {
  const t = useTranslations("countries"), path = usePathname(), tab = (on: boolean) => cn("flex items-center gap-2 rounded-full px-3.5 py-2 text-sm whitespace-nowrap text-muted hover:text-foreground", on && "bg-surface-tertiary font-medium text-foreground");
  return <nav aria-label={label} className="-mx-4 mb-10 flex gap-1 overflow-x-auto border-b border-border px-4 pb-3 sm:mx-0 sm:px-0"><Link href="/insights" aria-current={path === "/insights" ? "page" : undefined} className={tab(path === "/insights")}><Icon name="chart" className="size-5" />{overview}</Link>{countries.map((c) => { const h = `/insights/${c.toLowerCase()}`; return <Link key={c} href={h} aria-current={path === h ? "page" : undefined} className={tab(path === h)}><Flag country={c} />{t(c as "AU")}</Link>; })}</nav>;
}
