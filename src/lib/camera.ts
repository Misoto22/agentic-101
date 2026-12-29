export type View = { x: number; y: number; w: number };
/**
 * The path between two views of a map (van Wijk and Nuij, 2003): panning and zooming follow one curve, so the
 * picture moves at an even pace. `w` is how much of the world is visible. `length` grows with how far it feels.
 */
export function glidePath(a: View, b: View, rho = 1.15) {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), r2 = rho * rho;
  if (d < 0.5) { const s = Math.log(b.w / a.w) / rho; return { length: Math.abs(s), at: (t: number): View => ({ x: a.x + dx * t, y: a.y + dy * t, w: a.w * Math.exp(rho * t * s) }) }; }
  const bend = (w: number, sign: 1 | -1) => { const k = (b.w * b.w - a.w * a.w + sign * r2 * r2 * d * d) / (2 * w * r2 * d); return Math.log(Math.sqrt(k * k + 1) - k); };
  const r0 = bend(a.w, 1), s = (bend(b.w, -1) - r0) / rho, c = Math.cosh(r0);
  return { length: s, at: (t: number): View => { const u = (a.w / (r2 * d)) * (c * Math.tanh(rho * t * s + r0) - Math.sinh(r0)); return { x: a.x + u * dx, y: a.y + u * dy, w: (a.w * c) / Math.cosh(rho * t * s + r0) }; } };
}
