# Agentic 101 for Claude Code

Two skills from [agentic101.org](https://agentic101.org/en), a visual course on how AI agents work. One shows how any AI project works. The other finds where your own agent fails, and fixes it. Both give a full answer in the chat and a page you can play, written for people who do not read the code.

## Install

```bash
claude plugin marketplace add Misoto22/agentic-101
claude plugin install agentic-101@agentic-101
```

Start Claude Code in the folder of the project you want to look at.

## Skills

| Skill | You give it | You get |
|---|---|---|
| `explain-project` | A project folder, yours or one you downloaded, and what you want to understand | One example played step by step: what the AI decides, what fixed rules decide, and where it can go wrong |
| `stress-test` | Your own agent or AI feature, and what worries you | The worst failure as a short story, a fix in your code, and the same tests before and after |

Watch a real result of each, next to the answer without the skill: [agentic101.org/en/skills](https://agentic101.org/en/skills).

You can also ask in your own words, in any language. Claude picks the skill that fits.

## Understand an open source project

```bash
git clone --depth 1 https://github.com/deepseek-ai/deepseek-harness
cd deepseek-harness
claude
```

Then ask: `/agentic-101:explain-project when does its agent loop stop?` The skill has prepared routes for DeepSeek Harness, Mem0 and ReMe, and works with other repositories too.

Claude Code can load settings and instructions from the folder it starts in. Open a repository you do not trust only after you have looked at its `.claude` folder.

## Test your own agent

In the folder of your project: `/agentic-101:stress-test will it do things I did not agree to?`

The skill runs your code with prepared replies in place of the model, so it costs no model calls of your agent and touches no live service. You see whether your program stops a mistake, not how often a real model makes one. It changes your files and never commits.

## How it was tested

On 30 December 2026 we asked the same questions with and without each skill, and an AI judge that did not know which was which compared the answers. The answers with the skill were preferred in all 24 comparisons for `explain-project` and all 18 for `stress-test`. They took about three to four times as long. The judges are models, and the questions are ours.

## What it reads and sends

- The skills are text instructions and one page template. The plugin contains no hooks or servers, and collects no data. The template is a single HTML file that loads nothing from the internet.
- Claude reads files in the repository you point it at, as it does in any session. The skills tell it not to open secret files. `explain-project` does not run the project. `stress-test` runs yours.
- Both write a folder `agentic-101-<topic>` with the page. Delete it when you no longer need it.
- Claude may open lesson pages on agentic101.org. The skills tell it to send only the lesson address, never your code.

## Problems and ideas

Open an issue at [Misoto22/agentic-101](https://github.com/Misoto22/agentic-101/issues). To remove the plugin, run `claude plugin uninstall agentic-101@agentic-101`.

The plugin is under the MIT licence, except the Agentic 101 name and logo. The pictures in `page/cast` and the lessons it links to are under CC BY-SA 4.0. This is an independent project, not made or endorsed by Anthropic, DeepSeek, Mem0 or AgentScope.
