// Saves the icon of every site the lessons cite, so pages never ask a third party for them: node scripts/site-icons.mjs
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const hosts = new Set(), dir = "src/content/lessons"; mkdirSync("public/sites", { recursive: true });
for (const f of readdirSync(dir)) for (const m of readFileSync(`${dir}/${f}`, "utf8").matchAll(/url: "https?:\/\/([^/"]+)/g)) hosts.add(m[1].replace(/^www\./, ""));
const get = (u) => fetch(u, { signal: AbortSignal.timeout(9000), headers: { "user-agent": "Mozilla/5.0 (compatible; icon-fetch)" } }), saved = [], missing = [];
async function find(host) {
  const tries = [];
  try { const r = await get(`https://${host}/`), html = await r.text(); for (const tag of html.match(/<link[^>]+>/gi) ?? []) if (/rel=["']?[^"'>]*icon/i.test(tag) && !/mask-icon/i.test(tag)) { const href = tag.match(/href=["']?([^"'\s>]+)/i)?.[1]; if (href) tries.push([/apple-touch/i.test(tag) ? 0 : /svg/i.test(tag) ? 1 : 2, new URL(href.replaceAll("&amp;", "&"), r.url).href]); } } catch { /* the page is closed to scripts */ }
  for (const u of [...tries.sort((a, b) => a[0] - b[0]).map((x) => x[1]), `https://${host}/apple-touch-icon.png`, `https://www.google.com/s2/favicons?domain=${host}&sz=64`]) {
    try { const r = await get(u); if (!r.ok) continue; const b = Buffer.from(await r.arrayBuffer()), m = await sharp(b).metadata(); if (m.width < 16) continue; await sharp(b, { density: 200 }).resize(64, 64, { fit: "contain", background: "#0000" }).webp({ quality: 90 }).toFile(`public/sites/${host}.webp`); saved.push(host); return; } catch { /* not an image sharp can read: try the next one */ }
  }
  missing.push(host);
}
await Promise.all([...hosts].map(find)); writeFileSync("src/data/site-icons.json", `${JSON.stringify(saved.sort())}\n`); console.log(saved.length, "saved; missing:", missing.join(" ") || "none");
