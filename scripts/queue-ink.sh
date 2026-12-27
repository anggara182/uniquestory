#!/bin/bash
# Render ink stories one after another in the background: scripts/queue-ink.sh   (ids are read from out/queue-ink.list, append while it runs)
cd "$(dirname "$0")/.."; touch out/queue-ink.list
while pgrep -f "tools/build.mjs" > /dev/null; do sleep 2; done; n=0
while id=$(sed -n "$((n + 1))p" out/queue-ink.list); do [ -z "$id" ] && { sleep 5; continue; }; n=$((n + 1)); [ -f "out/$id/done" ] && continue
  node tools/build.mjs --story "$id" --workers 4 --crf 20 > "out/$id.log" 2>&1 && node tools/thumbnail.mjs --story "$id" >> "out/$id.log" 2>&1 && touch "out/$id/done"; done
