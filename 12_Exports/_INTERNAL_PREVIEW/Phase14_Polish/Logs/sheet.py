# usage: sheet.py out.png cols scale dir:frame[:x0,y0,x1,y1] ...   (dir aliases: B=baseline main, BS=baseline silent, N=new main, NS=new silent)
import sys
from PIL import Image, ImageDraw, ImageFont
A={'B':'C:/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/6f78b995-1f2c-4342-b888-d8e8430ed863/scratchpad/p13/main',
   'BS':'C:/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/6f78b995-1f2c-4342-b888-d8e8430ed863/scratchpad/p13/silent',
   'N':'C:/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/a0d37479-1c01-4ca8-90c9-6326c1dfd622/scratchpad/p14/main',
   'NS':'C:/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/a0d37479-1c01-4ca8-90c9-6326c1dfd622/scratchpad/p14/silent'}
out,cols,sc=sys.argv[1],int(sys.argv[2]),float(sys.argv[3])
tiles=[]
for spec in sys.argv[4:]:
    parts=spec.split(':'); d=A.get(parts[0],parts[0]); f=int(parts[1])
    im=Image.open(f"{d}/element-{f:04d}.png").convert('RGB')
    if len(parts)>2: im=im.crop(tuple(int(v) for v in parts[2].split(',')))
    im=im.resize((max(1,int(im.width*sc)),max(1,int(im.height*sc))),Image.LANCZOS)
    tiles.append((f"{parts[0]} f{f}",im))
w=max(t[1].width for t in tiles); h=max(t[1].height for t in tiles)+22
rows=(len(tiles)+cols-1)//cols
S=Image.new('RGB',(cols*(w+6),rows*(h+6)),(60,60,60)); D=ImageDraw.Draw(S)
try: F=ImageFont.truetype('arial.ttf',16)
except: F=None
for i,(lab,im) in enumerate(tiles):
    x=(i%cols)*(w+6); y=(i//cols)*(h+6); S.paste(im,(x,y+22)); D.text((x+4,y+3),lab,fill=(255,255,0),font=F)
S.save(out)
