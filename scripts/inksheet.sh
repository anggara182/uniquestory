#!/bin/bash
# contact sheet of an ink story: scripts/inksheet.sh <id> <scale> <t1,t2,…> <out.jpg> [cols]  (4 browsers in parallel)
id=$1; IFS=, read -ra T <<< "$3"; n=${#T[@]}; for k in 0 1 2 3; do l=(); for ((i=k;i<n;i+=4)); do l+=("${T[i]}"); done; [ ${#l[@]} -gt 0 ] && timeout 170 node tools/render.mjs --story $id --scale $2 --stills $(IFS=,; echo "${l[*]}") 2>&1 | grep -v wrote & done; wait
f=(); for t in "${T[@]}"; do f+=("out/$id/still_$(printf %.2f $t).png"); done; montage "${f[@]}" -tile ${5:-7}x -geometry +4+4 -quality 88 $4
