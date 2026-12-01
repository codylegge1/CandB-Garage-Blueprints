#!/bin/bash
set -e
pnpm install --frozen-lockfile
pnpm --filter @workspace/db push || echo "db push skipped"
