---
name: improve-project
description: Suggest a few ranked improvements to the AI and agent parts of the user's own project, each based on something seen in its code, with a small first step and a way to measure it. Use when the user asks how to make their agent, prompts, tools, retrieval, memory, evals, cost or reliability better.
argument-hint: "[goal or path]"
---

# Improve the AI parts of a project

Read `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` and `${CLAUDE_PLUGIN_ROOT}/references/course-map.md` first. What the user asked for: $ARGUMENTS

If this conversation has no review of the project yet, do the "Look" part of `${CLAUDE_PLUGIN_ROOT}/skills/review-project/SKILL.md` first, and do not print that report.

## Find candidates

Look for what can go wrong today, at each model call:

- An answer is used without a check, or a failed call looks the same as an empty result.
- The model can take an action that is hard to undo, and nothing outside the prompt stops it.
- Text from strangers (web pages, mail, documents) reaches a model that also has tools or private data.
- A prompt or model can change and nobody would notice a worse result.
- A loop has no limit on steps, time or money.
- The same long text is sent again and again, or a large model does an easy step.
- When a result is wrong, nobody can see what the model received.

Then test each candidate:

1. Search for the code that already handles it. It may be one layer up.
2. Search the decision records, issues and comments. If the authors chose this on purpose, say so and quote where. Suggest a change only if you can say what is different now.
3. Describe one concrete input that fails today. If you cannot, drop the candidate or list it as a question.

A part that is missing is not a reason to add it. Do not suggest an agent, memory, retrieval, subagents or fine-tuning because the course has a lesson on it. Say when a simpler design would do. If the user wants to know how others solved it, use `research-similar`.

## Report

Give at most five, the most useful first. Fewer is fine. For each:

- **What to change**, as a title that says the result
- **Today:** what the code does, with `path:line`
- **What goes wrong:** the concrete input and the result
- **First step:** the smallest change that helps, and the files it touches
- **How to tell it worked:** a test, an eval case or a number to compare before and after. Never promise a size of improvement.
- **Effort and risk:** small, medium or large, and what could break
- **Lesson:** one link

Say why the first one is first. Then add **Leave as it is**: up to three things that look like gaps and are reasonable here, with the reason.

Do not change code until the user picks one.
