// Cuts the map models out of their flat backdrop, trims them and writes public/map/*.webp plus src/data/map.json (sizes).
// usage: node scripts/map.mjs <folder with png files>
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const from = process.argv[2], sizes = {};
const wide = (id) => (id === "lost" || id === "broken" ? 1200 : id === "isle-small" ? 640 : id.startsWith("isle") || id === "restaurant" ? 1500 : id.startsWith("cloud") ? 420 : 560);
// The restaurant casts a long shadow. Past its own outline everything is backdrop.
const outside = (x, y) => x < 389 || x > 1270 || (x > 712 && y < 90 + (x - 710) * 0.515) || (y > 425 && x > 1263 && y < 552) || (y >= 552 && x > 1268) || (x > 960 && y > 655 + (1268 - x) * 0.55);
await Promise.all((await readdir(from)).filter((f) => f.endsWith(".png")).map(async (f) => {
  const id = path.basename(f, ".png"), { data, info } = await sharp(path.join(from, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }), { width: w, height: h } = info;
  // The backdrop shades a little across the picture, so its colour is blended from the four corners.
  const corner = (cx, cy) => { const s = [0, 0, 0]; let n = 0; for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) { const i = ((cy ? h - 1 - y : y) * w + (cx ? w - 1 - x : x)) * 4; for (let c = 0; c < 3; c++) s[c] += data[i + c]; n++; } return s.map((v) => v / n); };
  const k = [corner(0, 0), corner(1, 0), corner(0, 1), corner(1, 1)], LO = id.startsWith("cloud") ? 40 : 13, HI = id.startsWith("cloud") ? 190 : 42;
  const alpha = new Float32Array(w * h), back = (x, y, c) => (k[0][c] * (1 - x / w) + k[1][c] * (x / w)) * (1 - y / h) + (k[2][c] * (1 - x / w) + k[3][c] * (x / w)) * (y / h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, d = Math.hypot(...[0, 1, 2].map((c) => data[i * 4 + c] - back(x, y, c))); alpha[i] = id === "restaurant" && outside(x, y) ? 0 : Math.min(1, Math.max(0, (d - LO) / (HI - LO))); }
  // Only backdrop that reaches the edge, or a sizeable hole, is cut: a small pale patch on a model stays solid.
  const seen = new Uint8Array(w * h), keep = new Uint8Array(w * h);
  for (let s = 0; s < w * h; s++) { if (seen[s] || alpha[s] > 0.5) continue; const q = [s]; seen[s] = 1; let edge = false; for (let n = 0; n < q.length; n++) { const p = q[n], x = p % w, y = (p / w) | 0; if (!x || !y || x === w - 1 || y === h - 1) edge = true; for (const [a, ok] of [[p - 1, x > 0], [p + 1, x < w - 1], [p - w, y > 0], [p + w, y < h - 1]]) if (ok && !seen[a] && alpha[a] <= 0.5) { seen[a] = 1; q.push(a); } } if (!edge && q.length < 260) for (const p of q) keep[p] = 1; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; let a = keep[i] ? 1 : alpha[i];
    if (a < 1 && a > 0) { let near = false; for (let dy = -2; dy <= 2 && !near; dy++) for (let dx = -2; dx <= 2; dx++) { const j = i + dy * w + dx; if (j >= 0 && j < w * h && !alpha[j] && !keep[j]) { near = true; break; } } if (!near) a = 1; }
    if (a > 0 && a < 1) for (let c = 0; c < 3; c++) data[i * 4 + c] = Math.max(0, Math.min(255, (data[i * 4 + c] - back(x, y, c) * (1 - a)) / a));
    data[i * 4 + 3] = Math.round(a * 255);
  }
  const out = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 40 }).resize({ width: wide(id), height: wide(id), fit: "inside", withoutEnlargement: true }).webp({ quality: 84, alphaQuality: 90 }).toFile(path.join("public/map", `${id}.webp`));
  sizes[id] = [out.width, out.height];
}));
await writeFile("src/data/map.json", `${JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()))}\n`);
console.log(Object.keys(sizes).length, "models");
