#!/bin/bash
# usage: hist/thumb_one.sh key
cd /home/user/brightside; K=$1; SP=/tmp/claude-0/s/900737283133/scratchpad
case $K in
 emu) T=5.95; P=top; L="AUSTRALIA LOST|*A WAR TO EMUS*";;
 moon) T=8.9; P=top; L="WHAT IF THE|*MOON VANISHED?*";;
 dance) T=5.9; P=top; L="THE DANCING|*PLAGUE OF 1518*";;
 blackhole) T=4.6; P=top; L="WHAT IF YOU FELL|*INTO A BLACK HOLE?*";;
 molasses) T=32.2; P=top; L="A KILLER WAVE|*OF MOLASSES*";;
 spin) T=3.5; P=top; L="WHAT IF EARTH|*STOPPED SPINNING?*";;
 rabbits) T=5.57; P=top; L="NAPOLEON VS|*RABBITS*";;
 yamaguchi) T=3.73; P=bottom; L="HE SURVIVED|*BOTH ATOMIC BOMBS*";;
 jump) T=17.65; P=top; L="WHAT IF EVERYONE|*JUMPED AT ONCE?*";;
 sleep) T=2.29; P=top; L="WHAT IF YOU|*NEVER SLEPT?*";;
esac
ffmpeg -v error -y -ss $T -i hist/$K/video.mp4 -frames:v 1 $SP/${K}_t.png && python3 hist/thumbh.py $SP/${K}_t.png hist/$K/thumbnail.jpg $P "$L"
