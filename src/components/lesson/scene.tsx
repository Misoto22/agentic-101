"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Flow, Scene, Tone } from "@/content/types";
import type { Localized } from "@/lib/localize";
import { Icon, type IconName } from "@/components/icons";
import { toneVar } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { along, curve, pathOf, type Point, snap } from "@/components/motion";
import { Caption, Controls, type Player, Steady, usePlayer } from "@/components/player";
import { Inline } from "./inline";
import { type Tag, places } from "./place";
import { Card } from "./scene-card";

type S = Localized<Scene>; type F = Localized<Flow>;
/** Seconds: one trip, the breath between two trips, and the wait before the first. */
const TRIP = 1, REST = 0.25, LEAD = 0.35;
/** When each thing sets off. They go one after another, so the order can be seen. */
const starts = (flow: F[] = []) => { let at = LEAD - TRIP - REST; return flow.map((f, i) => (f.together && i ? at : (at += TRIP + REST))); };
const settled = (flow?: F[]) => (flow?.length ? Math.max(...starts(flow)) + TRIP : 0);
const cargo: Record<Tone, IconName> = { human: "message", model: "sparkle", harness: "package", tool: "file", data: "file", neutral: "package" };
const angle = (a: Point, b: Point) => Math.atan2(b.y - a.y, b.x - a.x) * (180 / Math.PI);

/** One drawing of the scene. `tall` swaps rows and columns, for phones. */
function Stage({ scene, p, tall }: { scene: S; p: Player; tall: boolean }) {
  const { step, still } = p, cur = scene.steps[step], flow = p.begun ? cur.flow ?? [] : [], begin = starts(flow), take = `${p.take}-${step}`, cols = tall ? scene.rows : scene.cols, rows = tall ? scene.cols : scene.rows;
  const ref = useRef<HTMLDivElement>(null), [size, setSize] = useState<Point | null>(null);
  useEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(([e]) => setSize(e.contentRect.width ? { x: e.contentRect.width, y: e.contentRect.height } : null)); ro.observe(el); return () => ro.disconnect(); }, []);
  const at = (id: string) => { const n = scene.nodes.find((x) => x.id === id)!; const [c, r] = tall ? [n.row, n.col] : [n.col, n.row]; return { x: ((c - 0.5) / cols) * 100, y: ((r - 0.5) / rows) * 100 }; };
  // A link that passes over other nodes bends around them.
  const link = (a: string, b: string) => { const p = at(a), q = at(b), far = Math.abs(p.x - q.x) > 150 / cols || Math.abs(p.y - q.y) > 150 / rows, bow = far ? (Math.abs(p.y - q.y) < 1 ? (p.y > 50 ? -1 : 1) * 58 / rows : Math.abs(p.x - q.x) < 1 ? (p.x > 50 ? -1 : 1) * 58 / cols : 0) : 0; return curve(p, q, bow); };
  const px = (c: Point[]) => c.map((q) => ({ x: (q.x / 100) * (size?.x ?? 0), y: (q.y / 100) * (size?.y ?? 0) }));
  const same = (a: F, b: F) => (a.from === b.from && a.to === b.to) || (a.from === b.to && a.to === b.from);
  const toneOf = (f: F) => (f.bad ? "var(--danger)" : toneVar[scene.nodes.find((n) => n.id === f.from)!.tone]);
  // An answer on the same road takes the place of the question, and they are never seen together.
  const swap = (i: number) => flow.findIndex((g, k) => k > i && same(flow[i], g)), number = flow.length > 1 && !flow.some((g) => g.together);
  const tags: Tag[] = flow.map((f, i) => ({ text: f.label, road: px(link(f.from, f.to)), extra: (number ? 11 : 0) + (f.bad ? 18 : 0), apart: flow.flatMap((_, k) => (k < i && swap(k) >= 0 && swap(k) <= i ? [k] : [])) }));
  const spots = size ? places(tags, scene.nodes.map((n) => { const q = at(n.id); return { at: { x: (q.x / 100) * size.x, y: (q.y / 100) * size.y }, name: n.label }; }), tall ? 48 : 56, size) : [];
  return (
    <div ref={ref} data-stage className={cn("relative", tall ? "sm:hidden" : "hidden sm:block")} style={{ height: `${rows * (tall ? 7.25 : 9.5)}rem` }}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">{scene.edges.map(([a, b]) => <path key={a + b} d={pathOf(link(a, b))} fill="none" vectorEffect="non-scaling-stroke" stroke="var(--road)" strokeWidth="1.5" />)}</svg>
      {/* The road behind a moving thing fills in as it goes. Drawn in real pixels, because a stretched drawing cannot measure its lines. */}
      {size ? <svg aria-hidden className="absolute inset-0 size-full">{flow.map((f, i) => <motion.path key={`${take}-${i}`} d={pathOf(px(link(f.from, f.to)))} fill="none" stroke={toneOf(f)} strokeWidth="2.5" strokeLinecap="round" initial={still ? { opacity: 0 } : { pathLength: 0, opacity: 0 }} animate={still ? { opacity: 1 } : { pathLength: 1, opacity: 1 }} transition={{ duration: TRIP, delay: begin[i], ease: "easeInOut", opacity: { duration: 0.1, delay: begin[i] } }} />)}</svg> : null}
      {scene.nodes.map((n) => {
        const q = at(n.id), on = cur.on.includes(n.id), first = flow.flatMap((f, i) => (f.from === n.id ? [begin[i]] : f.to === n.id ? [begin[i] + TRIP * 0.9] : [])), wake = on && first.length && !still ? Math.max(0, Math.min(...first) - LEAD) : 0;
        return (
          <motion.div key={n.id} className="absolute flex w-26 flex-col items-center sm:w-34" style={{ left: `${q.x}%`, top: `${q.y}%`, x: "-50%", y: "-50%" }} initial={false} transition={{ ...snap, delay: wake }} animate={{ scale: on ? 1.06 : 1 }}>
            <span data-tile className="relative grid size-12 place-items-center rounded-2xl bg-background sm:size-14">
              {still ? null : flow.map((f, i) => (f.to === n.id ? <motion.span key={`${take}-${i}`} aria-hidden className="absolute inset-0 rounded-2xl" style={{ background: toneOf(f) }} initial={{ opacity: 0, scale: 1 }} animate={{ opacity: [0, 0.45, 0], scale: [1, 1.2, 1.55] }} transition={{ duration: 0.7, delay: begin[i] + TRIP * 0.9 }} /> : null))}
              <motion.span className="relative size-full" initial={false} animate={{ opacity: on ? 1 : 0.45 }} transition={{ duration: 0.3, delay: wake }}><motion.span key={take} className="grid size-full place-items-center rounded-2xl text-place-ink" style={{ background: toneVar[n.tone] }} animate={still ? {} : flow.some((f) => f.to === n.id && f.bad) ? { x: [0, -5, 5, -3, 0] } : on ? { y: [0, -4, 0] } : {}} transition={{ duration: 0.5, ease: "easeOut", delay: wake + (flow.some((f) => f.to === n.id && f.bad) ? begin[flow.findIndex((f) => f.to === n.id && f.bad)] + TRIP * 0.9 - wake : 0) }}><Icon name={n.icon} weight="fill" className="size-6 sm:size-7" /></motion.span></motion.span>
            </span>
            <span data-name className={cn("relative mt-2 rounded-full bg-background px-2 text-center text-xs leading-snug font-medium", !on && "text-muted")}>{n.label}</span>
          </motion.div>
        );
      })}
      <AnimatePresence>
        {flow.map((f, i) => {
          const c = link(f.from, f.to), path = along(c, 16), mid = path[8], tone = toneOf(f), icon = f.bad ? "wrong" : cargo[scene.nodes.find((n) => n.id === f.from)!.tone], arrive = begin[i] + TRIP;
          const next = swap(i), gone = next < 0 ? null : begin[next] - 0.1, stay = gone == null ? 0.25 : Math.max(0.3, gone - arrive + 0.1), a = still ? begin[i] : arrive - 0.1;
          const [s, e] = px([path[7], path[9]]);
          return (
            <motion.div key={`${take}-${i}`} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
              {still ? null : <motion.span aria-hidden className="absolute z-10 flex items-center gap-1.5 rounded-lg border-2 bg-background px-2 py-1 text-xs font-medium whitespace-nowrap" style={{ x: "-50%", y: "-50%", borderColor: tone }}
                initial={{ left: `${path[0].x}%`, top: `${path[0].y}%`, opacity: 0, scale: 0.5 }} animate={{ left: path.map((q) => `${q.x}%`), top: path.map((q) => `${q.y}%`), opacity: [0, 1, 1, 0], scale: [0.5, 1, 1, 0.4] }}
                transition={{ duration: TRIP, delay: begin[i], ease: "easeInOut", opacity: { duration: TRIP, delay: begin[i], times: [0, 0.15, 0.85, 1] }, scale: { duration: TRIP, delay: begin[i], times: [0, 0.2, 0.8, 1] } }}>
                <span style={{ color: tone }}><Icon name={icon} weight="fill" className="size-4" /></span>{f.label}
              </motion.span>}
              <motion.span data-label className={cn("absolute z-[5] flex items-center gap-1 rounded-full bg-background px-2 py-0.5 text-xs whitespace-nowrap", f.bad && "font-medium text-danger")} style={{ left: spots[i]?.x ?? `${mid.x}%`, top: spots[i]?.y ?? `${mid.y}%`, x: "-50%", y: "-50%" }} initial={{ opacity: 0 }} animate={{ opacity: gone == null ? 1 : [0, 1, 1, 0] }} transition={gone == null ? { duration: stay, delay: a } : { duration: still ? TRIP : stay, delay: a, times: [0, 0.2, 0.8, 1] }}>
                {number ? <span className="font-mono text-2xs text-muted">{i + 1}</span> : null}{f.bad ? <Icon name="wrong" weight="fill" className="size-3.5" /> : null}{f.label}{size ? <span style={{ color: tone, rotate: `${angle(s, e)}deg` }}><Icon name="right" weight="bold" className="size-3" /></span> : null}
              </motion.span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export function ScenePlayer({ scene }: { scene: S }) {
  const ref = useRef<HTMLElement>(null), p = usePlayer(ref, scene.steps.map((s) => Math.max(settled(s.flow) * 1000 + 2200, 2600 + Math.min(4200, (s.text.length + (s.panel || s.card ? 60 : 0)) * 28)))), hasSide = scene.steps.some((s) => s.panel || s.card);
  // A step without a picture of its data keeps the last one in view.
  const shown = scene.steps.findLastIndex((s, i) => i <= p.step && (s.panel || s.card)), side = scene.steps[shown], own = shown === p.step, wait = own ? settled(side?.flow) * 0.5 : 0;
  return (
    <figure ref={ref} className="panel overflow-hidden" aria-label={scene.title}>
      <Caption p={p} steps={scene.steps.map((s) => ({ title: s.title, text: <Inline text={s.text} /> }))} className="p-5 pb-4 sm:p-7 sm:pb-5" />
      <div className={cn("border-y border-border", hasSide && "lg:grid lg:grid-cols-[1.45fr_1fr]")}>
        <div className="blueprint grid items-center"><Stage scene={scene} p={p} tall={false} /><Stage scene={scene} p={p} tall /></div>
        {hasSide ? (
          <div className="min-w-0 border-border bg-code-bg max-lg:border-t lg:border-l"><Steady all={scene.steps.map((s) => s.card ? <Card card={s.card} still delay={0} /> : s.panel ? <><p className="px-5 pt-4 text-xs">{s.panel.title}</p><pre className="overflow-x-auto px-5 pt-2 pb-5 text-xs leading-relaxed">{s.panel.code}</pre></> : null)}>
            {side?.card ? (p.begun ? <Card key={`${p.take}-${shown}`} card={side.card} still={p.still} delay={wait} /> : null) : side?.panel ? <div key={shown}><p className="px-5 pt-4 text-xs text-muted">{side.panel.title}</p><pre className="overflow-x-auto px-5 pt-2 pb-5 text-xs leading-relaxed text-code-text"><code>{side.panel.code.split("\n").map((l, i) => <motion.span key={i} className="block min-h-[1lh]" initial={p.still ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, delay: wait + 0.3 + i * 0.09 }}>{l}</motion.span>)}</code></pre></div> : null}</Steady>
          </div>
        ) : null}
      </div>
      <Controls p={p} steps={scene.steps.map((s) => s.title)} className="p-4 sm:px-7 sm:py-5" />
    </figure>
  );
}
