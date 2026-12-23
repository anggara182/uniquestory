#!/bin/sh
# build.sh <halftone|pixel|sketch> — events → frames → mix → master (−14 LUFS) → <dir>/<dir>.mp4
set -e
LIB=${LIB:-/root/lemo-opuscar}; HERE=$(cd "$(dirname "$0")" && pwd); D="$HERE/$1"
case $1 in halftone) ST=electro;; pixel) ST=chip;; sketch) ST=pop;; esac
cd "$LIB"
node core/render/events.mjs "$D" --size 1080x1920
node core/render/video.mjs "$D" --fps 24 --workers ${WK:-4} --size 1080x1920 --out "$D/out/video.mp4"
"$LIB/.venv/bin/python" "$HERE/mix.py" "$D" $ST --vo
sh "$HERE/master.sh" "$D/out/video.mp4" "$D/out/mix.wav" "$D/out/master.mp4"
ffmpeg -hide_banner -loglevel error -y -i "$D/out/master.mp4" -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart "$HERE/video-$1.mp4"
echo "→ $HERE/video-$1.mp4"
