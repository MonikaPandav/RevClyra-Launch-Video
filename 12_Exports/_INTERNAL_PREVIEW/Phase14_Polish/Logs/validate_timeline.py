import json, re, sys
root = sys.argv[1]; out = sys.argv[2]
t = json.load(open(f'{root}/06_Storyboard/REVCLYRA_MASTER_TIMELINE.json', encoding='utf-8'))
b = json.load(open(f'{root}/07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json', encoding='utf-8'))
reg = open(f'{root}/11_Remotion/src/scenes/sceneRegistry.ts', encoding='utf-8').read()
EXPECT = {'S01': (0, 359, 'The Complexity'), 'S02': (360, 749, 'Introducing RevClyra'), 'S03': (750, 989, 'The Question'), 'S04': (990, 1439, 'Intelligence in Action'),
          'S05': (1440, 1709, 'Scholar and Sprint'), 'S06': (1710, 2009, 'SAP BRIM Knowledge Domains'), 'S07': (2010, 2459, 'Behind the Intelligence'), 'S08': (2460, 2909, 'Knowledge, Connected'),
          'S09': (2910, 3149, 'Collective Understanding'), 'S10': (3150, 3599, 'The Clarity Moment')}
TEXP = {'T-01': (336, 383), 'T-02': (720, 765), 'T-03': (960, 1005), 'T-04': (1415, 1460), 'T-05': (1685, 1730), 'T-06': (1985, 2030), 'T-07': (2435, 2480), 'T-08': (2885, 2930), 'T-09': (3120, 3165)}
checks = []
def ok(c, msg): checks.append({'check': msg, 'pass': bool(c)})
scenes = t['scenes']
cover = [0] * 3600
for s in scenes:
    for f in range(s['masterStart'], s['masterEnd'] + 1): cover[f] += 1
ok(all(c == 1 for c in cover), 'every master frame 0-3599 is owned by exactly one scene (no gaps, no overlaps)')
ok(len(scenes) == 10 and [s['sceneId'] for s in scenes] == list(EXPECT), 'ten scenes in canonical order S01..S10')
scene_rows = []
for s in scenes:
    e = EXPECT[s['sceneId']]
    good = (s['masterStart'], s['masterEnd']) == e[:2] and s['durationFrames'] == e[1] - e[0] + 1 and s['localStart'] == 0 and s['localEnd'] == s['durationFrames'] - 1
    shots = s['shots']
    contiguous = shots[0]['masterStart'] == s['masterStart'] and shots[-1]['masterEnd'] == s['masterEnd'] and all(shots[i]['masterEnd'] + 1 == shots[i + 1]['masterStart'] for i in range(len(shots) - 1))
    local_ok = all(sh['localStart'] == sh['masterStart'] - s['masterStart'] and sh['localEnd'] == sh['masterEnd'] - s['masterStart'] and sh['durationFrames'] == sh['masterEnd'] - sh['masterStart'] + 1 for sh in shots)
    m = re.search(s['sceneId'] + r": \{ component: (\w+), status: '(\w+)'", reg)
    scene_rows.append({'scene': s['sceneId'], 'title': s['title'], 'title_matches_brief': s['title'] == e[2], 'range': [s['masterStart'], s['masterEnd']], 'frames': s['durationFrames'], 'shots': len(shots),
                       'shot_ranges': [[sh['shotId'], sh['masterStart'], sh['masterEnd']] for sh in shots], 'expected_range_ok': good, 'shots_contiguous': contiguous, 'global_local_mapping_ok': local_ok,
                       'component': m.group(1) if m else None, 'status': m.group(2) if m else None})
ok(all(r['expected_range_ok'] for r in scene_rows), 'scene ranges match the owner brief')
ok(all(r['shots_contiguous'] and r['global_local_mapping_ok'] for r in scene_rows), 'shots tile each scene exactly; local = master - sceneStart')
nshots = sum(r['shots'] for r in scene_rows)
ok(nshots == 32, f'32 canonical shots (found {nshots})')
ok(all(r['status'] == 'IMPLEMENTED_INTERNAL' and r['component'] not in (None, 'SceneScaffold') for r in scene_rows), 'all ten scenes registered IMPLEMENTED_INTERNAL with a real scene component (no scaffold)')
ok('import { SceneScaffold }' not in reg, 'registry no longer imports SceneScaffold')
acts = t['acts']; acover = [0] * 3600
for a in acts:
    for f in range(a['masterStart'], a['masterEnd'] + 1): acover[f] += 1
sc = {s['sceneId']: s for s in scenes}
act_rows = [{'act': a['actId'], 'title': a['title'], 'range': [a['masterStart'], a['masterEnd']], 'scenes': a['scenes'],
             'scene_bounds_match': a['masterStart'] == sc[a['scenes'][0]]['masterStart'] and a['masterEnd'] == sc[a['scenes'][-1]]['masterEnd']} for a in acts]
ok(len(acts) == 6 and all(c == 1 for c in acover) and all(r['scene_bounds_match'] for r in act_rows), 'six acts tile 0-3599 on scene boundaries')
bshots = {sh['shotId']: sh for scn in b['scenes'] for sh in scn['shots']}
tshots = {sh['shotId']: sh for s in scenes for sh in s['shots']}
ok(set(bshots) == set(tshots) and all((bshots[k]['masterStart'], bshots[k]['masterEnd']) == (tshots[k]['masterStart'], tshots[k]['masterEnd']) for k in tshots), 'blueprint shot ids and ranges identical to the master timeline')
tr_rows = []
for tr in b['transitions']:
    a, c = sc[tr['from']], sc[tr['to']]
    bd = c['masterStart']
    tr_rows.append({'id': tr['id'], 'from': tr['from'], 'to': tr['to'], 'range': tr['masterRange'], 'type': tr['type'], 'sharedAnchor': tr['sharedAnchor'], 'boundary_pair': [bd - 1, bd],
                    'matches_brief': tuple(tr['masterRange']) == TEXP[tr['id']], 'adjacent_scenes': a['masterEnd'] + 1 == bd, 'straddles_boundary': tr['masterRange'][0] <= bd - 1 and tr['masterRange'][1] >= bd,
                    'dur_ok': tr['dur'] == tr['masterRange'][1] - tr['masterRange'][0] + 1, 'outgoing_scene_frames': bd - tr['masterRange'][0], 'incoming_scene_frames': tr['masterRange'][1] - bd + 1})
ok(len(tr_rows) == 9 and all(r['matches_brief'] and r['adjacent_scenes'] and r['straddles_boundary'] and r['dur_ok'] for r in tr_rows), 'nine transitions match the brief, join adjacent scenes and straddle their boundary')
res = {'generated': '2026-11-27', 'classification': 'INTERNAL PREVIEW QA - not a release artifact', 'video': {'width': 1920, 'height': 1080, 'fps': 30, 'frames': 3600, 'seconds': 120.0},
       'static_checks': checks, 'scenes': scene_rows, 'acts': act_rows, 'transitions': tr_rows, 'shot_count': nshots}
json.dump(res, open(out, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
for c in checks: print('PASS' if c['pass'] else 'FAIL', c['check'])
for r in scene_rows: print(r['scene'], r['range'], r['shots'], r['component'], r['status'], '' if r['title_matches_brief'] else f"title={r['title']!r}")
for r in act_rows: print(r['act'], r['title'], r['range'], r['scenes'])
for r in tr_rows: print(r['id'], r['range'], r['type'], r['sharedAnchor'], 'out', r['outgoing_scene_frames'], 'in', r['incoming_scene_frames'])
