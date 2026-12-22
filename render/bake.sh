#!/usr/bin/env bash
# ./bake.sh <venus|earth|mars|jupiter|saturn|sun> <draft|final|slice|close>   (images land in ../out; slice is the cut piece on its own, close is the inside up close)
set -euo pipefail; cd "$(dirname "$0")"
planet="${1:?which planet?}"; q="${2:-draft}"
OIDN="${OIDN:-$HOME/Downloads/blender-5.2.2-linux-x64/lib}"
case "$planet" in earth) bg=0xFFC93C;; mars) bg=0xFFC2AE;; saturn) bg=0x9CCBF5;; venus) bg=0xFFAE33;; jupiter) bg=0xF9CFC4;; sun) bg=0xFF9A2E;; *) echo "no recipe for $planet"; exit 1;; esac
case "$q" in draft) a="600 14 .011";; final) a="1600 22 .005";; slice) a="640 20 .006 slice";; close) a="1500 18 .0045 close";; *) a="$q"; q=test;; esac
[ "$planet-$q" = sun-final ] && a="1500 16 .006"
bin="$(mktemp -d)"; trap 'rm -rf "$bin"' EXIT
g++ -std=c++20 -O3 -march=native -ffast-math -fno-finite-math-only -fwrapv -pthread -DPLANET="\"planets/$planet.h\"" bake.cpp -o "$bin/bake" "$OIDN/libOpenImageDenoise.so.2" -Wl,-rpath,"$OIDN" -Wl,--allow-shlib-undefined
o="../out/$planet-$q"
nice -n 10 "$bin/bake" "$o.pam" $a
ffmpeg -v error -y -i "$o.pam" "$o.png"; rm "$o.pam"
ffmpeg -v error -y -i "$o.png" -c:v libwebp -quality 88 "$o.webp"
ffmpeg -v error -y -i "$o.png" -filter_complex "color=$bg[b];[b][0]scale2ref[b][i];[b][i]overlay=shortest=1" -frames:v 1 "$o-on-colour.png"
