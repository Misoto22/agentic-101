// Cuts the restaurant out of its backdrop. It casts a long shadow, so colour distance leaves a pale rim; here the
// backdrop is whatever is bluish and connected to the border, because every outer edge of the building is warm or green.
// The crop is fixed: the positions in story.tsx are pixels of this picture.
// usage: node scripts/restaurant.mjs <restaurant.png>
import sharp from "sharp";
const CROP = { left: 389, top: 90, width: 882, height: 725 };
const { data, info: { width: w, height: h } } = await sharp(process.argv[2]).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const out = new Uint8Array(w * h), queue = [], add = (x, y) => { if (x < 0 || y < 0 || x >= w || y >= h) return; const p = y * w + x; if (out[p]) return; const [r, g, b] = data.subarray(p * 4, p * 4 + 3); if (b > r + 2 && b > g + 2) { out[p] = 1; queue.push(p); } };
for (let x = 0; x < w; x++) { add(x, 0); add(x, h - 1); } for (let y = 0; y < h; y++) { add(0, y); add(w - 1, y); }
for (let n = 0; n < queue.length; n++) { const p = queue[n], x = p % w, y = (p / w) | 0; add(x + 1, y); add(x - 1, y); add(x, y + 1); add(x, y - 1); }
// Two pixels in, where no backdrop is mixed into the colour, then a soft edge.
const mask = Buffer.alloc(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let solid = 1; for (let dy = -2; dy <= 2 && solid; dy++) for (let dx = -2; dx <= 2; dx++) if (dx * dx + dy * dy <= 5 && out[Math.min(h - 1, Math.max(0, y + dy)) * w + Math.min(w - 1, Math.max(0, x + dx))]) { solid = 0; break; } mask[y * w + x] = solid * 255; }
const soft = await sharp(mask, { raw: { width: w, height: h, channels: 1 } }).blur(0.7).toColourspace("b-w").raw().toBuffer();
for (let p = 0; p < w * h; p++) data[p * 4 + 3] = soft[p];
await sharp(data, { raw: { width: w, height: h, channels: 4 } }).extract(CROP).webp({ quality: 88, alphaQuality: 100 }).toFile("public/map/restaurant.webp");
