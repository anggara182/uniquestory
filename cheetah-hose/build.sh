#!/bin/sh
# One command: VO wav → events → frames → mix → master (−14 LUFS) → cheetah-hose.mp4. Nothing is generated: the VO is the cheetah-fakta take.
set -e
LIB=${LIB:-/root/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd)
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the Lemo-Opuscar library folder"; exit 1; }
[ -f "$HERE/vo/vo.wav" ] || ffmpeg -hide_banner -loglevel error -y -i "$HERE/../cheetah-fakta/vo/raw/full.mp3" -filter:a atempo=1.12 -ar 48000 -ac 1 "$HERE/vo/vo.wav"
cd "$LIB"
node core/render/events.mjs "$HERE" --size 1080x1920
node core/render/video.mjs "$HERE" --fps 24 --workers 4 --size 1080x1920 --out "$HERE/out/video.mp4"
"$LIB/.venv/bin/python" "$HERE/mix.py"
sh "$HERE/master.sh" "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4"
ffmpeg -hide_banner -loglevel error -y -i "$HERE/out/master.mp4" -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart "$HERE/cheetah-hose.mp4"
"$LIB/.venv/bin/python" core/render/srt.py "$HERE/vo/cues.json" "$HERE/subtitles_id.srt"
