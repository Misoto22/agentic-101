"use client";
import { animate, motion, MotionConfig, useInView } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useStill } from "@/lib/still";

/** The two springs of the site: `soft` for things that grow, `snap` for things that respond. */
export const soft = { type: "spring", stiffness: 70, damping: 17, mass: 0.9 } as const;
export const snap = { type: "spring", stiffness: 320, damping: 26 } as const;
export const MotionRoot = ({ children }: { children: ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;

/** Counts to its value when first seen, and again when the value changes. */
export function Num({ value, digits = 0, sign, unit = "", className }: { value: number; digits?: number; sign?: boolean; unit?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null), seen = useInView(ref, { once: true }), still = useStill(), from = useRef(0), [shown, setShown] = useState(value);
  useEffect(() => {
    if (!seen) return;
    if (still) { setShown(value); return; }
    const run = animate(from.current, value, { duration: 0.9, ease: [0.16, 1, 0.3, 1], onUpdate: setShown }); from.current = value; return () => run.stop();
  }, [seen, still, value]);
  const n = Number(shown.toFixed(digits));
  return <span ref={ref} className={cn("tabular-nums", className)}>{sign ? (n > 0 ? "+" : n < 0 ? "\u2212" : "") : n < 0 ? "\u2212" : ""}{Math.abs(n).toFixed(digits)}{unit}</span>;
}
/** A round-ended bar that springs to its share of the track. */
export function Pill({ share, color = "var(--chart-1)", className, track = true, delay = 0, flip }: { share: number; color?: string; className?: string; track?: boolean; delay?: number; flip?: boolean }) {
  return <span className={cn("flex h-1.5 w-full rounded-full", track && "bg-chart-empty/50", flip && "justify-end", className)}><motion.span className="h-full rounded-full" style={{ background: color }} initial={{ width: 0 }} whileInView={{ width: `${share > 0 ? Math.max(share, 3) : 0}%` }} viewport={{ once: true }} transition={{ ...soft, delay }} /></span>;
}
/** A ring around a mark: how much of the circle is filled is the share. */
export function Ring({ share, children, delay = 0, className }: { share: number; children: ReactNode; delay?: number; className?: string }) {
  return (
    <span className={cn("relative grid size-18 place-items-center", className)}>
      <svg aria-hidden viewBox="0 0 72 72" className="absolute inset-0 -rotate-90"><circle cx="36" cy="36" r="33" fill="none" stroke="var(--chart-empty)" strokeOpacity="0.6" strokeWidth="2.5" /><motion.circle cx="36" cy="36" r="33" fill="none" stroke="var(--chart-1)" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: share / 100 }} viewport={{ once: true }} transition={{ ...soft, delay }} opacity={share ? 1 : 0} /></svg>
      {children}
    </span>
  );
}

export type Point = { x: number; y: number };
/** A curve between two points on a 0-100 stage. Neighbours in line get a straight link, everything else an S or an arc. */
export function curve(a: Point, b: Point, bow = 0): [Point, Point, Point, Point] {
  const dx = b.x - a.x, dy = b.y - a.y;
  if (Math.abs(dx) < 1) return [a, { x: a.x + bow, y: a.y + dy / 3 }, { x: a.x + bow, y: a.y + (dy * 2) / 3 }, b];
  if (Math.abs(dy) < 1) return [a, { x: a.x + dx / 3, y: a.y + bow }, { x: a.x + (dx * 2) / 3, y: a.y + bow }, b];
  return [a, { x: a.x + dx * 0.55, y: a.y }, { x: b.x - dx * 0.55, y: b.y }, b];
}
export const pathOf = ([a, c, d, b]: Point[]) => `M${a.x} ${a.y}C${c.x} ${c.y} ${d.x} ${d.y} ${b.x} ${b.y}`;
export function along([a, c, d, b]: Point[], steps = 16, to = 1): Point[] {
  return Array.from({ length: steps + 1 }, (_, i) => { const t = (i / steps) * to, u = 1 - t, f = (k: "x" | "y") => u ** 3 * a[k] + 3 * u * u * t * c[k] + 3 * u * t * t * d[k] + t ** 3 * b[k]; return { x: f("x"), y: f("y") }; });
}
/** Small lights that run along a curve and show which way things move. */
export function Stream({ points, color, delay = 0 }: { points: Point[]; color: string; delay?: number }) {
  const p = along(points), left = p.map((q) => `${q.x}%`), top = p.map((q) => `${q.y}%`);
  if (useStill()) return null;
  return <>{[0, 1, 2].map((i) => <motion.span key={i} aria-hidden className="absolute size-1.5 rounded-full" style={{ x: "-50%", y: "-50%", background: color }} initial={{ left: left[0], top: top[0], opacity: 0 }} animate={{ left, top, opacity: [0, 1, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: delay + i * 0.6 }} />)}</>;
}
