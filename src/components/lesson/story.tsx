"use client";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { StoryData, StoryPlace } from "@/content/types";
import sizes from "@/data/map.json";
import type { Localized } from "@/lib/localize";
import { Picture } from "@/components/picture";
import { mapImage } from "@/lib/picture";
import { cn } from "@/lib/utils";
import { Inline } from "./inline";
import { Caption, Controls, usePlayer } from "../player";

type Data = Localized<StoryData>; type Step = Data["steps"][number];
const size = sizes as unknown as Record<string, [number, number]>;
/** The building is one picture. Every position below is in its own pixels, so the scene scales as a whole. */
const [W, H] = [882, 720], left = (x: number) => `${(x / W) * 100}%`, top = (y: number) => `${(y / H) * 100}%`;
/** Where people stand (the point between their feet), which way they look there, and whether the counter hides their legs. */
const spots: Record<StoryPlace, { at: [number, number]; look: 1 | -1; behind?: boolean }> = { hall: { at: [150, 492], look: 1 }, door: { at: [372, 566], look: 1 }, kitchen: { at: [492, 502], look: -1, behind: true }, stove: { at: [548, 494], look: 1, behind: true }, store: { at: [712, 606], look: 1 } };
/** The doorway between kitchen and storeroom: whoever goes through it steps out from behind the wall here. */
const arch: [number, number] = [664, 562];
const guestAt: [number, number] = [240, 524], plateAt: [number, number] = [296, 444];
const rooms: Record<Step["room"], { light: [number, number, number, number]; tag: [number, number]; pin: [number, number]; camera: number }> = {
  hall: { light: [240, 360, 210, 190], tag: [92, 640], pin: [150, 520], camera: -0.05 }, kitchen: { light: [520, 400, 130, 140], tag: [330, 700], pin: [430, 566], camera: -0.31 }, store: { light: [745, 460, 120, 150], tag: [800, 672], pin: [770, 572], camera: -0.49 },
};
/** The parts of the picture that stand in front of the cook: the counter and the wall with the doorway. */
const front = [[396, 440], [412, 404], [452, 424], [520, 448], [582, 484], [584, 410], [604, 380], [690, 326], [738, 340], [738, 520], [706, 520], [706, 430], [690, 402], [662, 404], [640, 424], [628, 462], [630, 566], [600, 578], [396, 492]];
const frontClip = `polygon(${front.map(([x, y]) => `${left(x)} ${top(y)}`).join(", ")})`;
/** The brass pipe on the back wall. A message runs along it whenever work moves from one room to the next. */
const pipes = { "hall-kitchen": "M326 52 L336 86 L548 192", "kitchen-store": "M548 192 L735 288 L826 334" };
/** What the cook has made waits on the counter, in front of them. */
const counterAt: [number, number] = [488, 446];
const people = { waiter: 15, cook: 11, guest: 10 };
const pop = { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.8 } };
const Pic = ({ id }: { id: string }) => <Picture {...mapImage(id, 220)} alt="" draggable={false} className="block h-auto w-full" />;
const Say = ({ children }: { children: React.ReactNode }) => <motion.span {...pop} transition={{ delay: 0.5 }} className="absolute bottom-full left-1/2 z-20 mb-1 w-max max-w-40 origin-bottom -translate-x-1/2 rounded-2xl bg-background px-3 py-1.5 text-center text-xs leading-snug font-medium text-foreground shadow-(--sticker-shadow)">{children}</motion.span>;

/** Seconds for a walk of so many picture pixels, so a short step is not in slow motion. */
const pace = (far: number) => Math.min(1.3, Math.max(0.45, far / 230));
/** Where things are held, in the drawing itself: on the waiter's tray, and in front of the cook. */
const hands = { waiter: { left: "1%", bottom: "68%", width: "40%" }, cook: { left: "-6%", bottom: "14%", width: "62%" } };
/** Someone who walks: hops while moving, faces the way they go, and holds what they carry. */
function Walker({ who, at, step, still }: { who: "waiter" | "cook"; at: StoryPlace; step: Step; still: boolean }) {
  const last = useRef(at), [from, setFrom] = useState(at), [face, setFace] = useState<number>(spots[at].look), { at: [x, y], look, behind } = spots[at], carry = step.carry?.by === who ? step.carry.model : null;
  useEffect(() => { if (at === last.current) return; const old = last.current; last.current = at; setFrom(old); setFace(x > spots[old].at[0] ? 1 : -1); const id = setTimeout(() => setFace(look), pace(Math.hypot(x - spots[old].at[0], y - spots[old].at[1])) * 1000); return () => clearTimeout(id); }, [at, x, y, look]);
  const crossing = from !== at && !!spots[from].behind !== !!behind, path = crossing ? [spots[from].at, arch, [x, y]] : [[x, y]], z = behind ? 5 : 15,
    legs = crossing ? [spots[from].at, ...path.slice(1)] : [spots[from].at, [x, y]], lengths = legs.slice(1).map((q, i) => Math.hypot(q[0] - legs[i][0], q[1] - legs[i][1])), far = lengths.reduce((a, b) => a + b, 0), secs = pace(far), times = crossing ? [0, lengths[0] / far, 1] : undefined, hops = Math.max(1, Math.round(secs / 0.4));
  return (
    <motion.div className="absolute" initial={false} animate={{ left: path.map((q) => left(q[0])), top: path.map((q) => top(q[1])), zIndex: crossing ? [spots[from].behind ? 5 : 15, z, z] : z }} transition={still ? { duration: 0 } : { duration: secs, times, ease: "easeInOut", zIndex: { duration: secs, times: [0, 0.5, 1], ease: (n: number) => (n < 1 ? 0 : 1) } }} style={{ x: "-50%", y: "-100%", width: `${people[who]}%` }}>
      <AnimatePresence>{step.say?.by === who ? <Say key={step.say.text}>{step.say.text}</Say> : null}</AnimatePresence>
      <motion.span key={at} className="block origin-bottom" animate={still ? {} : { y: [0, ...Array.from({ length: hops }, () => [-5, 0]).flat()], rotate: [0, ...Array.from({ length: hops }, (_, i) => [i % 2 ? 3 : -3, 0]).flat()] }} transition={{ duration: secs }}><span className="relative block transition-transform duration-300" style={{ transform: `scaleX(${-face})` }}><Pic id={who} /><AnimatePresence>{carry && !behind ? <motion.span key={carry} {...pop} transition={{ delay: 0.2 }} className="absolute block" style={hands[who]}><Pic id={carry} /></motion.span> : null}</AnimatePresence></span></motion.span>
    </motion.div>
  );
}
/** A restaurant and an app side by side, doing the same job at the same moment. */
export function Story({ data }: { data: Data }) {
  const t = useTranslations("story"), ref = useRef<HTMLDivElement>(null), p = usePlayer(ref, data.steps.map((s) => 3600 + s.text.length * 40)), s = data.steps[p.step], [narrow, setNarrow] = useState(false);
  useEffect(() => { const m = matchMedia("(max-width: 639px)"), f = () => setNarrow(m.matches); f(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  // On a phone the stage is wider than the screen and the camera follows the action.
  const was = p.step ? data.steps[p.step - 1].room : s.room, ahead = `${was}-${s.room}` as keyof typeof pipes, back = `${s.room}-${was}` as keyof typeof pipes, pipe = pipes[ahead] ?? pipes[back];
  const col = (id: Step["room"]) => cn("min-w-0 rounded-2xl max-sm:[grid-area:1/1] border bg-background p-3.5 transition-colors duration-500", s.room === id ? "border-accent" : "border-border", s.room !== id && "max-sm:invisible");
  return (
    <figure ref={ref} className="panel my-6 overflow-hidden">
      <figcaption className="px-5 pt-5 sm:px-6"><Caption p={p} steps={data.steps.map((x) => ({ title: x.title, text: <Inline text={x.text} /> }))} className="pb-5" /></figcaption>
      <div className="relative overflow-hidden bg-(image:--sky)" role="img" aria-label={t("alt")}>
        <motion.div className="relative w-full py-[2.5%] max-sm:w-[200%]" animate={{ x: narrow ? `${rooms[s.room].camera * 100}%` : "0%" }} transition={{ duration: p.still ? 0 : 1, ease: [0.45, 0, 0.3, 1] }}>
          <div className="relative mx-auto w-[74%]" style={{ aspectRatio: `${W} / ${H}` }}>
            <Pic id="restaurant" />
            <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="absolute inset-0 z-[1] size-full overflow-visible">
              <defs><radialGradient id="room-light"><stop offset="0" stopColor="var(--room-light)" stopOpacity="0.5" /><stop offset="1" stopColor="var(--room-light)" stopOpacity="0" /></radialGradient></defs>
              <motion.ellipse fill="url(#room-light)" initial={false} animate={{ cx: rooms[s.room].light[0], cy: rooms[s.room].light[1], rx: rooms[s.room].light[2], ry: rooms[s.room].light[3] }} transition={{ duration: p.still ? 0 : 0.8 }} />
              {pipe && !p.still ? <motion.path key={p.step} d={pipe} fill="none" stroke="var(--room-light)" strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray="0.12 1.2" initial={{ strokeDashoffset: pipes[ahead] ? 0.12 : -1 }} animate={{ strokeDashoffset: pipes[ahead] ? -1 : 0.12 }} transition={{ duration: 0.9, repeat: 1, repeatDelay: 0.2, ease: "easeInOut" }} /> : null}
              {data.rooms.map((r) => { const { tag, pin } = rooms[r.id]; return <g key={r.id} className="stroke-foreground" opacity={s.room === r.id ? 0.9 : 0.35}><line x1={tag[0]} y1={tag[1]} x2={pin[0]} y2={pin[1]} strokeWidth="1.5" /><circle cx={pin[0]} cy={pin[1]} r="4" className="fill-background" strokeWidth="1.5" /></g>; })}
            </svg>
            <div className="absolute inset-0 z-10" style={{ clipPath: frontClip }}><Pic id="restaurant" /></div>
            <div className="absolute z-[16]" style={{ left: left(guestAt[0]), top: top(guestAt[1]), width: `${people.guest}%`, transform: "translate(-50%, -100%)" }}><AnimatePresence>{s.say?.by === "guest" ? <Say key={s.say.text}>{s.say.text}</Say> : null}</AnimatePresence><span className="block -scale-x-100"><Pic id="guest" /></span></div>
            {s.carry && spots[s[s.carry.by]].behind ? <motion.span key={s.carry.model} {...pop} transition={{ delay: p.still ? 0 : 1 }} className="absolute z-[13] w-[8%] -translate-1/2" style={{ left: left(counterAt[0]), top: top(counterAt[1]) }}><Pic id={s.carry.model} /></motion.span> : null}
            {s.served ? <motion.span {...pop} transition={{ delay: 0.3 }} className="absolute z-[13] w-[7%] -translate-1/2" style={{ left: left(plateAt[0]), top: top(plateAt[1]) }}><Pic id="prop-dish" /></motion.span> : null}
            <Walker who="cook" at={s.cook} step={s} still={p.still} /><Walker who="waiter" at={s.waiter} step={s} still={p.still} />
            {data.rooms.map((r) => <p key={r.id} className={cn("absolute z-20 -translate-1/2 rounded-2xl px-3 py-1.5 text-center whitespace-nowrap shadow-(--sticker-shadow) transition-colors duration-500", s.room === r.id ? "bg-foreground text-background" : "bg-background")} style={{ left: left(rooms[r.id].tag[0]), top: top(rooms[r.id].tag[1]) }}><span className="block text-sm">{r.label} <b className="font-semibold">= {r.means}</b></span><span className="block text-xs opacity-70 max-sm:hidden">{t(r.id === "hall" ? "device" : "building")}</span></p>)}
          </div>
        </motion.div>
      </div>
      <div className="grid gap-3 bg-surface-secondary p-4 text-sm sm:grid-cols-3 sm:p-5">
        <div className={col("hall")}><p className="text-xs text-muted">{t("page")}</p><div className="mt-2 flex items-center gap-3"><span className="w-10 shrink-0"><Pic id="prop-dish" /></span><span className="min-w-0 flex-1 font-medium">{data.item}</span></div><motion.p key={s.page} initial={p.still ? false : { opacity: 0.4 }} animate={{ opacity: 1 }} className={cn("mt-3 rounded-full py-1.5 text-center text-xs font-medium", s.page === "ready" ? "bg-accent text-place-ink" : s.page === "done" ? "bg-tool text-place-ink" : "bg-surface-tertiary text-muted")}>{t(`button.${s.page}`)}</motion.p></div>
        <div className={col("kitchen")}><p className="text-xs text-muted">{t("log")}</p><ul className="mt-2 min-h-24 space-y-1 font-mono text-xs leading-relaxed">{data.steps.slice(0, p.step + 1).filter((x) => x.log).slice(-4).map((x) => <motion.li layout key={x.log} initial={p.still ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="last:text-link">{x.log}</motion.li>)}</ul></div>
        <div className={col("store")}><p className="text-xs text-muted">{t("table")}</p><ul className="mt-2 space-y-0.5 text-xs">{data.stock.map((k, i) => { const n = i === 0 ? s.left : k.left; return <li key={k.name} className={cn("flex justify-between rounded-lg px-2.5 py-1.5 transition-colors duration-500", i === 0 && s.room === "store" && "bg-accent/12 font-medium")}><span>{k.name}</span><motion.span key={n} initial={p.still ? false : { opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="font-mono tabular-nums">{n}</motion.span></li>; })}</ul></div>
      </div>
      <Controls p={p} steps={data.steps.map((x) => x.chip)} className="px-5 py-4 sm:px-6" />
    </figure>
  );
}
