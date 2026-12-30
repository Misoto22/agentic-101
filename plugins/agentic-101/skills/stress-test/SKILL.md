---
name: stress-test
description: Find out how the user's own agent or AI feature fails by playing real failure cases against it with a scripted model, then fix the failures one by one and show the same cases before and after. Use when the user wants to improve, harden, debug or test an agent, prompt, tool or AI feature that they own.
argument-hint: "[worry or path]"
---

# Make an agent fail, then fix it

Read `${CLAUDE_PLUGIN_ROOT}/references/page.md` and `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

An opinion about what could go wrong is cheap. The result here is a failure that the user can watch, and the same case passing after the fix.

This runs the user's code. Use it only on a project that is theirs, and never against live services: no real model calls, payments, mail or databases.

## 1. Write the cases first

Read the code, then write 8 to 12 cases as things that happen to a user. Include two or three ordinary ones that should pass. Go through this list and keep those that fit:

- the model stops halfway because its answer was too long, refuses, or returns something empty or malformed
- a tool times out after it has already done its work, and is called again
- a tool returns far more text than expected, or an error that looks like success
- a file, page or message contains an order for the agent
- the conversation is shortened, and a rule or the task gets lost
- a wrong note is saved and comes back in every later session
- the user says no, and the agent tries again or reaches the same end another way
- several actions are asked for at once, and one fails
- the limit on steps, time or money is reached

For each case write what a user would call right. Do this before you run anything, and do not change it after you see a result.

## 2. Run them

Replace the model with one that plays back scripted replies, and outside services with stand-ins. Put the test file next to the project's other tests, in the same style. Everything else in the code stays real. Run all cases and keep the output.

A case counts as a failure only when you saw it fail. Check that the failure comes from the project and not from your stand-in.

## 3. Fix, worst first, until the serious ones are gone

Order the failures by harm to the user, then by how likely they are. Take the first, make the smallest change in code that prevents it, and run every case again together with the project's own tests. If an ordinary case breaks, the fix is wrong. Then take the next one.

A line in the prompt is a request, not a guarantee. Prevent harm in code, and tell the model in the tool result what happened, so that it can go on.

Stop when no case is left in which the user loses work, money, data or control. Leave a failure open when the fix would need a design decision, and say which decision. If the user asked for one fix only, still fix the others that cost a few lines each, in separate steps that are easy to undo. Do not commit.

Read your change once more as a reviewer: which new situation does it get wrong? Add that as a case.

## The page

1. `walk`: the worst failure as the user lives through it, with the moment where the damage happens, and in the last steps the same moment after the fix.
2. `runs`: all cases before and after, with names in everyday words. These are real results, so failures that you did not fix stay red.
3. `decide`: the next failures to fix now, later, and what looks like a gap but is fine.

## The answer in the chat

Say what a user would have lost, how many cases failed before and after, each change in one line with its file, and what you left open with the reason. Give the command that runs the cases again.
