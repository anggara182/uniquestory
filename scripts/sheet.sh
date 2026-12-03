#!/bin/bash
# usage: sheet.sh out.png t1 t2 ... (12 max) from out/telolet-id
out=$1; shift; args=(); i=0; f=""; lay=""
for t in "$@"; do args+=(-i "still_$t.png"); f+="[$i]scale=270:-1[s$i];"; i=$((i+1)); done
n=$i; ins=""; for j in $(seq 0 $((n-1))); do ins+="[s$j]"; done
for j in $(seq 0 $((n-1))); do c=$((j%6)); r=$((j/6)); lay+="$((c*270))_$((r*480))|"; done
ffmpeg -v error -y "${args[@]}" -filter_complex "${f}${ins}xstack=inputs=$n:layout=${lay%|}:fill=black" "$out"
