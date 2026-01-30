#!/bin/bash
# Run on server: cd ~/apprised-marketing && bash do-build.sh
set -e
cd "$(dirname "$0")"
export NODE_OPTIONS=--openssl-legacy-provider
echo "Building..."
node ./node_modules/next/dist/bin/next build
echo "Build done."
