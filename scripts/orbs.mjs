// Cut the glass globes out of their blue background: node scripts/orbs.mjs <folder with orb-*.png>
import { mkdirSync, readdirSync } from "node:fs";
import sharp from "sharp";
const dir = process.argv[2], out = "public/orbs", size = 512; mkdirSync(out, { recursive: true });
for (const f of readdirSync(dir).filter((f) => /^orb-[a-z]+\.png$/.test(f))) {
  const { data, info: { width: w, height: h } } = await sharp(`${dir}/${f}`).removeAlpha().raw().toBuffer({ resolveWithObject: true }), at = (x, y) => [0, 1, 2].map((k) => data[(y * w + x) * 3 + k]), bg = at(12, 12);
  const solid = (x, y) => at(x, y).reduce((n, v, k) => n + Math.abs(v - bg[k]), 0) > 70;
  // The first and last row or column with enough different pixels gives the edge of the globe.
  const line = (n, m, get) => { const hit = []; for (let i = 0; i < n; i++) { let c = 0; for (let j = 0; j < m; j++) if (get(i, j)) c++; if (c > 26) hit.push(i); } return [hit[0], hit.at(-1)]; };
  const [l, r] = line(w, h, (x, y) => solid(x, y)), [t, b] = line(h, w, (y, x) => solid(x, y)), R = Math.min(r - l, b - t) / 2, cx = (l + r) / 2, cy = (t + b) / 2;
  const box = { left: Math.max(0, Math.round(cx - R)), top: Math.max(0, Math.round(cy - R)) }, d = Math.min(Math.round(R * 2), w - box.left, h - box.top);
  const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 4}" fill="#fff"/></svg>`);
  const cut = await sharp(`${dir}/${f}`).extract({ ...box, width: d, height: d }).resize(size, size).ensureAlpha().png().toBuffer();
  await sharp(cut).composite([{ input: mask, blend: "dest-in" }]).webp({ quality: 86 }).toFile(`${out}/${f.slice(4, -4)}.webp`);
  console.log(f, [l, r, t, b].join(" "));
}
