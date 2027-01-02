---
name: product-idea
description: Start here for any new website, app, API or package, including one-line requests such as "make me a website about X" or "build me an app that does Y, ready to launch". Name a product, app, API or open source tool, with same-name and domain checks; find good apps to learn from when designing or redesigning its screens; and turn a rough product idea into something worth building - does it exist already, is it worth making, scope, brand direction, key screens, prototype. For web, apps, APIs and packages. Use when the user has an idea for a product, asks about similar products, wants a name for a product or open source project, or wants its look or first screens worked out - 我想做一个给某类人用的产品, 做个新 app, 有没有类似的产品, 值不值得做, 帮新产品想几个名字, 看看有没有同名的竞品和域名, 重新设计页面先找参考, I have an app idea, my project needs a proper name. Not for setting up the repository or building (product-build), checking an existing project (product-audit), naming code, or building one feature of a running product.
---

# Product idea

Guide the user from a rough idea to a decision: stop, or build this. It is a conversation that ends in decisions, not a
document exercise. Write no product code here except a prototype that answers a question.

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

## Stages

| # | Stage | Leaves behind | Gate: move on when | Read |
|---|---|---|---|---|
| 1 | Exists already? Then scope | `docs/alternatives.md`, `docs/scope.md` | No existing product makes it pointless, or the user goes on with a stated reason; they agree who it is for, the main job, and what is left out | [discovery.md](references/discovery.md) |
| 2 | Name and brand direction | `docs/brand.md`, name in `product.json` | The user has picked a name that passed screening, and one direction | [naming.md](references/naming.md), [discovery.md](references/discovery.md) |
| 3 | Design | `docs/references.md`, flow, key screens, first `brand/tokens.json` | The main job reads clearly on the key screens | [design.md](references/design.md), [visuals.md](../../shared/visuals.md), [motion.md](../../shared/motion.md) |
| 4 | Prototype | Something the user can use, and what it taught | The riskiest assumption has an answer: go, change or stop | [design.md](references/design.md) |

Then open **product-build**, which starts from these files and not from the chat. If the user asked for the finished
product, open it without being asked, before the first line of product code: hosting, speed, CI and launch are only there.

## How to run it

- **Choose the mode first:** [autonomy.md](../../shared/autonomy.md). A request to build it, even in one rough sentence,
  means run through with assumptions written down; asking whether to build means stop at each gate. Either way, first ask
  what only they know: the last time it went wrong, who opens it and when, and what they like to look at.
- **Join where they are.** A request for only a name or only references gets only that stage. Ask for the one missing fact
  that it depends on; do not restart at stage 1.
- **Look for existing products before planning one,** with the **look-before-build** skill (its own plugin; without it, search the stores,
  GitHub and the web yourself). If a good one already does the job, recommend stopping. If the user
  goes on, list what to borrow from the best and what to avoid.
- **Lead with proposals.** Bring two or three concrete options and a recommendation, not a questionnaire. Ask only what
  changes the next step, three questions at most. The need is the exception to leading with a proposal: ask about it first.
- **Name it early.** Once the scope is agreed, propose naming without being asked, and screen every candidate with
  `scripts/check_name.py` before showing it.
- **Write decisions down as they are made,** in the file the table names.
- **Do the usual checks unasked:** [defaults.md](../../shared/defaults.md).
- **At each gate,** summarise what was decided, what is still a guess and what comes next, then wait for the user unless
  running through. They can skip a stage; record it as skipped with the risk.
- **Fit the effort to the product.** A weekend tool can pass all four stages in one short conversation. An API or
  package replaces screens with example calls or commands.
- **One owner per fact, from the start.** The name goes in `product.json` and values in `brand/tokens.json`; everything
  else refers to them ([ssot.md](../../shared/ssot.md)).

Choose the surfaces and first platform provisionally in stage 1 from [surfaces.md](../../shared/surfaces.md), which
also lists the kinds of project this does not fit.
