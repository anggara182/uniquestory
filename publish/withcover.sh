#!/bin/sh
# Prepend the cover (publish/covers/<id>.jpg) as the first 3 frames (0.125 s at 24 fps) of <id>/video-sketch.mp4,
# so every platform's auto thumbnail (frame 0) shows the cover. Audio is delayed by the same 0.125 s.
# usage: sh publish/withcover.sh <id>   → publish/final/<id>.mp4
set -e
id=$1; here=$(dirname "$0"); src="$here/../$id/video-sketch.mp4"; cov="$here/covers/$id.jpg"; mkdir -p "$here/final"
ffmpeg -loglevel error -y -loop 1 -framerate 24 -t 0.125 -i "$cov" -i "$src" -filter_complex \
 "[0:v]scale=1080:1920,setsar=1,format=yuv420p,fps=24[c];[1:v]setsar=1,format=yuv420p,fps=24[m];[c][m]concat=n=2:v=1:a=0[v];[1:a]adelay=125:all=1[a]" \
 -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$here/final/$id.mp4"
echo "$here/final/$id.mp4"
