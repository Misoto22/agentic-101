/** Public address of the site, without a slash at the end. A copy of the site elsewhere sets its own. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://agentic101.org" : "http://localhost:3000");
/** The address of this page, and of the same page in the other languages. */
export const languageLinks = (path: string, locale: string) => ({ canonical: `/${locale}${path}`, languages: { en: `/en${path}`, "zh-Hans": `/zh${path}`, "zh-Hant": `/zh-Hant${path}`, "x-default": `/en${path}` } });
/** Who makes this site. Shown in the footer. */
export const author = { name: "Henry Chen", links: [{ id: "github", url: "https://github.com/Misoto22" }, { id: "website", url: "https://www.misoto22.com/" }] } as const;
/** The public repository: code, course text and issues. */
export const repoUrl = "https://github.com/Misoto22/agentic-101";
/** A new issue about one page, with its address filled in. */
export const issueUrl = (title: string, body: string) => `${repoUrl}/issues/new?${new URLSearchParams({ title, body })}`;
/** The folder of one of our Claude Code plugins. */
export const pluginUrl = (plugin: string) => `${repoUrl}/tree/main/plugins/${plugin}`;
export const installPlugin = (plugin: string) => `claude plugin marketplace add ${repoUrl.replace("https://github.com/", "")}
claude plugin install ${plugin}@agentic-101`;
/** How to install Claude Code. */
export const claudeCodeUrl = "https://code.claude.com/docs/en/setup";
