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
4. Pick the example that brings out the surprising part. A case that goes smoothly teaches little.

## The page

1. `walk`: the example from start to finish. Include the moment where something surprising happens.
2. `cards`: which jobs the AI does and which it does not, in everyday words. Skip this when the user asked about one mechanism.
3. `whatif`: the same case when one part is missing or set differently. The reader should see the result change.
4. `quiz`: one question that can be answered only by someone who understood the walk.

## The answer in the chat

Besides the example and the surprise, cover these when the question is about the whole project: which model it uses and where it comes from, who receives the user's data and whether it can run locally, what the AI does and what fixed rules do, what a person still has to check, and one comparison from daily life that makes it stick. For one mechanism: what happens, what people wrongly expect, how to get the behaviour they want with the shortest working code, and which version or service it applies to.

End with a version that the reader could tell a friend in three sentences. Then offer one next step: another mechanism, or `stress-test` if the project is theirs.
