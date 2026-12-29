"use client";
import { Button, Drawer, ProgressBar } from "@heroui/react";
import { CheckCircleIcon, SidebarSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import type { LocalPart, Route } from "@/content";
import { Link, usePathname } from "@/i18n/navigation";
import { partTone } from "@/components/art";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { useProgress } from "./progress";
import { RouteSelect, useRoute } from "./route";
import { useActive } from "./toc";

const slide = { type: "spring", stiffness: 260, damping: 28 } as const;
/** Sections of the open lesson, with a bar that slides to the one being read. */
function Sections({ items, id, onPick }: { items: { id: string; title: string }[]; id: string; onPick?: () => void }) {
  const active = useActive(items);
  return (
    <motion.ol initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
      <li aria-hidden className="h-1.5" />
      {items.map((s) => <li key={s.id} className="relative ml-6 border-l border-border">{active === s.id ? <motion.span layoutId={`section-${id}`} transition={slide} className="absolute inset-y-1 -left-0.5 w-0.75 rounded-full bg-accent" /> : null}<a href={`#${s.id}`} onClick={onPick} aria-current={active === s.id ? "location" : undefined} className={cn("block py-1 pr-1 pl-3.5 text-xs leading-relaxed text-muted transition-colors hover:text-foreground", active === s.id && "font-medium text-foreground")}>{s.title}</a></li>)}
      <li aria-hidden className="h-2" />
    </motion.ol>
  );
}
/** With a route: only its lessons. Without one: every part, but only the open one is unfolded. */
function Tree({ parts: every, routes, onPick, id }: { id: string; parts: LocalPart[]; routes: Route[]; onPick?: () => void }) {
  const t = useTranslations("learn"), path = usePathname(), { done } = useProgress(), route = useRoute(routes), [folds, setFolds] = useState<Record<string, boolean>>({}), here = (slug: string) => path === `/learn/${slug}`,
    parts = every.map((p, no) => ({ ...p, no, lessons: route ? p.lessons.filter((l) => here(l.slug) || route.lessons.some((x) => x.slug === l.slug)) : p.lessons })).filter((p) => p.lessons.length), all = parts.flatMap((p) => p.lessons), count = all.filter((l) => done.includes(l.slug)).length;
  return (
    <nav aria-label={t("contents")} className="space-y-4 text-sm">
      <RouteSelect routes={routes} className="w-full" />
      <ProgressBar aria-label={t("contents")} value={count} maxValue={all.length} size="sm" color="accent"><p className="mb-1.5 text-xs text-muted tabular-nums">{t("progress", { done: count, total: all.length })}</p><ProgressBar.Track><ProgressBar.Fill /></ProgressBar.Track></ProgressBar>
      {parts.map((p) => { const open = Boolean(route) || (folds[p.id] ?? p.lessons.some((l) => here(l.slug))), name = <><span className={cn("icon-tile size-6", partTone[p.no])}><Icon name={p.icon} weight="fill" className="size-4" /></span><span className="flex-1 text-left">{p.title}</span></>; return (
        <div key={p.id}>
          {route ? <p className="flex items-center gap-2.5 py-1 pl-1.5 font-semibold">{name}</p> : <button type="button" aria-expanded={open} onClick={() => setFolds((f) => ({ ...f, [p.id]: !open }))} className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl py-1 pr-2 pl-1.5 font-semibold hover:text-link">{name}<Icon name="right" weight="bold" className={cn("size-3.5 text-muted transition-transform duration-300", open && "rotate-90")} /></button>}
          <AnimatePresence initial={false}>{open ? <motion.ol initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32, ease: [0.45, 0, 0.15, 1] }} className="overflow-hidden">
            {p.lessons.map((l) => {
              const now = here(l.slug);
              return (
                <li key={l.slug}>
                  <Link href={`/learn/${l.slug}`} onClick={onPick} aria-current={now ? "page" : undefined} className={cn("relative isolate flex items-center gap-2 rounded-xl py-1.5 pr-2.5 pl-2 text-muted transition-colors hover:text-foreground", now && "font-medium text-foreground")}>
                    {now ? <motion.span layoutId={`course-${id}`} transition={slide} className="absolute inset-0 -z-10 rounded-xl bg-surface-tertiary" /> : null}
                    <span className="w-7 shrink-0 text-xs tabular-nums">{l.no}</span><span className="min-w-0 flex-1">{l.title}</span>
                    {done.includes(l.slug) ? <CheckCircleIcon aria-label={t("isDone")} weight="fill" className="size-4 shrink-0 text-tool" /> : null}
                  </Link>
                  <AnimatePresence initial={false}>{now ? <Sections key={l.slug} id={id} items={l.sections} onPick={onPick} /> : null}</AnimatePresence>
                </li>
              );
            })}
          </motion.ol> : null}</AnimatePresence>
        </div>
      ); })}
    </nav>
  );
}
/** The contents stay beside every lesson. The course page is itself the contents, so it gets the full width. */
export function CourseFrame({ parts, routes, children }: { parts: LocalPart[]; routes: Route[]; children: React.ReactNode }) {
  if (usePathname() === "/learn") return <div className="mx-auto max-w-page px-4 sm:px-8">{children}</div>;
  return (
    <div className="mx-auto grid max-w-page px-4 sm:px-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
      <motion.aside layoutScroll className="quiet-scroll sticky top-header hidden h-[calc(100dvh-var(--header-height))] overflow-y-auto py-6 pr-2 lg:block"><Tree id="side" parts={parts} routes={routes} /></motion.aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
export function CourseDrawer({ parts, routes }: { parts: LocalPart[]; routes: Route[] }) {
  const t = useTranslations(), [open, setOpen] = useState(false), memo = useMemo(() => parts, [parts]);
  return (
    <>
      <Button size="sm" variant="secondary" className="lg:hidden" onPress={() => setOpen(true)}><SidebarSimpleIcon aria-hidden className="size-4" />{t("learn.contents")}</Button>
      <Drawer isOpen={open} onOpenChange={setOpen}>
        <Drawer.Backdrop><Drawer.Content placement="left"><Drawer.Dialog aria-label={t("learn.contents")}>
          <Drawer.CloseTrigger aria-label={t("nav.close")} />
          <Drawer.Header><Drawer.Heading>{t("learn.contents")}</Drawer.Heading></Drawer.Header>
          <Drawer.Body><Tree id="drawer" routes={routes} parts={memo} onPick={() => setOpen(false)} /></Drawer.Body>
        </Drawer.Dialog></Drawer.Content></Drawer.Backdrop>
      </Drawer>
    </>
  );
}
