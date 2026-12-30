// Crop and compress the illustrations: node scripts/art.mjs <folder with final/*>
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const dir = process.argv[2]; mkdirSync("pictures/art", { recursive: true });
for (const f of readdirSync(`${dir}/final`).filter((f) => /^[a-z-]+\.(jpg|png)$/.test(f))) {
  const { width: w, height: h } = await sharp(`${dir}/final/${f}`).metadata(), cut = Math.round(w * 0.015);
  // Part banners are drawn three times as wide as tall and keep that shape.
  const [W, H] = f.startsWith("part-") ? [1728, 576] : [1500, 1000];
  await sharp(`${dir}/final/${f}`).extract({ left: cut, top: cut, width: w - 2 * cut, height: h - 2 * cut }).resize(W, H, { fit: "cover" }).webp({ quality: 82 }).toFile(`pictures/art/${f.replace(/\.\w+$/, "")}.webp`);
}
// For each side, the colour that covers most of it and how much it covers (`calm`). Titles stand on that colour, so also say whether it needs light text.
const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
async function edge(file, box) {
  const { data } = await sharp(file).extract(box).resize(48, 48, { fit: "fill" }).removeAlpha().raw().toBuffer({ resolveWithObject: true }), bins = new Map();
  for (let i = 0; i < data.length; i += 3) { const c = [data[i], data[i + 1], data[i + 2]], k = c.map((v) => v >> 5).join(); const b = bins.get(k) ?? { n: 0, s: [0, 0, 0] }; b.n++; c.forEach((v, j) => (b.s[j] += v)); bins.set(k, b); }
  const top = [...bins.values()].sort((a, b) => b.n - a.n)[0]; let c = top.s.map((v) => v / top.n); while (lum(c) > 0.175 && lum(c) < 0.24) c = c.map((v) => v * 0.97);
  return { calm: Math.round((top.n / (data.length / 3)) * 100) / 100, color: `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`, dark: lum(c) <= 0.175 };
}
const out = {};
for (const f of readdirSync("pictures/art").sort()) { const p = `pictures/art/${f}`, { width: w, height: h } = await sharp(p).metadata(), a = Math.round(w * 0.3), b = Math.round(h * 0.24); out[f.replace(".webp", "")] = { left: await edge(p, { left: 0, top: 0, width: a, height: h }), right: await edge(p, { left: w - a, top: 0, width: a, height: h }), top: await edge(p, { left: 0, top: 0, width: w, height: b }) }; }
writeFileSync("src/data/art.json", JSON.stringify(out)); console.log(Object.keys(out).length);
