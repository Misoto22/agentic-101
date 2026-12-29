import { type OrbId, recipes } from "../content/orbs.ts";

/** The first choice counts most, both in size and in the match. */
export const sizes = [1, 0.86, 0.76, 0.68];
export const maxPicks = sizes.length;

const weight = (list: readonly OrbId[], id: OrbId) => { const i = list.indexOf(id); return i < 0 ? 0 : sizes[i]; };
/** Paths ordered by how closely they resemble the chosen orbs (cosine similarity). */
export function rank(picked: readonly OrbId[]) {
  if (!picked.length) return [];
  const length = (list: readonly OrbId[]) => Math.hypot(...list.map((_, i) => sizes[i]));
  return recipes.map((r) => ({ id: r.id, score: picked.reduce((n, id) => n + weight(picked, id) * weight(r.made, id), 0) / (length(picked) * length(r.made)) })).sort((a, b) => b.score - a.score);
}

export type Circle = { x: number; y: number; r: number };
/** Packs circles so each new one touches those already placed, then centres the group on 0,0. `press` < 1 squeezes them together a little. */
export function pack(radii: number[], press = 0.93): Circle[] {
  const out: Circle[] = [];
  for (const r of radii) {
    if (!out.length) { out.push({ x: 0, y: 0, r }); continue; }
    if (out.length === 1) { const a = out[0], d = (a.r + r) * press; out.push({ x: d * Math.cos(0.5), y: -d * Math.sin(0.5), r }); continue; }
    let best: Circle | null = null, near = Infinity;
    const cx = out.reduce((n, c) => n + c.x, 0) / out.length, cy = out.reduce((n, c) => n + c.y, 0) / out.length;
    for (const a of out) for (const b of out) {
      if (a === b) continue;
      const da = (a.r + r) * press, db = (b.r + r) * press, dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d > da + db) continue;
      const along = (da * da - db * db + d * d) / (2 * d), side = Math.sqrt(Math.max(0, da * da - along * along));
      const spot = { x: a.x + (along * dx - side * dy) / d, y: a.y + (along * dy + side * dx) / d, r };
      if (out.some((c) => Math.hypot(c.x - spot.x, c.y - spot.y) < (c.r + r) * press - 0.01)) continue;
      const far = Math.hypot(spot.x - cx, spot.y - cy);
      if (far < near) { near = far; best = spot; }
    }
    out.push(best!);
  }
  const mid = (k: "x" | "y") => (Math.min(...out.map((c) => c[k] - c.r)) + Math.max(...out.map((c) => c[k] + c.r))) / 2;
  const mx = mid("x"), my = mid("y"), round = (n: number) => Math.round(n * 100) / 100;
  return out.map((c) => ({ x: round(c.x - mx), y: round(c.y - my), r: c.r }));
}
