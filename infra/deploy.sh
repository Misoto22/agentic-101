#!/usr/bin/env bash
#
# Build the site and publish it. Usage: infra/deploy.sh   (any arguments go to `wrangler deploy`, such as --dry-run)
# Needs the same private.env as tofu.sh.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
[ -f "$here/private.env" ] || { echo "Copy infra/private.env.example to infra/private.env and fill it in." >&2; exit 2; }
cd "$here/.."
pnpm run check
exec op run --env-file="$here/private.env" -- bash -c 'CLOUDFLARE_API_TOKEN="$TF_VAR_workers_token" exec pnpm exec wrangler deploy "$@"' deploy "$@"
