import { readFileSync } from "node:fs";
import type { Locale } from "@/i18n/routing";
import type { Demo } from "@/content/skill-demos";
import { type Localized, localize } from "@/lib/localize";
import { picture } from "@/lib/picture";

const template = readFileSync("plugins/agentic-101/page/index.html", "utf8");
/** Inside our own page the result needs no margins of its own. */
const fit = "<style>html{background:transparent}body{background:transparent;padding:0 clamp(16px,3.5vw,36px) 40px}header{padding:44px 0 0}h1{font-size:clamp(28px,4vw,44px)}section{margin-top:64px}</style>";
/** The five pictures of who acts. */
const cast = JSON.stringify(Object.fromEntries(["person", "model", "code", "tool", "data"].map((x) => [x, picture(`cast/${x}.avif`)])));
/** The page that a skill makes: the template of the plugin with the story in it. The template holds both languages, so Traditional Chinese is converted from the whole file. */
export function skillPage(demo: Localized<Demo>, locale: Locale) {
  const story = JSON.stringify({ lang: locale, ...demo }).replaceAll("<", "\\u003c"), page = localize({ en: template, zh: template }, locale);
  return page.replace("</head>", () => `${fit}</head>`).replace('<script src="story.js"></script>', () => `<script>window.CAST=${cast};window.STORY=${story}</script>`);
}
