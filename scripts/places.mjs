// Cuts the landmarks and boats of the insights pages out of their flat backdrop: public/pictures/places/*.avif.
// usage: node scripts/places.mjs <folder with au|cn|hk-back|front|pass, as png or webp>
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { cut } from "./cut.mjs";

const from = process.argv[2], to = "public/pictures/places";
await mkdir(to, { recursive: true });
const files = (await readdir(from)).filter((f) => /^(au|cn|hk)-(back|front|pass)\.(png|webp)$/.test(f));
await Promise.all(files.map(async (f) => {
  const { data, info } = await sharp(path.join(from, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }), { width, height } = info;
  cut(data, width, height, { lo: 6, hi: 14, far: 8, hole: 150, crumb: 400 });
  const box = f.includes("pass") ? { width: 420 } : { width: 1200, height: 760 };
  await sharp(data, { raw: { width, height, channels: 4 } }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 40 }).resize({ ...box, fit: "inside", withoutEnlargement: true }).avif({ quality: 60, effort: 6 }).toFile(path.join(to, `${path.parse(f).name}.avif`));
}));
console.log(files.length, "pieces");
