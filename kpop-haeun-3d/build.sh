#!/bin/sh
# build.sh sketch — 3D pop-up frames → mux the finished 2D master audio of kpop-haeun (same VO/timing, already −14 LUFS) → video-sketch.mp4
set -e
LIB=${LIB:-/root/lemo-opuscar}; HERE=$(cd "$(dirname "$0")" && pwd); D="$HERE/$1"
cd "$LIB"
node core/render/events.mjs "$D" --size 1080x1920
node core/render/video.mjs "$D" --fps 24 --workers ${WK:-4} --size 1080x1920 --out "$D/out/video.mp4"
ffmpeg -hide_banner -loglevel error -y -i "$D/out/video.mp4" -i "$HERE/../kpop-haeun/video-sketch.mp4" -map 0:v -map 1:a -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart "$HERE/video-$1.mp4"
ffmpeg -hide_banner -nostats -i "$HERE/video-$1.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E '^\s+(I|Peak):' | tr -s ' '
echo "→ $HERE/video-$1.mp4"
