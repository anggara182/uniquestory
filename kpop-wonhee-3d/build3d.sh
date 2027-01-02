#!/bin/sh
# build3d.sh — render the 3D frames, then reuse the finished 2D master's audio (same VO, same timing) → video-sketch.mp4
set -e
LIB=${LIB:-/root/lemo-opuscar}; HERE=$(cd "$(dirname "$0")" && pwd); D="$HERE/sketch"
cd "$LIB"
node core/render/events.mjs "$D" --size 1080x1920
node core/render/video.mjs "$D" --fps 24 --workers ${WK:-2} --size 1080x1920 --out "$D/out/video.mp4"
ffmpeg -hide_banner -loglevel error -y -i "$D/out/video.mp4" -i "$HERE/../kpop-wonhee/video-sketch.mp4" -map 0:v -map 1:a -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart "$HERE/video-sketch.mp4"
echo "→ $HERE/video-sketch.mp4"
