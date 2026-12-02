#!/bin/bash
# Deploy origin/main to cvjecarnica-hilari.hr over SSH (s040.cubrad.eu:22022).
# On the server: pull origin/main into ~/repositories/cvjecarnica-hilari, then run
# the deployment tasks from .cpanel.yml (same as cPanel "Deploy HEAD Commit").
# SSH avoids the host's Imunify WebShield, which blocks cPanel API calls from scripts.
# Key: ~/.ssh/hilari-deploy (authorized for cvjecarn in cPanel → SSH Access).
set -euo pipefail

SSH=(ssh -o BatchMode=yes -o IdentitiesOnly=yes -o ConnectTimeout=15 -p 22022 -i "$HOME/.ssh/hilari-deploy" cvjecarn@s040.cubrad.eu)

cd "$(dirname "$0")"
git fetch -q origin main
if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then
  echo "Local HEAD differs from origin/main; push first." >&2
  exit 1
fi
want=$(git rev-parse origin/main)

"${SSH[@]}" bash -s -- "$want" <<'REMOTE'
set -euo pipefail
want=$1
cd ~/repositories/cvjecarnica-hilari
git fetch -q origin main
git reset -q --hard origin/main
got=$(git rev-parse HEAD)
[ "$got" = "$want" ] || { echo "Server pulled $got, expected $want" >&2; exit 1; }
# Run the "- " task lines under deployment.tasks in .cpanel.yml, in order.
tasks=$(sed -n '/^ *tasks:/,$p' .cpanel.yml | sed -n 's/^ *- //p')
[ -n "$tasks" ] || { echo "No deployment tasks found in .cpanel.yml" >&2; exit 1; }
bash -euo pipefail -c "$tasks"
for f in index.html .htaccess main.js; do
  cmp -s "$f" "/home/cvjecarn/public_html/$f" || { echo "Mismatch after deploy: $f" >&2; exit 1; }
done
echo "Deployed ${want:0:7}"
REMOTE
