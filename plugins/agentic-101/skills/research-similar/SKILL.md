---
name: research-similar
description: Before building or improving something, find who already does it well (finished products and mature open source projects), then turn the best idea into a small first version that runs and is tested on the hardest moment. Use when the user asks for similar projects, references, prior art or research, or how to start, before building or changing something.
argument-hint: "[idea, or part to improve]"
---

# See who already does it well, then make the first piece work

The user wants to know: does this exist already, whom can I learn from, and what do I do first. A list and a plan are advice. The result here is a short verdict and a first piece that already runs on the user's machine.

Read `${CLAUDE_PLUGIN_ROOT}/references/page.md` and `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

## 1. Name the hard moment

Write down the one moment where this idea goes wrong for a real person, such as a task that goes to the wrong one of two colleagues with the same name. It is the example for everything that follows. If the current folder holds the user's project, read how it handles that moment now and find each cause in the code: the exact line, and what a person sees because of it. That comes before any research.

If you do not know who it is for, assume the most common case and say so. Do not stop to ask.

## 2. Look in three places

1. **Finished products**, paid ones included. How do the best known ones handle the hard moment? Their help pages say it. These are often the best reference for what the first version should do, even when their code is closed.
2. **Open source projects that do the whole job.**
3. **Open source parts** for the difficult step, and what the services that the user already works with offer ready-made: an API, a connector, a template.

Search with general words and several wordings, in the user's language too, because the tools of that country may differ. Never put the user's project name, code, clients or unpublished plans in a search. A name from memory is only a search word: use it after you have opened its page today.

## 3. Check before you recommend

For each open source project that you might recommend, open its GitHub page or `gh api repos/OWNER/REPO` and look at stars, last commit, releases, licence, and whether the README says that it moved or stopped. For the ones you recommend, open the code or the documents where the hard moment is handled. Do not install or run any of these projects. If a command is refused, do not try it again in another form: use the web page, or write "not checked".

- **Recommend** what has 1,000 stars or more, commits in the last 90 days, a first release at least six months ago, and a sign of real use other than stars.
- A smaller project appears only when nothing mature shows the idea. At most one, called small, for one idea and never to depend on. Projects with a few stars or none are left out without a word.
- If the honest answer is "nothing mature in open source does the whole job", say it at once. That is a useful result.
- Mail helpers, demos and frameworks that only share a keyword with the idea are not similar projects.

Before you write that a project is alive or dead, look at the commits of its main branch, not at the date of the last push. A price or a condition needs the page that says it.

Two or three products and two to four open source projects are enough. Do not spend more than a third of your time here.

## 4. Decide

Choose one: use a finished product, extend an open source project, or build a small version from ready parts. Say what would change your mind.

## 5. Make the hard moment work

Build the smallest thing that gets the hard moment right, using the best idea you found, and prove it.

- **New idea:** a new folder `first-version` with one or two short files that run with what is already installed. The model and outside services are stand-ins that play back scripted replies, with one clearly marked place to connect the real ones. Real data, accounts and messages stay out of it.
- **Existing project:** do not change the user's files. Copy the project to a temporary folder, make the change there, run it, and save it as `first-version/change.patch`, with the tests. Keep it small enough to read in five minutes.
- Write five to eight cases before you run anything: the hard moment, two ordinary ones, and those where the products and projects you read go wrong. Run them against the simple way (what someone would build without this research) and against your version. Keep both results.
- A person approves before anything goes out, and the program enforces it.
- If running is not allowed, say so at the top of the answer and give the command. Never report a result that you did not see.

## The answer in the chat

It fits on one and a half screens. Whoever reads only the first paragraph knows what to do.

1. **The verdict:** is there something mature, and should the user build, extend or buy. Two or three sentences. For an existing project, first the causes in its code, with file and line, because the user will go there.
2. **What already runs:** the hard moment as a short scene, how many cases the simple way and your version pass, the command to try it, and for a patch the command to apply it.
3. **Whom to learn from:** one table of at most six rows, products and open source together. Columns: name with link, what it does at the hard moment, what your version took from it, size or status with date.
4. **Next:** the three steps from here to real use, naming the ready parts, and one line on what to leave out for now.
5. The biggest risk outside the code, such as an account that gets blocked or a law, if there is one, with its source.
6. What you could not check, and one question whose answer would change the plan.

## The page

1. `walk`: the hard moment in the first version, step by step, from the real run.
2. `whatif`: the same moment in each product and project, one click each.
3. `runs`: the cases, the simple way against the first version.
4. `projects`: the open source ones with their stars, and those that a reader would expect here but that you left out, with the reason.
