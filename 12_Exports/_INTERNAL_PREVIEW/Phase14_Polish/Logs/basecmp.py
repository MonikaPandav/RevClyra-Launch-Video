import sys, os, json, numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
SP='C:/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328'
NEW={'main':f'{SP}/a0d37479-1c01-4ca8-90c9-6326c1dfd622/scratchpad/p14/main','silent':f'{SP}/a0d37479-1c01-4ca8-90c9-6326c1dfd622/scratchpad/p14/silent'}
BASE={'main':f'{SP}/6f78b995-1f2c-4342-b888-d8e8430ed863/scratchpad/p13/main','silent':f'{SP}/6f78b995-1f2c-4342-b888-d8e8430ed863/scratchpad/p13/silent'}
SC={'S01':(0,359),'S02':(360,749),'S03':(750,989),'S04':(990,1439),'S05':(1440,1709),'S06':(1710,2009),'S07':(2010,2459),'S08':(2460,2909),'S09':(2910,3149),'S10':(3150,3599)}
def one(args):
    name,f=args
    pa=f"{NEW[name]}/element-{f:04d}.png"; pb=f"{BASE[name]}/element-{f:04d}.png"
    a=np.asarray(Image.open(pa).convert('RGB')).astype(np.int16); b=np.asarray(Image.open(pb).convert('RGB')).astype(np.int16)
    dm=np.abs(a-b).max(2); ys,xs=np.nonzero(dm)
    if len(xs)==0: return None
    return [f,int(dm.max()),int(len(xs)),int(xs.min()),int(xs.max()),int(ys.min()),int(ys.max()),int((dm>16).sum())]
if __name__=='__main__':
    out={}
    with ProcessPoolExecutor(4) as ex:
        for name in ('main','silent'):
            rows=[r for r in ex.map(one,[(name,f) for f in range(3600)],chunksize=20) if r]
            rng=[]
            for r in rows:
                if rng and r[0]==rng[-1]['end']+1:
                    g=rng[-1]; g['end']=r[0]; g['max_abs']=max(g['max_abs'],r[1]); g['max_px']=max(g['max_px'],r[2]); g['bbox']=[min(g['bbox'][0],r[3]),max(g['bbox'][1],r[4]),min(g['bbox'][2],r[5]),max(g['bbox'][3],r[6])]
                else: rng.append({'start':r[0],'end':r[0],'max_abs':r[1],'max_px':r[2],'bbox':[r[3],r[4],r[5],r[6]]})
            for g in rng:
                g['scene']=next(k for k,(a,b) in SC.items() if a<=g['start']<=b); g['frames']=g['end']-g['start']+1
            out[name]={'changed_frames':len(rows),'identical_frames':3600-len(rows),'changed_ranges':rng,'per_frame':rows}
            print('BASECMP',name,'changed',len(rows))
            for g in rng: print('  ',g['scene'],g['start'],g['end'],g['frames'],'max',g['max_abs'],'px',g['max_px'],'bbox',g['bbox'])
    json.dump(out,open('qa/baseline_comparison.json','w'),indent=1)
