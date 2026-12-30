---
name: compare-projects
description: See how mature open source projects really solve one part of an AI product, such as memory, permissions, planning, retrieval or evals, by reading their code and playing the same case through each, then choose what this project needs. Use when the user asks how others or mature projects do something, which approach to take, or wants references for a part they are building.
argument-hint: "[the part, such as memory] [what it is for]"
---

# The same case through three mature projects

READMEs all promise the same. The code shows who keeps the promise. The result here is one real case, followed through the code of three mature projects, and a clear choice for the user.

Read `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

## 1. The case

Write one concrete case that this part must get right for the user, and in which a simple solution fails. For memory: a customer moves house, and a month later asks where the parcel goes. If the folder holds the user's project, find what it does with that case now, with the line. If you do not know what they build, take the most common case and say so.

## 2. Choose three projects that deserve it

Find candidates with several searches in general words. Never put the user's project, code or plans in a search. For each candidate check today: stars, commits on the main branch in the last 90 days, first release, licence, and whether it says that it moved or stopped.

Take three with 1,000 stars or more that are alive and that **solve it in different ways**. Three of the same kind teach nothing. Prefer products that people use every day over demos and frameworks. If a well-known name is missing from your choice, say why in a few words.

## 3. Read the code, not the promise

Clone each into a temporary folder with little history (`git clone --depth 1`) and note the commit. Do not install, build or run anything in it. If you cannot clone, read the files on GitHub.

Follow the case from the entry point with the settings that are on by default. For each project, write down with `path:line`:

- what happens to the case, step by step, and what comes out at the end
- who decides: the model, fixed code or a person
- where it goes wrong, and what the documents say about that
- what it costs: more model calls, another service, more data kept

Check twice what surprises you, above all when the documents and the code differ. That is the best part of the answer. Look for a paid version that does what the open one does not.

## 4. Choose

Say which way fits the user, for the size that they have now, and at what point another way becomes better. "None of them, you need 20 lines" is a good answer when it is true. Say what not to copy.

## The answer in the chat

Complete without the page, on one screen and a half. The words of the user, no terms without a reason.

1. **The choice:** which way to take and why, in two or three sentences. If their project is here, what it does with the case today.
2. **The same case in each:** one table. Project with link, stars and last commit; what comes out; who decides; what it costs.
3. **What the documents do not tell you:** the two or three findings that change the choice, each with file and line at the commit you read.
4. **For your project:** the smallest version of the chosen way, in at most five steps, or up to 20 lines of code that fit into their files. Then how to test it with the case, and the point at which to change to another way.
5. What you did not check.

## The page

Read `${CLAUDE_PLUGIN_ROOT}/references/page.md`. Two sections:

1. `whatif`: the case in each project, one click each. `normal` is the simple way, or what the user's project does today.
2. `walk`: the chosen way on the same case, step by step.
