# Infrastructure

The site is a folder of files on Cloudflare's network. A small Worker answers only the requests that match no file.

| Owner | What |
| --- | --- |
| wrangler | The Worker and the site's files: `wrangler.jsonc`, published by CI on every push to `main` |
| OpenTofu | Everything around it: the address, the `www` redirect, DNS records, DNSSEC, transport settings, the rule that lets AI crawlers in, and Web Analytics |

Keep each thing in one place only, or the two tools undo each other's changes.

## Use

Needs OpenTofu (the version in `.opentofu-version`) and the 1Password CLI.

```bash
cp infra/private.env.example infra/private.env   # then fill it in; Git ignores it
infra/deploy.sh                                  # first, because the address needs a Worker to point at
infra/tofu.sh init
infra/tofu.sh plan -out=site.tfplan              # read it
infra/tofu.sh apply site.tfplan
```

CI never runs OpenTofu: read and apply its changes by hand.

Creating the Web Analytics site needs Account Settings Write, which can also change who belongs to the account. To keep that out of the token, add the site in the Cloudflare dashboard (Web Analytics, automatic setup) and import it: `infra/tofu.sh import cloudflare_web_analytics_site.site ACCOUNT_ID/SITE_TAG`.

DNSSEC stays `pending`, and shows up in every plan, until the registry has published the key.

## Publishing the site

A push to `main` that passes the checks is published by the `deploy` job in `.github/workflows/ci.yml`. The job needs two Actions secrets in the repository:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`: the token that `private.env` calls `TF_VAR_workers_token`

`infra/deploy.sh` publishes from a local machine, for the first deployment or when CI is unavailable.

## The waiting list

`/api/waitlist` keeps addresses in the D1 database `agentic-101`. The Worker only needs the binding in `wrangler.jsonc`, so the CI token has no D1 permission. A new file in `worker/migrations` must be applied by hand before the code that needs it is published: `pnpm exec wrangler d1 migrations apply agentic-101 --remote`. To count the list by country:

```bash
pnpm exec wrangler d1 execute agentic-101 --remote --command "SELECT country, count(*) FROM waitlist GROUP BY country"
```

Nothing here sends mail. The domain's DNS says so too (`main.tf`), so change that before writing to the list.

## After the first deployment

- Add the domain in Google Search Console, put the TXT value it gives into `search_verification`, apply, and submit `/sitemap.xml`.
- Bing Webmaster Tools checks `public/BingSiteAuth.xml`. Keep the file: without it the site loses its verification. Submit the sitemap there too.
- CI tells Bing and others which pages changed after every deployment. After `infra/deploy.sh`, run `node scripts/indexnow.mjs https://agentic101.org` yourself: it sends every page.

## What stays out of this repository

This repository is public. The account id, the state bucket, the names of vault items and every credential live in `private.env`, in 1Password and, for the two that CI needs, in GitHub Actions secrets. State is encrypted before it leaves the machine.
