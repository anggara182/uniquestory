#!/bin/bash
# QC of a finished episode: size, length, loudness, decode errors, contact sheet (out/<id>/qc.jpg), copy to the delivery folder.
# usage: scripts/inkqc.sh <id> [delivery dir]
cd "$(dirname "$0")/.."; id=$1; v=out/$id/video.mp4; dst=${2:-/mnt/project-files/format-v4}
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$v")
ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 "$v"; echo "dur $d"
ffmpeg -nostdin -hide_banner -i "$v" -vn -af ebur128 -f null - 2>&1 | tail -8 | grep "I:" &
ffmpeg -nostdin -v error -i "$v" -an -vf "fps=28/$d,scale=200:-2,tile=14x2:padding=4" -frames:v 1 -y "out/$id/qc.jpg" &
wait
mkdir -p "$dst"; cp "$v" "$dst/$id.mp4"; for t in out/$id/thumb*.jpg; do [ -f "$t" ] && cp "$t" "$dst/$id-cover.jpg"; done; ls -la "$dst/$id"*
