import sys, os, json, hashlib, numpy as np
from PIL import Image, ImageDraw
SP, ROOT, OUT = sys.argv[1:4]
MAIN, SIL = f'{SP}/p14/main', f'{SP}/p14/silent'
EXP = f'{ROOT}/12_Exports/_INTERNAL_PREVIEW'
os.makedirs(OUT, exist_ok=True)
fp = lambda d, f: f'{d}/element-{f:04d}.png' if os.path.exists(f'{d}/element-{f:04d}.png') else f'{d}/element-{f}.png'
ld = lambda p: np.asarray(Image.open(p).convert('RGB'))
static = json.load(open(f'{SP}/p14/static_validation.json', encoding='utf-8'))
res = {}

# ---------- frame inventory ----------
for name, d in (('main', MAIN), ('silent', SIL)):
    files = [f for f in range(3600) if os.path.exists(fp(d, f))]
    res[f'{name}_png_frames'] = {'count': len(files), 'first': files[0] if files else None, 'last': files[-1] if files else None, 'missing': [f for f in range(3600) if f not in set(files)][:10]}

# ---------- activity curve (main), caption diff (main vs silent), blank / flash scan ----------
delta = [0.0] * 3600; lum = [0.0] * 3600; std = [0.0] * 3600
cap = []  # (frame, rowmin, rowmax, pixels)
prev = None
for f in range(3600):
    a = ld(fp(MAIN, f)); s = ld(fp(SIL, f))
    ai = a.astype(np.int16)
    if prev is not None: delta[f] = float(np.abs(ai - prev).mean())
    prev = ai
    lum[f] = float(a.mean()); std[f] = float(a.std())
    if not np.array_equal(a, s):
        dm = np.abs(ai - s.astype(np.int16)).max(2); rows = np.where(dm.max(1) > 0)[0]
        cap.append((f, int(rows.min()), int(rows.max()), int((dm > 0).sum()), int((dm[:970] > 2).sum())))
json.dump({'delta': delta, 'lum': lum, 'std': std}, open(f'{OUT}/activity_curve.json', 'w'))
# static runs (zero delta) >= 20 frames
runs = []; start = None
for f in range(1, 3600):
    if delta[f] == 0.0:
        start = f - 1 if start is None else start
    else:
        if start is not None and f - start >= 20: runs.append([start, f - 1, f - start])
        start = None
if start is not None and 3600 - start >= 20: runs.append([start, 3599, 3600 - start])
res['static_runs_ge20f'] = runs
res['blank_or_uniform_frames'] = [f for f in range(3600) if std[f] < 3.0]
lum_jumps = [(f, round(lum[f] - lum[f - 1], 2)) for f in range(1, 3600) if abs(lum[f] - lum[f - 1]) > 8]
res['luminance_jumps_gt8'] = lum_jumps
res['top_motion_frames'] = [(f, round(delta[f], 2)) for f in sorted(range(3600), key=lambda k: -delta[k])[:12]]

# caption intervals
intervals = []
for f, r0, r1, n, above in cap:
    if intervals and f == intervals[-1]['end'] + 1:
        iv = intervals[-1]; iv['end'] = f; iv['rows'] = [min(iv['rows'][0], r0), max(iv['rows'][1], r1)]; iv['max_px'] = max(iv['max_px'], n); iv['above_lane_px_gt2'] = max(iv['above_lane_px_gt2'], above)
    else:
        intervals.append({'start': f, 'end': f, 'rows': [r0, r1], 'max_px': n, 'above_lane_px_gt2': above})
sc = {s['scene']: s['range'] for s in static['scenes']}
for iv in intervals:
    iv['frames'] = iv['end'] - iv['start'] + 1
    iv['scene'] = next(k for k, (a, b) in sc.items() if a <= iv['start'] <= b)
    iv['within_scene'] = sc[iv['scene']][0] <= iv['start'] and iv['end'] <= sc[iv['scene']][1]
    iv['confined_to_caption_lane'] = iv['rows'][0] >= 970
res['silent_caption_intervals'] = intervals

# ---------- transitions ----------
trs = []
for t in static['transitions']:
    a, b = t['range']; bd = t['boundary_pair'][1]
    win = delta[a:b + 1]
    trs.append({'id': t['id'], 'from': t['from'], 'to': t['to'], 'type': t['type'], 'range': t['range'], 'seam': [bd - 1, bd],
                'seam_delta': round(delta[bd], 3), 'pre_seam_delta': round(delta[bd - 1], 3), 'post_seam_delta': round(delta[bd + 1], 3),
                'window_peak_delta': round(max(win), 3), 'window_peak_frame': a + int(np.argmax(win)), 'window_mean_delta': round(float(np.mean(win)), 3),
                'seam_is_window_peak': delta[bd] >= max(win) - 1e-9, 'seam_ratio_to_neighbours': round(delta[bd] / max(1e-6, (delta[bd - 1] + delta[bd + 1]) / 2), 2),
                'uniform_frames_in_window': [f for f in range(a, b + 1) if std[f] < 3.0], 'lum_jumps_in_window': [j for j in lum_jumps if a <= j[0] <= b]})
res['transitions'] = trs

# ---------- final hold ----------
for name, d in (('main', MAIN), ('silent', SIL)):
    base = ld(fp(d, 3450))
    res[f'final_hold_{name}'] = {'frames': 150, 'identical_to_f3450': sum(np.array_equal(ld(fp(d, f)), base) for f in range(3450, 3600)),
                                 'unique_png_hashes': len({hashlib.sha256(open(fp(d, f), 'rb').read()).hexdigest() for f in range(3450, 3600)})}
res['final_hold_main_equals_silent'] = all(np.array_equal(ld(fp(MAIN, f)), ld(fp(SIL, f))) for f in (3450, 3525, 3599))

# ---------- preservation: assembled master vs stored per-scene references ----------
refs = [('S01', 60, 'Phase12_S07/Preservation/_INTERNAL_PREVIEW_recheck_S01v2_f060.png'), ('S01', 295, 'Phase12_S07/Preservation/_INTERNAL_PREVIEW_recheck_S01v2_f295.png'),
        ('S02', 360 + 72, 'Phase12_S07/Preservation/_INTERNAL_PREVIEW_recheck_S02_local072.png'), ('S03', 750 + 120, 'Phase12_S07/Preservation/_INTERNAL_PREVIEW_recheck_S03_local120.png'),
        ('S04', 990 + 60, 'Phase12_S07/Preservation/_INTERNAL_PREVIEW_recheck_S04_local060.png'), ('S04', 990 + 280, 'Phase12_S07/Preservation/_INTERNAL_PREVIEW_recheck_S04_local280.png'),
        ('S05', 1440 + 140, 'Phase12_S07/Preservation/_INTERNAL_PREVIEW_recheck_S05_local140.png'), ('S06', 1710 + 150, 'Phase12_S07/Preservation/_INTERNAL_PREVIEW_recheck_S06_local150.png'),
        ('S06', 1710 + 299, 'Phase12_S07/Preservation/_INTERNAL_PREVIEW_recheck_S06_local299.png')]
for scn, base, folder, locs in (('S07', 2010, 'Phase12_S07', (0, 140, 260, 385, 449)), ('S08', 2460, 'Phase12_S08', (0, 55, 190, 360, 449)), ('S09', 2910, 'Phase12_S09', (0, 60, 125, 205, 239)), ('S10', 3150, 'Phase12_S10', (0, 90, 240, 300, 449))):
    for l in locs: refs.append((scn, base + l, f'{folder}/Determinism/_INTERNAL_PREVIEW_{scn}_local{l:03d}_runA.png'))
pres = []
for scn, f, r in refs:
    dm = np.abs(ld(fp(MAIN, f)).astype(np.int16) - ld(f'{EXP}/{r}').astype(np.int16)).max(2)
    ys, xs = np.where(dm > 0)
    pres.append({'scene': scn, 'master_frame': f, 'reference': r, 'pixel_identical': bool(len(xs) == 0), 'max_abs': int(dm.max()), 'pixels': int(len(xs)),
                 'bbox': [int(xs.min()), int(xs.max()), int(ys.min()), int(ys.max())] if len(xs) else None})
res['preservation_vs_scene_references'] = pres
json.dump(res, open(f'{OUT}/dynamic_validation.json', 'w', encoding='utf-8'), indent=1)

# ---------- sheets ----------
def sheet(frames, path, cols, d=MAIN, tw=384, th=216, labels=None, guides=False):
    rows = (len(frames) + cols - 1) // cols
    S = Image.new('RGB', (cols * tw, rows * (th + 24)), (18, 18, 20)); dr = ImageDraw.Draw(S)
    for i, f in enumerate(frames):
        x, y = (i % cols) * tw, (i // cols) * (th + 24)
        im = Image.open(fp(d, f)).convert('RGB')
        if guides:
            g = ImageDraw.Draw(im); g.rectangle([96, 72, 1824, 970], outline=(255, 0, 160), width=3); g.line([0, 970, 1920, 970], fill=(0, 170, 255), width=3)
        S.paste(im.resize((tw, th)), (x, y + 24))
        dr.text((x + 5, y + 6), (labels[i] if labels else '') + f' f{f}', fill=(235, 235, 235))
    S.save(path)
sheet(list(range(0, 3600, 90)) + [3599], f'{OUT}/_INTERNAL_PREVIEW_P14_FullFilm_Chronological_ContactSheet.png', 8)
acts = static['acts']; af = []; al = []
for a in acts:
    s, e = a['range']
    for k in range(4):
        af.append(s + (e - s) * (2 * k + 1) // 8); al.append(f"{a['act']} {a['title']}")
sheet(af, f'{OUT}/_INTERNAL_PREVIEW_P14_SixAct_Narrative_Sheet.png', 4, labels=al)
tf = []; tl = []
for t in static['transitions']:
    a, b = t['range']; bd = t['boundary_pair'][1]
    for f, lab in ((a, 'start'), ((a + bd) // 2, 'out'), (bd - 1, 'seam-1'), (bd, 'seam'), ((bd + b) // 2, 'in'), (b, 'end')):
        tf.append(f); tl.append(f"{t['id']} {lab}")
sheet(tf, f'{OUT}/_INTERNAL_PREVIEW_P14_AllNine_Transitions_Sheet.png', 6, labels=tl, tw=320, th=180)
cf = []; cl = []
for iv in intervals:
    for f in (iv['start'] + 4, (iv['start'] + iv['end']) // 2, iv['end'] - 4):
        cf.append(f); cl.append(f"{iv['scene']} cap {iv['start']}-{iv['end']}")
sheet(cf, f'{OUT}/_INTERNAL_PREVIEW_P14_SilentCaption_Review_Sheet.png', 3, d=SIL, labels=cl, tw=480, th=270)
sheet([3429, 3449, 3450, 3480, 3510, 3540, 3570, 3599], f'{OUT}/_INTERNAL_PREVIEW_P14_FinalBrandHold_Sheet.png', 4, labels=['settled'] * 2 + ['HOLD'] * 6, tw=480, th=270)
json.dump({'transition_frames': tf, 'caption_frames': cf}, open(f'{OUT}/sheet_frames.json', 'w'))
print(json.dumps({k: v for k, v in res.items() if k not in ('preservation_vs_scene_references', 'transitions', 'silent_caption_intervals')}, indent=1)[:4000])
for t in trs: print(t['id'], 'seam', t['seam'], 'd', t['seam_delta'], 'pre', t['pre_seam_delta'], 'post', t['post_seam_delta'], 'peak', t['window_peak_delta'], '@', t['window_peak_frame'], 'uniform', len(t['uniform_frames_in_window']), 'jumps', t['lum_jumps_in_window'][:3])
for iv in intervals: print('CAP', iv)
for p in pres: print('PRES', p['scene'], p['master_frame'], 'identical' if p['pixel_identical'] else f"max {p['max_abs']} px {p['pixels']} bbox {p['bbox']}")

# ---------- Phase 14: polished vs Phase 13 baseline (lossless, frame by frame) ----------
BASE = {'main': 'C:/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/6f78b995-1f2c-4342-b888-d8e8430ed863/scratchpad/p13/main',
        'silent': 'C:/Users/PANDAV~1/AppData/Local/Temp/claude/829d5b2674927328/6f78b995-1f2c-4342-b888-d8e8430ed863/scratchpad/p13/silent'}
cmp = {}
for name, d in (('main', MAIN), ('silent', SIL)):
    rows = []
    for f in range(3600):
        pa, pb = fp(d, f), fp(BASE[name], f)
        if open(pa, 'rb').read() == open(pb, 'rb').read(): continue
        dm = np.abs(ld(pa).astype(np.int16) - ld(pb).astype(np.int16)).max(2)
        ys, xs = np.nonzero(dm)
        if len(xs) == 0: continue
        rows.append([f, int(dm.max()), int(len(xs)), int(xs.min()), int(xs.max()), int(ys.min()), int(ys.max())])
    rng = []
    for r in rows:
        if rng and r[0] == rng[-1]['end'] + 1:
            g = rng[-1]; g['end'] = r[0]; g['max_abs'] = max(g['max_abs'], r[1]); g['max_px'] = max(g['max_px'], r[2]); g['bbox'] = [min(g['bbox'][0], r[3]), max(g['bbox'][1], r[4]), min(g['bbox'][2], r[5]), max(g['bbox'][3], r[6])]
        else:
            rng.append({'start': r[0], 'end': r[0], 'max_abs': r[1], 'max_px': r[2], 'bbox': [r[3], r[4], r[5], r[6]]})
    for g in rng:
        g['scene'] = next(k for k, (a, b) in sc.items() if a <= g['start'] <= b); g['frames'] = g['end'] - g['start'] + 1
    cmp[name] = {'changed_frames': len(rows), 'identical_frames': 3600 - len(rows), 'changed_ranges': rng, 'per_frame': rows}
json.dump(cmp, open(f'{OUT}/baseline_comparison.json', 'w', encoding='utf-8'), indent=1)
for name in cmp:
    print('BASECMP', name, 'changed', cmp[name]['changed_frames'])
    for g in cmp[name]['changed_ranges']: print('  ', g['scene'], g['start'], g['end'], g['frames'], 'max', g['max_abs'], 'px', g['max_px'], 'bbox', g['bbox'])
