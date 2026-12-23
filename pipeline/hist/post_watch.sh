#!/bin/bash
cd /home/user/brightside
for k in emu moon; do [ -f hist/$k/thumbnail.jpg ] || hist/thumb_one.sh $k; done
todo="dance blackhole molasses spin rabbits yamaguchi jump sleep"
while [ -n "$todo" ]; do
  left=""
  for k in $todo; do
    if [ -f hist/$k/${k}_PREVIEW_withSong.mp4 ] && ! pgrep -f "build.sh $k " >/dev/null; then
      hist/remix_one.sh $k && hist/thumb_one.sh $k && echo "DONE $k $(date +%T)"
    else left="$left $k"; fi
  done
  todo=$(echo $left); [ -n "$todo" ] && sleep 30
done
echo ALL_DONE
