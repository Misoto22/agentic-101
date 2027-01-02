# Product Playbook

Skills for Claude Code that take a product from a rough idea to a launch: websites, apps, services and packages.

```bash
claude plugin marketplace add Misoto22/agentic-101
claude plugin install product-playbook@agentic-101
```

It uses [`look-before-build`](../look-before-build), which is installed with it.

| Skill | What it does |
|---|---|
| `product-idea` | Checks whether the idea exists already, then scope, name, look, key screens and a prototype |
| `product-build` | Architecture, build and launch, with one owner for every fact |
| `product-audit` (trial) | Reads an existing project and says what is defined twice or missing. It changes nothing |
| `product-setup` | Checks the tools on your computer, and connects an image or video generator, or Google Search Console |

Search and AI answers (SEO, GEO, AEO), app store search and App Store featuring are in [`shared/growth.md`](shared/growth.md), which `product-build` and `product-audit` both read. To check a live site by itself:

```bash
python3 shared/scripts/check_site.py https://example.com
```

It opens the home page, the pages in the sitemap and the links between them, and changes nothing.

## How it was tested

On 31 December 2026 and 1 January 2027, Claude built small websites from the same short request, without and with `product-idea` and `product-build`. AI judges that did not know which was which compared them.

- They preferred the version with the skills in 30 of 30 comparisons, over 14 ideas, by 1.4 points out of 10 on average (0.5 to 2.25).
- The skills were changed between the tests, and did not pass the stricter bar set beforehand, which asked for 1.5 points from every judge on three new ideas in a row. The usual weak point was a crowded first screen.
- The judges are models, and the ideas are ours. The last rules, including several in `growth.md`, were added afterwards and have not been tested.
- `product-audit` is a trial version. In one early test, Claude found all 14 points on the list with it and without it.
- Apps, services and packages have not been compared in this way.

## What it runs and sends

- The scripts need only Python. `check_name.py` sends the names you consider to domain registries, app stores and package registries. `make_asset.py` sends a prompt, and any reference pictures, to the generator you chose.
- A paid generator runs only with a spending limit that you agreed to.
- Settings are in `~/.config/product-playbook/config.json` on your computer. They can name commands to run, so they are never read from a repository. Keys stay in your password manager or environment.
- Buying, publishing, deploying, creating accounts and messages to people wait for you.

MIT licence. An independent project, not made or endorsed by Anthropic.
