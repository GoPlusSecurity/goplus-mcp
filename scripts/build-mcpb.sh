#!/usr/bin/env bash
#
# Build the GoPlus MCP Bundle (.mcpb) for one-click installation in Claude
# Desktop and for submission to the Claude connector directory.
#
# The resulting bundle is fully self-contained: it carries the compiled server
# in dist/ together with its production dependencies, so the end user needs no
# Node toolchain beyond the runtime.
#
# Usage: ./scripts/build-mcpb.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

VERSION="$(node -p "require('./package.json').version")"
OUT="goplus-mcp-${VERSION}.mcpb"

echo "==> Validating manifest"
npx --yes @anthropic-ai/mcpb@latest validate manifest.json

echo "==> Compiling TypeScript"
npm run build

echo "==> Installing production dependencies"
npm ci --omit=dev

echo "==> Packing ${OUT}"
rm -f "$OUT"
npx --yes @anthropic-ai/mcpb@latest pack . "$OUT"

echo "==> Restoring full dependency tree"
npm install

echo
echo "Built ${OUT}"
