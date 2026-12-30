# Agentic 101 for Claude Code

Three skills from [agentic101.org](https://agentic101.org/en), a visual course on how AI agents work. They help you understand an AI project, turn yours into job applications, and learn from mature projects before you build. The answers are complete in the chat and written for people who do not read the code. Developers get the mechanism and its traps instead.

## Install

```bash
claude plugin marketplace add Misoto22/agentic-101
claude plugin install agentic-101@agentic-101
```

Start Claude Code in the folder of the project you want to look at.

## Skills

| Skill | You give it | You get |
|---|---|---|
| `explain-project` | A project folder, yours or one you downloaded, and what you want to understand | One example from start to end: what the AI decides, what fixed rules decide, and what people get wrong about it |
| `match-jobs` | Your project, and the kind of job and city you want | Jobs that are open today, the resume entry for the best one, and the one thing to build next |
| `compare-projects` | The part you want to build, such as memory or approvals | The same case played through three mature projects, read in their code, and the way that suits you |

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

## Find jobs that fit your project

In the folder of your project: `/agentic-101:match-jobs AI engineer in Sydney`

The skill reads the project, opens job pages on the day you ask, and writes a resume entry. Check that every line describes your own work. It never applies for you.

## Learn from mature projects

`/agentic-101:compare-projects how should my support AI remember customers?`

The skill picks three active projects with at least 1,000 stars, reads their code and compares what each does with the same case. It takes five to six minutes.

## How it was tested

On 30 December 2026, Claude Code with Opus 5.6 answered 13 new questions without and with a skill. An AI judge that did not know which was which compared the answers, three to nine times per question.

| Skill | Preferred with the skill | Time without | Time with | API price without | API price with |
|---|---|---|---|---|---|
| `explain-project` | 23 of 27 | 13–104 s | 28–167 s | $0.15–1.47 | $0.27–2.70 |
| `match-jobs` | 24 of 24 | 20–65 s | 167–414 s | $0.14–0.34 | $0.66–1.31 |
| `compare-projects` | 10 of 12 | 36–68 s | 286–361 s | $0.22–1.04 | $2.11–3.00 |

Claude answers these questions well without a skill, so most differences are small: only one of the 13 questions was clearly better with the skill, and two were worse. The answers without it are shorter and faster. The judges are models, and the questions are ours.

With Sonnet 5.6, `explain-project` was preferred in all 18 comparisons on two questions, with a median gap of 2 on a scale of 0 to 3. With Haiku 5.5, `compare-projects` was preferred in all 18 on two questions, mainly because Haiku looks at no other project without it. The other combinations of a skill and a smaller model did not stand out, and Haiku made more wrong statements with a skill than without. We do not claim that the skills help smaller models more in general.

All three skills were corrected after these tests and were not scored again. Test any code that `compare-projects` proposes before you use it.

## What it reads and sends

- The skills are text instructions and one page template. The plugin contains no hooks or servers, and collects no data. The template is a single HTML file that loads nothing from the internet.
- Claude reads files in the repository you point it at, as it does in any session. The skills tell it not to open secret files, and not to run projects by other people.
- `match-jobs` and `compare-projects` search the web. The skills tell Claude not to put your name, your project, your code or your plans in a search. `compare-projects` clones public repositories into a temporary folder.
- `explain-project` and `compare-projects` can write a folder `agentic-101-<topic>` with a page. Delete it when you no longer need it.
- Claude may open lesson pages and job data on agentic101.org. The skills tell it to send only the address, never your code.

## Problems and ideas

Open an issue at [Misoto22/agentic-101](https://github.com/Misoto22/agentic-101/issues). To remove the plugin, run `claude plugin uninstall agentic-101@agentic-101`.

The plugin is under the MIT licence, except the Agentic 101 name and logo. The pictures in `page/cast` and the lessons it links to are under CC BY-SA 4.0. This is an independent project, not made or endorsed by Anthropic, DeepSeek, Mem0 or AgentScope.
