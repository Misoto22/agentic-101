// Tells search engines that take part in IndexNow (Bing, Yandex, Naver and others) which pages exist or changed.
// The key is public by design: the file public/{key}.txt proves that the sender owns the site.
// usage, after a deployment: node scripts/indexnow.mjs https://agentic101.org
import { readdirSync } from "node:fs";

const site = process.argv[2]; if (!site?.startsWith("https://")) throw new Error("Give the public address of the site.");
const key = readdirSync("public").map((f) => f.match(/^([0-9a-f]{32})\.txt$/)?.[1]).find(Boolean);
const urlList = [...(await (await fetch(`${site}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.some((u) => !u.startsWith(site))) throw new Error(`The sitemap names another address than ${site}.`);
const answer = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }) });
console.log(answer.status, urlList.length, "pages");
