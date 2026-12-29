/** Public address. Vercel provides the production host at build time. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
export const languageLinks = (path: string) => ({ canonical: undefined, languages: { en: `/en${path}`, "zh-Hans": `/zh${path}`, "zh-Hant": `/zh-Hant${path}` } });
/** Who makes this site. Shown in the footer. */
export const author = { name: "Henry Chen", links: [{ id: "github", url: "https://github.com/Misoto22" }, { id: "website", url: "https://www.misoto22.com/" }] } as const;
