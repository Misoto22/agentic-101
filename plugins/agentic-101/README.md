# Agentic 101 for Claude Code

A skill from [agentic101.org](https://agentic101.org/en), a visual course on how AI agents work. It shows you how any AI project works, yours or one you downloaded. The answer is complete in the chat and written for people who do not read the code. Developers get the mechanism and its traps instead.

## Install

```bash
claude plugin marketplace add Misoto22/agentic-101
claude plugin install agentic-101@agentic-101
```

Start Claude Code in the folder of the project you want to look at.

## The skill

| Skill | You give it | You get |
|---|---|---|
| `explain-project` | A project folder, yours or one you downloaded, and what you want to understand | One example from start to end: what the AI decides, what fixed rules decide, and what people get wrong about it |

Watch a real result, next to the answer without the skill: [agentic101.org/en/skills](https://agentic101.org/en/skills).

You can also ask in your own words, in any language. Claude starts the skill when it fits.

## Understand an open source project

```bash
git clone --depth 1 https://github.com/deepseek-ai/deepseek-harness
cd deepseek-harness
claude
```

Then ask: `/agentic-101:explain-project when does its agent loop stop?` The skill has prepared routes for DeepSeek Harness, Mem0 and ReMe, and works with other repositories too.

Claude Code can load settings and instructions from the folder it starts in. Open a repository you do not trust only after you have looked at its `.claude` folder.

## How it was tested

On 30 December 2026, Claude answered new questions about real projects without and with the skill. An AI judge that did not know which was which compared the answers, three to nine times per question.

| Model | Questions | Preferred with the skill | Time, without and with | API price, without and with |
|---|---|---|---|---|
| Opus 5.6 | 5 | 23 of 27, mostly by a little | 13–104 s, 28–167 s | $0.15–1.47, $0.27–2.70 |
| Sonnet 5.6 | 2 | 18 of 18, clearly better on both | 26–36 s, 67–139 s | $0.14–0.22, $0.39–0.74 |

- It lost when someone had to present a whole project the next day: it followed one example and left out other parts.
- The answers without it are shorter and faster.
- With Haiku 5.5 it made more wrong statements than without, so use a larger model.
- The judges are models, and the questions are ours. The skill was corrected after these tests and was not scored again.

## What it reads and sends

- The skill is text instructions and one page template. The plugin contains no hooks or servers, and collects no data. The template is a single HTML file that loads nothing from the internet.
- Claude reads files in the repository you point it at, as it does in any session. The skill tells it not to open secret files, and not to run the project.
- It can write a folder `agentic-101-<topic>` with a page. Delete it when you no longer need it.
- Claude may open lesson pages on agentic101.org. The skill tells it to send only the lesson address, never your code.

## Problems and ideas

Open an issue at [Misoto22/agentic-101](https://github.com/Misoto22/agentic-101/issues). To remove the plugin, run `claude plugin uninstall agentic-101@agentic-101`.

The plugin is under the MIT licence, except the Agentic 101 name and logo. The pictures in `page/cast` and the lessons it links to are under CC BY-SA 4.0. This is an independent project, not made or endorsed by Anthropic, DeepSeek, Mem0 or AgentScope.
