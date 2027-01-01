# Infra

Default: Cloudflare for DNS, site, API, storage and mail. It is a default, not a requirement. The user's preferences win;
Vercel is a sound choice for a Next.js site, and an existing project on Vercel is not a finding in an audit. Pick one
host per site and record it in the contract.

| Need | Use |
|---|---|
| Site and API | Workers |
| Relational data | D1; Postgres when the product needs extensions or heavy queries |
| Files and images | R2 with a custom domain |
| Cache and flags | KV |
| One writer per entity, coordination | Durable Objects |
| Long or native jobs | Workflows or a Cloudflare container |
| Private admin pages | Cloudflare Access |
| Long-running Python services | Docker on a server the user has, or a managed container host |
| Private tools for one person | A machine at home behind a private network, such as Tailscale |

## Set up, in this order

- [ ] Tools and logins checked with `doctor.py --for infra --online`, not assumed.
- [ ] `tofu fmt -check`, `tofu validate` and a saved plan before any apply. Applying waits for the user.
- [ ] Zone in Cloudflare; canonical host live; `www` redirects.
- [ ] OpenTofu state bucket with encrypted state, then stacks for `cloudflare`, `github` and, if used, `google`.
- [ ] Workers, routes and bindings stay in `wrangler.jsonc`. DNS, buckets, rules and tokens stay in OpenTofu.
- [ ] Secrets in a password manager or the host's secret store; only references are committed. One narrow token per job.
- [ ] Never list processes with their arguments (`ps -ef`, `pgrep -fl`) or print the environment: secrets show up in both. Use `pgrep -x` or `lsof -ti :<port>`.
- [ ] GitHub: ruleset on `main`, required checks, squash merge. Pin third-party actions by commit.
- [ ] Deploy on merge to `main`, followed by a smoke test. Write down how to roll back.

A small site needs no more than this in `ops/cloudflare/main.tf`; keep the domain in one variable fed from `product.json`:

```hcl
terraform {
  required_version = ">= 1.8"
  required_providers {
    cloudflare = { source = "cloudflare/cloudflare", version = "~> 5.0" }
  }
}
variable "account_id" { type = string }
variable "domain" { type = string }
variable "worker" { type = string }

resource "cloudflare_zone" "site" {
  account = { id = var.account_id }
  name    = var.domain
}
resource "cloudflare_workers_custom_domain" "site" {
  account_id = var.account_id
  zone_id    = cloudflare_zone.site.id
  hostname   = var.domain
  service    = var.worker
}
```

`tofu init -backend=false && tofu validate` needs no account.

## Mail

- [ ] Email Routing forwards the product addresses to an inbox someone reads.
- [ ] Outgoing mail through Cloudflare Email Service. Send a test and check SPF, DKIM and DMARC.
- [ ] A domain that never sends mail publishes `v=spf1 -all` and a DMARC reject policy.

## Keep it running

- [ ] A check from outside every few minutes, with mail on failure and on recovery.
- [ ] Backups for anything users would miss, kept with a second provider, with one restore actually tested.
- [ ] Spending alerts on Cloudflare and Google; daily quota caps on paid APIs. An alert does not stop spending.
- [ ] Rate limits on sign-in, writes, uploads and any endpoint that costs money.
- [ ] `/.well-known/security.txt` with a contact that works.
- [ ] A short runbook for what no provider can manage: Apple, Play, Search Console, OAuth consent.
