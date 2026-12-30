---
name: research-similar
description: Before building or improving something, find who already does it, check that they are mature and alive, and learn from the mistakes they already made. For an existing project it also delivers the best idea as a small tested patch. Use when the user asks for similar projects, references, prior art or research, or what to build first.
argument-hint: "[idea, or part to improve]"
---

# Learn from those who already paid for the mistakes

A list of similar projects is easy to get. What helps is knowing what went wrong for them, what they changed because of it, and what the first version here must therefore do.

Read `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

## 1. Name the hard moment

Write down the one moment where this goes wrong for a real person, such as a task that goes to the wrong one of two colleagues with the same name. If the folder holds the user's project, find how it handles that moment now, with the exact line. If the question mixes two needs, name both and take the likely one first. If you do not know who it is for, assume the most common case and say so.

## 2. Find the ones closest to the idea

Search with general words, several wordings, and the user's language too. Never put the user's project name, code, clients or unpublished plans in a search.

- **The job itself on GitHub.** Search for exactly this job before anything else, for example `gh search repos` or `gh api search/repositories` with three or four wordings.
- **Finished products**, paid ones included, and what their help pages say about the hard moment.
- **What the services in use already offer:** an API, a connector, a template, and who gets access to it. Access is often the real obstacle, so check it now.

For each open source project, check stars, the last commit on the main branch, releases, licence, and whether it says that it moved or stopped. Then sort:

- **To build on or copy from:** 1,000 stars or more, recent commits, signs of real use.
- **To read only:** at most two small ones that do this exact job, when nothing mature does. Say how small they are, and the one idea worth reading in them, after you opened that code. Never call them mature.
- Leave out the rest, and projects that only share a keyword.

Do not install or run any of them.

## 3. Find their scars

For the best of them, and for companies that run this kind of product, look in closed issues, release notes, changelogs, reverted changes and public reports for the hard moment. You want cases where they shipped the obvious solution, someone got hurt, and they changed it. Write down what they did, what happened, what they do now, and the link. Say what is proven and what is only claimed, and by whom. Read to the end of the thread: a later answer or fix may change the story, and a fix may cover only part of it.

One case that surprises, with names, a number and a date, is worth more than ten features. If you find none, say what their documents warn about, and call it that.

## 4a. Only an idea so far: answer first, evidence second

Write no files and make no page. The answer in the chat is the whole result, on one screen and a half. Someone in a hurry reads only the first two parts and can start. What you found out but do not need, leave out.

Do not guess a platform, a country or a kind of customer and then build the plan on it. Where it matters, say in one line what changes.

1. **The verdict:** what already does this, the closest finished product and the closest open source project by name, and whether to use, extend or build. Three sentences, with the obstacle that could stop it, such as access or a law.
2. **The first version:** the path of one message through it, in five numbered steps: what comes in, what the model decides, what fixed code decides, where a person confirms, what goes out. Ready parts by name. Then one line on what to leave out for now.
3. **Whom to learn from:** a table of at most six rows. Always the finished products that do this whole job, then open source. Name with link, the one thing to copy from it, status with date.
4. **What went wrong for others:** the two best cases. For each, what happened in one or two sentences with a link, and the rule in step 2 that comes from it.
5. **Try it on these:** three or four made-up messages in a table, with what the first version answers, word for word. One is ordinary, one is the hard moment, one must go to a person.
6. **When to go on:** one day with real material, and the number that decides.
7. What you could not check, and one question whose answer would change the plan. Offer the next piece by name, such as the table definition or the instructions for the model.

## 4b. An existing project: bring the best idea home

Change it only if it is the user's own and may run here. If not, give the same answer with the change described and no result claimed.

Do not change the user's files. Copy the project to a temporary folder, make the smallest change that gets the hard moment right, and save it in the user's folder as `first-version/change.patch` with its tests. Someone should be able to read it in five minutes. The model plays back scripted replies.

Write five to eight cases before you run anything: the hard moment, two ordinary ones, and one for each scar you found. Run them on the project as it is and with the change, together with the project's own tests. Then read the change as a reviewer. Which new situation does it get wrong? Would the outside service still accept what the program now sends, if something changed in between? Add those as cases and fix them. Check that the patch applies to the untouched project. Never report a result that you did not see.

The answer in the chat, complete and on one screen and a half:

1. **The cause** in this project, with file and line, and what a person sees because of it.
2. **What others learned the hard way:** two or three cases with links, and which part of the change comes from each.
3. **The change:** what it does, how many lines, the cases before and after, the commands to try and to apply it.
4. **What it does not cover**, and the next step. If the question had a second meaning, one line on that.
5. The projects used, in one line each, with status and date. What you could not check.

Then read `${CLAUDE_PLUGIN_ROOT}/references/page.md` and make a page with two sections: `walk`, the hard moment before and after the change, and `runs`, the cases.
