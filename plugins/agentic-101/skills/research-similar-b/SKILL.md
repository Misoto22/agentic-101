---
name: research-similar
description: Before building or improving something, find who already does it well, check that they are mature and alive, and learn from the mistakes they already made. For an existing project it also delivers the best idea as a small tested patch. Use when the user asks for similar projects, references, prior art or research, or what to build first.
argument-hint: "[idea, or part to improve]"
---

# Learn from those who already paid for the mistakes

A list of similar projects is easy to get. What helps is knowing what went wrong for them, what they changed because of it, and what that means for the first version here.

Read `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

## 1. Name the hard moment

Write down the one moment where this goes wrong for a real person, such as a task that goes to the wrong one of two colleagues with the same name. If the folder holds the user's project, find how it handles that moment now, with the exact line. If you do not know who it is for, assume the most common case and say so. Choose a plan that still holds if the platform or country turns out to be another one, or say what changes.

## 2. Find the ones closest to the idea

Search with general words, several wordings, and the user's language too. Never put the user's project name, code, clients or unpublished plans in a search.

- **Finished products**, paid ones included, and what their help pages say about the hard moment.
- **Open source that does this job**, not only frameworks that could. Search GitHub for the job itself before you say that nothing exists.
- **What the services in use already offer:** an API, a connector, a template, and who gets access to it. Access is often the real obstacle, so check it now.

For each open source project, check stars, the last commit on the main branch, releases, licence, and whether it says that it moved or stopped. Recommend what has 1,000 stars or more, recent commits and signs of real use. A smaller one may appear only when it does this exact job and nothing mature does: at most two, labelled "small, read only, do not depend on it". Leave out projects with a handful of stars.

Do not install or run any of them.

## 3. Find their scars

For the two or three best, look in closed issues, release notes, changelogs, reverted changes and public incident reports for the hard moment. You want cases where they shipped the obvious solution, someone got hurt, and they changed it. Write down what they did first, what happened, what they do now, and the link. Open the code or documents to see that it is so today.

One case that surprises, with names and a date, is worth more than ten features. If you find none, say what their documents warn about, and call it that.

## 4a. Only an idea so far: decide, do not build

Write no code and make no page. The answer in the chat is the whole result, on one screen and a half:

1. **The verdict:** use a product, extend a project, or build. Two or three sentences, with the obstacle that could stop it, such as access or a law.
2. **What others learned the hard way:** two or three cases. What they did, what happened, what they do now, and so what the first version here does. With links.
3. **Whom to learn from:** a table of at most five rows. Name with link, what to take from it, status with date.
4. **The first version, shown and not described:** a table with five messages or items like those that will really come in, written by you and labelled as made up: two ordinary, the hard moment, one that a scar above is about, one that must go to a person. For each: what the first version answers or does, word for word, and who confirms it. These five are also the first tests.
5. **What it is made of:** three lines with the ready parts by name, and one line on what to leave out.
6. **When to go on:** one day with real material, and the number that decides.
7. What you could not check, and one question whose answer would change the plan. Offer to build it.

## 4b. An existing project: bring the best idea home

Do not change the user's files. Copy the project to a temporary folder, make the smallest change that gets the hard moment right, and save it in the user's folder as `first-version/change.patch` with its tests. Someone should be able to read it in five minutes. The model plays back scripted replies.

Write five to eight cases before you run anything: the hard moment, two ordinary ones, and one for each scar you found. Run them on the project as it is and with the change, together with the project's own tests. Then read the change as a reviewer, look for the new situation that it gets wrong, and add that as a case. Check that the patch applies to the untouched project. Never report a result that you did not see.

The answer in the chat, complete and on one screen and a half:

1. **The cause** in this project, with file and line, and what a person sees because of it.
2. **What others learned the hard way:** two or three cases with links, and which part of the change comes from each.
3. **The change:** what it does, how many lines, the cases before and after, the commands to try and to apply it.
4. **What it does not cover**, and the next step.
5. The projects used, in one line each, with status and date. What you could not check.

Then read `${CLAUDE_PLUGIN_ROOT}/references/page.md` and make a page with two sections: `walk`, the hard moment before and after the change, and `runs`, the cases.
