# Agentic Atlas

A visual course on agentic programming: what a model is, what a harness adds around it, and how people move into this work. English, Simplified and Traditional Chinese.

Live: https://agentic-atlas-six.vercel.app

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm check      # types, tests and a production build: the same gate as CI
```

Node 26 and the pnpm version in `package.json`.

## Where things are

| Path | What it holds |
|---|---|
| `src/content` | All course text, in English and Simplified Chinese. Traditional Chinese is converted at build time. Read `AUTHORING.md` before writing a lesson. |
| `src/messages/ui.ts` | Interface text |
| `src/styles/tokens.css` | Colours, sizes and shadows for both themes |
| `src/data` | Data the pages show: benchmarks, market trends, reading list |
| `scripts` | One-off tools that prepare pictures and icons |

## Ship

Open a pull request. CI runs `pnpm check` and Vercel builds a preview. Merging to `main` deploys to production.
