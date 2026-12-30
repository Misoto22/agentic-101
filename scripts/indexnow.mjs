// Tells search engines that take part in IndexNow (Bing, Yandex, Naver and others) which pages are new or changed.
// The key is public by design: the file public/{key}.txt proves that the sender owns the site.
// CI runs it after every deployment. usage, after pnpm build:
//   node scripts/indexnow.mjs https://agentic101.org [the sitemap from before the deployment; without it, every page is sent]
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { changedPages } from "./changed-pages.mjs";

const [site, before] = process.argv.slice(2); if (!site?.startsWith("https://")) throw new Error("Give the public address of the site.");
const key = readdirSync("public").map((f) => f.match(/^([0-9a-f]{32})\.txt$/)?.[1]).find(Boolean);
// The built sitemap, not the public one: for a minute after a deployment the site can still answer with the old file.
const urlList = changedPages(readFileSync("out/sitemap.xml", "utf8"), before && existsSync(before) ? readFileSync(before, "utf8") : "");
if (urlList.some((u) => !u.startsWith(`${site}/`))) throw new Error(`The sitemap names another address than ${site}.`);
if (!urlList.length) { console.log("No page changed."); process.exit(); }
const answer = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }) });
console.log(answer.status, urlList.length, "pages");
if (!answer.ok) throw new Error(`IndexNow refused the list: ${await answer.text()}`);
