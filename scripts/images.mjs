// Makes the pictures the site serves from the originals in pictures/: AVIF, at full and at half width.
// usage: node scripts/images.mjs [part of a file name]   (run it after adding or changing a picture)
import { mkdirSync, readdirSync } from "node:fs";
import sharp from "sharp";

const only = process.argv[2] ?? "", jobs = ["art", "cast", "map", "terms", "orbs", "places"].flatMap((dir) => { mkdirSync(`public/pictures/${dir}/half`, { recursive: true }); return readdirSync(`pictures/${dir}`).filter((f) => f.includes(only)).map((f) => [dir, f]); });
const total = jobs.length;
await Promise.all(Array.from({ length: 4 }, async () => { for (let job; (job = jobs.shift()); ) {
  const [dir, f] = job, from = sharp(`pictures/${dir}/${f}`), { width } = await from.metadata(), name = f.replace(/\.\w+$/, ".avif");
  await from.clone().avif({ quality: 58, effort: 6 }).toFile(`public/pictures/${dir}/${name}`);
  await from.clone().resize(Math.round(width / 2)).avif({ quality: 56, effort: 6 }).toFile(`public/pictures/${dir}/half/${name}`);
} }));
console.log(total, "pictures");
