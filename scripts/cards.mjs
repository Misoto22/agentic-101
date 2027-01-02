// Draws the share card of every page in every language: public/og/{locale}/{page}.jpg.
// Titles and texts are read from the running site, so a card always says what its page says.
// usage: pnpm build && pnpm start, then: node scripts/cards.mjs [http://localhost:3000] [only paths containing this]
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";
import { interview } from "../src/content/interview.ts";
import { skills } from "../src/content/skills.ts";

const [base = "http://localhost:3000", only = ""] = process.argv.slice(2), run = promisify(execFile);
const chrome = process.env.CHROME ?? (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "google-chrome");
const art = JSON.parse(readFileSync("src/data/art.json", "utf8")), work = mkdtempSync(join(tmpdir(), "cards-")), file = (p) => pathToFileURL(resolve(p)).href;
const urls = [...(await (await fetch(`${base}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).filter((p) => p.includes(only));

/** A card shows about two thirds of an illustration, from the right. These have their subject on the left. */
const fromLeft = new Set(["delegate-and-verify", "browser-and-computer-use"]);
/** Words that a browser would split between two lines of a title. */
const words = (s) => s.replace(/浏览器|瀏覽器/g, "<span style=\"white-space:nowrap\">$&</span>");
/** The illustration a page opens with, or the course map. An interview question borrows its first lesson's. */
function picture(path) {
  const [, a, b] = path.split("/"), lesson = a === "interview" ? (interview.find((q) => q.slug === b)?.lessons[0] ?? "evals") : a === "skills" ? (skills.find((s) => s.slug === b)?.art ?? "skills") : b, id = lesson && art[lesson] ? lesson : `page-${a}`;
  return art[id] ? { src: `pictures/art/${id}.webp`, ...art[id].left, side: "left", at: fromLeft.has(id) ? "left" : "right" } : { src: "public/og.jpg", color: "#bfdaf4", dark: false };
}
const html = ({ lang, title, text, name, pic }) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&display=block"><style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;position:relative;background:${pic.color};color:${pic.dark ? "#fff" : "#17171c"};font-family:Figtree,${lang === "zh-Hant" ? '"PingFang HK","Noto Sans CJK HK"' : '"PingFang SC","Noto Sans CJK SC"'},sans-serif}
.pic{position:absolute;inset:0 0 0 auto;width:660px;height:630px;object-fit:cover;object-position:${pic.at ?? "right"};-webkit-mask:linear-gradient(90deg,transparent,#000 20%)}
.text{position:absolute;inset:0 auto 0 0;width:568px;padding:64px 0 60px 68px;display:flex;flex-direction:column}
h1{font-weight:700;font-size:${title.length > (lang === "en" ? 26 : 11) ? 54 : 68}px;line-height:1.14;letter-spacing:${lang === "en" ? "-.03em" : "0"};text-wrap:balance;word-break:auto-phrase}
p{margin-top:24px;font-size:27px;line-height:1.5;text-wrap:pretty;word-break:auto-phrase;opacity:.94;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden}
.brand{margin-top:auto;display:flex;align-items:center;gap:16px;font-weight:600;font-size:30px}.brand img{width:54px}
</style><body><img class="pic" src="${file(pic.src)}"><div class="text"><h1>${words(title)}</h1><p>${text}</p><div class="brand"><img src="${file("public/icon.svg")}">${name}</div></div>`;

const card = async (path) => {
  const page = await (await fetch(base + path)).text(), meta = (k) => page.match(new RegExp(`<meta (?:property|name)="${k}" content="([^"]*)"`))?.[1] ?? "";
  const [, locale, ...rest] = path.split("/"), id = rest.join("-") || "home", name = meta("og:site_name"), sub = `/${rest.join("/")}`;
  // The home title carries the site's name, which the card already shows. A lesson's description opens with its question,
  // and a market's ends with a note on the filters, which a card has no use for. The page of all skills says more than fits, so its card stops after two sentences.
  const title = meta("og:title").replace(`${name} · `, "").replace(/ · .*/, ""), all = meta("og:description"), text = sub === "/skills" ? all.match(/^(?:.*?[.。](?=\s|[^.。]|$)){2}/)?.[0] ?? all : rest[0] === "learn" && rest[1] ? all.match(/^.*?[?？]/)?.[0] ?? all : all.replace(/(?<=[.。])[^.。]+[.。]$/, (last) => (rest[0] === "insights" && rest[1] ? "" : last));
  const from = join(work, `${locale}-${id}.html`), shot = from.replace("html", "png"), to = `public/og/${locale}/${id}.jpg`;
  writeFileSync(from, html({ lang: locale, title, text, name, pic: picture(sub) }));
  mkdirSync(`public/og/${locale}`, { recursive: true });
  await run(chrome, ["--headless=new", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1200,630", "--virtual-time-budget=4000", `--user-data-dir=${join(work, `p-${locale}-${id}`)}`, `--screenshot=${shot}`, file(from)]);
  if (!existsSync(shot)) throw new Error(`No picture for ${path}`);
  await sharp(shot).jpeg({ quality: 76, mozjpeg: true }).toFile(to);
};
const queue = [...urls];
await Promise.all(Array.from({ length: 5 }, async () => { for (let p; (p = queue.shift()); ) await card(p); }));
rmSync(work, { recursive: true, force: true });
console.log("public/og/", urls.length, "cards");
