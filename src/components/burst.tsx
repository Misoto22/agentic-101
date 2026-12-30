"use client";
import { motion } from "motion/react";
import { useStill } from "@/lib/still";
const colors = ["var(--tool)", "var(--data)", "var(--model)", "var(--harness)", "var(--human)"];
/** A small shower of dots for a right answer. Render it with a new `key` to play it again. */
export function Burst({ size = 1 }: { size?: number }) {
  if (useStill()) return null;
  const n = size > 1 ? 26 : 12;
  return <span aria-hidden className="pointer-events-none absolute inset-0 z-10 grid place-items-center">{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + (i % 3) * 0.2, d = (34 + (i % 4) * 11) * size; return <motion.i key={i} className="col-start-1 row-start-1 size-2 rounded-full" style={{ background: colors[i % colors.length] }} initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }} animate={{ x: Math.cos(a) * d * 1.3, y: Math.sin(a) * d - 8 * size, scale: [0.4, 1, 0.5], opacity: [1, 1, 0] }} transition={{ duration: 0.75, ease: [0.15, 0.75, 0.3, 1] }} />; })}</span>;
}
export const shake = { x: [0, -7, 6, -4, 3, 0], transition: { duration: 0.38 } }, pop = { scale: [1, 1.08, 1], transition: { duration: 0.34 } };
