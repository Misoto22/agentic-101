import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const config: NextConfig = {
  reactStrictMode: true,
  // Every lesson is also plain Markdown at the same address plus ".md".
  rewrites: async () => [{ source: "/:locale/learn/:slug.md", destination: "/api/lesson/:locale/:slug" }],
};
export default createNextIntlPlugin("./src/i18n/request.ts")(config);
