---
name: write-resume
description: Write honest resume or CV entries about the AI work in the user's own project, using only what the code proves and what the user confirms, and prepare them for interview questions about it. Use when the user asks how to put an AI, LLM or agent project on a resume, CV, portfolio or LinkedIn profile.
argument-hint: "[target role or path]"
---

# Describe a project on a resume

Read `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` and `${CLAUDE_PLUGIN_ROOT}/references/course-map.md` first. What the user asked for: $ARGUMENTS

If this conversation has no review of the project yet, do the "Look" part of `${CLAUDE_PLUGIN_ROOT}/skills/review-project/SKILL.md` first, and do not print that report.

A resume is read by someone who may ask about every word. The test for each line: could the user open the code and show it?

## Separate what you know

- **The code proves** what the project does and how.
- **Git shows** who committed what: `git shortlog -sne HEAD` and `git log --author`. It does not show who designed it, and a commit may be written with an AI tool. A shallow clone hides history, so check `git rev-parse --is-shallow-repository`.
- **Only the user knows** their own part, the team, the dates, whether people use it, results, and what an employer allows them to publish.

Ask for the missing facts in one message, at most five questions, and only those that would change the text:

1. Which role is it for?
2. Which parts did you design or build yourself, and which came from others or from an AI tool that you directed?
3. Who uses it, and since when?
4. Is there any result you measured?
5. Is anything confidential?

Do not wait to be useful: give a first version from what the code proves in the same reply, and mark it as a draft.

## Write

- One line that says what the project is, for whom, and the main technology.
- Three to five bullets. Each has an action, the technical decision, and the problem it solves. Put the one closest to the target role first.
- Use the words that job posts use for a part only if the project has it with status "In use". A fixed chain of model calls is a workflow, not an autonomous agent. A prompt is not fine-tuning.
- Use a verb that matches the user's part: "built" for work they did, "contributed to" for shared work. Use "led" only if they say so.
- Leave out "production", "scalable", "real-time", user numbers, accuracy and savings unless a source supports them.
- With no number, write the bullet without one. Do not leave a blank such as "[X]%", because it can be sent by mistake. A count of tests or files says little about quality, so avoid it.
- Work done for an employer: describe the kind of system, not its name, clients or internal details, until the user says it is fine.

## Give back

1. **Resume text**, ready to copy, in the language of the target resume.
2. **Evidence.** One row per bullet: the claim, `path:line`, and "proved by code" or "you confirm".
3. **Before you send it.** What still needs the user's answer, and claims you left out on purpose with the reason.
4. **Be ready for.** For each bullet, one question an interviewer is likely to ask, where the answer is in the code, and the lesson to read again. For general practice, link the course's [interview questions](https://agentic101.org/en/interview).

If a bullet rests on something the user cannot explain yet, say so and offer to study that part together before it goes on the resume.
