---
name: explain-project
description: Turn any AI project, the user's own or one they cloned, into an animated page that shows how its AI works with one example, for people who do not read the code. Use when someone wants to understand, learn from, summarise or present how an agent, its memory, its loop or another AI part of a repository works.
argument-hint: "[what you want to understand] [path]"
---

# Explain how a project's AI works

Read `${CLAUDE_PLUGIN_ROOT}/references/page.md` and `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. For DeepSeek Harness, Mem0 or ReMe, `${CLAUDE_PLUGIN_ROOT}/skills/explain-project/routes.md` says where to look. What the user asked for: $ARGUMENTS

After five minutes on the page, a person who has never seen the code can say what the AI does, what it does not do, and where it can go wrong.

## Understand it

1. Find every place that calls a model. For each: what starts it, what the model sees, what happens to the answer, and what happens when it fails.
2. If the user named one mechanism, such as memory, follow only that one. Otherwise take the feature that people use the project for.
3. Answer these before you write:
   - Who decides the next step, the AI or fixed code? Many projects that call themselves agents are fixed.
   - Where can the AI be wrong, and what catches it?
   - What do people wrongly believe about this project? Look where the documents and the code differ, and at what the name of a part promises.
4. Check each sentence of the form "when this happens, that follows" once more in the code, from the button or command that a person uses, with the settings that are on by default. Something the code can do is often not what happens by default. Say which one you mean, and count the items of a list again before you give their number.
5. Pick the example that brings out the surprising part. A case that goes smoothly teaches little. Take it from everyday life: a reader who works in a shop or a school must know every word in it. Not Kubernetes, but Excel or a driving licence.

## The page

1. `walk`: the example from start to finish. Include the moment where something surprising happens.
2. `cards`: which jobs the AI does and which it does not, in everyday words. Skip this when the user asked about one mechanism.
3. `whatif`: the same case when one part is missing or set differently. The reader should see the result change.
4. `quiz`: one question that can be answered only by someone who understood the walk.

## The answer in the chat

Keep it to what fits on two screens. In this order:

1. The finding, in one sentence that a friend would repeat, then one comparison from daily life that stays true to the end.
2. The example, step by step, from what the person puts in to what they get back. Leave out no step where something is decided. Say each time whether the AI or a fixed rule decides.
3. One table, if the project has more than one way, version or service for the same thing: what each does, whether the data is still there, where it applies.
4. What to watch out for, worst first: what people wrongly expect, what is not caught, what is saved without asking. For a whole project add which model it uses, who receives the user's data and whether it can run locally.
5. For a mechanism the reader may want to use: the shortest working code for each thing they may want, copied from calls that exist.
6. The whole thing in three sentences, to tell someone else.

Then offer one next step: another mechanism, or `stress-test` if the project is theirs.
