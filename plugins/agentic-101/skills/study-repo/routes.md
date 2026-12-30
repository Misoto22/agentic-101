# Routes through three projects

The paths and statements below were checked at the commits shown, on 2026-12-30. These projects change often. Check that a path still exists before you use it, search for the function name if it moved, and tell the user when the code no longer matches this page.

Together they answer one question in three ways: **what happens to information that is old or no longer fits?**

| Project | What it does | Who decides |
|---|---|---|
| DeepSeek Harness | Compaction: a summary replaces older messages in the current conversation. No long-term memory of its own was found. | Code decides when, the model writes the summary |
| Mem0 (open source library) | New facts are only added. A fact can carry an expiry date, which hides it from search. Removal needs an explicit call. | The caller |
| ReMe | An agent rewrites its notes when new evidence arrives, and may delete a note after checking links and sources | The model, guided by a prompt |

## DeepSeek Harness

`https://github.com/deepseek-ai/deepseek-harness`, commit `c66d0951`, MIT. TypeScript, about 27,000 files. Most are notes, translations and user interface. Do not browse it folder by folder.

Order: `docs/architecture.md`, `docs/glossary.md`, then one page of `docs/subsystems/`, then the package's README, tests and code. Reasons for decisions are in `.agents/notes/implemented/`.

**Start with a recorded run.** `snapshots/session/` holds sessions as JSON lines, replayed by tests without an API key. In `bash-tool-turn/session.v4.jsonl`, read only the `type` of each line: `turn/start`, `step/start`, `assistant/message`, `tool/call`, `tool/result`, `step/end`, then a second step with an answer and no tool. That is the agent loop. Other folders worth opening: `parallel-tool-calls`, `skill-load`, `hook-cc-pretool-deny`, `subagent-parallel`.

- **Agent loop:** `packages/core/agent-loop/src/agent.ts`, `turn()` then `step()`. A turn goes on while steps ask for tools and ends when a reply has none. Compare with the diagram in `docs/agent-lifecycle.md`.
- **Context window:** `buildRequest()` in the same file. The request is derived from the session log each time, so whatever the model saw can be rebuilt from the log.
- **Compaction:** `packages/compaction/compaction-basic/src/`. `index.ts` holds the two triggers, before a step and after a "too long" error. `config.ts` computes the threshold. `region.ts`, `selectCompactableRange()`, chooses what to replace. `summarizer.ts` holds the instruction. Recorded run: `snapshots/session/compaction-recovery/`.
- **Long-term memory:** `docs/user/guide/mcp-memory.md` shows how to connect a memory server from someone else. The examples are off by default, so what is forgotten there is up to that server.
  - Good question: why does the summary request repeat the whole conversation and put its instruction last? (To reuse the provider's cache. The comment on `COMPACTION_INSTRUCTION` explains it.)
- **Permissions:** `docs/subsystems/approval.md` and `docs/subsystems/sandbox.md`, then `packages/interaction/user-approval` and `packages/sandbox`.

## Mem0

`https://github.com/mem0ai/mem0`, commit `01e7109`, Apache-2.0. The Python library is in `mem0/`.

- **Saving a memory:** `mem0/memory/main.py`, `_add_to_vector_store()`. The comments number the phases: find related memories, one model call to extract facts, embed, drop exact duplicates by hash, save, link entities.
- **Finding a memory:** `_search_vector_store()` in the same file. Meaning, keywords and linked entities are scored and combined.
- **Forgetting:** follow three leads and see which are real.
  1. `_payload_is_expired()`: used when reading. An expired memory is skipped and stays in the store.
  2. `decay`: in this library it raises an error that says it is not supported. It belongs to the hosted service.
  3. `DEFAULT_UPDATE_MEMORY_PROMPT` in `mem0/configs/prompts.py` tells a model to update and delete memories. Search for its callers in `main.py`: `add()` now uses `ADDITIVE_EXTRACTION_PROMPT`.
- **Deleting:** `_delete_memory()` removes the memory from the vector store and writes its old text to the history table. Deleted from search is not the same as erased.
- **Ranking:** the score in `mem0/utils/scoring.py` has no term for time. `docs/migration/oss-v2-to-v3.mdx` says that current information surfaces first. Compare the two.
  - Good question: the user says "I moved from Perth to Sydney". What is in the store afterwards, and what must search do about it?
- The README says that its benchmark scores are for the hosted service, not for this library.

## ReMe

`https://github.com/agentscope-ai/ReMe`, commit `3671e2c`, Apache-2.0. Memories are Markdown files, and search indexes can be rebuilt from them.

- **The rules are in text.** Read `reme/plugins/context/components/agent/project.yaml` and `dream.yaml` (the task given to the model), then `reme/builtin/skills/reme-record/SKILL.md`. Searching the Python code for "forget" finds no such rule.
- **Forgetting:** in `SKILL.md`, "Merge without losing evidence". Outdated claims are replaced, and age alone is not a reason to delete. In `dream.yaml`, a guess about the user waits in `DRAFT.md` until there is evidence from separate tasks.
- **The code around the model:** `reme/plugins/context/components/agent/context.py`. `prepare()` limits which paths the model may write, and `_execute()` tries up to three times. Once the model has finished, it repeats only the acknowledgement, so finished writes are not replayed. If the model fails halfway, it starts again.
  - Good question: what happens if the model ignores the rule about checking links before it deletes? Which part of the code would stop it?
