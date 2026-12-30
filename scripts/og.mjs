// Draws public/og.jpg, the whole course map in one picture, and the PNG sizes of the site icon.
// The share card of each page comes from scripts/cards.mjs, which uses public/og.jpg.
// usage: node scripts/og.mjs
import { readFileSync } from "node:fs";
import sharp from "sharp";
import { islands, outposts, worldSize } from "../src/content/world.ts";

const [W, H] = worldSize.wide, k = 0.5, size = {}, layers = [];
const put = async (id, w, cx, bottom) => { const { data, info } = await sharp(`pictures/map/${id}.webp`).resize({ width: Math.round(w * k) }).png().toBuffer({ resolveWithObject: true }); layers.push({ input: data, left: Math.max(0, Math.round(cx * k - info.width / 2)), top: Math.max(0, Math.round(bottom(info.height / k) * k)) }); return info.height / k; };
for (const o of outposts) { const h = await put("isle-small", o.w, o.x, (h) => o.y - h / 2); await put(o.model, o.w * 0.62, o.x, (m) => o.y + h / 2 - h * 0.58 - m); }
for (const o of islands) { const h = await put(o.model, o.w, o.x, (h) => o.y - h / 2); for (const s of [...o.spots].sort((a, b) => a.y - b.y)) await put(s.slug, (s.w / 100) * o.w, o.x - o.w / 2 + (s.x / 100) * o.w, (m) => o.y - h / 2 + (s.y / 100) * h - m * 0.88); }
const sky = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * k}" height="${H * k}"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#bcd9f5"/><stop offset="1" stop-color="#e8f4fb"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
const world = await sharp(sky).composite(layers).png().toBuffer();
await sharp(world).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 86 }).toFile("public/og.jpg");
console.log("public/og.jpg", Object.keys(size).length || layers.length, "layers");

const icon = readFileSync("public/icon.svg"), draw = (n) => sharp(icon, { density: (72 * n) / 64 }).resize(n, n);
for (const n of [96, 192, 512]) await draw(n).png().toFile(`public/icon-${n}.png`);
// iOS rounds the corners itself and shows transparency as black.
await draw(180).flatten({ background: "#2f6fe4" }).png().toFile("public/apple-icon.png");
