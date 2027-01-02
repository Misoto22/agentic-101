<div align="center">
  <img src="public/icon.svg" alt="" width="72">
  <h1>Agentic 101</h1>
  <p><strong>A visual course on how AI agents work, from model and harness<br>to real tools, backed by hiring data.</strong></p>
  <p>
    <a href="https://agentic101.org/en"><strong>Start the course</strong></a> ·
    <a href="https://agentic101.org/en">English</a> ·
    <a href="https://agentic101.org/zh">简体中文</a> ·
    <a href="https://agentic101.org/zh-Hant">繁體中文</a>
  </p>
  <a href="https://agentic101.org/en"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/map-dark.webp">
    <img src="docs/readme/map-light.webp" alt="The course map: six floating islands, one for each part of the course" width="100%">
  </picture></a>
</div>

## What you get

- **30 short lessons**, each 6 to 15 minutes, with worked examples, practice and a quiz.
- **Animated scenes** that show what the model, the harness and the tools send each other, one step at a time.
- **A picture glossary** of 77 terms. Select a marked word in a lesson to see what it means.
- **Career paths and hiring data** for Australia, mainland China and Hong Kong, so you can see which skills job posts ask for.

<div align="center">
  <a href="https://agentic101.org/en/learn/tool-calling"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/scene-dark.webp">
    <img src="docs/readme/scene-light.webp" alt="A lesson scene: the model asks the harness to call the get_order tool, with the request shown beside it" width="100%">
  </picture></a>
  <p><sub>One step of the scene in <a href="https://agentic101.org/en/learn/tool-calling">Tool calling</a></sub></p>
</div>

## The course

<table>
<tr>
<td width="50%" valign="top">
<img src="pictures/art/part-basics.webp" alt="" width="100%">
<h3>0. Software basics</h3>
<p>New to code? Four short lessons on how software is put together. Skip them if you already write code.</p>
<p><a href="https://agentic101.org/en/learn/frontend-backend">Frontend, backend, database</a> · <a href="https://agentic101.org/en/learn/command-line">The command line</a> · <a href="https://agentic101.org/en/learn/api-and-sdk">API and SDK</a> · <a href="https://agentic101.org/en/learn/code-to-production">Repositories, tests, going live</a></p>
</td>
<td width="50%" valign="top">
<img src="pictures/art/part-words.webp" alt="" width="100%">
<h3>1. Core concepts</h3>
<p>What is the model, what is the harness, and what each one can do.</p>
<p><a href="https://agentic101.org/en/learn/model-vs-harness">Model and harness</a> · <a href="https://agentic101.org/en/learn/how-a-model-works">What a model does</a> · <a href="https://agentic101.org/en/learn/model-capabilities">What a model can do</a></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src="pictures/art/part-inside.webp" alt="" width="100%">
<h3>2. Inside the harness</h3>
<p>The loop, tools, context, memory, compaction and permissions, one part at a time.</p>
<p><a href="https://agentic101.org/en/learn/anatomy-of-a-harness">Anatomy of a harness</a> · <a href="https://agentic101.org/en/learn/prompting">Instructions and prompts</a> · <a href="https://agentic101.org/en/learn/agent-loop">The agent loop</a> · <a href="https://agentic101.org/en/learn/tool-calling">Tool calling</a> · <a href="https://agentic101.org/en/learn/context-window">The context window</a> · <a href="https://agentic101.org/en/learn/memory">Memory</a> · <a href="https://agentic101.org/en/learn/forgetting">Compaction and forgetting</a> · <a href="https://agentic101.org/en/learn/permissions">Permissions and guardrails</a></p>
</td>
<td width="50%" valign="top">
<img src="pictures/art/part-extend.webp" alt="" width="100%">
<h3>3. Extend the harness</h3>
<p>Ways to give an agent more reach without rewriting it.</p>
<p><a href="https://agentic101.org/en/learn/mcp">MCP</a> · <a href="https://agentic101.org/en/learn/skills">Skills</a> · <a href="https://agentic101.org/en/learn/rag">Retrieval (RAG)</a> · <a href="https://agentic101.org/en/learn/browser-and-computer-use">Browser and computer use</a> · <a href="https://agentic101.org/en/learn/subagents">Subagents</a></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src="pictures/art/part-trust.webp" alt="" width="100%">
<h3>4. Evaluate, improve, release</h3>
<p>Measure results, trace each step, improve what falls short and control cost, so that an agent runs steadily.</p>
<p><a href="https://agentic101.org/en/learn/delegate-and-verify">Delegate and verify</a> · <a href="https://agentic101.org/en/learn/evals">Evals</a> · <a href="https://agentic101.org/en/learn/observability">Observability</a> · <a href="https://agentic101.org/en/learn/fine-tuning">Fine-tuning</a> · <a href="https://agentic101.org/en/learn/cost-and-latency">Cost and latency</a> · <a href="https://agentic101.org/en/learn/long-running">Long jobs in production</a></p>
</td>
<td width="50%" valign="top">
<img src="pictures/art/part-real.webp" alt="" width="100%">
<h3>5. Real tools and projects</h3>
<p>Take a real product apart, choose a model and tools, then build your own.</p>
<p><a href="https://agentic101.org/en/learn/claude-code-dissected">Claude Code, taken apart</a> · <a href="https://agentic101.org/en/learn/cloud-and-local">Cloud and local models</a> · <a href="https://agentic101.org/en/learn/choosing-tools">Choosing tools</a> · <a href="https://agentic101.org/en/learn/build-your-own">Build your own harness</a></p>
</td>
</tr>
</table>

## Use it from your agent

The course is also an MCP server. In Claude Code:

```bash
claude mcp add --transport http agentic-101 https://agentic101.org/mcp
```

The course has a plugin for Claude Code as well. Its [skill](https://agentic101.org/en/skills) shows how any AI project works, with one example from start to end:

```bash
claude plugin marketplace add Misoto22/agentic-101
claude plugin install agentic-101@agentic-101
```

Two more plugins are in the same marketplace: [`look-before-build`](plugins/look-before-build) finds what already exists before you make something, and [`product-playbook`](plugins/product-playbook) takes a product from an idea to a launch, search and AI answers included.

Every lesson is available as Markdown too. Start from [llms.txt](https://agentic101.org/llms.txt).

## Run it yourself

You need Node 26 and the pnpm version in `package.json`.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm check      # types, tests and a production build: the same gate as CI
pnpm start      # the built site in a local copy of the Workers runtime
```

<details>
<summary><strong>Where things are</strong></summary>

| Path | What it holds |
|---|---|
| `src/content` | All course text, in English and Simplified Chinese. Traditional Chinese is converted at build time. Read [`AUTHORING.md`](src/content/AUTHORING.md) before writing a lesson. |
| `src/messages/ui.ts` | Interface text |
| `src/styles/tokens.css` | Colours, sizes and shadows for both themes |
| `src/data` | Data the pages show: benchmarks, market trends, reading list |
| `pictures` | Originals of the illustrations. `node scripts/images.mjs` makes the files in `public/pictures` from them. |
| `scripts` | Tools that prepare pictures, share cards, icons and data. `export.mjs` is part of the build. |
| `worker` | The Cloudflare Worker: sends visitors to their language, answers unknown addresses, and serves MCP |
| `examples` | Code that readers can run, taken from the lessons |
| `plugins` | The Claude Code plugins. `.claude-plugin/marketplace.json` offers them for installation. |
| `infra` | OpenTofu for the domain and everything else at Cloudflare |

</details>

To suggest a change, open a pull request. CI runs `pnpm check`, and publishes the site when a change reaches `main`: see [`infra/README.md`](infra/README.md).

## Licence

- **Code:** [MIT](LICENSE)
- **Course text and illustrations:** [CC BY-SA 4.0](LICENSE-CONTENT). Share and adapt them, also commercially, if you credit the course and keep the same licence.
- **Not licensed:** the name "Agentic 101" and its logo.

Contributions are accepted under the same terms. Some logos and data belong to others: [NOTICE.md](NOTICE.md) lists them, says which files each licence covers, and shows how to credit the course.

Made by [Henry Chen](https://www.misoto22.com/).
