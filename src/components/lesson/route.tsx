"use client";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";
import { type ReactNode, useSyncExternalStore } from "react";
import type { Route } from "@/content";
import { Link, useRouter } from "@/i18n/navigation";
import { Icon } from "@/components/icons";
import { Select } from "@/components/select";
import { cn } from "@/lib/utils";

const KEY = "atlas-start", EVENT = "atlas-route", ALL = "all";
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const subscribe = (f: () => void) => { addEventListener("storage", f); addEventListener(EVENT, f); return () => { removeEventListener("storage", f); removeEventListener(EVENT, f); }; };
export const setRoute = (id: string | null) => { try { if (id) localStorage.setItem(KEY, id); else localStorage.removeItem(KEY); } catch { /* storage blocked */ } dispatchEvent(new Event(EVENT)); };
/** The route this reader follows, kept only in this browser. Every part of the site that lists lessons uses it. */
export function useRoute(routes: Route[]) { const id = useSyncExternalStore(subscribe, read, () => null); return routes.find((r) => r.id === id); }

export function RouteSelect({ routes, className }: { routes: Route[]; className?: string }) {
  const t = useTranslations("route"), route = useRoute(routes);
  return <Select label={t("label")} hideLabel className={className} value={route?.id ?? ALL} onChange={(id) => setRoute(id === ALL ? null : id)} options={[{ id: ALL, label: t("all"), icon: <Icon name="map" className="size-4.5 shrink-0" /> }, ...routes.map((r) => ({ id: r.id, label: r.short, icon: <Icon name={r.icon} className="size-4.5 shrink-0" /> }))]} />;
}
/** Hides its content when none of these lessons is on the reader's route. */
export function OnRoute({ routes, slugs, children, as: Tag = "div", ...rest }: { routes: Route[]; slugs: string[]; children: ReactNode; as?: "div" | "li" | "section"; className?: string; id?: string; "aria-labelledby"?: string }) {
  const route = useRoute(routes);
  return <Tag {...rest} hidden={Boolean(route) && !route!.lessons.some((l) => slugs.includes(l.slug))}>{children}</Tag>;
}
export function RouteBar({ routes, total }: { routes: Route[]; total: number }) {
  const t = useTranslations("route"), route = useRoute(routes);
  return <div className="mt-20 flex flex-wrap items-center gap-x-5 gap-y-3"><p className="text-lg font-medium" aria-live="polite">{route ? t("showing", { n: route.lessons.length, total }) : t("showingAll", { total })}</p><RouteSelect routes={routes} className="w-64" /></div>;
}
type Near = { slug: string; title: string } | null;
/** Previous and next lesson: along the route when this lesson is on it, otherwise in course order. */
export function NextLinks({ routes, slug, prev, next }: { routes: Route[]; slug: string; prev: Near; next: Near }) {
  const t = useTranslations("learn"), list = useRoute(routes)?.lessons, i = list?.findIndex((l) => l.slug === slug) ?? -1, a = list && i >= 0 ? list[i - 1] : prev, b = list && i >= 0 ? list[i + 1] : next, look = "panel flex items-center gap-3 p-4 hover:border-foreground/40";
  return (
    <nav className="mt-10 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
      {a ? <Link href={`/learn/${a.slug}`} className={look}><ArrowLeftIcon aria-hidden className="size-5 text-muted" /><span><span className="block text-xs text-muted">{t("previous")}</span>{a.title}</span></Link> : <span />}
      {b ? <Link href={`/learn/${b.slug}`} className={cn(look, "justify-end text-right")}><span><span className="block text-xs text-muted">{t("next")}</span>{b.title}</span><ArrowRightIcon aria-hidden className="size-5 text-muted" /></Link> : null}
    </nav>
  );
}
/** Takes this route and opens its first lesson. */
export function FollowRoute({ id, first, children, className }: { id: string; first: string; children: ReactNode; className?: string }) { const router = useRouter(); return <button type="button" className={cn("cursor-pointer", className)} onClick={() => { setRoute(id); router.push(`/learn/${first}`); }}>{children}</button>; }
