---
name: research-similar
description: Before building or improving something, find who already does it well (finished products and mature open source projects), check with real numbers that they are alive and used, and decide what the first version should be. Use when the user asks for similar projects, references, prior art or research before building or changing something.
argument-hint: "[idea, or part to improve]"
---

# See who already does it well, then decide

The user wants to know three things: does this exist already, whom can I learn from, and what do I do first. Answer them in that order and briefly. Everything else is support.

Read `${CLAUDE_PLUGIN_ROOT}/references/page.md` and `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

## 1. Name the hard moment

Write down the one moment where this idea goes wrong for a real person, such as a task that goes to the wrong one of two colleagues with the same name. It is the example for everything that follows. If the current folder holds the user's project, read how it handles that moment now.

If you do not know who it is for, assume the most common case and say so. Do not stop to ask.

## 2. Look in three places

1. **Finished products**, paid ones included. How do the best known ones handle the hard moment? Their help pages say it. These are often the best reference for what the first version should do, even when their code is closed.
2. **Open source projects that do the whole job.**
3. **Open source parts** for the difficult step, and what the services that the user already works with offer ready-made: an API, a connector, a template.

Search with general words and several wordings, in the user's language too, because the tools of that country may differ. Never put the user's project name, code, clients or unpublished plans in a search. A name from memory is only a search word: use it after you have opened its page today.

## 3. Check before you recommend

For each open source project that you might recommend, open its GitHub page or `gh api repos/OWNER/REPO` and look at stars, last commit, releases, licence, and whether the README says that it moved or stopped. For the ones you recommend, open the code or the documents where the hard moment is handled. Do not install or run anything. If a command is refused, do not try it again in another form: use the web page, or write "not checked".

- **Recommend** what has 1,000 stars or more, commits in the last 90 days, a first release at least six months ago, and a sign of real use other than stars.
- A smaller project appears only when nothing mature shows the idea. At most one, called small, for one idea and never to depend on. Projects with a few stars or none are left out without a word.
- If the honest answer is "nothing mature in open source does the whole job", say it at once. That is a useful result.
- Mail helpers, demos and frameworks that only share a keyword with the idea are not similar projects.

Stop when you have two or three products and two to four open source projects that you would show a colleague.

## 4. Decide

Choose one: use a finished product, extend an open source project, or build a small version from ready parts. Say what would change your mind. The first version does the hard moment right for one kind of user, and leaves out all that can wait. If a person can approve before something goes out, that is usually part of it.

## The answer in the chat

It fits on one and a half screens. Whoever reads only the first paragraph knows what to do.

1. **The verdict:** is there something mature, and should the user build, extend or buy. Two or three sentences.
2. **Whom to learn from:** one table of at most six rows, products and open source together. Columns: name with link, what it does at the hard moment, what to take from it, size or status with date.
3. **The first version:** five lines at most. What goes in, what comes out, where a person checks, which ready parts to use by name.
4. **Not yet:** one line on what to leave out.
5. **How to know that it works:** one test with real material that takes a day, and the number that decides whether to go on.
6. What you could not check, and one question whose answer would change the plan.

No table structures, field lists or long rules here. Offer them, or the build itself, as the next step.

## The page

Two or three sections, no more.

1. `whatif`: the hard moment, handled by each product and project, one click each. The main section.
2. `walk`: the first version on the same moment.
3. `projects`: the open source ones with their stars, and those that a reader would expect here but that you left out, with the reason. Compare each number with its source once more.
