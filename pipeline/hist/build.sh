#!/bin/bash
# build.sh <key> <mood> "<cuts>" "<sfx>"
cd /home/user/brightside; export NODE_PATH=/opt/node22/lib/node_modules
K=$1; D=hist/$K; END=$(python3 -c "import json;print(json.load(open('$D/timeline.json'))['end'])")
node render.mjs --mode h_$K --qa --from 0 --to $END --fps 30 --out qa/boxes_$K.json >/dev/null 2>&1
python3 qa/check.py qa/boxes_$K.json > $D/qa.txt
node render.mjs --mode h_$K --from 0 --to $END --fps 30 --workers 4 --out $D/video.mp4 2>&1 | grep -v "^\s*at " | tail -1
python3 hist/gen_music.py $D/song.wav $END $2
./finalize.sh $D $K "$3" "$4" >/dev/null 2>&1
ls -la $D/*.mp4 | awk '{print $5, $9}'; cat $D/qa.txt
