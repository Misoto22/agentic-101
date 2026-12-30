// Cuts the map models out of their flat backdrop, trims them and writes pictures/map/*.webp plus src/data/map.json (sizes).
// The restaurant has its own script, restaurant.mjs.
// usage: node scripts/map.mjs <folder with png files>
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { cut } from "./cut.mjs";

const from = process.argv[2], sizes = JSON.parse(await readFile("src/data/map.json", "utf8"));
const wide = (id) => (id === "lost" || id === "broken" ? 1200 : id === "isle-small" ? 640 : id.startsWith("isle") ? 1500 : id.startsWith("cloud") ? 420 : 560);
await Promise.all((await readdir(from)).filter((f) => f.endsWith(".png") && f !== "restaurant.png").map(async (f) => {
  const id = path.basename(f, ".png"), { data, info } = await sharp(path.join(from, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }), { width: w, height: h } = info;
  cut(data, w, h, id.startsWith("cloud") ? { lo: 40, hi: 190 } : {});
  const out = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 40 }).resize({ width: wide(id), height: wide(id), fit: "inside", withoutEnlargement: true }).webp({ quality: 84, alphaQuality: 90 }).toFile(path.join("pictures/map", `${id}.webp`));
  sizes[id] = [out.width, out.height];
}));
await writeFile("src/data/map.json", `${JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()))}\n`);
console.log(Object.keys(sizes).length, "models");
