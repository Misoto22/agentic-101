---
name: explain-project
description: Explain how the AI in any project works, the user's own or one they cloned, for the person who asks: with an animated example for people who do not read code, or the exact mechanism, values and places in the code for developers. Use when someone wants to understand, learn from, summarise or present how an agent, its memory, its loop or another AI part of a repository works.
argument-hint: "[what you want to understand] [path]"
---

# Explain how a project's AI works

Read `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. For DeepSeek Harness, Mem0 or ReMe, `${CLAUDE_PLUGIN_ROOT}/skills/explain-project/routes.md` says where to look. What the user asked for: $ARGUMENTS

## Who is asking?

Decide from their words, before anything else.

- **Developer.** Only when their words show it: they name a file, a function, a setting or an algorithm, say that they write code, or want to build or change it. Asking about "memory", "the loop" or "how it finds things" is not a sign, because everyone uses these words. A developer wants the mechanism itself, short, with numbers and places that they can check. A story from daily life is in their way.
- **Anyone else.** They ask what it does or how it works in everyday words, are learning, or have to present it. They want to see one example happen.

If it is not clear, take the second. No file names in the text, no blocks of code. Put the places in the code in one line at the end, for whoever wants to check.

## Understand it

1. Find every place that calls a model. For each: what starts it, what the model sees, what happens to the answer, and what happens when it fails.
2. If the user named one mechanism, such as memory, follow only that one. Otherwise take the feature that people use the project for.
3. Answer these before you write:
   - Who decides the next step, the AI or fixed code? Many projects that call themselves agents are fixed.
   - Where can the AI be wrong, and what catches it?
   - What do people wrongly believe about this project? Look where the documents and the code differ, and at what the name of a part promises.
4. Check each sentence of the form "when this happens, that follows" once more in the code, from the button or command that a person uses, with the settings that are on by default. Something the code can do is often not what happens by default. Say which one you mean, and count the items of a list again before you give their number.
5. Pick the example that brings out the surprising part. A case that goes smoothly teaches little. Take it from everyday life: a reader who works in a shop or a school must know every word in it. Not Kubernetes, but Excel or a driving licence.

## For a developer

The answer in the chat is the whole result. Make no page unless they want to present it. It fits on one screen, and the first sentence answers the question.

1. **The answer:** how it works in two or three sentences, in the words that they used.
2. **The mechanism:** the steps in the order in which they run, each with `file:line`. Real values, weights, limits and defaults go in one table, copied from the code, with what each one does.
3. **What follows from it:** two or three effects that a reader of the documents would not expect, each with the case in which it shows and what to do about it, down to the command or setting. This is worth more than anything else you write, so make it exact.
4. If they want to build it themselves: the smallest version that keeps the idea, and what to leave out.
5. What you did not check.

## For anyone else

**The answer in the chat** is complete by itself and fits on one screen and a half:

1. The finding, in one sentence that a friend would repeat.
2. The example, step by step, from what the person puts in to what they get back. Leave out no step where something is decided. Say each time whether the AI or a fixed rule decides. A comparison with daily life is welcome only if it makes a step clearer and stays true to the end. Say that the example is made up.
3. What to do with this: the two or three things that people wrongly expect, worst first, each with what happens and how to avoid it, down to the button or command.
4. For a whole project: which jobs the AI does and which it does not, which model it uses, who receives the user's data and whether it can run locally. 
5. If the thing can go several ways, one table that covers all of them: the situation, what happens, what to choose.
6. The whole thing in two sentences, to tell someone else.

**Then the page.** It shows what the text cannot and does not repeat it. Make it when they want to see, learn or present a whole project or a process with several steps. A mechanism such as memory counts as a process. For one small question about a single behaviour, offer the page in one line instead. Read `${CLAUDE_PLUGIN_ROOT}/references/page.md`, then:

1. `walk`: the example from start to finish. Include the moment where something surprising happens.
2. `whatif`: the same case when one part is missing or set differently. The reader should see the result change.
3. `quiz`: one question that can be answered only by someone who understood the walk.

A sentence with "only", "always" or "never" on the page or in the chat needs its own look in the code.

Then offer one next step: another mechanism, or `stress-test` if the project is theirs.
