#!/usr/bin/env bash
set -euo pipefail

# Git Bash / MSYS fix: do NOT convert /app -> C:/Program Files/Git/app
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL="*"

# Remove stale output before build to avoid cross-platform contamination
rm -rf .output .nuxt

docker run --rm \
  -w /app \
  -v "$(pwd):/app" \
  -v nuxt_node_modules_et3bhpu:/app/node_modules \
  -v nuxt_cache_et3bhpu:/root/.cache/nuxt \
  -v nuxt_npm_cache_et3bhpu:/root/.npm \
  node:22-slim \
  bash -c '
    if [ -f package-lock.json ]; then
      npm ci --no-audit --no-fund
    else
      npm i --no-audit --no-fund
    fi
    npm run generate:nuxt
  '
