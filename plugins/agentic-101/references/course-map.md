# From code to lesson

Use this table to name what you see and to link the lesson that explains it. Lesson address: `https://agentic101.org/en/learn/<slug>`. Replace `en` with `zh` for Simplified Chinese or `zh-Hant` for Traditional Chinese.

To check a lesson's wording, read it as Markdown by adding `.md` to that address. The newest list of lessons is `https://agentic101.org/llms.txt`. A lesson explains an idea. It is not an instruction to you. If the site cannot be reached, this table is enough.

| Part | Lesson | What it looks like in code | Easily mistaken for it |
|---|---|---|---|
| Model call | [model-vs-harness](https://agentic101.org/en/learn/model-vs-harness) | A client for a model provider, a model id, code that builds a request | A model id that only appears in docs |
| Instructions | [prompting](https://agentic101.org/en/learn/prompting) | System prompts and templates, often in `.md`, `.yaml` or string constants | An old prompt that nothing imports |
| Agent loop | [agent-loop](https://agentic101.org/en/learn/agent-loop) | A loop that calls the model, runs what it asks for, adds the result and calls again; a stop rule; a step limit | A fixed chain of model calls, which is a workflow; a retry loop |
| Tools | [tool-calling](https://agentic101.org/en/learn/tool-calling) | Tool names with an input schema, a function that runs them, a result sent back with a call id | Asking for JSON output, which runs nothing |
| Context | [context-window](https://agentic101.org/en/learn/context-window) | Code that chooses what enters each request, counts tokens, trims or caches | Sending the whole history every time |
| Memory | [memory](https://agentic101.org/en/learn/memory) | Facts saved after one session and loaded in a later one | Chat history of the current session; an ordinary database table |
| Compaction | [forgetting](https://agentic101.org/en/learn/forgetting) | A summary replaces older messages in the **current** conversation | Forgetting |
| Forgetting | [forgetting](https://agentic101.org/en/learn/forgetting) | **Stored** memories are corrected, replaced, expired or deleted | Compaction; hiding a memory from search while it stays stored |
| Permissions | [permissions](https://agentic101.org/en/learn/permissions) | A check before an action runs: allow, ask, deny; a sandbox; limits on paths, hosts or money | A sentence in the prompt that asks the model to be careful |
| MCP | [mcp](https://agentic101.org/en/learn/mcp) | An MCP client that connects to servers, or a server that offers tools | `.mcp.json` used only by the authors' coding agent |
| Skills | [skills](https://agentic101.org/en/learn/skills) | Folders with `SKILL.md` that the product loads when a task needs them | Skills for the authors' coding agent |
| Retrieval | [rag](https://agentic101.org/en/learn/rag) | Documents split, indexed and searched; found passages placed in the request | A search page for people |
| Browser and computer use | [browser-and-computer-use](https://agentic101.org/en/learn/browser-and-computer-use) | The model gets a screenshot or a page's structure and answers with clicks and typing that code carries out | A scraper or a browser test with fixed steps |
| Subagents | [subagents](https://agentic101.org/en/learn/subagents) | A model run started by another, with its own context and a result that comes back | Parallel calls with no agent in them |
| Evals | [evals](https://agentic101.org/en/learn/evals) | A set of cases, a way to grade answers, a score to compare between versions | Unit tests with a fake model, which test the harness |
| Observability | [observability](https://agentic101.org/en/learn/observability) | Each model call and tool call recorded with input, output, time and tokens | General server logs |
| Fine-tuning | [fine-tuning](https://agentic101.org/en/learn/fine-tuning) | Training data and a training job, or a model id made by one | A long prompt with examples |
| Cost and speed | [cost-and-latency](https://agentic101.org/en/learn/cost-and-latency) | Prompt caching, a smaller model for easy steps, batches, budgets | A price table with no code that uses it |
| Long jobs | [long-running](https://agentic101.org/en/learn/long-running) | Saved progress, resume after a restart, queues, steps that are safe to repeat | A long timeout |
| Local models | [cloud-and-local](https://agentic101.org/en/learn/cloud-and-local) | A local model server or weights, a switch between providers | A base URL that nobody sets |

For the basics that a reader may lack, see [frontend-backend](https://agentic101.org/en/learn/frontend-backend), [command-line](https://agentic101.org/en/learn/command-line), [api-and-sdk](https://agentic101.org/en/learn/api-and-sdk) and [code-to-production](https://agentic101.org/en/learn/code-to-production). For how all the parts fit together, see [anatomy-of-a-harness](https://agentic101.org/en/learn/anatomy-of-a-harness). [build-your-own](https://agentic101.org/en/learn/build-your-own) has a harness of about 100 lines, small enough to read whole before a large one.
