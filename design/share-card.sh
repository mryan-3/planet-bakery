#!/usr/bin/env bash
# Draws share-card.html into the picture people see when a link is shared.
set -euo pipefail
cd "$(dirname "$0")"
shot=$(mktemp --suffix=.png)
google-chrome --headless --allow-file-access-from-files --hide-scrollbars --force-device-scale-factor=2 \
  --window-size=1200,630 --virtual-time-budget=4000 --screenshot="$shot" "file://$PWD/share-card.html" 2>/dev/null
ffmpeg -v error -y -i "$shot" -vf scale=1200:630:flags=lanczos -q:v 3 ../public/share.jpg
rm "$shot"
