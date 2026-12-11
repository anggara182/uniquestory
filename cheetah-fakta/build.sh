#!/bin/sh
# One command: events → frames → mix → master (−14 LUFS) → cheetah-fakta.mp4
# The VO (vo/vo.wav, vo/words.json) is already made: one ElevenLabs take, see vo/README.
set -e
LIB=${LIB:-/root/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd)
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the Lemo-Opuscar library folder"; exit 1; }
cd "$LIB"
node core/render/events.mjs "$HERE" --size 1080x1920
node core/render/video.mjs "$HERE" --fps 24 --workers 4 --size 1080x1920 --out "$HERE/out/video.mp4"
"$LIB/.venv/bin/python" "$HERE/mix.py"
sh "$HERE/master.sh" "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/cheetah-fakta.mp4"
"$LIB/.venv/bin/python" core/render/srt.py "$HERE/vo/cues.json" "$HERE/subtitles_id.srt"
