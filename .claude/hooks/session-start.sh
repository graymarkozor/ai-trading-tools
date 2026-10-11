#!/bin/bash
# SessionStart hook for Claude Code cloud sessions.
# Prepares the working copy with the shared setup command (PROJECT_GUIDE.md,
# "Commandes"): it only installs when a declared dependency changed.
set -euo pipefail

# Local sessions (your own computer) are left alone.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR"
# Keep only the end of pip's output: hook output is added to the session context.
python3 tools/project.py setup 2>&1 | tail -n 20

# Make `python3` mean the project's .venv for the rest of the session,
# so `python3 -m data.fetch_price` finds ccxt.
if [ -n "${CLAUDE_ENV_FILE:-}" ]; then
  echo "export PATH=\"$CLAUDE_PROJECT_DIR/.venv/bin:\$PATH\"" >> "$CLAUDE_ENV_FILE"
fi
