#!/usr/bin/env bash
# Draws the pictures people see when a link is shared: one for the site, one per gift ride.
set -euo pipefail
cd "$(dirname "$0")"
draw() {
  local shot
  shot=$(mktemp --suffix=.png)
  google-chrome --headless --allow-file-access-from-files --hide-scrollbars --force-device-scale-factor=2 \
    --window-size=1200,630 --virtual-time-budget=4000 --screenshot="$shot" "file://$PWD/$1" 2>/dev/null
  ffmpeg -v error -y -i "$shot" -vf scale=1200:630:flags=lanczos -q:v 3 "../public/$2"
  rm "$shot"
}
draw share-card.html share.jpg
for ride in rover comet parachute; do draw "gift-card.html?$ride" "share-$ride.jpg"; done
