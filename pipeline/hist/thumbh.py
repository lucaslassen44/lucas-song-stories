# python3 thumb.py <frame.png> <out.jpg> <top|bottom> "LINE1|LINE2|*YELLOW*"
import sys
from PIL import Image, ImageDraw, ImageFont
F='/home/user/brightside/node_modules/@fontsource/montserrat/files/montserrat-latin-900-normal.woff'
im=Image.open(sys.argv[1]).convert('RGB'); d=ImageDraw.Draw(im,'RGBA'); lines=sys.argv[4].split('|')
y0=150 if sys.argv[3]=='top' else 1210
d.rectangle([0,y0-30,1080,y0+130*len(lines)+20],fill=(12,8,26,245))
for i,l in enumerate(lines):
    yl=l.startswith('*'); t=l.strip('*'); size=140 if yl else 115
    f=ImageFont.truetype(F,size); w=d.textlength(t,font=f)
    while w>1000: size-=5; f=ImageFont.truetype(F,size); w=d.textlength(t,font=f)
    d.text(((1080-w)/2,y0+i*128),t,font=f,fill=(255,201,60) if yl else 'white',stroke_width=10,stroke_fill=(15,8,25))
im.save(sys.argv[2],quality=92)
