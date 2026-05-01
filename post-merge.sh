#!/bin/bash
# Runs automatically after a task is merged into main.
# Keep this idempotent, non-interactive, and fast.
set -e

# Sync JS dependencies in case a merged task added or updated a package.
# package-lock.json is the source of truth; --no-audit/--no-fund keep this quiet.
npm install --no-audit --no-fund
