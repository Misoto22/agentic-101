# Surfaces

Choose these with the scope, provisionally, and fix them with the architecture. A product can have several.

| Surface | What it is | Workstreams | Checklist |
|---|---|---|---|
| Web | A site or web app | web, growth | [web.md](web.md), [growth.md](growth.md) |
| App | An installed app on one or more platforms | app-apple, app-android, core if they share rules, stores | [app.md](app.md) |
| Service | An API, worker, MCP server, job or pipeline | backend | [service.md](service.md) |
| Package | A library, CLI, design system or skills | package | [package.md](package.md) |

Every product also has [infra.md](infra.md), [observability.md](observability.md), and as much of
[brand.md](brand.md) as people will see.

For **App**, choose from iOS, iPadOS, watchOS, tvOS, macOS and visionOS; Android phone, tablet, Wear OS and Android TV;
and hosted platforms such as Douyin or WeChat mini programs and browser extensions.
Windows is out of scope for now. Launch on the one platform where the main job matters most, unless the user chooses
otherwise; the others follow on the same core and tokens.

- An app in a public store also needs Web: at least a landing page, privacy and support.
- A web app or app that stores data on a server also needs Service.
- A private tool skips growth, stores and public pages. Say what you skipped.

## When it does not fit

Say so early, and use only the parts that help:

| Kind | Use |
|---|---|
| Research, trading or model experiments | Has it been answered already, a question with pass and fail results fixed in advance, a simple baseline, a held-out or later-in-time test set, permission to use the data, secrets. No brand, launch or growth, and no reference files needed. It becomes a product when others use it |
| Machine configuration, shared CI, package taps | Source of truth, infra and secrets only |
| Writing, notes, a resume, a trip plan | Not this skill |
| Client work | The client owns the domain, accounts, brand and data. Use the web and audit checklists, inside their process |
| A shop on Shopify or similar | Web surface; the platform owns products, prices, stock and payment |
