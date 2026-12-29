export type Spot = { x: number; z: number };
export const reach = 2.7, solid = 2.05, shore = 12.6;
/** Where a visitor stands in front of a building. */
export const door = (s: Spot): Spot => ({ x: s.x, z: s.z + reach });
/** One stride towards `to`, bending around round obstacles and staying on the island. */
export function stride(from: Spot, to: Spot, step: number, blocks: Spot[]): Spot {
  const dx = to.x - from.x, dz = to.z - from.z, far = Math.hypot(dx, dz);
  if (far <= step) return { ...to };
  let vx = dx / far, vz = dz / far;
  for (const b of blocks) {
    const bx = b.x - from.x, bz = b.z - from.z, d = Math.hypot(bx, bz) || 0.001, ahead = (bx * vx + bz * vz) / d;
    // Only what lies on the way matters, and only up to the goal itself.
    if (d > solid + 0.9 || ahead <= 0 || far < d - 0.4) continue;
    const side = bx * vz - bz * vx >= 0 ? 1 : -1, tx = (bz / d) * -side, tz = (bx / d) * side, k = Math.min(1, (solid + 0.9 - d) / 0.6 + 0.2);
    vx = vx * (1 - k) + tx * k; vz = vz * (1 - k) + tz * k;
  }
  const v = Math.hypot(vx, vz) || 1; return settle({ x: from.x + (vx / v) * step, z: from.z + (vz / v) * step }, blocks);
}
/** Pushes a point out of buildings and back onto land. */
export function settle(p: Spot, blocks: Spot[]): Spot {
  let { x, z } = p;
  for (const b of blocks) { const dx = x - b.x, dz = z - b.z, d = Math.hypot(dx, dz) || 0.001; if (d < solid) { x = b.x + (dx / d) * solid; z = b.z + (dz / d) * solid; } }
  const r = Math.hypot(x, z); if (r > shore) { x *= shore / r; z *= shore / r; }
  return { x, z };
}
