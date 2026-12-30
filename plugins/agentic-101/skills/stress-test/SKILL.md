---
name: stress-test
description: Find out how the user's own agent or AI feature fails by playing real failure cases against it with a scripted model, fix what can hurt a user, and prove it with tests that pass. Use when the user wants to improve, harden, debug or test an agent, prompt, tool or AI feature that they own.
argument-hint: "[worry or path]"
---

# Make an agent fail, then fix it

Read `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

An opinion about what could go wrong is cheap. The result here is a project that the user can trust more tonight: the failures seen, the serious ones gone, and tests that keep them away.

This runs the user's code. Use it only on a project that is theirs, and never against live services: no real model calls, payments, mail or databases.

## 1. What did they ask?

- **"What is wrong?"** Look and report. Change nothing in the product.
- **One symptom, such as "it sent the mail twice":** find the few causes that can lead to it in normal use, and say how the user can tell which one it was from what they already know, such as whether the two mails came seconds or a day apart. Fix only these, with as little code as possible: no new options, files, locks or rules for cases that they did not have. Rare causes and other problems get one sentence each, unfixed.
- **"Make it safe", "fix the worst", "can I go live?":** the user wants to stop worrying. Fix everything that can lose money, leak or mix up someone's data, act without consent or destroy work, as long as each fix is small and has one sensible answer. If the worst problem has several doors, close all of them. Leave out only what needs a decision from the user, and name that decision.

## 2. Write the cases first

Read all of the code, then write the cases as things that happen to a user, in general words. Do not invent people and events and tell them as if they had happened. Include at least three ordinary cases that must keep working.

Then look for harm, one question at a time:

- **Whose is it?** Can one customer see or change what belongs to another? Do two conversations share a list, a file or a default value?
- **How much, how often?** Can a limit be passed by splitting an amount, by asking twice, by a negative, zero or huge number? Is it counted per call or in total?
- **Again?** A tool times out after it has done its work and is called again. The program restarts in the middle.
- **Who said so?** A mail, file, page or customer gives the agent an order, or claims to be the owner. The user says no and the agent takes another way.
- **What did the model send?** It stops halfway, refuses, returns nothing, bad data, an unknown tool, or several actions of which one fails.
- **What came back?** An error that looks like success, far too much text, an empty result that is presented as an answer.
- **What is left out?** A shortened conversation loses a rule, a wrong note returns in every later session, a step fails and the next one runs anyway, "done" is said without a check.

For each case write what a user would call right, before you run anything. Do not change it after you see a result.

## 3. See it fail

Replace the model with one that plays back scripted replies, and outside services with stand-ins. Everything else stays real. Keep an untouched copy of the project in a temporary folder, so that you can run the same cases on it now and at the end.

A failure counts only when you saw it. Check that it comes from the project and not from your stand-in.

## 4. Fix it

- Put the rule in code, where the harm would happen. A line in the prompt is a request, not a guarantee. Tell the model in the tool result what happened, so that it can go on.
- Make each fix small and separate, and count its lines. When it grows past what the harm deserves, look for the simpler rule. Do not tidy, rename or add features on the way, and do not commit.
- **A fix may not cost an honest user anything.** If it checks what the model wrote, run it with a right answer in another form: other words, a missing field, no quotation, another language. When the check is unsure, let the answer through with a mark, or ask a person. Never throw away a right answer in silence.
- **An action that may not happen twice**, such as a payment, a mail or a deletion, is written down before it is done, and marked as finished after. Stop the program in thought at each line in between: if it can stop with the action done and nothing written, it will happen again. An entry that was started and never finished goes to a person, not to a new attempt.
- Read your change as someone who wants to get around it, then as an ordinary customer with an unusual order. Add what you find as cases, and fix it.

Then add the cases to the project's own test file, in its style, or beside it if there is none. The whole suite passes when you hand it over. A failure that you leave does not go into the suite. It goes into your answer.

## The answer in the chat

It fits on one screen. The user reads it once, on the way to something else, and can review the whole change in five minutes. Make no page. Offer one if the user has to show the result to others.

1. **Can they rely on it now?** One or two sentences: what could happen before, and what can no longer happen, with a real amount or message from a case that you ran. Promise no more than the cases show. If a gap remains, name it in the same breath. For a symptom: the cause, how sure you are, and how to check which cause it was.
2. **What changed:** one line for each fix, with the file. What a normal user will notice, if anything.
3. **Proof:** a short table of the cases, before and after, both of which you ran. At most eight rows, in the words "before" and "now". The command to run them again, and how the project's old tests did.
4. **What you decide:** only problems that need a choice, or that you saw and left. For each: what happens to a user, and what you suggest. Mark what you only read in the code.
5. What the test does not show: a scripted model proves what the program does, not how good the real model is. Give one or two inputs to try with the real one, and what should come back.
