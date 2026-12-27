#!/usr/bin/env bash
set -eu
root="$PWD"
(cd "${1:-dist}" && exec python3 "$root/tests/server.py") &
pid=$!
trap 'kill "$pid" || true' EXIT
for i in {1..40}; do
  if curl -fsS http://127.0.0.1:4191/ >/dev/null 2>&1; then break; fi
  sleep .25
done
kill -0 "$pid"
node "tests/${2:-navigation}.cjs"
