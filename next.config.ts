import { createHash } from "node:crypto";
import { globSync, readFileSync } from "node:fs";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/** Changes whenever a picture does, so their addresses change too and old copies are never shown. */
function fingerprint() { const hash = createHash("sha256"); for (const f of globSync("public/pictures/**/*.*").sort()) hash.update(f).update(readFileSync(f)); return hash.digest("hex").slice(0, 10); }

// The built site is a folder of files. While developing, Next.js answers what the Worker or scripts/export.mjs take care of later.
const config: NextConfig = process.env.NODE_ENV === "production"
  ? { output: "export", env: { NEXT_PUBLIC_PICTURES: `/pictures/${fingerprint()}` } }
  : { redirects: async () => [{ source: "/", destination: "/en", permanent: false }], rewrites: async () => [{ source: "/:locale/learn/:slug.md", destination: "/md/:locale/:slug.md" }] };
export default createNextIntlPlugin("./src/i18n/request.ts")({ reactStrictMode: true, ...config });
