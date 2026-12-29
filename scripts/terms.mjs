// Turns the raw glossary pictures into public/terms/*.webp: node scripts/terms.mjs <folder with png files>
import { mkdirSync, readdirSync } from "node:fs";
import sharp from "sharp";
const dir = process.argv[2]; mkdirSync("public/terms", { recursive: true });
const files = readdirSync(dir).filter((f) => f.endsWith(".png"));
await Promise.all(files.map((f) => sharp(`${dir}/${f}`).resize(704, 704, { withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/terms/${f.slice(0, -4)}.webp`)));
console.log(files.length, "pictures");
