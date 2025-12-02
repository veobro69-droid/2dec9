#!/usr/bin/env bash

# Small script to run headless screenshots at defined breakpoints for visual diffs.

set -euo pipefail

URL=${1:-http://localhost:3000}
OUT_DIR=${2:-comparisons}

mkdir -p "$OUT_DIR"

node scripts/capture-screenshots.js "$URL" "$OUT_DIR"


