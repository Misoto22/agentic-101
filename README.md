# Agentic 101

A visual course on agentic programming: what a model is, what a harness adds around it, and how people move into this work. English, Simplified and Traditional Chinese.

Live: https://agentic101.org

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm check      # types, tests and a production build: the same gate as CI
pnpm start      # the built site in a local copy of the Workers runtime
```

Node 26 and the pnpm version in `package.json`.

## Where things are

| Path | What it holds |
|---|---|
| `src/content` | All course text, in English and Simplified Chinese. Traditional Chinese is converted at build time. Read `AUTHORING.md` before writing a lesson. |
| `src/messages/ui.ts` | Interface text |
| `src/styles/tokens.css` | Colours, sizes and shadows for both themes |
| `src/data` | Data the pages show: benchmarks, market trends, reading list |
| `pictures` | Originals of the illustrations. `node scripts/images.mjs` makes the files in `public/pictures` from them. |
| `scripts` | Tools that prepare pictures, share cards, icons and data. `export.mjs` is part of the build. |
| `worker` | The Cloudflare Worker: sends visitors to their language, answers unknown addresses, and serves MCP |
| `infra` | OpenTofu for the domain and everything else at Cloudflare |

## Ship

Open a pull request. CI runs `pnpm check`. `infra/deploy.sh` publishes the site: `next build` writes plain files to `out/`, and wrangler uploads them to Cloudflare.
