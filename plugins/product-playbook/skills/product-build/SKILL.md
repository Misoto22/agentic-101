---
name: product-build
description: Set up and build a whole product and take it live - architecture, monorepo, shared contract, hosting, source-of-truth checks, performance instrumentation, parallel sessions that each own a part, then store, SEO and launch checklists. For web, iOS and other Apple platforms, Android, backend services and packages. Use when the user opens a repository for a new product, wants the stack or structure of a whole product decided, wants the work split across parallel sessions, is taking a product public, or wants a live product found: SEO, citations in AI answers (AEO, GEO), app store search, App Store featuring, few users after launch - 新开一个项目, 搭 monorepo, 定架构, 并行开发, 准备上线, 上架, 上架后没用户, App Store 推荐提名, 让 AI 引用我的网站, set up a new product repo, split this across sessions, launch it. Not for a new idea with no scope or design yet, even if the user says build it (product-idea first), or a name (product-idea), a read-only check of what is wrong or missing (product-audit), one feature or bug, or a dependency upgrade.
---

# Product build

Conduct the build: you own the plan, the contract and the joins; other sessions or subagents write the parts.

## Hard rule: single source of truth

Every fact has exactly one owner file; everything else is generated from it, imports it, or is checked against it.
This covers icons, brand assets, typefaces and sizes, colours, radius, spacing, motion, text, product facts, API
shapes, business rules, prices and permissions. The full owner table is in [ssot.md](../../shared/ssot.md).

- Find the owner before writing a value. No owner: add one first.
- Change the owner and regenerate; never edit a copy.
- Put this rule in every worker's brief, and enforce it in CI from the first build wave.
- Refuse a join that adds a second copy of an owned value.

Standing requests are in [defaults.md](../../shared/defaults.md): precedents before design, current
documentation, cost, timing, screenshots, progress. Do them unasked, and put the ones that apply in each brief.

## A new product starts with product-idea

If there is no `docs/scope.md` and the product is new, open **product-idea** now and follow its stages 1 to 3 before
choosing a stack or writing code, also when the user said "build" or "ready to launch". Look for existing products, choose the
form and the look, and draw the key screens first. It starts with one short round of questions about the need
([autonomy.md](../../shared/autonomy.md)); the rest of a run-through takes minutes, not a conversation, and it decides more
of the result than any later step.

## What decides the quality

These hold even when nothing else is read. Each names the file with the method; open it when you reach that step.

1. **Show it.** Reach for icons, a real map, charts, generated pictures, photographs and 3D models before text and cards. Try the
   content's own form first: places are a map, a day is a timeline, things known by sight are pictures ([motion.md](../../shared/motion.md)).
2. **Its own look, freely chosen.** No house style: photographic, drawn, 3D or nearly plain, whatever suits this subject, and the platform's
   own materials (Liquid Glass on iOS). It should fit no other product, and its pictures should not look generated ([visuals.md](../../shared/visuals.md)).
3. **It does the job, not just shows it.** Name the best help a friend who knows could give (listen and name it, pick for me, warn me)
   and build that, with a by-hand way beside it.
4. **It is clear before it is clever.** The headline alone tells a stranger what they get ("Share the chores fairly"); wit, a
   pun or a question goes in the smaller line. Cover the picture and read only the headline: if it could belong to
   another kind of product, rewrite it. Then the first screen offers one obvious thing to do ("press the red key"), and doing
   it gives a real result within ten seconds: the answer for now, a first tune, a first match. Words this product exists
   to teach or explain do not appear there unexplained. Few words, and what changes moves.
5. **It can be found and trusted.** One page per question people search for, with the answer in its first two sentences, and
   sources, dates and limits shown ([growth.md](../../shared/growth.md)).
6. **It was looked at.** Three rounds of screenshots in light, dark, desktop and phone: write the five weakest things, fix
   them, look again. Then the scripts: `check_site.py`, or the platform's own tests.
7. **One owner per fact** ([ssot.md](../../shared/ssot.md)), so all of this stays true after the next change.
8. **Finished means the script says so.** `python3 ../../shared/scripts/check_ready.py <project>` (path from this skill's
   folder) looks for what a good-looking product usually lacks: a screened name, researched search phrases, a crawler policy, measured
   speed with a budget, hosting as code, CI. Run it once early, to see the list, and again before the final reply. Each is
   an hour's work for a person and a few minutes here; fill it with real work, never with a file that only satisfies it.

## Before starting

Run **product-setup**'s check for the parts this product needs; never assume a tool or login. Read `docs/scope.md`,
`docs/brand.md` and `brand/tokens.json`.

## Stages

| # | Stage | Leaves behind | Gate: move on when | Read |
|---|---|---|---|---|
| 5 | Architecture | Contract, `docs/ssot.md`, `docs/launch.md`, first decisions | Every shared interface is written and the user approves the build plan | [architecture.md](references/architecture.md), [surfaces.md](../../shared/surfaces.md) |
| 6 | Build | Working product, on this computer first; on its real domain or test track once the user agrees | Each surface does the main job from start to finish | [workstreams.md](references/workstreams.md) |
| 7 | Launch | Public product | The checklists pass and the user approves going public | surface files |

At each gate, say what was decided and what comes next. Wait for the user, unless they gave a full brief or told you to run
through: [autonomy.md](../../shared/autonomy.md) says what may continue and what always waits. If the build disproves the scope,
change the scope first. If the user's settings name `precedents`, copy each part from the project it points to.

## Waves

One product is one monorepo by default. Show the user the workstreams and what runs at once, and get one go-ahead before
starting any session.

| Wave | Runs in parallel | Ends when |
|---|---|---|
| 1 | brand, infra, backend, core, package, web shell | Tokens, icon and artwork masters exist, the source-of-truth checks run in CI, every API route and app launch is timed, any site runs, and is live on the real domain if the user agreed to deploy, the API, core or package passes its tests |
| 2 | web content, the first app platform, then the others | Each surface does the one main job from start to finish |
| 3 | growth, stores, final checks | The surface checklists pass; stores and registries are ready to submit |

One surface or one worker: do the waves in order yourself, with one short plan file; skip the briefs and hand-overs.
Run three or four workers at once at most. Beyond that, reviewing the joins becomes the slow part. Give each worker
`docs/ssot.md`, `../../shared/defaults.md` and its own checklist, not this whole skill.

## Steps only the user can do

Collect these early and ask for them in one batch, because they block several workstreams:

- Buy the domain; accept developer and store agreements.
- Create accounts (social, Google, Apple, Play) and keep their passwords and codes.
- Create the App Store Connect app record, and download each `.p8` key (Apple allows one download).
- Approve spending, a merge, a public post, and each store submission.

Keep other work moving while one of these waits.

## Launch

1. Before deploying, run the site check on the local production build (`http://localhost:<port>`; first check that the
   port answers with this product). After, run `python3 ../../shared/scripts/check_site.py https://<domain>` (the path is relative to
   this skill's folder), with `--ios` for any Apple app and `--android` for any Android app.
2. Do the main job three times as a stranger, quickly, accepting every default. A default that gives a wrong result (the wrong
   person, date or place) is a bug, in a demo as well. Then look for text that waits for later ("coming soon", "will appear
   here"): remove it or make the page true without it.
3. Read the product against itself. List each promise and warning ("not for anything that holds a person"), then search every text and
   picture for one that breaks it (a hammock with someone in it). Any step
   with something harmful (alcohol, a blade, heat, a medicine) names the risk beside that step, for children and pets as well.
   Advice on safety, health, law or official limits links to the authority at that spot, in small dialogs too.
   Advice put together by rules contradicts itself: print every combination, and read or test them for two answers that clash.
   Check the promise's width too ("anything you wear" includes a helmet), and the reader for whom it has already gone wrong.
   Look up each "everyone knows" claim: old myths (the tongue map) are repeated everywhere and one costs the reader's trust.
   Then take the item type's fields (other names, common mistakes, how long until it works, source): every
   item has each of them, or says there is none; a test reads the data and fails on a gap. A sentence or number used twice has one owner.
4. Run `check_ready.py` until it passes; a real exception goes into `docs/launch.md` as `skip <key>: <reason>`. Then go through that file. Mark each item done with its evidence, or not needed with a reason.
5. For a public site, do the [Consoles](../../shared/growth.md#consoles) list now, not "later": add the site to Google and Bing, submit
   the sitemap, and read back that each says it was accepted. The user signs in and agrees; you do the rest. Write
   the account, the date and the result in `docs/launch.md`.
6. Report what is live, what waits for the user, and what was skipped.
7. Agree when the first **product-audit** happens. Two weeks after launch is a good default.
