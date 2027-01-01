# Single source of truth

Every fact has one owner file. Everything else is generated from it, imports it, or is checked against it in CI.
This is a hard rule for the conductor and every worker.

## The rule

1. Before writing a value, find its owner in the table. If it has none, add a row first.
2. Change the owner, then regenerate. Never edit a generated file or patch the copy.
3. Never type an owned value elsewhere: no hex colour, font name, point size, radius, URL, price, bundle ID or
   user-facing sentence in a view, a stylesheet, a config or a document.
4. Where a tool forces a copy (`wrangler.jsonc`, entitlements, a store form), CI compares it with the owner. Where no
   check is possible, list the copy in `docs/launch.md`.
5. If two places disagree, stop and settle which is right. Do not pick one silently.
6. Documents link to the owner instead of repeating the value.

## Owners

Drop the rows a product does not need. Paths are defaults; the contract may change them, once.

| Fact | Owner | Reaches the rest by |
|---|---|---|
| Name, tagline, domain, addresses, profiles, ids | `product.json` | import, or CI check |
| Colour, light and dark | `brand/tokens.json` | generated CSS, Swift, Kotlin |
| Typefaces, sizes, weights, line heights | `brand/tokens.json` | generated text styles |
| Spacing, radius, borders, shadow, layers | `brand/tokens.json` | generated |
| Motion: durations, curves, reduced motion; haptics | `brand/tokens.json` | generated |
| Breakpoints and content widths | `brand/tokens.json` | generated |
| App icon and favicons | `brand/icon/` master | generated sizes and layers |
| Interface icons | `brand/icons/` SVG set | generated symbols, drawables, sprite |
| Wordmark, share images, illustrations, avatars | `brand/` sources | rendered exports |
| Chart and map colours | `brand/tokens.json` | generated |
| Components: names, variants, states | `brand/components.md` | one implementation per platform |
| Interface text and its translations | one string catalogue per locale | generated or loaded |
| Product words: what each thing is called | `docs/glossary.md` | string review |
| Product claims, descriptions, bio, FAQ | `brand/copy/<locale>.json` | site, stores, `llms.txt`, social |
| API shape, error codes, limits | `contracts/`, OpenAPI or shared schema | generated types and clients |
| Data schema | migrations | generated types |
| Business rules, units, rounding, formats | core or one shared package | called, never rewritten. Needed in two languages, such as app and server: one file of test cases that both must pass |
| Screens, routes and deep links | `contracts/`, one screen and route list | navigation, sitemap, `.well-known` files |
| Plans, prices and entitlements | one plans file; the store owns the charged price | paywall reads the store price |
| Permissions and data collected | `docs/privacy-data.json` | policy, usage texts, privacy manifest, store forms |
| Curated data and catalogues | `data/`, with source, licence and date | generated or loaded |
| Rules for coding agents | `AGENTS.md` | generated or imported by each agent's own file |
| Event and metric names, with units | `contracts/`, one typed list | import |
| Performance budgets | `contracts/`, one budgets file | tests, dashboards and alerts read it |
| Feature flags and defaults | one flags file | import |
| Version and release notes | release tool and one changelog | site, stores |
| Tool versions | one version file per tool | CI and local use both read it |
| Infrastructure | OpenTofu; `wrangler.jsonc` for Workers | plan shows drift |
| Secrets | password manager or host's secret store | references, never values |
| Licences and sources | `brand/provenance.json` | credits page |
| Decisions | `docs/decisions/` | links |
| Launch status | `docs/launch.md` | only the conductor edits it |
| Who it is for, main job, what is left out | `docs/scope.md` | links |
| Brand direction and voice | `docs/brand.md` | links |

## Checks to build in wave 1

- [ ] `generate` writes every output; `generate --check` fails when one is stale.
- [ ] A literal check fails on raw colours, font names, sizes and radii outside the generated files.
- [ ] A facts check fails when a domain, id or address in config differs from `product.json`.
- [ ] A strings check fails on a missing translation or user-facing text written in code.
- [ ] All of them run in the required CI check from the first feature on. Start with zero exceptions; an exception
      needs a written reason.
