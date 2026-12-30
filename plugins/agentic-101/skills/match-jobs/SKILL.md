---
name: match-jobs
description: Make the user's own AI project stronger for AI job applications. Finds the one ability that current job posts want most and the project lacks, builds it in a copy with tests, and writes resume lines that can be proved. Use when the user wants to put an AI project on a resume, asks whether it is good enough for a job, or asks what to add to it for a job.
argument-hint: "[role] [country]"
---

# Close the gap that costs the interview

Advice such as "add evals" is cheap. The result here is the missing piece, built small and tested, that the user can read in ten minutes, apply and defend in an interview.

Read `${CLAUDE_PLUGIN_ROOT}/references/page.md` and `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

## 1. What employers ask for

Open `https://agentic101.org/api/market/au.json`, `cn.json` or `hk.json` (`all.json` when no country is named): the share of collected AI job posts that mention each skill. Use these numbers with the count of posts and the date. If you cannot open it, say so and use none.

Then look for what a share does not show and that can stop an application: work rights, language, years, a degree. Give a source.

## 2. What the project proves

Read all the code that matters and run its own tests. For each skill that posts mention most, decide: proved, half, or missing. A chain of fixed calls is not an agent, keyword search is not RAG, tests of ordinary code are not evals. A name in a file proves nothing.

Look at the public history. If someone else wrote it, or it is a course project, that decides what the user may write. Say it plainly and give the wording that is true.

## 3. Build the one piece

Choose the gap with the most demand that fits what the project is for and can be shown in under about 120 lines. Often that is a small eval: real cases for this agent, a score, and one weakness that it finds.

- Never touch the user's files. Copy the project to a temporary folder and work there. Save the result in the user's folder as `resume-boost/change.patch`, and check that it applies to the untouched project.
- The model plays back scripted replies. No live services, no keys, no new dependencies.
- Decide what counts as right before you run anything. Run it on the project as it is, then with the change. Keep both results. If it finds a real fault in the project, fix the worst one in the patch: a fault that you found, measured and fixed is the best interview story there is.
- Report only numbers that you saw. Scripted replies prove what the program does around the model, not how good the model is. Say so wherever a number appears.

## 4. Write the resume text twice

- **Today:** three or four lines, true without the patch. What was built, the hard part, how it is tested.
- **After you have read and applied the patch:** the same text with the new line in it, and its measured number with what was measured.

Use the words of job posts where the project earns them. No invented users, savings or accuracy. The user must be able to explain each line, so tell them that the new piece was made with AI help and that they should be ready to say so.

## The page

1. `walk`: the new piece at work on one real case, so that the user understands it before claiming it.
2. `runs`: the cases before and after.
3. `quiz`: two questions that an interviewer would ask about the new line. The wrong options sound good and would not survive a follow-up.

## The answer in the chat

It is complete without the page and fits on two screens.

1. **The verdict:** good enough for this kind of job today or not, and the one thing that was missing, with its share of posts.
2. **What I built:** what it does, what it found, the result before and after, the file, and the two commands to try and to apply it.
3. **The resume text**, both versions, ready to copy, in the language that the job needs.
4. **Be ready for three questions** about these lines, each with an honest answer in one or two sentences that points to the code. Include the weakest spot of the project.
5. **What still counts against you:** at most three gaps in order of demand, including anything outside the code such as work rights, each with the smallest way to close it.
6. The one fact from the user that would make the text stronger.
