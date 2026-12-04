# S08 — Knowledge, Connected (`Act V` | Master `2460–2909` | Local `0–449`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S08 color mapping:** Soft apricot + white (`env.apricotCollab`, Peach Sunrise wash) for warm collaboration; `Separate Team Action` badge `#FFF5EE`/`#A84920`.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

- **Environment:** Light Clarity + Mint & Multicolor
- **Duration:** `450 frames` (`15.0 s` at `30 fps`)
- **Approval Status:** Proposed Specification — Pending Owner Approval

---

## Shot `S08-SH01` (Beat `B-13` | Master `2460–2589` | Local `0–129` | `130 f`)

- **V2 Narration Refs:** V2-VO-15, V2-VO-16
- **On-Screen Copy:** `Separate Team Action: Share to Organisation Hub`
- **Background:** `#F7F6F2`
- **Initial Composition:** Warm Pearl background; cropped Scholar answer card rises into frame.
- **Final Composition:** Cursor clicks #FF6238 'Share to Organisation Hub' CTA; ShareModal opens with synthetic category selected.
- **Camera Behavior:** `{'id': 'cam.axialPush', 'scale': [1.0, 1.1], 'pivot': [960, 560], 'f': [2460, 2589], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Glides to Share CTA (1360,690) f2490..2510; clicks f2514..2522.
- **Lighting Behavior:** Warm Pearl daylight; dark teal text on #FF6238 CTA.
- **Reading Hold:** 54 f (1.8s).
- **Transition Entry:** T-07 completes at f2480.
- **Transition Exit:** Shared card docks into Knowledge Hub.
- **Audio Cue Opportunity:** CUE-25 (f2514: crisp share button click).
- **Asset Dependencies:** Live synthetic ShareModal.tsx capture
- **Product Evidence Requirements:** messages.py 1068+.
- **Quality Acceptance Criteria:** Clearly communicates deliberate user action.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s08.shareCard` | `L05` | `1160x440` | `[960, 540]` | `center` | `{'op': 0.0, 'dy': 60}` | `{'op': 1.0, 'dy': 0}` | `m2462(l2): {'op': 0.0, 'dy': 60}; m2486(l26): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.s08.sepBadge` | `L08` | `320x44` | `[440, 260]` | `center` | `{'op': 0.0}` | `{'op': 1.0}` | `m2470(l10): {'op': 0.0}; m2486(l26): {'op': 1.0}` | `ease.entrance` |
| `obj.cursor` | `L09` | `28x32` | `[1120, 660]` | `top-left` | `{'x': 1120, 'y': 660, 'op': 0.0}` | `{'x': 1360, 'y': 690, 'op': 1.0}` | `m2490(l30): {'x': 1120, 'y': 660, 'op': 1.0}; m2510(l50): {'x': 1360, 'y': 690}; m2514(l54): {'scale': 0.92}; m2522(l62): {'scale': 1.0}` | `ease.transform` |

## Shot `S08-SH02` (Beat `B-14` | Master `2590–2749` | Local `130–289` | `160 f`)

- **V2 Narration Refs:** V2-VO-16
- **On-Screen Copy:** `Organisation Knowledge Hub`
- **Background:** `#F7F6F2`
- **Initial Composition:** ShareModal submitted; hero card scales down (1.0 -> 0.56).
- **Final Composition:** obj.hubSharedCard docked cleanly inside 3-card Organisation Knowledge Hub grid (KnowledgeHubView.tsx).
- **Camera Behavior:** `{'id': 'cam.axialPull', 'scale': [1.1, 1.0], 'pivot': [960, 540], 'f': [2590, 2749], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Clean #FFFFFF cards over #F7F6F2.
- **Reading Hold:** 75 f (2.5s) Hub layout scan [f2640..2715].
- **Transition Entry:** Follows S08-SH01.
- **Transition Exit:** Switches focus to second synthetic teammate.
- **Audio Cue Opportunity:** CUE-26 (f2624: warm card dock lift).
- **Asset Dependencies:** Approved HUB-01 KnowledgeHubView capture
- **Product Evidence Requirements:** organisations.py 375-542.
- **Quality Acceptance Criteria:** Card docks pixel-exact inside Hub grid slot.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.hubSharedCard` | `L05` | `480x320` | `[620, 560]` | `center` | `{'scale': 1.75, 'x': 960, 'y': 540}` | `{'scale': 1.0, 'x': 620, 'y': 560}` | `m2590(l130): {'scale': 1.75, 'x': 960, 'y': 540}; m2624(l164): {'scale': 1.0, 'x': 620, 'y': 560}` | `ease.transform` |
| `obj.s08.hubShell` | `L05` | `1520x560` | `[960, 540]` | `center` | `{'op': 0.0}` | `{'op': 1.0}` | `m2612(l152): {'op': 0.0}; m2638(l178): {'op': 1.0}` | `ease.entrance` |

## Shot `S08-SH03` (Beat `B-14` | Master `2750–2909` | Local `290–449` | `160 f`)

- **V2 Narration Refs:** V2-VO-17
- **On-Screen Copy:** `Search • Review • Collaborate`
- **Background:** `#F7F6F2`
- **Initial Composition:** Hub grid visible.
- **Final Composition:** Second approved demo member opens shared card, highlights helpful comment/reaction pill.
- **Camera Behavior:** `{'id': 'cam.axialPush', 'scale': [1.0, 1.05], 'pivot': [1100, 560], 'f': [2750, 2909], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Teammate cursor clicks shared card (620,560) f2770..2790.
- **Lighting Behavior:** Soft Mint + Lavender accents.
- **Reading Hold:** 75 f (2.5s) readable reaction.
- **Transition Entry:** Follows S08-SH02.
- **Transition Exit:** T-08 scale-out to card triad in S09 (f2885..2930).
- **Audio Cue Opportunity:** CUE-27 (f2822: subtle comment/reaction chime).
- **Asset Dependencies:** Two-user synthetic Hub capture
- **Product Evidence Requirements:** Verified demo role visibility required.
- **Quality Acceptance Criteria:** Zero real employee names; zero unrestricted access claim.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s08.teammateBadge` | `L08` | `360x48` | `[1320, 320]` | `center` | `{'op': 0.0}` | `{'op': 1.0}` | `m2760(l300): {'op': 0.0}; m2780(l320): {'op': 1.0}` | `ease.entrance` |
| `obj.s08.commentPill` | `L06` | `440x110` | `[1260, 620]` | `center` | `{'op': 0.0, 'dy': 16}` | `{'op': 1.0, 'dy': 0}` | `m2800(l340): {'op': 0.0, 'dy': 16}; m2822(l362): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
