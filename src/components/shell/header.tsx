"use client";
import { Button } from "@heroui/react";
import { ListIcon, TranslateIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { type Locale, localeNames, locales } from "@/i18n/routing";
import type { Plan } from "@/content";
import { partTone } from "@/components/art";
import { Icon, type IconName } from "@/components/icons";
import { Select } from "@/components/select";
import { CommandSearch } from "@/components/search/command";
import { ThemeToggle } from "@/components/theme";
import { AnimatePresence, motion } from "motion/react";
import { languageChanged, smooth } from "@/lib/transition";
import { Glide } from "@/components/glide";
import { EggNote, LoopRun, RideTrack } from "@/components/eggs";
import { clickCounter, hatch } from "@/lib/eggs";
import { cn } from "@/lib/utils";

const fifth = clickCounter();
/** Three groups. Every page of the site sits in exactly one of them. */
const groups = [
  { id: "learn", items: [] },
  { id: "industry", items: [["paths", "compass", "text-harness"], ["interview", "chats", "text-tool"], ["insights", "chart", "text-model"]] },
  { id: "library", items: [["glossary", "text", "text-human"], ["tools", "tool", "text-tool"], ["reading", "books", "text-data"], ["history", "hourglass", "text-harness"], ["skills", "puzzle", "text-human"], ["agents", "robot", "text-model"]] },
] as const satisfies readonly { id: string; items: readonly (readonly [string, IconName, string])[] }[];
type Group = (typeof groups)[number];
export type NavPart = { id: string; icon: IconName; title: string; text: string };

/** The site mark: an A whose crossbar is an orbit. A loop runs through it, the way a harness runs around a model. */
export const Mark = ({ className }: { className?: string }) => <img src="/icon.svg" alt="" className={cn("size-8", className)} />;

function LocaleSelect({ className }: { className?: string }) {
  const t = useTranslations("nav"), locale = useLocale() as Locale, path = usePathname(), router = useRouter();
  return <Select bar hideLabel label={t("language")} className={className} value={locale} onChange={(l) => { if (l !== locale) smooth(() => { router.replace(path, { locale: l as Locale, scroll: false }); return languageChanged(); }, "fade"); }} options={locales.map((l) => ({ id: l, label: localeNames[l] }))} lead={<TranslateIcon aria-hidden className="mr-2 size-4 shrink-0" />} />;
}

/** What one group holds: a coloured icon, a name and one line on what is there. */
function Entries({ group, parts, onPick }: { group: Group; parts: NavPart[]; onPick: () => void }) {
  const t = useTranslations("nav"), path = usePathname();
  const rows = group.id === "learn" ? parts.map((p, i) => ({ href: `/learn#${p.id}`, icon: p.icon, tone: partTone[i], title: `${i}  ${p.title}`, text: p.text, on: false })) : group.items.map(([k, icon, tone]) => ({ href: `/${k}`, icon, tone, title: t(k), text: t(`about.${k}`), on: path.startsWith(`/${k}`) }));
  return (
    <ul className={cn("grid gap-1", group.id === "learn" && "lg:grid-cols-2")}>{rows.map((r) => <li key={r.href}><Link href={r.href} onClick={onPick} aria-current={r.on ? "page" : undefined} className={cn("flex h-full gap-3.5 rounded-2xl p-3 transition-colors hover:bg-surface-secondary", r.on && "bg-surface-secondary")}><span className={cn("icon-tile size-10", r.tone)}><Icon name={r.icon} weight="fill" className="size-6" /></span><span><span className="block font-semibold whitespace-pre-wrap">{r.title}</span><span className="mt-0.5 block text-sm leading-snug text-muted">{r.text}</span></span></Link></li>)}</ul>
  );
}
/** The course has two more ways in: the map, and a starting point by background. */
function CourseLinks({ onPick }: { onPick: () => void }) {
  const t = useTranslations("nav");
  return <p className="mt-2 grid gap-2 border-t border-border pt-3 sm:grid-cols-2">{([["/learn", "map", "wholeMap"], ["/learn#start", "compass", "whereToBegin"]] as const).map(([href, icon, k]) => <Link key={k} href={href} onClick={onPick} className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium hover:bg-surface-secondary"><Icon name={icon} className="size-5 text-accent" />{t(k)}</Link>)}</p>;
}
/** On a phone the menu drops out of the bar, short enough to read at a glance: names only, two to a row. */
function MobileMenu({ parts, onClose }: { parts: NavPart[]; onClose: () => void }) {
  const t = useTranslations("nav"), path = usePathname();
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); }, wide = matchMedia("(min-width: 64rem)"); addEventListener("keydown", f); wide.addEventListener("change", onClose); return () => { removeEventListener("keydown", f); wide.removeEventListener("change", onClose); }; }, [onClose]);
  const rows = (g: Group) => (g.id === "learn" ? [{ href: "/learn", icon: "map" as IconName, tone: "text-accent", title: t("wholeMap"), on: path === "/learn" }, { href: "/learn#start", icon: "compass" as IconName, tone: "text-accent", title: t("whereToBegin"), on: false }, ...parts.map((p, i) => ({ href: `/learn#${p.id}`, icon: p.icon, tone: partTone[i], title: p.title, on: false }))] : g.items.map(([k, icon, tone]) => ({ href: `/${k}`, icon: icon as IconName, tone: tone as string, title: t(k), on: path.startsWith(`/${k}`) })));
  return (
    <div className="absolute inset-x-0 top-full lg:hidden">
      <motion.button type="button" tabIndex={-1} aria-label={t("close")} onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-x-0 top-0 h-dvh bg-black/30 md:fixed md:inset-0 md:-z-5 md:h-auto" />
      <motion.nav id="mobile-menu" aria-label={t("main")} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }} className="relative max-h-[calc(100dvh-var(--header-height)-1rem)] overflow-y-auto rounded-b-3xl border-b border-border bg-background px-3 md:mx-8 md:rounded-3xl md:border pt-2 pb-4 shadow-(--menu-shadow)">
        {groups.map((g) => <section key={g.id} className="mt-2"><h2 className="px-2.5 pb-0.5 font-sans text-xs font-medium tracking-normal text-muted">{t(`groups.${g.id}`)}</h2>
          <ul className="grid grid-cols-2 gap-x-1">{rows(g).map((r) => <li key={r.href}><Link href={r.href} onClick={onClose} aria-current={r.on ? "page" : undefined} className={cn("flex min-h-11 items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-sm leading-tight font-medium active:bg-surface-secondary", r.on && "bg-surface-secondary")}><Icon name={r.icon} weight="fill" className={cn("size-5 shrink-0", r.tone)} />{r.title}</Link></li>)}</ul></section>)}
        <LocaleSelect className="mt-3 w-full sm:hidden" />
      </motion.nav>
    </div>
  );
}
export function Header({ parts, plan }: { parts: NavPart[]; plan: Plan }) {
  const t = useTranslations(), path = usePathname(), [open, setOpen] = useState(false), [menu, setMenu] = useState<Group["id"] | null>(null), timer = useRef<ReturnType<typeof setTimeout>>(undefined), bar = useRef<HTMLElement>(null);
  const active = (g: Group) => (g.id === "learn" ? path.startsWith("/learn") : g.items.some(([k]) => path.startsWith(`/${k}`)));
  // A short wait on the way out, so the pointer can cross the gap to the panel.
  const later = (id: Group["id"] | null, ms: number) => { clearTimeout(timer.current); timer.current = setTimeout(() => setMenu(id), ms); }, close = () => { clearTimeout(timer.current); setMenu(null); };
  const shown = groups.find((g) => g.id === menu);
  return (
    <header className="sticky top-0 z-40 px-4 max-md:bg-background sm:px-8 md:py-3">
      {/* Page content fades out behind the bar, so nothing shows above it or stops at a hard edge. */}
      <div aria-hidden className="header-fade pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(100%+1.5rem)] max-md:hidden" />
      {/* The blurred plate, what crosses it and the words are three layers side by side. With the blur around all of them, the browser had to redo the whole bar for every step of a ride, and it flickered. */}
      <div className="relative isolate mx-auto h-bar max-w-[calc(var(--container-page)-4rem)]">
        <div aria-hidden className="absolute inset-0 -z-20 rounded-full bg-surface-secondary/80 inset-ring inset-ring-border backdrop-blur-lg max-md:hidden" />
        <RideTrack />
        <div className="relative flex h-full items-center gap-2 will-change-transform md:pr-3 md:pl-5">
          <Link href="/" onClick={(e) => { if (fifth(e.timeStamp)) hatch("loop"); }} className="flex items-center gap-2.5 font-semibold whitespace-nowrap"><span className="relative"><Mark /><LoopRun /></span><span>{t("site.name")}</span></Link>
          <nav ref={bar} aria-label={t("nav.main")} className="mx-auto hidden lg:block" onPointerLeave={(e) => { if (e.pointerType === "mouse") later(null, 180); }} onKeyDown={(e) => { if (e.key === "Escape" && menu) { bar.current?.querySelector<HTMLElement>(`[data-group="${menu}"]`)?.focus(); close(); } }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
            <ul className="relative isolate flex items-center gap-1">{groups.map((g) => <li key={g.id}><button type="button" data-group={g.id} data-on={active(g) || undefined} aria-expanded={menu === g.id} aria-controls="nav-panel" onPointerEnter={(e) => { if (e.pointerType === "mouse") later(g.id, menu ? 0 : 90); }} onClick={() => { clearTimeout(timer.current); setMenu(g.id); }} className={cn("relative flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-sm whitespace-nowrap text-muted transition-colors hover:text-foreground", (active(g) || menu === g.id) && "font-medium text-foreground")}>{t(`nav.groups.${g.id}`)}<Icon name="right" weight="bold" className={cn("size-3 rotate-90 transition-transform duration-200", menu === g.id && "-rotate-90")} /></button></li>)}<Glide on={groups.find(active)?.id} className="-z-10 rounded-full bg-surface-tertiary" /></ul>
            <AnimatePresence>{shown ? (
              <motion.div id="nav-panel" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.16 }} className="absolute top-full left-1/2 -translate-x-1/2 pt-1" onPointerEnter={() => clearTimeout(timer.current)}>
                <div className={cn("rounded-3xl border border-border bg-background p-3 shadow-(--menu-shadow)", shown.id === "learn" ? "w-[46rem]" : "w-[25rem]")}><Entries group={shown} parts={parts} onPick={close} />{shown.id === "learn" ? <CourseLinks onPick={close} /> : null}</div>
              </motion.div>) : null}</AnimatePresence>
          </nav>
          <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
            <CommandSearch plan={plan} />
            <LocaleSelect className="hidden w-38 shrink-0 sm:block" />
            <ThemeToggle />
            <Button isIconOnly size="sm" variant="ghost" className="lg:hidden" aria-label={t(open ? "nav.close" : "nav.menu")} aria-expanded={open} aria-controls="mobile-menu" onPress={() => setOpen(!open)}>{open ? <XIcon aria-hidden className="size-5" weight="bold" /> : <ListIcon aria-hidden className="size-5" weight="bold" />}</Button>
          </div>
        </div>
      </div>
      <AnimatePresence>{open ? <MobileMenu parts={parts} onClose={() => setOpen(false)} /> : null}</AnimatePresence>
      <EggNote />
    </header>
  );
}
