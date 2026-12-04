# S10 — The Clarity Moment (`Act VI` | Master `3150–3599` | Local `0–449`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S10 color mapping:** Bright premium off-white (`env.offWhiteClarity`) with controlled multicolor accents and the unchanged official logo. DEC-10 RESOLVED (light finale). `f3450–3599` static hold preserved.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

- **Environment:** Cinematic Teal -> Approved Brand Finale
- **Duration:** `450 frames` (`15.0 s` at `30 fps`)
- **Approval Status:** Proposed Specification — Pending Owner Approval

---

## Shot `S10-SH01` (Beat `B-16` | Master `3150–3299` | Local `0–149` | `150 f`)

- **V2 Narration Refs:** V2-VO-19, V2-VO-20
- **On-Screen Copy:** `Complex knowledge. A clearer perspective.`
- **Background:** `#092426`
- **Initial Composition:** Spacious Cinematic Teal studio stage (#092426).
- **Final Composition:** 'Complex knowledge.' -> 'A clearer perspective.' settled cleanly at center.
- **Camera Behavior:** `{'id': 'cam.wideEstablish', 'scale': [1.0, 1.0], 'pivot': [960, 540], 'f': [3150, 3299], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Controlled radial studio bloom #144649.
- **Reading Hold:** 54 f (1.8s) paired read [f3230..3284].
- **Transition Entry:** T-09 completes at f3165.
- **Transition Exit:** Dissolves cleanly into official RevClyra logo reveal.
- **Audio Cue Opportunity:** CUE-30 (f3168: minimal sparse pulse).
- **Asset Dependencies:** Manrope Bold
- **Product Evidence Requirements:** Closing brand statement.
- **Quality Acceptance Criteria:** Statements clear out cleanly by f3298 before logo reveal.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s10.closeLine1` | `L07` | `1100x130` | `[960, 440]` | `center` | `{'op': 0.0, 'dy': 22}` | `{'op': 1.0, 'dy': 0}` | `m3168(l18): {'op': 0.0, 'dy': 22}; m3188(l38): {'op': 1.0, 'dy': 0}; m3284(l134): {'op': 1.0}; m3298(l148): {'op': 0.0}` | `ease.entrance` |
| `obj.s10.closeLine2` | `L07` | `1100x130` | `[960, 570]` | `center` | `{'op': 0.0, 'dy': 22}` | `{'op': 1.0, 'dy': 0}` | `m3210(l60): {'op': 0.0, 'dy': 22}; m3230(l80): {'op': 1.0, 'dy': 0}; m3284(l134): {'op': 1.0}; m3298(l148): {'op': 0.0}` | `ease.entrance` |

## Shot `S10-SH02` (Beat `B-17` | Master `3300–3449` | Local `150–299` | `150 f`)

- **V2 Narration Refs:** V2-VO-21, V2-VO-22
- **On-Screen Copy:** `RevClyra — Revenue intelligence, made clear.`
- **Background:** `#092426 (or Light approved finale)`
- **Initial Composition:** Empty studio stage; diagonal cut begins.
- **Final Composition:** Official RC + RevClyra lockup + lower horizon arc + 'Revenue intelligence, made clear.' 100% settled by f3445 (before f3450).
- **Camera Behavior:** `{'id': 'cam.wideEstablish', 'scale': [1.0, 1.0], 'pivot': [960, 540], 'f': [3300, 3449], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Controlled dimensional rim lighting inspired by supplied 3D dark presentation.
- **Reading Hold:** 21 f settle buffer [f3428..3449] before locked hold.
- **Transition Entry:** Follows S10-SH01.
- **Transition Exit:** Flows seamlessly into locked S10-SH03 hold.
- **Audio Cue Opportunity:** CUE-31 (f3376: signature final chime on lockup settle).
- **Asset Dependencies:** OFFICIAL VECTOR RC + REVCLYRA LOGO MASTER ASSETS REQUIRED
- **Product Evidence Requirements:** Supplied brand sheet; no substitute font wordmark.
- **Quality Acceptance Criteria:** All logo & tagline animations 100% settled <= f3449.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s10.rcMonogram` | `L11` | `220x180` | `[610, 480]` | `center` | `{'op': 0.0, 'scale': 0.92}` | `{'op': 1.0, 'scale': 1.0}` | `m3310(l160): {'op': 0.0, 'scale': 0.92}; m3348(l198): {'op': 1.0, 'scale': 1.0}` | `ease.entrance` |
| `obj.s10.wordmarkPlaceholder` | `L11` | `620x160` | `[1080, 470]` | `center` | `{'op': 0.0, 'dx': 20}` | `{'op': 1.0, 'dx': 0}` | `m3342(l192): {'op': 0.0, 'dx': 20}; m3376(l226): {'op': 1.0, 'dx': 0}` | `ease.entrance` |
| `obj.s10.taglineAndArc` | `L11` | `620x90` | `[1080, 585]` | `center` | `{'op': 0.0, 'arcDash': 1.0}` | `{'op': 1.0, 'arcDash': 0.0}` | `m3380(l230): {'op': 0.0, 'arcDash': 1.0}; m3428(l278): {'op': 1.0, 'arcDash': 0.0}` | `ease.entrance` |

## Shot `S10-SH03` (Beat `B-18` | Master `3450–3599` | Local `300–449` | `150 f`)

- **V2 Narration Refs:** None (intentional narration pause)
- **On-Screen Copy:** `RevClyra — Revenue intelligence, made clear.`
- **Background:** `#092426 (or Light approved finale)`
- **Initial Composition:** Official RevClyra lockup + tagline 100% settled.
- **Final Composition:** Bit-identical unobstructed RevClyra lockup + 'Revenue intelligence, made clear.' held steady across f3450..3599 (5.0s).
- **Camera Behavior:** `{'id': 'cam.lockedFinale', 'scale': [1.0, 1.0], 'pivot': [960, 540], 'f': [3450, 3599], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Steady locked studio glow (>= 40% perimeter whitespace).
- **Reading Hold:** 150 f (5.00s) mandatory unobstructed finale hold [f3450..3599].
- **Transition Entry:** Follows S10-SH02 settle.
- **Transition Exit:** Master film end at f3599 (clean cut/loop; zero YouTube end cards).
- **Audio Cue Opportunity:** CUE-32 (f3450..3599: clean harmonic decay to silence).
- **Asset Dependencies:** Approved master RevClyra logo files
- **Product Evidence Requirements:** Phase 6 finale hold specification.
- **Quality Acceptance Criteria:** Zero decorative camera/text motion across f3450..3599.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s10.rcMonogram` | `L11` | `220x180` | `[610, 480]` | `center` | `{'op': 1.0, 'scale': 1.0}` | `{'op': 1.0, 'scale': 1.0}` | `m3450(l300): {'op': 1.0, 'scale': 1.0}; m3599(l449): {'op': 1.0, 'scale': 1.0}` | `ease.linear` |
| `obj.s10.wordmarkPlaceholder` | `L11` | `620x160` | `[1080, 470]` | `center` | `{'op': 1.0}` | `{'op': 1.0}` | `m3450(l300): {'op': 1.0}; m3599(l449): {'op': 1.0}` | `ease.linear` |
| `obj.s10.taglineAndArc` | `L11` | `620x90` | `[1080, 585]` | `center` | `{'op': 1.0}` | `{'op': 1.0}` | `m3450(l300): {'op': 1.0}; m3599(l449): {'op': 1.0}` | `ease.linear` |
