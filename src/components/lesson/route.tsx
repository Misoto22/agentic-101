"use client";
import { Button } from "@misoto22/folio";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";
import { type ReactNode, useMemo, useSyncExternalStore } from "react";
import type { Plan } from "@/content";
import { Link, useRouter } from "@/i18n/navigation";
import { Icon, type IconName } from "@/components/icons";
import { Select } from "@/components/select";
import { type Choice, compose, readChoice, writeChoice } from "@/lib/route";
import { cn } from "@/lib/utils";

const KEY = "atlas-start", EVENT = "atlas-route", ANY = "any";
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const subscribe = (f: () => void) => { addEventListener("storage", f); addEventListener(EVENT, f); return () => { removeEventListener("storage", f); removeEventListener(EVENT, f); }; };
export const saveChoice = (c: Choice) => { const text = writeChoice(c); try { if (text) localStorage.setItem(KEY, text); else localStorage.removeItem(KEY); } catch { /* storage blocked */ } dispatchEvent(new Event(EVENT)); };
/** What this reader knows now and what they aim for, kept only in this browser. `set` changes one of the two and leaves the other. */
export function useChoice(plan: Plan) { const text = useSyncExternalStore(subscribe, read, () => null), choice = useMemo(() => readChoice(plan, text), [plan, text]); return { ...choice, set: (part: Choice) => saveChoice({ ...choice, ...part }) }; }
/** The lessons that fit this reader. Every part of the site that lists lessons uses it. */
export function useRoute(plan: Plan) { const { now, aim } = useChoice(plan); return useMemo(() => compose(plan, { now, aim }), [plan, now, aim]); }
export type Route = NonNullable<ReturnType<typeof useRoute>>;

/** Two questions, never mixed in one menu: where a reader stands, and where they are going. */
export function RouteSelect({ plan, className }: { plan: Plan; className?: string }) {
  const t = useTranslations("route"), { now, aim, set } = useChoice(plan), icon = (name: IconName) => <Icon name={name} className="size-4.5 shrink-0" />;
  return (
    <div className={cn("grid gap-3", className)}>
      <Select label={t("now")} value={now ?? ANY} onChange={(id) => set({ now: id === ANY ? undefined : id })} options={[{ id: ANY, label: t("anyNow"), icon: icon("user") }, ...plan.now.map((x) => ({ id: x.id, label: x.short, icon: icon(x.icon) }))]} />
      <Select label={t("aim")} value={aim ?? ANY} onChange={(id) => set({ aim: id === ANY ? undefined : id })} options={[{ id: ANY, label: t("anyAim"), icon: icon("compass") }, ...plan.aims.map((x) => ({ id: x.id, label: x.short, icon: icon(x.icon) }))]} />
    </div>
  );
}
/** Hides its content when none of these lessons is on the reader's route. */
export function OnRoute({ plan, slugs, children, as: Tag = "div", ...rest }: { plan: Plan; slugs: string[]; children: ReactNode; as?: "div" | "li" | "section"; className?: string; id?: string; "aria-labelledby"?: string }) {
  const route = useRoute(plan);
  return <Tag {...rest} hidden={Boolean(route) && !route!.lessons.some((l) => slugs.includes(l.slug))}>{children}</Tag>;
}
export function RouteBar({ plan, total }: { plan: Plan; total: number }) {
  const t = useTranslations("route"), route = useRoute(plan);
  return <div className="mt-20 flex flex-wrap items-end justify-between gap-x-8 gap-y-5"><p className="text-lg font-medium" aria-live="polite">{route ? t("showing", { n: route.lessons.length, total }) : t("showingAll", { total })}</p><RouteSelect plan={plan} className="w-full sm:w-120 sm:grid-cols-2" /></div>;
}
type Near = { slug: string; title: string } | null;
/** Previous and next lesson: along the route when this lesson is on it, otherwise in course order. */
export function NextLinks({ plan, slug, prev, next }: { plan: Plan; slug: string; prev: Near; next: Near }) {
  const t = useTranslations("learn"), list = useRoute(plan)?.lessons, i = list?.findIndex((l) => l.slug === slug) ?? -1, a = list && i >= 0 ? list[i - 1] : prev, b = list && i >= 0 ? list[i + 1] : next, look = "panel flex items-center gap-3 p-4 hover:border-foreground/40";
  return (
    <nav className="mt-10 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
      {a ? <Link href={`/learn/${a.slug}`} className={look}><ArrowLeftIcon aria-hidden className="size-5 text-muted" /><span><span className="block text-xs text-muted">{t("previous")}</span>{a.title}</span></Link> : <span />}
      {b ? <Link href={`/learn/${b.slug}`} className={cn(look, "justify-end text-right")}><span><span className="block text-xs text-muted">{t("next")}</span>{b.title}</span><ArrowRightIcon aria-hidden className="size-5 text-muted" /></Link> : null}
    </nav>
  );
}
/** Aims for this direction, keeps what is known about the reader, and opens the first lesson. */
export function FollowRoute({ plan, aim, children, className }: { plan: Plan; aim: string; children: ReactNode; className?: string }) { const router = useRouter(), { now } = useChoice(plan); return <Button className={className} onClick={() => { saveChoice({ now, aim }); router.push(`/learn/${compose(plan, { now, aim })!.lessons[0].slug}`); }}>{children}</Button>; }
