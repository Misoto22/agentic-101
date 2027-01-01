# Service

An API, worker, MCP server, scheduled job or data pipeline, with or without a screen of its own. Read with
[infra.md](infra.md), which covers hosting, secrets, backups and monitoring.

## Contract

- [ ] One schema owns the interface: OpenAPI, or the shared types it is generated from. Clients are generated.
- [ ] CI fails on a breaking change to a published interface. Write down the versioning and removal policy.
- [ ] One error format with stable codes; pagination, limits, time zones and units stated in the schema.
- [ ] MCP server: tool descriptions say when to use each tool; read and write tools are separate; results are bounded.

## Data

- [ ] Migrations only, run by the deploy, and safe while the old version still runs.
- [ ] Each table or bucket has one writer. Say how long data is kept and how a person's data is deleted.
- [ ] Jobs can run twice without harm. Retries back off; a job that keeps failing raises an alert.
- [ ] External sources: licence, rate limit, and what happens when the source is stale or changes shape.

## Security

- [ ] Every route has a stated access rule, denied by default. Private services sit behind Access or Tailscale.
- [ ] Input validated at the edge; rate limits by caller; spending caps on paid upstreams, model calls included.
- [ ] Logs hold no secrets or personal data.

## Run

- [ ] One command starts it locally with sample data.
- [ ] Health endpoint that checks real dependencies, watched from outside.
- [ ] Every route and job timed, as in [observability.md](observability.md). Load test only if there is a stated target.
- [ ] Deploy, smoke test and rollback each tried once.

## If others use it

- [ ] Reference docs generated from the schema, a quick start that works when pasted, a changelog.
- [ ] Status and support address; terms, and a privacy policy if it handles personal data.
- [ ] A small site for the name, docs and search ([web.md](web.md), [growth.md](growth.md)).

A private service skips this last group, icons and most of brand.md. It still needs a name, one owner per fact,
backups and monitoring.
