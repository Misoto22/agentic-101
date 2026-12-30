"use client";
import { Button } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import { animate, motion, useMotionTemplate, useMotionValue, useTransform } from "motion/react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { LocalPart, Plan } from "@/content";
import { islands, outposts, worldSize } from "@/content/world";
import sizes from "@/data/map.json";
import { Link } from "@/i18n/navigation";
import { partTone } from "@/components/art";
import { Icon, type IconName } from "@/components/icons";
import { Steady } from "@/components/player";
import { useProgress } from "@/components/lesson/progress";
import { type Route, saveChoice, useChoice, useRoute } from "@/components/lesson/route";
import { glidePath } from "@/lib/camera";
import { type Choice, compose, readChoice } from "@/lib/route";
import { Picture } from "@/components/picture";
import { mapImage } from "@/lib/picture";
import { cn } from "@/lib/utils";
import { useStill } from "@/lib/still";

const size = sizes as unknown as Record<string, [number, number]>, ratio = (id: string) => (size[id] ? size[id][1] / size[id][0] : 0.8);
const pageIcon: Record<string, IconName> = { history: "hourglass", paths: "compass", insights: "chart", tools: "tool", reading: "books" };
const ease = [0.45, 0, 0.15, 1] as const;
/** The largest island is what a visitor waits for, so it loads before the rest. */
const main = "isle-inside";
const Model = ({ id, shown, className }: { id: string; shown: number; className?: string }) => <Picture {...mapImage(id, shown)} fetchPriority={id === main ? "high" : undefined} alt="" draggable={false} className={cn("pointer-events-none block h-auto w-full select-none", className)} />;

/** The course as a small game world: fly between islands, each building is a lesson, and finished ones get a flag. */
export function CourseMap({ parts, plan, children }: { parts: LocalPart[]; plan: Plan; children: React.ReactNode }) {
  const t = useTranslations("map"), nav = useTranslations("nav"), tl = useTranslations("learn"), tr = useTranslations("route"), still = useStill(), { done } = useProgress();
  const view = useRef<HTMLDivElement>(null), [box, setBox] = useState({ w: 0, h: 0 }), tall = box.w > 0 && box.w < 720, [W, H] = tall ? worldSize.tall : worldSize.wide;
  const start = useRoute(plan), choice = useChoice(plan), [picked, setPicked] = useState<string | null>(null), [near, setNear] = useState(false), [over, setOver] = useState<string | null>(null);
  const lessons = useMemo(() => new Map(parts.flatMap((p, part) => p.lessons.map((l) => [l.slug, { ...l, part }] as const))), [parts]);
  const route = useMemo(() => (start ? start.lessons.map((l) => l.slug) : [...lessons.keys()]), [start, lessons]);
  const next = route.find((s) => !done.includes(s)) ?? route[0], at = picked ?? next, here = lessons.get(at)!, step = route.indexOf(at);
  const land = useMemo(() => islands.map((o) => { const [x, y, w] = tall ? o.tall : [o.x, o.y, o.w], h = w * ratio(o.model); return { ...o, x, y, w, h, spots: o.spots.map((s) => ({ ...s, X: x - w / 2 + (s.x / 100) * w, Y: y - h / 2 + (s.y / 100) * h, W: (s.w / 100) * w })) }; }), [tall]);
  const spots = useMemo(() => new Map(land.flatMap((o) => o.spots.map((s) => [s.slug, s] as const))), [land]);

  // Camera
  const fit = box.w ? Math.min(box.w / W, box.h / H) : 0.4, close = 0.98, cx = useMotionValue(W / 2), cy = useMotionValue(H / 2), cz = useMotionValue(fit), aim = useRef({ x: W / 2, y: H / 2, z: fit }), flight = useRef<{ stop: () => void } | null>(null);
  /** How large the world is drawn, in two steps, to pick pictures that are sharp enough. */
  const zoom = near ? 1 : fit;
  const place = useCallback((x: number, y: number, z: number) => { cx.set(x); cy.set(y); cz.set(z); setNear(z > fit * 1.35); }, [cx, cy, cz, fit]);
  const settle = useCallback(() => { flight.current?.stop(); flight.current = null; view.current?.removeAttribute("data-flying"); }, []);
  /** Fingers and wheels move the camera directly (`jump`). Everything else eases in and out along one path. */
  const fly = useCallback((x: number, y: number, z: number, jump = false) => {
    const zoom = Math.max(fit, Math.min(1.5, z)), hw = box.w / zoom / 2, hh = box.h / zoom / 2, hold = (v: number, half: number, all: number) => (half * 2 >= all ? all / 2 : Math.max(half, Math.min(all - half, v)));
    const to = (aim.current = { x: hold(x, hw, W), y: hold(y, hh, H), z: zoom });
    settle();
    if (jump || still) { place(to.x, to.y, to.z); return; }
    const path = glidePath({ x: cx.get(), y: cy.get(), w: box.w / cz.get() }, { x: to.x, y: to.y, w: box.w / zoom });
    if (path.length < 0.001) return;
    view.current?.setAttribute("data-flying", "");
    flight.current = animate(0, 1, { duration: Math.max(0.9, Math.min(2.2, 0.8 + path.length * 0.6)), ease, onUpdate: (k) => { const v = path.at(k); place(v.x, v.y, box.w / v.w); if (k > 0.97) view.current?.removeAttribute("data-flying"); }, onComplete: () => { place(to.x, to.y, to.z); settle(); } });
  }, [box, fit, W, H, cx, cy, cz, still, place, settle]);
  useEffect(() => settle, [settle]);
  const x = useTransform(() => box.w / 2 - cx.get() * cz.get()), y = useTransform(() => box.h / 2 - cy.get() * cz.get()), transform = useMotionTemplate`translate3d(${x}px, ${y}px, 0) scale(${cz})`, unit = useTransform(cz, (z) => 1 / z);
  const farX = useTransform(cx, (v) => (W / 2 - v) * 0.12), farY = useTransform(cy, (v) => (H / 2 - v) * 0.12);
  useEffect(() => { const el = view.current!, ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight })); ro.observe(el); return () => ro.disconnect(); }, []);
  useEffect(() => { if (box.w) fly(W / 2, H / 2, fit, true); }, [box, W, H, fit, fly]);
  useEffect(() => { const c = readChoice(plan, new URLSearchParams(location.search).get("start")); if (c.now || c.aim) saveChoice(c); }, [plan]);

  // On a phone the whole journey runs down the page, so the page scrolls instead of the camera.
  const pick = (slug: string) => { const s = spots.get(slug)!; setPicked(slug); if (tall) { const y = view.current!.getBoundingClientRect().top + s.Y * fit; if (y < innerHeight * 0.25 || y > innerHeight * 0.68) scrollBy({ top: y - innerHeight * 0.45, behavior: still ? "instant" : "smooth" }); return; } fly(s.X, s.Y - s.W * 0.3 + 40, Math.max(close, aim.current.z)); };
  const choose = (part: Choice) => { choice.set(part); setPicked(null); fly(W / 2, H / 2, fit); };
  // Drag to move, pinch or ctrl + wheel to zoom. A plain wheel still scrolls the page.
  const hands = useRef(new Map<number, { x: number; y: number }>()), moved = useRef(0), gap = useRef(0);
  const spread = () => { const [a, b] = [...hands.current.values()]; return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0; };
  useEffect(() => { const el = view.current!, f = (e: WheelEvent) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); fly(aim.current.x, aim.current.y, aim.current.z * Math.exp(-Math.max(-40, Math.min(40, e.deltaY)) * 0.008), true); }; el.addEventListener("wheel", f, { passive: false }); return () => el.removeEventListener("wheel", f); }, [fly]);
  const lift = (id: number) => { hands.current.delete(id); gap.current = 0; };

  const trail = (list: { X: number; Y: number }[]) => list.slice(1).map((b, i) => { const a = list[i], mx = (a.X + b.X) / 2, my = (a.Y + b.Y) / 2, bend = Math.hypot(b.X - a.X, b.Y - a.Y) * (i % 2 ? 0.14 : -0.14); return `M${a.X} ${a.Y}Q${mx} ${my + bend} ${b.X} ${b.Y}`; }).join("");
  const me = spots.get(at)!;
  return (
    <section aria-label={t("title")}>
      {children}
      <div className="mt-7 max-sm:-mx-4">
        <div className="relative overflow-clip bg-(image:--sky) sm:rounded-panel">
          <div ref={view} className={cn("group/view relative overflow-clip select-none data-flying:[&_a]:pointer-events-none md:h-[clamp(28rem,calc(100dvh-21rem),44rem)]", tall ? "touch-pan-y" : "cursor-grab active:cursor-grabbing", near && "touch-none")} style={tall ? { height: (box.w * worldSize.tall[1]) / worldSize.tall[0] } : { minHeight: "28rem" }}
            onPointerDown={(e) => { moved.current = 0; if (tall) return; if (flight.current) { settle(); aim.current = { x: cx.get(), y: cy.get(), z: cz.get() }; } hands.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); gap.current = spread(); }}
            onPointerMove={(e) => { const p = hands.current.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; hands.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved.current += Math.abs(dx) + Math.abs(dy); if (moved.current > 6 && !e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId); const a = aim.current; if (hands.current.size > 1) { const s = spread(); if (gap.current) fly(a.x, a.y, a.z * (s / gap.current), true); gap.current = s; } else fly(a.x - dx / a.z, a.y - dy / a.z, a.z, true); }}
            onPointerUp={(e) => lift(e.pointerId)} onPointerCancel={(e) => lift(e.pointerId)} onClickCapture={(e) => { if (moved.current > 6) { e.preventDefault(); e.stopPropagation(); } }}>
            <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-70" style={{ x: farX, y: farY }}>{[[4, 8, 13], [30, 4, 9], [58, 82, 12], [84, 6, 10], [12, 78, 10], [90, 58, 14]].map(([l, top, w], i) => <div key={i} className="map-drift absolute" style={{ left: `${l}%`, top: `${top}%`, width: `${w}%`, animationDelay: `${i * -7}s` }}><Model id={i % 2 ? "cloud-a" : "cloud-b"} shown={(box.w * w) / 100 || 100} /></div>)}</motion.div>
            <motion.div className={cn("absolute top-0 left-0 origin-top-left transition-opacity duration-700 group-data-flying/view:will-change-transform", !box.w && "opacity-0")} style={{ width: W, height: H, transform, "--unit": unit } as never}>
              <svg aria-hidden width={W} height={H} className="absolute inset-0"><path d={land.slice(1).map((o, i) => trail([{ X: land[i].x, Y: land[i].y }, { X: o.x, Y: o.y }])).join("")} fill="none" stroke="var(--map-trail)" strokeWidth={9} strokeLinecap="round" strokeDasharray="1 24" /></svg>
              {outposts.map((o, i) => { const [ox, oy, w] = tall ? o.tall : [o.x, o.y, o.w], h = w * ratio("isle-small"); return (
                <Link key={o.id} href={`/${o.id}`} draggable={false} className="group absolute" style={{ left: ox - w / 2, top: oy - h / 2, width: w }}><span className="map-bob relative block" style={{ animationDelay: `${i * -1.7}s` }}><Model id="isle-small" shown={w * zoom} /><span className="absolute left-1/2 w-[62%] -translate-x-1/2 origin-bottom transition-transform duration-500 ease-out group-hover:scale-104" style={{ bottom: "58%" }}><Model id={o.model} shown={o.w * zoom} /></span></span>
                  <span className="map-sign absolute top-[88%] left-1/2 flex items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium whitespace-nowrap group-hover:text-link"><Icon name={pageIcon[o.id]} className="size-4" />{nav(o.id as "history")}</span></Link>); })}
              {land.map((o, i) => { const part = parts.find((p) => p.id === o.id)!, count = part.lessons.filter((l) => done.includes(l.slug)).length; return (
                <div key={o.id} className="absolute" style={{ left: o.x - o.w / 2, top: o.y - o.h / 2, width: o.w, height: o.h }}>
                  <div className="map-bob absolute inset-0" style={{ animationDelay: `${i * -2.3}s` }}>
                    <Model id={o.model} shown={o.w * zoom} />
                    <svg aria-hidden viewBox={`${o.x - o.w / 2} ${o.y - o.h / 2} ${o.w} ${o.h}`} className="pointer-events-none absolute inset-0 size-full"><path d={trail(o.spots.filter((s) => route.includes(s.slug)).map((s) => ({ X: s.X, Y: s.Y })))} fill="none" stroke="var(--map-trail)" strokeWidth={7} strokeLinecap="round" strokeDasharray="1 17" /></svg>
                    {[...o.spots].sort((a, b) => a.y - b.y).map((s) => { const l = lessons.get(s.slug)!, on = at === s.slug, off = !!start && !route.includes(s.slug), order = route.indexOf(s.slug) + 1; return (
                      <Link key={s.slug} href={`/learn/${s.slug}`} draggable={false} aria-label={`${l.no} ${l.title}`} aria-current={on ? "step" : undefined} onPointerEnter={() => setOver(s.slug)} onPointerLeave={() => setOver(null)} onFocus={() => setOver(s.slug)} onBlur={() => setOver(null)} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || (on && (near || tall))) return; e.preventDefault(); pick(s.slug); }}
                        className={cn("group absolute outline-none hover:z-20 focus-visible:z-20", on && "z-10")} style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%`, transform: "translate(-50%, -88%)" }}>
                        <span aria-hidden className="map-shadow absolute inset-x-[4%] bottom-0 h-[26%] transition-opacity group-hover:opacity-50" />
                        {on ? <span aria-hidden className="map-ring absolute inset-x-0 -bottom-[3%] h-[32%] rounded-[50%] border-4 border-accent" /> : null}
                        <span className={cn("relative block origin-bottom transition-[transform,filter,opacity] duration-500 ease-out group-hover:-translate-y-[3%] group-hover:scale-104 group-focus-visible:-translate-y-[3%] group-focus-visible:scale-104 motion-reduce:transition-none", off && "opacity-55 saturate-[0.35] group-hover:opacity-100 group-hover:saturate-100")}><Model id={s.slug} shown={s.W * zoom} /></span>
                        {done.includes(s.slug) ? <span className="map-pin absolute top-0 right-0 grid size-5 place-items-center rounded-full bg-background text-tool"><Icon name="check" weight="fill" className="size-5" /></span> : start && !off ? <span className="map-pin absolute top-0 right-0 grid size-5 place-items-center rounded-full bg-foreground text-2xs font-semibold text-background tabular-nums">{order}</span> : null}
                      </Link>); })}
                    {/* Names go in a second pass, above every building. */}
                    {o.spots.map((s) => <span key={s.slug} aria-hidden className={cn("map-sign pointer-events-none absolute z-20 w-max max-w-36 rounded-xl bg-background px-2.5 py-1 text-center text-xs leading-tight font-semibold text-balance shadow-(--sticker-shadow) transition-opacity duration-500", over === s.slug || (tall && at === s.slug) || (near && (!start || route.includes(s.slug))) ? "opacity-100" : "opacity-0")} style={{ left: `${s.x}%`, top: `${s.y + 2.5}%` }}>{lessons.get(s.slug)!.title}</span>)}
                  </div>
                  <button type="button" tabIndex={near ? -1 : 0} onClick={() => tall ? pick(o.spots[0].slug) : fly(o.x, o.y - o.h * 0.08, Math.min(close, (box.w * 0.94) / o.w))} className={cn("map-sign absolute top-[84%] left-1/2 z-20 flex cursor-pointer items-center gap-2 rounded-full bg-background py-1 pr-3.5 pl-1 text-sm font-semibold whitespace-nowrap shadow-(--sticker-shadow) transition-opacity duration-500 hover:text-link", near && "pointer-events-none opacity-0")}><span className={cn("icon-tile size-6 rounded-full text-xs tabular-nums", partTone[i])}><span>{i}</span></span>{part.title}{count ? <span className="text-xs font-normal text-muted tabular-nums">{count}/{part.lessons.length}</span> : null}</button>
                </div>); })}
              {/* The traveller */}
              <motion.div aria-hidden className="pointer-events-none absolute top-0 left-0 z-30 w-28" initial={false} animate={{ x: me.X - me.W * 0.5 - 84, y: me.Y - me.W * 0.62 - 150 }} transition={still ? { duration: 0 } : { duration: 1.4, ease }}><div className="map-float"><Model id="balloon" shown={112} /></div></motion.div>
            </motion.div>
            <div className="absolute top-4 right-4 flex flex-col gap-2 max-md:hidden">{([["in", "plus"], ["out", "minus"], ["whole", "map"]] as const).map(([k, icon]) => <Button key={k} isIconOnly variant="secondary" aria-label={t(k)} isDisabled={k !== "in" && !near} className="bg-background shadow-(--sticker-shadow)" onPress={() => { const a = aim.current; if (k === "whole") fly(W / 2, H / 2, fit); else if (k === "in" && !near) fly(me.X, me.Y, close); else fly(a.x, a.y, a.z * (k === "in" ? 1.4 : 0.6)); }}><Icon name={icon} weight="bold" className="size-4.5" /></Button>)}</div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 bg-surface-secondary px-4 py-3 max-md:sticky max-md:bottom-0 max-md:z-30 max-md:border-t max-md:border-border sm:px-6" aria-live="polite">
            <Steady className="min-w-0 flex-1 basis-72 items-center" all={[...lessons.values()].map((l) => <div className="pl-22"><p className="text-xs">-</p><p className="text-lg leading-snug font-semibold tracking-tight">{l.no} {l.title}</p><p className="mt-0.5 text-sm leading-snug">{l.question}</p></div>)}><motion.div key={at} initial={still ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="flex items-center gap-4"><span className="grid h-16 w-18 shrink-0 place-items-center"><Picture {...mapImage(at, 72)} alt="" className="h-auto max-h-16 w-auto max-w-full" /></span><div className="min-w-0"><p className="text-xs text-muted tabular-nums">{at === next ? t(done.length ? "next" : "first") : parts[here.part].title}</p><p className="text-lg leading-snug font-semibold tracking-tight"><span className="mr-1.5 text-muted tabular-nums">{here.no}</span>{here.title}</p><p className="mt-0.5 text-sm leading-snug text-muted">{here.question}</p></div></motion.div></Steady>
            {/* The arrows come last and the button has a fixed width, so repeated clicks land on the same spot. */}
            <div className="flex items-center gap-2 max-sm:w-full"><Link href={`/learn/${at}`} className={cn(buttonVariants({ variant: "primary" }), "w-44 max-sm:flex-1")}>{t("enter")}<span className="font-normal tabular-nums">{tl("minutes", { n: here.minutes })}</span></Link><Button isIconOnly variant="secondary" aria-label={t("back")} isDisabled={step <= 0} onPress={() => pick(route[step - 1])}><Icon name="left" weight="bold" className="size-4.5" /></Button><Button isIconOnly variant="secondary" aria-label={t("forward")} isDisabled={step === route.length - 1} onPress={() => pick(route[step + 1])}><Icon name="right" weight="bold" className="size-4.5" /></Button></div>
          </div>
        </div>
      </div>
      <div className="mt-14" id="start">
        <h2 className="text-2xl sm:text-3xl">{t("whoTitle")}</h2>
        <div role="group" aria-label={t("whoTitle")} className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{plan.now.map((s) => { const on = choice.now === s.id; return <button key={s.id} type="button" aria-pressed={on} onClick={() => choose({ now: on ? undefined : s.id })} className={cn(card, "flex-col items-start gap-3 p-5", on ? cardOn : cardOff)}><Icon name={s.icon} className={cn("size-8", on ? "text-accent" : "text-muted")} /><span><span className="block leading-snug font-semibold">{s.who}</span><span className="mt-1 block text-sm text-muted">{s.know}</span></span></button>; })}</div>
        <h2 className="mt-12 text-2xl sm:text-3xl">{tr("aimTitle")}</h2>
        <div role="group" aria-label={tr("aimTitle")} className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{plan.aims.map((r) => { const on = choice.aim === r.id; return <button key={r.id} type="button" aria-pressed={on} onClick={() => choose({ aim: on ? undefined : r.id })} className={cn(card, "items-center gap-4 px-5 py-4", on ? cardOn : cardOff)}><Icon name={r.icon} className={cn("size-7 shrink-0", on ? "text-accent" : "text-muted")} /><span className="min-w-0 flex-1 leading-snug font-semibold">{r.short}</span><span className="shrink-0 text-sm text-muted tabular-nums">{tr("count", { n: compose(plan, { now: choice.now, aim: r.id })!.lessons.length })}</span></button>; })}</div>
        <div aria-live="polite">{start ? <motion.div key={start.id} initial={still ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><RoutePlan route={start} done={done} /></motion.div> : null}</div>
      </div>
    </section>
  );
}

const card = "flex cursor-pointer rounded-panel border text-left transition-colors", cardOn = "border-accent bg-accent/8 ring-1 ring-accent", cardOff = "border-border hover:border-foreground/40";
/** The reader's own list: why these lessons, in which order, and what can wait. */
function RoutePlan({ route, done }: { route: Route; done: string[] }) {
  const t = useTranslations("map"), tl = useTranslations("learn"), tr = useTranslations("route"), first = route.lessons.find((l) => !done.includes(l.slug)) ?? route.lessons[0], hours = Math.max(1, Math.round(route.lessons.reduce((n, l) => n + l.minutes, 0) / 60));
  return (
    <div className="mt-10 grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.6fr]">
      <div>
        <p className="text-sm font-medium text-muted tabular-nums">{tr("total", { n: route.lessons.length, h: hours })}</p>
        <p className="mt-2 text-lg">{route.aim ? route.aim.focus : route.now!.advice}</p>
        {route.aim?.code && route.now && !route.now.codes ? <p className="mt-4 rounded-2xl bg-surface-secondary p-4 text-sm">{tr("noCode")}</p> : null}
        <Link href={`/learn/${first.slug}`} className={cn(buttonVariants({ variant: "primary", size: "lg" }), "mt-5 h-auto min-h-11 max-w-full py-2 text-left whitespace-normal")}>{t("begin", { title: first.title })}</Link>
      </div>
      <div>
        <ol className="grid gap-x-8 sm:grid-cols-2">{route.lessons.map((l, i) => <li key={l.slug}><Link href={`/learn/${l.slug}`} className="flex items-baseline gap-3 border-t border-border py-2.5 hover:text-link"><span className="w-5 text-sm text-muted tabular-nums">{i + 1}</span><span className="flex-1 font-medium">{l.title}</span>{done.includes(l.slug) ? <Icon name="check" weight="fill" className="size-4.5 self-center text-tool" /> : <span className="text-sm text-muted">{tl("minutes", { n: l.minutes })}</span>}</Link></li>)}</ol>
        {route.more.length ? <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-border pt-4 text-sm text-muted"><span className="font-medium text-foreground">{tr("more")}</span>{route.more.map((l) => <Link key={l.slug} href={`/learn/${l.slug}`} className="hover:text-link">{l.title}</Link>)}</p> : null}
      </div>
    </div>
  );
}
