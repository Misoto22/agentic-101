# Agentic 101 for Claude Code

Four skills that connect the course at [agentic101.org](https://agentic101.org/en) to real code. They read a repository, explain what they find in plain words, and link each part to the lesson about it. Every claim points to a file and line, and what was not found is reported as not found.

## Install

```bash
claude plugin marketplace add Misoto22/agentic-101
claude plugin install agentic-101@agentic-101
```

Start Claude Code in the folder of the project you want to look at.

## Skills

| Skill | Use it to | Example |
|---|---|---|
| `study-repo` | Learn how an open source project works, one mechanism at a time | `/agentic-101:study-repo how it compacts the context` |
| `review-project` | See which AI parts your own project has, where they are and how they work | `/agentic-101:review-project` |
| `improve-project` | Get a few ranked improvements, each with a first step and a way to measure it | `/agentic-101:improve-project make answers more reliable` |
| `write-resume` | Describe the project on a resume with claims that the code supports | `/agentic-101:write-resume AI engineer` |

You can also ask in your own words, in any language. Claude picks the skill that fits.

## Learn from an open source project

```bash
git clone --depth 1 https://github.com/deepseek-ai/deepseek-harness
cd deepseek-harness
claude
```

Then ask: `/agentic-101:study-repo teach me the agent loop`. The skill asks you to predict what the code does, follows one real case through it, and asks a question at the end. It has prepared routes for DeepSeek Harness, Mem0 and ReMe, and works with other repositories too.

Claude Code can load settings and instructions from the folder it starts in. Open a repository you do not trust only after you have looked at its `.claude` folder.

## What it reads and sends

- The skills are text instructions. The plugin contains no scripts, hooks or servers, and collects no data.
- Claude reads files in the repository you point it at, as it does in any session. The skills tell it not to open secret files, and not to run or change the project unless you ask.
- Claude may open lesson pages on agentic101.org. The skills tell it to send only the lesson address, never your code.

## Problems and ideas

Open an issue at [Misoto22/agentic-101](https://github.com/Misoto22/agentic-101/issues). To remove the plugin, run `claude plugin uninstall agentic-101@agentic-101`.

The plugin is under the MIT licence, except the Agentic 101 name and logo. The lessons it links to are under CC BY-SA 4.0. This is an independent project, not made or endorsed by Anthropic, DeepSeek, Mem0 or AgentScope.
