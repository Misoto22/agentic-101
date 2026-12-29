// Contact sheet of a folder of images: node scripts/sheet.mjs <folder> <out.jpg>
import { readdirSync } from "node:fs";
import sharp from "sharp";
const [dir, out] = process.argv.slice(2), files = readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/.test(f)).sort(), W = 400, H = 290, cols = 4;
const cells = await Promise.all(files.map(async (f, i) => ({ input: await sharp(`${dir}/${f}`).resize(W - 8, H - 30, { fit: "contain", background: "#fff" }).extend({ bottom: 30, right: 8, background: "#fff" }).composite([{ input: Buffer.from(`<svg width="${W}" height="${H}"><text x="6" y="${H - 9}" font-size="18" font-family="Menlo">${i} ${f.slice(0, 30)}</text></svg>`) }]).png().toBuffer(), left: (i % cols) * W, top: Math.floor(i / cols) * H })));
await sharp({ create: { width: W * cols, height: H * Math.ceil(files.length / cols), channels: 3, background: "#fff" } }).composite(cells).jpeg().toFile(out);
