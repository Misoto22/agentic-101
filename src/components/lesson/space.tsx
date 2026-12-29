"use client";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; label?: string };
/** A gentle surface over the authored plane: neighbours on the plane stay neighbours in the space. */
const lift = (x: number, y: number) => 0.34 * Math.sin(x / 17) * Math.cos(y / 21);
const place = (d: Dot) => [(d.x - 50) / 50, lift(d.x, d.y) + 0.12, (d.y - 50) / 50] as const;
const FLOOR = -0.62;

/** Passages as points in a space seen from above. It turns slowly and can be dragged. */
export function Space({ docs, query, top, label }: { docs: Dot[]; query: Dot; top: number[]; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null), still = useReducedMotion(), live = useRef({ docs, query, top }), wake = useRef(() => {});
  useEffect(() => { live.current = { docs, query, top }; wake.current(); }, [docs, query, top]);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let yaw = -0.5, raf = 0, seen = false, last = 0, held: number | null = null, awake = 0, colors: Record<string, string> = {};
    let q = [...place(live.current.query)];
    const glow = new Map<number, number>();
    const read = () => { const s = getComputedStyle(canvas); colors = Object.fromEntries(["foreground", "muted", "model", "human", "border", "surface"].map((k) => [k, s.getPropertyValue(`--${k}`).trim()])); };
    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const f = Math.min(w * 1.15, h * 1.5), cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(0.5), sp = Math.sin(0.5);
      const at = ([x, y, z]: readonly number[]) => { const a = x * cy - z * sy, b = x * sy + z * cy, s = f / (3.5 + b * cp - y * sp); return { x: w / 2 + a * s, y: h * 0.47 - (y * cp + b * sp) * s, s: s / f, d: b }; };
      const line = (a: readonly number[], b: readonly number[]) => { const p = at(a), r = at(b); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(r.x, r.y); ctx.stroke(); };
      ctx.lineWidth = 1; ctx.strokeStyle = colors.border;
      for (let i = -3; i <= 3; i++) { const v = (i / 3) * 1.1; line([v, FLOOR, -1.1], [v, FLOOR, 1.1]); line([-1.1, FLOOR, v], [1.1, FLOOR, v]); }
      const pts = live.current.docs.map((d, i) => ({ i, p: place(d), g: glow.get(i) ?? 0 }));
      for (const { p, g } of pts) { ctx.globalAlpha = 0.5 + g * 0.5; line(p, [p[0], FLOOR, p[2]]); }
      ctx.globalAlpha = 1;
      const me = at(q);
      for (const { p, g } of pts) if (g > 0.02) { const e = at(p); ctx.globalAlpha = g; ctx.strokeStyle = colors.model; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(me.x, me.y); ctx.lineTo(me.x + (e.x - me.x) * g, me.y + (e.y - me.y) * g); ctx.stroke(); }
      ctx.textAlign = "center"; ctx.font = `600 12px ${getComputedStyle(canvas).fontFamily}`;
      for (const { i, p, g } of [...pts].sort((a, b) => at(b.p).d - at(a.p).d)) {
        const e = at(p); ctx.globalAlpha = 0.45 + g * 0.55; ctx.fillStyle = g > 0.5 ? colors.model : colors.muted; ctx.beginPath(); ctx.arc(e.x, e.y, (12 + g * 6) * e.s, 0, 7); ctx.fill();
        const n = live.current.top.indexOf(i); if (n >= 0) { ctx.globalAlpha = g; ctx.fillStyle = colors.foreground; ctx.fillText(`${n + 1}`, e.x, e.y - 10); }
      }
      ctx.globalAlpha = 0.18; ctx.fillStyle = colors.human; ctx.beginPath(); ctx.arc(me.x, me.y, 46 * me.s, 0, 7); ctx.fill();
      ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(me.x, me.y, 18 * me.s, 0, 7); ctx.fill();
    };
    const frame = (now: number) => {
      raf = 0; const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
      if (!still && held == null) yaw += dt * 0.09;
      const goal = place(live.current.query), step = still ? 1 : 1 - Math.exp(-dt * 6);
      q = q.map((v, i) => v + (goal[i] - v) * step);
      live.current.docs.forEach((_, i) => { const g = glow.get(i) ?? 0, to = live.current.top.includes(i) ? 1 : 0; glow.set(i, g + (to - g) * step); });
      draw();
      if (seen && (!still || now < awake)) raf = requestAnimationFrame(frame); else last = 0;
    };
    const go = () => { awake = performance.now() + 300; if (seen && !raf) raf = requestAnimationFrame(frame); };
    wake.current = go; read();
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }); io.observe(canvas);
    const ro = new ResizeObserver(go); ro.observe(canvas);
    const mo = new MutationObserver(() => { read(); go(); }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    const down = (e: PointerEvent) => { held = e.clientX; canvas.setPointerCapture(e.pointerId); }, move = (e: PointerEvent) => { if (held == null) return; yaw += (e.clientX - held) * 0.008; held = e.clientX; go(); }, up = () => { held = null; };
    canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move); canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); mo.disconnect(); wake.current = () => {}; canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerup", up); canvas.removeEventListener("pointercancel", up); };
  }, [still]);
  return <canvas ref={ref} role="img" aria-label={label} className="aspect-[4/3] w-full cursor-grab touch-pan-y active:cursor-grabbing" />;
}
