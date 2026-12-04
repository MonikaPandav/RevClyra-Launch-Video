# before/after: ba.py out.png scale label:dirB:dirN:frame:x0,y0,x1,y1 ...
import sys
from PIL import Image, ImageDraw, ImageFont
SPB='C:/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/6f78b995-1f2c-4342-b888-d8e8430ed863/scratchpad/p13'
SPN='C:/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/a0d37479-1c01-4ca8-90c9-6326c1dfd622/scratchpad/p14'
out,sc=sys.argv[1],float(sys.argv[2]); F=ImageFont.truetype('arial.ttf',18)
rows=[]
for spec in sys.argv[3:]:
    lab,comp,f,box=spec.split('|'); f=int(f); box=tuple(int(v) for v in box.split(','))
    ims=[Image.open(f'{base}/{comp}/element-{f:04d}.png').convert('RGB').crop(box) for base in (SPB,SPN)]
    ims=[i.resize((int(i.width*sc),int(i.height*sc)),Image.LANCZOS) for i in ims]
    rows.append((lab,f,comp,ims))
W=max(r[3][0].width for r in rows)*2+30; H=sum(r[3][0].height+30 for r in rows)
S=Image.new('RGB',(W,H),(40,40,44)); D=ImageDraw.Draw(S); y=0
for lab,f,comp,(a,b) in rows:
    D.text((6,y+5),f'{lab} · {comp} f{f} · BEFORE (Phase 13)',fill=(255,200,80),font=F); D.text((a.width+26,y+5),'AFTER (Phase 14)',fill=(120,255,140),font=F)
    S.paste(a,(6,y+28)); S.paste(b,(a.width+24,y+28)); y+=a.height+30
S.save(out)
