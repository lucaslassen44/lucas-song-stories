# sheet.sh <mode> <outname> <cols> <w> <times...>
M=$1; N=$2; C=$3; WD=$4; shift 4; T=$(echo "$@" | tr ' ' ',')
rm -rf qa/$N && NODE_PATH=/opt/node22/lib/node_modules node render.mjs --mode $M --stills $T --outdir qa/$N 2>&1 | grep -v "^\s*at " | grep -iE "error|fail" | head -5
python3 - "$N" "$C" "$WD" <<'PY'
import sys,glob
from PIL import Image, ImageDraw
n,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); fs=sorted(glob.glob(f'qa/{n}/*.png')); h=int(w*16/9)
s=Image.new('RGB',(w*c,h*((len(fs)+c-1)//c)))
for i,f in enumerate(fs):
    im=Image.open(f).resize((w,h)); ImageDraw.Draw(im).text((6,4),f.split('/t')[-1][:-4],fill='yellow'); s.paste(im,((i%c)*w,(i//c)*h))
s.save(f'qa/{n}.jpg',quality=85)
PY
