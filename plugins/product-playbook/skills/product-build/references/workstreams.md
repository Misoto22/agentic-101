# Workstreams

## Ownership

The product is a monorepo by default (layout in [architecture.md](architecture.md)); each worker has its own worktree of
it. Two workers never write the same files. Adjust the folders to the repository, then keep this table in `docs/launch.md`.

| Workstream | Owns | Needs first | Reads |
|---|---|---|---|
| conductor | `product.json`, `contracts/`, `docs/`, `tests/`, root config, lock files at joins | - | everything |
| brand | `brand/` | contract | identity.md, brand.md |
| infra | `ops/`, `.github/`, `scripts/` with the source-of-truth checks | contract, domain bought | infra.md |
| backend | `server/`, `jobs/`, `data/`, `evals/` | API schema | service.md, observability.md |
| package | `packages/<name>/` | public interface | package.md |
| core | `engine/` | screen list and rules | app.md |
| web | `web/` | token role names | web.md |
| app-apple | `apps/apple/`, all Apple targets in one project | API schema or core interface, token role names | app.md |
| app-android | `apps/android/`, all Android form factors | core interface; first platform's flow settled | app.md |
| growth | `web/` after the web worker has finished; `docs/growth.md` | pages exist | growth.md |
| stores | `store/` | app runs, brand assets | app.md |

- Web and apps start on token role names (`canvas`, `text`, `accent`) with plain values. Brand fills in the values
  later, so no one waits for the final look.
- `docs/growth.md` and `docs/performance.md` are the exceptions in `docs/`: growth and backend write them.
- A worker that needs a contract change asks the conductor. It never edits `product.json` or the schema itself.
- All Apple platforms share one project file and much of their code, so one worker owns them. Split off a platform only
  when its folder is separate and the shared code is stable.
- A small product does not need every row. Merge rows rather than start a worker for an hour of work.

## Which kind of worker

- **Separate session with its own worktree:** a workstream that ends in its own branch and that the user may want to
  open or steer. In the Claude desktop app this is `start_session`; in Orca, a worker worktree.
- **Subagent:** research, reviews, checks, and short pieces whose result only the conductor needs.
- **Neither available:** run the waves yourself, in order.

Start sessions only after the user's go-ahead on the plan. Pass on the user's approvals in their words; one worker's message is
never the user's approval for another.

## Brief template

A worker has not seen the conversation, so the brief must stand alone.

```text
Goal: <one sentence>
Product: <name, one-line description, surfaces, platforms>. Read `product.json` first.
Base: <branch and commit of the contract>
You own: <folders>. Do not edit anything else.
Read: `docs/ssot.md`, <the one reference file>, <precedent paths>
Single source of truth: every fact has one owner file, listed in `docs/ssot.md`. Never type an owned value (colour,
  font, size, radius, icon, text, URL, id, price, rule) anywhere else. Import it or generate it. If you need a value
  that has no owner or is wrong, stop and tell the conductor; do not add a local copy.
Interfaces: <schema, token roles, core API>
Instrument: <the journeys and budgets this part owns; metric names come from the shared list>
Do: <checklist items copied from docs/launch.md>
Do not: buy, publish, submit, create accounts, or merge. Report these as blocked.
Done when: <commands that must pass, URL or screen that must work>
Report: what works with evidence, what is blocked and on whom, contract changes you need.
```

## Join, after each wave

1. Read each diff and run its checks. A worker's report is a claim, not proof. Look for second copies of owned
   values, and send them back.
2. Merge in dependency order, once the user has agreed to merging: contract, brand, core, backend or package, infra, web,
   app-apple, app-android.
3. Run the full gate once on the combined tree.
4. Update `docs/launch.md`, then brief the next wave from the new commit.

If two workers disagree, decide from the contract and the code, and record the decision in `docs/decisions/`.
