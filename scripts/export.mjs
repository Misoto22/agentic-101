// Finishes the exported site in out/: puts files at their public addresses and writes the response headers.
import { pageHash } from "./changed-pages.mjs";
import { cpSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";

// Pictures move under their fingerprint. Next.js has put the same address into the pages.
const print = readFileSync("out/en.html", "utf8").match(/\/pictures\/([0-9a-f]{10})\//)?.[1]; if (!print) throw new Error("No picture address found in out/en.html");
renameSync("out/pictures", "out/moving"); mkdirSync("out/pictures"); renameSync("out/moving", `out/pictures/${print}`);
// The WebP originals go next to the AVIF files, for browsers that cannot read AVIF.
for (const dir of ["art", "map", "terms", "orbs", "places"]) cpSync(`pictures/${dir}`, `out/pictures/${print}/${dir}`, { recursive: true });

for (const locale of readdirSync("out/md")) for (const f of readdirSync(`out/md/${locale}`)) renameSync(`out/md/${locale}/${f}`, `out/${locale}/learn/${f}`);
rmSync("out/md", { recursive: true });

// The Worker answers unknown addresses in the reader's language, so the English-only fallback is not needed.
for (const f of ["404.html", "_not-found", "_not-found.html", "_not-found.txt"]) rmSync(`out/${f}`, { recursive: true, force: true });

// What every page says, in short. The next deployment compares its own list with this one, to tell search engines what changed.
const urls = [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
writeFileSync("out/page-hashes.json", JSON.stringify(Object.fromEntries(urls.map((u) => [u, pageHash(readFileSync(`out${new URL(u).pathname}.html`, "utf8"))])), null, 1));

// The .txt files under each language are what Next.js loads when a reader follows a link. They repeat the pages, so search engines leave them out.
const year = "public, max-age=31536000, immutable";
writeFileSync("out/_headers", `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/_next/static/*
  Cache-Control: ${year}
/pictures/*
  Cache-Control: ${year}
/og/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=2592000
/api/*
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=3600, stale-while-revalidate=86400
/llms*.txt
  Content-Type: text/plain; charset=utf-8
/page-hashes.json
  X-Robots-Tag: noindex
/*.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex
${["en", "zh", "zh-Hant"].map((l) => `/${l}.txt\n  X-Robots-Tag: noindex\n/${l}/*.txt\n  X-Robots-Tag: noindex\n`).join("")}`);
console.log("out/ is ready, pictures at", print);
