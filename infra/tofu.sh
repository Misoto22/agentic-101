#!/usr/bin/env bash
#
# Run OpenTofu with this site's credentials. Usage: infra/tofu.sh plan
#
# private.env names where each value is kept (1Password references, never values) and holds the ids that
# do not belong in a public repository. Git ignores it. private.env.example lists what it needs.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
[ -f "$here/private.env" ] || { echo "Copy infra/private.env.example to infra/private.env and fill it in." >&2; exit 2; }
exec op run --env-file="$here/private.env" -- bash -c '
  cd "$0"
  if [ "${1:-}" = init ]; then shift; set -- init -backend-config="bucket=$STATE_BUCKET" -backend-config="endpoints={s3=\"$STATE_ENDPOINT\"}" "$@"; fi
  exec tofu "$@"' "$here" "$@"
