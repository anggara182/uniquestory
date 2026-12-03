#!/bin/bash
# usage: q4one.sh <id>  — build + thumbnail, log to out/queue4.log; waits for any previous build to finish (lock)
cd "$(dirname "$0")/.."
exec 9>"${TMPDIR:-/tmp}/jar-q4.lock"
flock 9
echo "== $1 start $(TZ=Asia/Jakarta date +%H:%M)" >> out/queue4.log
node tools/build.mjs --story $1 --workers 3 > out/$1/build.log 2>&1
node tools/thumbnail.mjs --story $1 --force >> out/$1/build.log 2>&1
echo "== $1 done $(TZ=Asia/Jakarta date +%H:%M) $(grep -o 'wrote .*video.mp4.*' out/$1/build.log | tail -1)" >> out/queue4.log
