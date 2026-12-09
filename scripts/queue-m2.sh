#!/bin/bash
# queue-m2.sh : keeps building every id listed in out/queue-m2.list whose video is missing or older than its story
# (one build at a time, lock), then a thumbnail; polls the list every 30 s for up to 8 h. Log: out/queue-m2.log
cd "$(dirname "$0")/.."
exec 9>"${TMPDIR:-/tmp}/queue-m2.lock"; flock -n 9 || exit 0
end=$(( $(date +%s) + 28800 ))
while [ $(date +%s) -lt $end ]; do
  did=0
  for id in $(cat out/queue-m2.list 2>/dev/null); do
    if [ -f out/$id/video.mp4 ] && [ out/$id/video.mp4 -nt stories/$id.js ] && [ out/$id/video.mp4 -nt stories/$id.vo.js ]; then continue; fi
    mkdir -p out/$id; echo "== $id start $(TZ=Asia/Jakarta date +%H:%M)" >> out/queue-m2.log
    node tools/build.mjs --story $id --workers 3 > out/$id/build.log 2>&1
    node tools/thumbnail.mjs --story $id --force >> out/$id/build.log 2>&1
    echo "== $id done $(TZ=Asia/Jakarta date +%H:%M) $(grep -o 'wrote .*video.mp4.*' out/$id/build.log | tail -1)" >> out/queue-m2.log
    did=1; break
  done
  [ $did = 0 ] && sleep 30
done
