# finalize.sh <dir> <Name> <cuts> <sfx>
D=$1; N=$2
python3 mixer.py $D $D/song.wav "$3" "$4" && cd $D && \
ffmpeg -v error -y -i video.mp4 -i mix_noSong.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ${N}_UPLOAD_noSong.mp4 && \
ffmpeg -v error -y -i ${N}_UPLOAD_noSong.mp4 -i mix_preview.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart ${N}_PREVIEW_withSong.mp4 && \
mkdir -p chk && ffmpeg -v error -y -i ${N}_UPLOAD_noSong.mp4 -vf "fps=1/1.5,scale=135:240,tile=11x4" -frames:v 1 chk/pass1.jpg && ls -la ${N}_*.mp4
