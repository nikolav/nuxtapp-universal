#!/usr/bin/env bash
set -euo pipefail

# Git Bash / MSYS fix: do NOT convert /app -> C:/Program Files/Git/app
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL="*"

docker run --rm --init \
  -p 3000:3000 \
  -e NITRO_HOST=0.0.0.0 \
  -e NITRO_PORT=3000 \
  -w /app \
  -v "$(pwd):/app" \
  -v nuxt_node_modules_rtbdy17oyoobcmic9:/app/node_modules \
  node:22.23.5 \
  node .output/server/index.mjs
