#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to the evidence output directory}"
/usr/bin/time -p test -f capture-browser.mjs
/usr/bin/time -p node --check capture-browser.mjs
/usr/bin/time -p node capture-browser.mjs
