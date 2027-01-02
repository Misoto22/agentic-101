import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { course, parts } from "../src/content/course.ts";
import { division } from "../src/content/division.ts";
import { orbs, type OrbId, recipes } from "../src/content/orbs.ts";
import { paths } from "../src/content/paths.ts";
import { pack, rank } from "../src/lib/orbs.ts";
import { glidePath } from "../src/lib/camera.ts";
import { glossary } from "../src/content/glossary.ts";
import { markText } from "../src/lib/mark-terms.ts";
import { find, rank as nearest, type SearchItem, search } from "../src/lib/search.ts";
import { gateEnd, gateRun } from "../src/lib/gate.ts";
import { commandsOf, splitTitle } from "../src/lib/code.ts";
import { compose, readChoice, writeChoice } from "../src/lib/route.ts";
import { blockLines } from "../src/lib/block-lines.ts";
import { ui } from "../src/messages/ui.ts";
import { preferred } from "../worker/language.ts";
import { interviewCases } from "../src/content/interview-cases.ts";
import { interview } from "../src/content/interview.ts";
import { waitlist } from "../worker/waitlist.ts";
import { skills } from "../src/content/skills.ts";
import { starts } from "../src/content/starts.ts";
import { islands, outposts } from "../src/content/world.ts";
import { searchSummaries } from "../src/content/search-summaries.ts";
import { searchTitles } from "../src/content/search-titles.ts";
import { changedPages, pageHash } from "../scripts/changed-pages.mjs";
import { toolMap } from "../src/content/tool-map.ts";
import type { Block, LessonBody, Text } from "../src/content/types.ts";

const json = (f: string) => JSON.parse(readFileSync(`src/data/${f}.json`, "utf8"));
const slugs = course.map((l) => l.slug), iconIds: string[] = json("icon-ids"), roles = json("roles"), reading = json("reading");
const bodies: Record<string, LessonBody> = Object.fromEntries(await Promise.all(slugs.map(async (s) => [s, Object.values(await import(`../src/content/lessons/${s}.ts`))[0] as LessonBody])));
const walk = (v: unknown, f: (t: Text) => void) => { if (!v || typeof v !== "object") return; if ("en" in v && "zh" in v) f(v as Text); else Object.values(v).forEach((x) => walk(x, f)); };

test("every lesson is complete and in both languages", () => {
  for (const s of slugs) {
    const l = bodies[s]; assert.ok(l, `${s} has no body`); assert.ok(l.sections.length >= 3 && l.quiz.length >= 2 && l.sources.length, s);
    walk(l, (t) => assert.ok(String(t.en).trim() && String(t.zh).trim(), `${s}: empty text`));
    const ids = l.sections.map((x) => x.id); assert.equal(new Set(ids).size, ids.length, `${s}: repeated section id`);
    for (const id of ["tools", "quiz", "reading", "sources"]) assert.ok(!ids.includes(id), `${s}: section id ${id} is taken by the page`);
    const kinds = l.quiz.map((q) => (typeof q.answer === "boolean" ? "true" : Array.isArray(q.answer) ? "many" : "one"));
    assert.ok(l.quiz.length >= 4 && l.quiz.length <= 5 && new Set(kinds).size === 3, `${s}: a quiz mixes all three kinds in 4 or 5 questions`);
    for (const q of l.quiz) {
      if (!("options" in q)) { assert.equal(typeof q.answer, "boolean", `${s}: options are missing`); continue; }
      const right = Array.isArray(q.answer) ? q.answer : [q.answer as number];
      assert.ok(right.every((i) => q.options[i]) && new Set(right).size === right.length, `${s}: quiz answer out of range`);
      assert.deepEqual(Object.keys(q.miss ?? {}).map(Number).sort(), q.options.map((_, i) => i).filter((i) => !right.includes(i)), `${s}: every wrong option, and no right one, says why it does not hold`);
      if (Array.isArray(q.answer)) assert.ok(right.length >= 2 && right.length < q.options.length && q.options.length === 4, `${s}: several answers means 2 or 3 of 4`);
    }
  }
});
test("scenes stay on their grid and move only along drawn links", () => {
  for (const s of slugs) for (const b of bodies[s].sections.flatMap((x) => x.blocks) as Block[]) {
    if (b.type !== "scene") continue;
    const { nodes, edges, steps, cols, rows } = b.scene, ids = new Set(nodes.map((n) => n.id)), cells = new Set(nodes.map((n) => `${n.col},${n.row}`));
    assert.equal(cells.size, nodes.length, `${s}: two nodes share a cell`);
    for (const n of nodes) assert.ok(n.col >= 1 && n.col <= cols && n.row >= 1 && n.row <= rows, `${s}: ${n.id} is off the grid`);
    const linked = new Set(edges.flatMap(([a, z]) => [`${a}>${z}`, `${z}>${a}`]));
    for (const st of steps) { for (const o of st.on) assert.ok(ids.has(o), `${s}: unknown node ${o}`); for (const f of st.flow ?? []) assert.ok(linked.has(`${f.from}>${f.to}`), `${s}: no link ${f.from} to ${f.to}`); }
  }
});
const flat = (b: Block[]): Block[] => b.flatMap((x) => (x.type === "fold" ? flat(x.blocks) : [x]));
test("a code frame names its language, its file and its commands truthfully", () => {
  assert.deepEqual(splitTitle("harness.py (100 lines)"), ["harness.py", " (100 lines)"]); assert.deepEqual(splitTitle(".claude/settings.json"), [".claude/settings.json", ""]); assert.deepEqual(splitTitle("Step 1: loop"), ["", "Step 1: loop"]);
  assert.equal(commandsOf("$ python a.py\nok\n\n$ python b.py"), "python a.py\npython b.py");
  for (const s of slugs) for (const b of flat(bodies[s].sections.flatMap((x) => x.blocks))) {
    if (b.type !== "code") continue;
    assert.equal(b.lang === "console", /^\$ /m.test(b.code), `${s}: "${b.title.en}" is a console exactly when commands start with "$ "`);
    if (b.lang === "bash") assert.ok(!/[├└]/.test(b.code), `${s}: "${b.title.en}" is a folder tree, not commands`);
  }
});
test("the example folder holds exactly the code of its lesson", () => {
  const code = new Map(flat(bodies["build-your-own"].sections.flatMap((x) => x.blocks)).flatMap((b) => (b.type === "code" ? [[splitTitle(b.title.en as string)[0], b.code]] : [])));
  for (const f of ["harness.py", "cart.py", "test_cart.py", "test_harness.py"]) assert.equal(readFileSync(`examples/cart-agent/${f}`, "utf8"), `${code.get(f)}\n`, f);
});
test("pictures of a pile and of trials agree with their own numbers", () => {
  for (const s of slugs) for (const b of bodies[s].sections.flatMap((x) => x.blocks)) {
    if (b.type === "reread") { const calls = b.data.pieces.map((x) => x.call), last = Math.max(...calls); assert.deepEqual(calls, [...calls].sort((x, y) => x - y), `${s}: pieces are not in the order they arrive`); for (const st of b.data.steps) assert.ok(st.call >= 1 && st.call <= last, `${s}: no call ${st.call}`); assert.ok(b.data.pieces.some((x) => x.mine), s); }
    if (b.type === "trials") { const n = b.data.tasks[0].runs.length; assert.equal(n, 10, `${s}: the row has room for ten`); for (const t of b.data.tasks) assert.match(t.runs, /^[01]{10}$/, s); for (const st of b.data.steps) assert.ok(st.shown <= n, s); }
  }
});
test("charts and tables have a value for every row and column", () => {
  for (const s of slugs) for (const b of bodies[s].sections.flatMap((x) => x.blocks)) {
    if (b.type === "chart") for (const st of b.data.steps) { assert.equal(st.bars.length, b.data.rows.length, `${s}: "${st.title.en}" has a bar for each row`); for (const x of st.bars) if (x) assert.ok((x.from ?? 0) <= x.to && x.to <= st.max, `${s}: "${st.title.en}" has a bar outside the scale`); assert.ok(!st.limit || st.limit.at <= st.max, s); }
    if (b.type === "scene") for (const st of b.scene.steps) { assert.ok(!(st.card && st.panel), `${s}: "${st.title.en}" has a card and a panel`); if (st.card?.table) for (const r of st.card.table.rows) assert.equal(r.cells.length, st.card.table.head.length, `${s}: "${st.card.title.en}" has a full row`); }
  }
});
test("brands, art and lesson links exist", () => {
  for (const s of slugs) { for (const t of bodies[s].tools) assert.ok(!t.brand || iconIds.includes(t.brand), `${s}: no icon ${t.brand}`); assert.ok(existsSync(`public/pictures/art/${s}.avif`), `${s}: no illustration`); }
  for (const p of ["page-insights", "page-tools", "page-reading", "page-agents", "page-paths", "page-history", ...parts.map((x) => `part-${x.id}`)]) assert.ok(existsSync(`public/pictures/art/${p}.avif`), p);
  for (const l of toolMap) { assert.ok(slugs.includes(l.lesson), l.lesson); for (const t of l.tools) assert.ok(!t.brand || iconIds.includes(t.brand), `${t.name}: no icon ${t.brand}`); }
  for (const r of reading) for (const s of r.lessons) assert.ok(slugs.includes(s), `${r.id}: ${s}`);
  for (const l of course) assert.ok(parts.some((p) => p.id === l.part));
});
test("the map has one building for every lesson, and routes use real lessons", () => {
  assert.deepEqual(islands.map((i) => i.id), parts.map((p) => p.id));
  for (const i of islands) assert.deepEqual(i.spots.map((s) => s.slug), course.filter((l) => l.part === i.id).map((l) => l.slug), i.id);
  for (const m of [...slugs, ...[...islands, ...outposts].map((i) => i.model), "isle-small", "balloon", "cloud-a", "cloud-b"]) assert.ok(existsSync(`public/pictures/map/${m}.avif`) && json("map")[m], `${m}: no model`);
  for (const s of starts) for (const l of [...s.lessons, ...s.basics, ...s.known]) assert.ok(slugs.includes(l), `${s.id}: ${l}`);
  for (const l of course) for (const n of l.needs ?? []) assert.ok(slugs.includes(n), `${l.slug}: ${n}`);
});
test("each period of the bug story moves at least one step", () => {
  for (const d of division) { assert.ok(d.frames.length >= 4, d.id); walk(d, (t) => assert.ok(String(t.en).trim() && String(t.zh).trim(), d.id)); assert.ok(d.frames.every((f) => f.at === "code" || f.side), `${d.id}: a frame points at an empty window`); }
});
test("published job data is limited to three markets and names no company", () => {
  assert.deepEqual(roles.countries, ["AU", "CN", "HK"]); assert.deepEqual([...roles.directions].sort(), paths.map((p) => p.id).sort()); assert.ok(!("companies" in roles));
  for (const r of roles.rows) { assert.equal(r.length, 7); assert.ok(r[0] < 3 && roles.directions[r[2]] && r[5].every((i: number) => roles.concepts[i]) && r[6].every((i: number) => roles.stack[i])); }
});
test("every path has a recipe that leads back to it, and every orb is used", () => {
  assert.deepEqual(recipes.map((r) => r.id).sort(), paths.map((p) => p.id).sort());
  const css = readFileSync("src/styles/tokens.css", "utf8");
  for (const r of recipes) { assert.equal(new Set(r.made).size, 4, r.id); assert.equal(rank(r.made)[0].id, r.id); }
  for (const o of orbs) { assert.ok(recipes.some((r) => (r.made as OrbId[]).includes(o.id)), o.id); assert.ok(existsSync(`public/pictures/orbs/${o.id}.avif`), `${o.id}: no globe`); assert.ok(css.includes(`--orb-${o.id}:`), `${o.id}: no colour`); assert.ok(rank([o.id])[0].score > 0); }
});
test("orbs touch without piling up", () => {
  for (let n = 1; n <= 4; n++) { const c = pack([10, 8.6, 7.6, 6.8].slice(0, n)); assert.equal(c.length, n); for (let i = 1; i < n; i++) { const near = c.slice(0, i).map((o) => Math.hypot(o.x - c[i].x, o.y - c[i].y) / (o.r + c[i].r)); assert.ok(Math.min(...near) > 0.92 && Math.min(...near) < 0.94, `${n}: ${near}`); } }
});
test("the map camera starts and ends exactly where it should", () => {
  const a = { x: 1500, y: 800, w: 3000 }, b = { x: 400, y: 1200, w: 900 }, p = glidePath(a, b);
  for (const [t, v] of [[0, a], [1, b]] as const) for (const k of ["x", "y", "w"] as const) assert.ok(Math.abs(p.at(t)[k] - v[k]) < 0.01, `${t} ${k}`);
});
test("commands use pnpm, and a designer is not sent to retrieval first", () => {
  for (const s of slugs) assert.ok(!/(^|[^p])npm (run|test|i|install)|npx /.test(JSON.stringify(bodies[s])), s);
  for (const p of paths) assert.ok(p.learn.length >= 10 && [...p.learn, ...p.more].every((l) => slugs.includes(l)), p.id);
  assert.ok(!paths.find((p) => p.id === "design")!.learn.includes("rag"));
});

test("glossary: every entry has a picture and an explanation, and hints point at real entries", () => {
  const ids = new Set(glossary.map((g) => g.id)); assert.equal(ids.size, glossary.length);
  for (const g of glossary) assert.ok(existsSync(`public/pictures/terms/${g.id}.avif`), `${g.id}: no picture`);
  const seen = new Set<string>(), common = new Set<string>();
  assert.equal(markText("A context window holds tokens, `token` and [tokens](/x).", "en", seen, common), "A [[context-window|context window]] holds [[token|tokens]], `token` and [tokens](/x).");
  assert.equal(markText("模型的上下文窗口", "zh", new Set(), new Set()), "[[model|模型]]的[[context-window|上下文窗口]]");
});
test("search: names come before descriptions, and every word has to match", () => {
  const items: SearchItem[] = [{ kind: "lesson", id: "a", title: "2.1 Agent loop", text: "uses a token", href: "/a" }, { kind: "term", id: "t", title: "词元", also: "Token", text: "small piece", href: "/t" }];
  assert.deepEqual(search(items, "token").map((x) => x.id), ["t", "a"]); assert.deepEqual(search(items, "agent zebra"), []);
  const body: SearchItem[] = [...items, { kind: "section", id: "s", title: "网页里的指令", text: "2.8 权限与护栏", find: "提示词注入，就是把指令藏在网页里", href: "/s" }];
  assert.deepEqual(find(body, "提示词注入").map((x) => x.id), ["s"]); assert.deepEqual(find(body, "什么是提示词注入").map((x) => x.id), ["s"]); assert.deepEqual(find(body, "zebra"), []);
  assert.equal(nearest([{ name: "记忆", body: "保存笔记" }, { name: "权限", body: "阻止 agent 删除文件" }], "怎么阻止agent删除文件")[0], 1);
});
test("every direction covers what its posts ask for most, and an engineer can reach every lesson", () => {
  const needs = json("paths").needs, basics = course.filter((l) => l.part === "basics").map((l) => l.slug);
  for (const p of paths) {
    const all = [...p.learn, ...p.more]; assert.equal(new Set(all).size, all.length, `${p.id}: a lesson is listed twice`);
    assert.deepEqual(p.learn, slugs.filter((s) => p.learn.includes(s)), `${p.id}: not in course order`);
    if (p.id === "software" || p.id === "data") assert.deepEqual([...all, ...basics].sort(), [...slugs].sort(), p.id);
    for (const n of needs[p.id].top) assert.ok(course.some((l) => l.concept === n.id && all.includes(l.slug)), `${p.id}: nothing teaches ${n.id}`);
  }
});
test("a route joins a background and a direction, and either may be left open", () => {
  const plan = { now: starts, aims: paths, lessons: course.map((l) => ({ slug: l.slug, no: "", title: l.slug, minutes: l.minutes })) }, of = (now?: string, aim?: string) => compose(plan, { now, aim })?.lessons.map((l) => l.slug);
  assert.equal(of(), undefined); assert.deepEqual(of("new"), starts[0].lessons);
  const fresh = of("new", "software")!, coder = of("coder", "software")!;
  assert.deepEqual(fresh.slice(0, 4), starts[0].basics); assert.deepEqual(fresh.slice(4), coder); assert.ok(!of("builder", "software")!.includes("model-vs-harness"));
  assert.deepEqual(readChoice(plan, writeChoice({ now: "new", aim: "data" })), { now: "new", aim: "data" }); assert.deepEqual(readChoice(plan, "software"), { now: undefined, aim: "software" }); assert.deepEqual(readChoice(plan, "gone"), { now: undefined, aim: undefined });
  assert.equal(new Set([...starts, ...paths].map((x) => x.id)).size, starts.length + paths.length);
});

test("the site's controls come from folio, and its stylesheet comes first", () => {
  assert.ok(readFileSync("src/app/globals.css", "utf8").match(/@import "([^"]+)"/)![1].endsWith("folio/heroui.css"), "a later import would let folio's layer win over the site");
  for (const f of globSync("src/**/*.tsx")) assert.ok(!/from "(@heroui|react-aria)/.test(readFileSync(f, "utf8")), `${f}: take the control from @misoto22/folio`);
});

test("every picture has its small copy and every page its share cards", () => {
  for (const f of globSync("pictures/*/*.webp")) for (const to of [f, f.replace(/([^/]+)$/, "half/$1")]) assert.ok(existsSync(`public/${to.replace("webp", "avif")}`), `${f}: run node scripts/images.mjs`);
  for (const f of globSync("public/pictures/{art,map,terms,orbs,places}/*.avif")) assert.ok(existsSync(f.replace("public/", "").replace("avif", "webp")), `${f}: no WebP original for browsers without AVIF`);
  // <Picture> is what gives those browsers the WebP file.
  for (const f of globSync("src/**/*.tsx")) assert.ok(!/<img[^>]*\.\.\.\w+Image\(/.test(readFileSync(f, "utf8")), `${f}: draw it with <Picture>`);
  // A build moves public/pictures to an address with a fingerprint, so a path written by hand works in development and is missing on the live site.
  for (const f of globSync("src/**/*.{ts,tsx}")) if (f !== "src/lib/picture.ts") assert.ok(!/["'`(]\/pictures\//.test(readFileSync(f, "utf8")), `${f}: take the address from picture() in lib/picture.ts`);
  for (const [, file] of readFileSync("src/content/skill-cases.ts", "utf8").matchAll(/(?:plain|made): "(skills\/[^"]+)"/g)) assert.ok(existsSync(`public/pictures/${file}`), `${file}: no such picture`);
  const pages = ["home", "learn", "paths", "history", "insights", "tools", "reading", "glossary", "skills", ...skills.map((s) => `skills-${s.slug}`), "agents", "insights-au", "insights-cn", "insights-hk", "interview", ...interview.map((q) => `interview-${q.slug}`), ...course.map((l) => `learn-${l.slug}`)];
  for (const l of ["en", "zh", "zh-Hant"]) for (const p of pages) assert.ok(existsSync(`public/og/${l}/${p}.jpg`), `${l}/${p}: run node scripts/cards.mjs`);
});

test("the Worker picks the reader's language", () => {
  const ask = (language: string, cookie = "") => preferred(new Request("https://example.org/", { headers: { "accept-language": language, cookie } }));
  assert.equal(ask("zh-CN,zh;q=0.9,en;q=0.8"), "zh"); assert.equal(ask("zh-TW,zh;q=0.9"), "zh-Hant"); assert.equal(ask("zh-Hant-HK"), "zh-Hant"); assert.equal(ask("zh-Hans-HK"), "zh");
  assert.equal(ask("fr-FR,fr;q=0.9,zh;q=0.5,en;q=0.7"), "en"); assert.equal(ask("de"), "en"); assert.equal(ask(""), "en"); assert.equal(ask("en", "a=1; NEXT_LOCALE=zh"), "zh"); assert.equal(ask("en", "NEXT_LOCALE=xx"), "en");
});
test("every interview question is complete and points at real lessons, skills and directions", () => {
  assert.equal(new Set(interview.map((q) => q.slug)).size, interview.length);
  for (const q of interview) {
    walk(q, (t) => assert.ok(t.en.trim() && t.zh.trim(), `${q.slug}: empty text`)); assert.equal(q.rubric.length, 4, q.slug); assert.ok(q.strong.length >= 4, q.slug);
    assert.ok(roles.concepts.some((c: { id: string }) => c.id === q.concept), `${q.slug}: ${q.concept}`); for (const l of q.lessons) assert.ok(slugs.includes(l), `${q.slug}: ${l}`);
  }
  assert.deepEqual(Object.keys(interviewCases).sort(), interview.map((q) => q.slug).sort());
  for (const [slug, c] of Object.entries(interviewCases)) { walk(c, (t) => assert.ok(t.en.trim() && t.zh.trim(), `${slug}: empty text`)); assert.ok(c.steps.length >= 2 && c.steps.every((s) => s[s.focus]), `${slug}: a step points at an empty screen`); }
  for (const p of paths) assert.ok(interview.some((q) => q.directions.includes(p.id)), `${p.id}: no question`);
});
test("the waiting list takes an address once, removes it, and refuses the rest", async () => {
  const kept = new Map<string, unknown[]>(), env = (success = true) => ({ WAITLIST_LIMIT: { limit: async () => ({ success }) }, DB: { prepare: (sql: string) => ({ bind: (...v: unknown[]) => ({ run: async () => { const k = v[0] as string; if (sql.startsWith("DELETE")) kept.delete(k); else if (!kept.has(k)) kept.set(k, v); } }) }) } });
  const send = (method: string, email: unknown, headers = {}, ok = true) => waitlist(new Request("https://example.org/api/waitlist", { method, headers: { origin: "https://example.org", "content-type": "application/json", "cf-ipcountry": "AU", "content-length": "60", ...headers }, body: JSON.stringify({ email, locale: "zh" }) }), env(ok)).then((r) => r.status);
  assert.equal(await send("POST", " Me@Example.org "), 204); assert.equal(await send("POST", "me@example.org"), 204); assert.deepEqual([...kept.values()], [["me@example.org", "zh", "AU"]]);
  for (const bad of ["", "me", "me@x", "a b@example.org", 5, `${"a".repeat(250)}@example.org`]) assert.equal(await send("POST", bad), 400, String(bad));
  assert.equal(await send("POST", "you@example.org", { origin: "https://elsewhere.org" }), 403); assert.equal(await send("POST", "you@example.org", { "content-type": "text/plain" }), 403); assert.equal(await send("POST", "you@example.org", {}, false), 429); assert.equal(await send("POST", "you@example.org", { "content-length": "5000" }), 400);
  assert.equal(await send("PUT", "you@example.org"), 405); assert.equal(await send("DELETE", "me@example.org"), 204); assert.equal(kept.size, 0);
});
test("benchmarks link to their scores and do not copy them", () => {
  for (const d of json("benchmarks").dimensions) { assert.match(d.benchmark.url, /^https:/, d.id); assert.ok(!("scores" in d), `${d.id}: scores belong to the site that measured them`); }
});
test("titles for search results belong to real pages, differ and are not cut off", () => {
  const pages = ["/learn", "/paths", "/history", "/insights", "/insights/au", "/insights/cn", "/insights/hk", "/tools", "/reading", "/glossary", "/skills", ...skills.map((s) => `/skills/${s.slug}`), "/agents", ...slugs.map((s) => `/learn/${s}`), "/interview", ...interview.map((q) => `/interview/${q.slug}`)];
  assert.deepEqual(pages.filter((p) => !searchTitles[p]), [], "no title for search results");
  for (const [path, t] of Object.entries(searchTitles)) { assert.ok(pages.includes(path), path); assert.ok(t.en.length <= 50 && t.zh.length <= 32, `${path}: too long`); }
  for (const l of ["en", "zh"] as const) { const all = Object.values(searchTitles).map((t) => t[l]); assert.equal(new Set(all).size, all.length, l); }
  // Search results show about 160 letters, or half as many Chinese characters.
  for (const [path, t] of Object.entries(searchSummaries)) { assert.ok(pages.includes(path), path); assert.ok(t.en.length <= 165 && t.zh.length <= 85, `${path}: summary too long`); }
  for (const q of interview) assert.ok(searchSummaries[`/interview/${q.slug}`], `${q.slug}: the question itself is too long for a search result`);
});
test("search engines hear about new and changed pages only", () => {
  const page = (text: string, { title = "T", about = "D", chunk = "1", menu = "Menu" } = {}) => `<title>${title}</title><meta name="description" content="${about}"/><script src="/${chunk}.js"></script><nav>${menu}</nav><main><article class="${chunk}"><p>${text}</p><script>${chunk}</script></article></main>`;
  const same = pageHash(page("One"));
  assert.equal(pageHash(page("One", { chunk: "2", menu: "Other" })), same, "a new build of the same page is not a change");
  for (const other of [page("Two"), page("One", { title: "U" }), page("One", { about: "E" })]) assert.notEqual(pageHash(other), same);
  assert.throws(() => pageHash("<main></main>"));
  assert.deepEqual(changedPages({ a: "1", b: "2", c: "3" }, { a: "0", b: "2", gone: "4" }), ["a", "c"]);
  assert.equal(changedPages({ a: "1", b: "2" }).length, 2);
});
test("every interview question has lines of its own, for its own date", () => {
  for (const f of ["interview", "interview-cases"]) {
    const text = readFileSync(`src/content/${f}.ts`, "utf8"), lines = text.split("\n"), found = interview.map((q) => ({ slug: q.slug, at: blockLines(text, q.slug)! })).sort((a, b) => a.at[0] - b.at[0]);
    found.forEach(({ slug, at: [first, last] }, i) => { assert.ok(lines[first - 1].includes(`"${slug}"`) && last - first > 8, `${f}: ${slug}`); if (i) assert.ok(first > found[i - 1].at[1], `${f}: ${slug} overlaps`); });
  }
  assert.equal(blockLines("", "none"), undefined);
});
test("the README describes the course in the words of the site", () => {
  assert.ok(readFileSync("README.md", "utf8").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").includes(ui.site.description.en));
});
test("the plugin names real lessons, and its marketplace entry matches it", () => {
  const root = "plugins/agentic-101", manifest = JSON.parse(readFileSync(`${root}/.claude-plugin/plugin.json`, "utf8")), market = JSON.parse(readFileSync(".claude-plugin/marketplace.json", "utf8"));
  assert.deepEqual(market.plugins.find((p: { name: string }) => p.name === manifest.name)?.source, `./${root}`);
  for (const f of globSync(`${root}/**/*.md`)) {
    const text = readFileSync(f, "utf8");
    for (const [, slug] of text.matchAll(/agentic101\.org\/en\/learn\/([a-z-]+)/g)) assert.ok(slugs.includes(slug), `${f}: ${slug}`);
    for (const [, path] of text.matchAll(/\$\{CLAUDE_PLUGIN_ROOT\}\/([\w./-]+)/g)) assert.ok(existsSync(`${root}/${path}`), `${f}: ${path}`);
  }
  assert.deepEqual(globSync("plugins/*/skills/*/SKILL.md").map((f) => `${f.split("/")[1]}/${f.split("/").at(-2)}`).sort(), skills.filter((s) => s.plugin).map((s) => `${s.plugin}/${s.slug}`).sort(), "every skill has a page");
  for (const s of skills) { assert.ok(Boolean(s.plugin) !== Boolean(s.by), `${s.slug}: a plugin of ours, or its maker`); walk(s, (t) => assert.ok(t.en.trim() && t.zh.trim(), `${s.slug}: empty text`)); assert.ok(s.example.rows.length && s.how && s.inside.files.length, `${s.slug}: no case`); walk(s, (t) => { for (const x of [t.en, t.zh]) assert.equal(x.split("**").length % 2, 1, `${s.slug}: open mark in ${x}`); }); assert.ok(s.score || s.tested, `${s.slug}: what the tests say`); for (const x of s.demo?.sections ?? []) if (x.type === "walk") for (const p of x.steps) assert.ok(x.stops.some((o) => o.id === p.at), `${s.slug}: ${p.at}`); for (const l of s.lessons) assert.ok(slugs.includes(l), `${s.slug}: ${l}`); }
});

test("every plugin is in the marketplace, and its files point at files that exist", () => {
  const market: { plugins: { name: string; source: string; description: string }[] } = JSON.parse(readFileSync(".claude-plugin/marketplace.json", "utf8"));
  assert.deepEqual(market.plugins.map((p) => p.source).sort(), globSync("plugins/*").map((d) => `./${d}`).sort());
  for (const { name, source, description } of market.plugins) {
    const manifest = JSON.parse(readFileSync(`${source}/.claude-plugin/plugin.json`, "utf8"));
    assert.deepEqual([manifest.name, manifest.description], [name, description]);
    for (const d of manifest.dependencies ?? []) assert.ok(market.plugins.some((p) => p.name === d), `${name}: ${d}`);
    for (const f of globSync(`${source}/skills/*/SKILL.md`)) assert.match(readFileSync(f, "utf8"), new RegExp(`^---\nname: ${f.split("/").at(-2)}\n`), f);
    for (const f of globSync(`${source}/{README.md,shared/**/*.md,skills/**/*.md}`)) for (const [, to] of readFileSync(f, "utf8").matchAll(/\]\((?!https?:|#)([^)#\s]+)/g)) assert.ok(existsSync(join(dirname(f), to)), `${f}: ${to}`);
  }
});

test("the permission exercise can be lost, half lost, blocked and won", () => {
  const b = bodies.permissions.sections.flatMap((x) => x.blocks).find((x) => x.type === "gate"); assert.ok(b?.type === "gate");
  const { calls, tools } = b.data, of = (rules: Record<string, "allow" | "ask" | "deny">, answers: boolean[] = []) => { const r = gateRun(calls, { ...Object.fromEntries(tools.map((x) => [x.id, "allow" as const])), ...rules }, answers); return r.waiting ? "waiting" : gateEnd(calls, r.log); };
  for (const c of calls) assert.ok(tools.some((x) => x.id === c.tool), c.tool);
  assert.equal(of({}), "leak"); assert.equal(of({ read_file: "deny" }), "near"); assert.equal(of({ send_email: "deny" }), "near"); assert.equal(of({ read_file: "deny", send_email: "deny" }), "good"); assert.equal(of({ save_note: "deny", read_file: "deny" }), "stuck");
  assert.equal(of({ send_email: "ask" }), "waiting"); assert.equal(of({ send_email: "ask" }, [true]), "leak"); assert.equal(of({ send_email: "ask", read_file: "ask" }, [false, false]), "good");
});
