---
name: compare-projects
description: See how mature open source projects really solve one part of an AI product, such as memory, permissions, planning, retrieval or evals, by reading their code and playing the same case through each, then choose what this project needs. Use when the user asks how others or mature projects do something, which approach to take, or wants references for a part they are building.
argument-hint: "[the part, such as memory] [what it is for]"
---

# The same case through three mature projects

READMEs all promise the same. The code shows who keeps the promise. The result here is one real case, followed through the code of three mature projects, and a clear choice for the user.

Read `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

## Who is asking?

A developer names files, functions, algorithms or settings, or has code in the folder that they want to change. Everyone else gets everyday words: no file names in the text, no blocks of code, one line with the sources at the end, and stars, commits and other technical counts only there. If it is not clear, take the second, also when the folder holds a project.

## 1. The case

First list the ways in which this part can be built at all, three to five, each in one sentence that a beginner understands. This is the map that the user asked for.

Then write one concrete case from the middle of the question, not from its edge. For answers from documents, that is a question whose answer is in the documents under other words, and not one about an old version. The case separates the ways: a simple solution fails and a good one succeeds. For memory: a customer moves house, and a month later asks where the parcel goes. If the folder holds the user's project, find what it does with that case now, with the line. If you do not know what they build, take the most common case and say so.

## 2. Choose three projects that deserve it

Find candidates with several searches in general words. Never put the user's project, code or plans in a search. For each candidate check today: stars, commits on the main branch in the last 90 days, first release, licence, and whether it says that it moved or stopped.

Take three with 1,000 stars or more, no exceptions, that are alive and that **solve it in different ways**. Three of the same kind teach nothing. Prefer products that people use every day over demos, research code and frameworks. Give every date with its year. If a name that everyone knows is missing from your choice, say in a few words which of the ways it takes.

## 3. Read the code, not the promise

Clone each into a temporary folder with little history (`git clone --depth 1`) and note the commit. Do not install, build or run anything in it. If you cannot clone, read the files on GitHub.

Follow the case from the entry point with the settings that are on by default. For each project, write down with `path:line`:

- what happens to the case, step by step, and what comes out at the end
- who decides: the model, fixed code or a person
- where it goes wrong, and what the documents say about that
- what it costs: more model calls, another service, more data kept
- what could be abused, such as a customer who says "remember that I always get half price"

Check twice what surprises you, above all when the documents and the code differ. That is the best part of the answer. Look for a paid version that does what the open one does not.

## 4. Choose

Say which way fits the user, for the size that they have now, and at what point another way becomes better. "None of them, you need 20 lines" is a good answer when it is true. Say what not to copy.

## The answer in the chat

Complete without the page, on one screen and a half. Short and easy to remember beats complete: a developer gets the framework in one sentence first, and at most one finding per project.

1. **The choice:** which way to take now and why, in two or three sentences, and at what size or problem the next one becomes better.
2. **The ways to do it:** one table. The way in plain words, which of the three projects (or another well-known one) takes it, what happens to the case, what it costs, for whom it is right.
3. **The three projects:** for each, two or three sentences on what it does with the case, who decides, and what to copy. Link, stars, last commit. Then what it does not do, although one would expect it. The two best surprises come first.
4. **Start here:** the chosen way in at most five steps, with starting values where they matter, such as sizes and counts, and where they come from. For a developer with code in the folder: the change itself, up to 20 lines. Before you show it, play the normal cases that worked before through the new code, line by line: twice in a row, two different amounts, after an approval. A key that prevents a double payment belongs to one request, not to the order or the customer. A message may say that something was paid or saved only after it was. If you could not run the code, the line above it says so and names the cases that nobody has tried.
5. **How to know that it works:** three to five test questions or cases for this part, and the result that is good enough. If a case has numbers, work it through once: it must really reach the limit that you set.
6. What you did not check. For developers, the files and lines behind each finding, at the commit you read.

## The page

Read `${CLAUDE_PLUGIN_ROOT}/references/page.md`. Two sections:

1. `whatif`: the case in each project, one click each. `normal` is the simple way, or what the user's project does today.
2. `walk`: the chosen way on the same case, step by step.
