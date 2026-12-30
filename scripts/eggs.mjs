// Cuts the festival pictures out of their flat backdrop, trims them and writes the small copies the header bar shows,
// plus src/data/eggs.json (width over height of each).
// The animals that pull something become the frames of a run (scripts/hop.py, needs Python with numpy and Pillow).
// usage: node scripts/eggs.mjs <folder with png or webp files>
import { mkdir, readdir, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { cut } from "./cut.mjs";

const from = process.argv[2], to = "public/pictures/eggs", ratio = {};
// Height of a frame, chosen so that its width is a whole number too.
const run = { kangaroo: 125, reindeer: 125, bunny: 140 };
await mkdir(to, { recursive: true });
for (const f of (await readdir(from)).filter((f) => /\.(png|webp)$/.test(f) && !f.includes("-alt")).sort()) {
  const id = path.parse(f).name, { data, info } = await sharp(path.join(from, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }), { width, height } = info;
  cut(data, width, height, { lo: 7, hi: 22, far: 9, hole: 650 });
  if (run[id]) {
    const still = path.join(tmpdir(), `${id}.png`), hop = path.join(tmpdir(), `${id}-hop.png`);
    await sharp(data, { raw: { width, height, channels: 4 } }).png().toFile(still); execFileSync("python3", ["scripts/hop.py", id, still, hop], { stdio: "inherit" });
    const out = await sharp(hop, { limitInputPixels: false }).resize({ height: run[id] }).avif({ quality: 58, effort: 6 }).toFile(path.join(to, `${id}.avif`)); ratio[id] = out.width / out.height; continue;
  }
  // Shown at most 52 px high, so 156 px is enough for a screen with three pixels to the point.
  const out = await sharp(data, { raw: { width, height, channels: 4 } }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 40 }).resize({ height: 156 }).avif({ quality: 62, effort: 6 }).toFile(path.join(to, `${id}.avif`));
  ratio[id] = Math.round((out.width / out.height) * 1000) / 1000;
}
await writeFile("src/data/eggs.json", `${JSON.stringify(ratio)}\n`);
console.log(Object.keys(ratio).length, "pieces");
