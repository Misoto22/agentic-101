---
name: review-project
description: Explain which AI and agent parts the user's own project contains, where they are in the code, how they work, and which Agentic 101 lesson covers each. Use when the user asks what AI their project really uses, wants a summary of its agent, prompts, tools, memory, retrieval or evals, or wants to connect their project to the course.
argument-hint: "[path]"
---

# Review the AI parts of a project

Read `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` and `${CLAUDE_PLUGIN_ROOT}/references/course-map.md` first. Path to review: $ARGUMENTS (the current folder if empty).

## Look

1. Note the commit (`git log -1 --format='%h %cs'`) and whether there are uncommitted changes. Compare it with `git ls-remote origin HEAD` if the project has a remote you can reach. When the copy is behind, say so at the top of the report, because a part you do not find may already exist in the newer version. Do not pull.
2. Read the README, the dependency files and the architecture or decision documents. Decisions explain gaps that would look like mistakes.
3. Find every place that calls a model. Search for provider SDKs, model ids, HTTP calls to model APIs, and commands such as `claude -p`. This list is the backbone of the review: every AI feature passes through one of these calls.
4. For each call, find what starts it, what goes into the request, what is done with the answer, and what happens when it fails.
5. Go through the course map row by row and give each part a status from the evidence rules. Many projects need only a few parts, and that is fine.
6. Before you write "Not found", search twice with different words.

## Report

Keep it short enough to read in five minutes.

1. **In short.** Two or three sentences: what the AI does for the user of this project, and whether it is single model calls, a fixed workflow or an agent that chooses its own steps. Give the reason for that label.
2. **One request, start to finish.** Pick the most important feature and follow one input in 4 to 7 steps, each with `path:line`.
3. **Parts.** A table: part, how this project does it, evidence, status, lesson. Include only parts that are in use, built and not connected, or described only.
4. **Not found.** One line, with what you searched for. Do not call these problems.
5. **What is done well.** Up to three choices, with the reason they help. Leave this out if there are none.
6. **Not checked.** What you skipped or could not confirm.

Then offer one next step: improving it, or describing it on a resume. Save the report to a file only if the user asks.
