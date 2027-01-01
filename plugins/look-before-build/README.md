# Look Before Build

A skill for Claude Code that finds what already exists before you make something: similar products, open source projects, how others solved the same problem, and good interfaces to learn from. It opens the closest ones and says what to borrow, what to avoid and whether to build at all.

```bash
claude plugin marketplace add Misoto22/agentic-101
claude plugin install look-before-build@agentic-101
```

Ask in your own words, in any language: "is there an existing tool for this?", "how do others do approvals?", 有没有类似的项目.

## What it runs and sends

- `find_similar.py` sends your search words to the App Store and GitHub, through `gh` if you are signed in. `check_tools.py` only looks at what is installed.
- It recommends [Agent Reach](https://github.com/Panniantong/Agent-Reach), a separate project that reads social platforms. It works without it, and asks before installing anything.
- It only reads: it does not post, like, follow or message.

MIT licence. An independent project, not made or endorsed by Anthropic.
