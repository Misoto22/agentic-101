import { along, type Point } from "@/components/motion";

type Box = { l: number; r: number; t: number; b: number };
/** How wide small text is, near enough: a Chinese character is as wide as it is tall, a letter about half. */
const wide = (s: string) => [...s].reduce((n, c) => n + (/[\u2e80-\uffef]/.test(c) ? 12 : 6.6), 0);
const box = (x: number, y: number, w: number, h: number): Box => ({ l: x - w / 2, r: x + w / 2, t: y - h / 2, b: y + h / 2 });
const cover = (a: Box, b: Box) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));

export type Tag = { text: string; road: Point[]; /** Room for a number and an icon. */ extra: number; /** Tags it is never on screen with. */ apart: number[] };
/** Where each label comes to rest: on its road if it fits there, else just above or below it, clear of the nodes and of the other labels. All in pixels. */
export function places(tags: Tag[], nodes: { at: Point; name: string }[], tile: number, size: Point): Point[] {
  // A node is a tile with its name under it, and the pair is centred on its spot.
  const solid = nodes.flatMap(({ at, name }) => { const lines = Math.max(1, Math.ceil(wide(name) / 120)), h = tile + 8 + 17 * lines; return [box(at.x, at.y - h / 2 + tile / 2, tile * 1.06, tile * 1.06), box(at.x, at.y + h / 2 - 8.5 * lines, Math.min(136, wide(name) + 22), 17 * lines)]; });
  const put: Box[] = [];
  return tags.map((tag, i) => {
    const w = wide(tag.text) + 36 + tag.extra, h = 24, path = along(tag.road, 16);
    const spots = [8, 7, 9, 6, 10, 5, 11, 4, 12].flatMap((k) => [0, -16, 16, -30, 30, -44, 44, -60, 60, -72, 72].flatMap((dy) => [0, -w / 2 - 6, w / 2 + 6].map((dx) => ({ x: path[k].x + dx, y: path[k].y + dy, far: Math.abs(k - 8) * 4 + Math.abs(dy) + Math.abs(dx) * 0.6 }))));
    const cost = (s: (typeof spots)[number]) => { const b = box(s.x, s.y, w, h), out = Math.max(0, 2 - b.l) + Math.max(0, b.r - size.x + 2) + Math.max(0, 2 - b.t) + Math.max(0, b.b - size.y + 2); return s.far + out * 200 + [...solid, ...put.filter((_, k) => !tag.apart.includes(k))].reduce((n, o) => n + (cover(b, o) ? 150 + cover(b, o) : 0), 0); };
    const best = spots.reduce((a, b) => (cost(b) < cost(a) ? b : a));
    put[i] = box(best.x, best.y, w, h);
    return { x: best.x, y: best.y };
  });
}
