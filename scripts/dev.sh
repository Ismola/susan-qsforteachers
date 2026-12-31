#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")/.."

if ! command -v node >/dev/null 2>&1; then
  for qs_node_bin in "$HOME"/.local/share/qsforteachers-tooling/node-v*/bin; do
    if [ -x "$qs_node_bin/node" ]; then
      export PATH="$qs_node_bin:$PATH"
      break
    fi
  done
fi

exec npm run dev -- "$@"
