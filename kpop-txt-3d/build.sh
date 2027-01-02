#!/bin/sh
# build.sh sketch — 3D pop-up frames → mux with the original TXT master audio (kpop-txt, same VO/timing, −14 LUFS) → video-sketch.mp4
set -e
LIB=${LIB:-/root/lemo-opuscar}; HERE=$(cd "$(dirname "$0")" && pwd); D="$HERE/$1"
cd "$LIB"
node core/render/video.mjs "$D" --fps 24 --workers ${WK:-2} --size 1080x1920 --out "$D/out/video.mp4"
ffmpeg -hide_banner -loglevel error -y -i "$D/out/video.mp4" -i "$HERE/audio-master.m4a" -map 0:v -map 1:a -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart "$HERE/video-$1.mp4"
echo "→ $HERE/video-$1.mp4"
