#!/bin/bash
# hist/remix.sh <key> <style> <cuts> <big> <sfx>  -> new catchy beat + sfx, remux final video
cd /home/user/brightside; K=$1; D=hist/$K
END=$(python3 -c "import json;print(json.load(open('$D/timeline.json'))['end'])")
python3 hist/gen_beat.py $D/song.wav $END $2 "$3" "$4" >/dev/null
python3 hist/mixer2.py $D $D/song.wav "$3" "$5" >/dev/null
ffmpeg -v error -y -i $D/${K}_UPLOAD_noSong.mp4 -i $D/mix_preview.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $D/${K}_FINAL.mp4 && echo "final $D/${K}_FINAL.mp4"
