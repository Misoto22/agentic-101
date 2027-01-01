# Architecture and contract

Turn the approved scope and prototype into something several sessions can build at once. The conductor does this alone,
with the user. Nothing is built in parallel until it is committed.

## Decide

Take the simplest option that carries the first version. For each decision write the choice, the reason and what would
change it, as a short file in `docs/decisions/`.

1. **Surfaces and platforms,** now fixed. Defaults are in the surface files.
2. **Where rules live.** On the server, in a shared core, or in the one client. Exactly one place.
3. **Data.** What is stored, who writes it, what is personal, how it is deleted. Does it work offline?
4. **Accounts.** None unless needed; if needed, which sign-in, and what works without it.
5. **Outside services.** Licence, limits, cost at ten times the expected use, and what happens when one fails.
6. **Hosting,** from [infra.md](../../../shared/infra.md).
7. **Money.** Free, subscription or one-off, and which store rules follow from it.
8. **Journeys and budgets.** What must feel fast, how fast, and how it is measured ([observability.md](../../../shared/observability.md)).
9. **Repository.** A monorepo by default; see below.

Draw one diagram: surfaces, services, data, and which way each arrow goes.

## Monorepo by default

One product, one repository: site, apps, server, core, brand, operations and docs. A contract change and everything it
touches land in one pull request, and the owner files need no vendored copies.

```text
README.md AGENTS.md   how to work here; other agents' files are generated from AGENTS.md
product.json          public facts
contracts/            API schema, screen and route list, event names, budgets, shared fixtures
brand/                tokens, icon, assets, copy
data/                 curated data and catalogues, each with its source and licence
engine/               shared core, if there is one
server/               API and workers
jobs/                 pipelines and heavy scheduled work that do not run inside the API
web/                  the site; web/site, web/app and web/console when there are several
apps/apple/           every Apple platform, one project
apps/android/         every Android form factor
apps/<host>/          mini programs, browser extensions
packages/             shared or published libraries, agent plugins
evals/                example sets and scoring for model features
tests/                journeys that cross surfaces; unit tests stay beside the code
scripts/              generators, checks and local tools
ops/                  OpenTofu stacks, runbooks, secret references
store/                store text and screenshots
prototype/            evidence only; nothing imports it
docs/                 scope, decisions, owners, launch status
.github/              workflows
```

**One surface only?** Keep the framework's own layout at the root (`src/`, `public/`, `Sources/`) and add `product.json`,
`docs/`, `brand/` and `ops/` as needed. Move to the full layout when a second surface arrives. Some tools also expect
their manifest at the root, such as a Swift package.

Create a folder when it has something in it. Rules that keep it workable:

- One command at the root runs setup, one runs every check. Each language keeps its own tool (pnpm workspaces, Cargo,
  Gradle, XcodeGen, uv); add a build system such as Turborepo or Bazel only when a measured problem asks for it.
- CI runs what a change affects, with one final job that is always required, so a skipped check cannot block or slip
  through. A change to `product.json`, tokens or a schema runs everything that reads it.
- Each surface deploys and versions on its own, by path. A web deploy does not wait for an app release.
- Parts meet only through the contract. No reaching into another folder's internals.
- Large binaries go to R2 or Git LFS.

Split a part out only for a stated reason: it must be public while the rest is private, it is used by several products
(a design system, a shared kit), or it needs different access,
or a tool fixes the repository's name or place (a Homebrew tap, an organisation's `.github`, public downloads of a
private app). Record that in `docs/decisions/`.

## Write the contract

1. Create the repository; complete `product.json` ([identity.md](../../../shared/identity.md)).
2. Fill in the owner table from [ssot.md](../../../shared/ssot.md) and keep it in `docs/ssot.md`.
3. Write each interface that two workstreams share: API schema, core interface, token role names, screen and route list,
   folder layout.
4. Copy the checklists for the chosen surfaces into `docs/launch.md`, one owner per item. Remove what does not apply, with
   a reason.
5. Commit. Workers branch from this commit.

**Gate:** two workers could build either side of any interface without talking to each other, and the user has approved the
stack, the running cost and the build plan.
