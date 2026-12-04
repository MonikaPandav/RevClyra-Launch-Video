# S09 — Collective Understanding (`Act V` | Master `2910–3149` | Local `0–239`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S09 color mapping:** Signature Spectrum gradient (`env.spectrumConvergence`) with full multicolor convergence; SH03 resolves (T-09) to off-white.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

- **Environment:** Light Clarity
- **Duration:** `240 frames` (`8.0 s` at `30 fps`)
- **Approval Status:** Proposed Specification — Pending Owner Approval

---

## Shot `S09-SH01` (Beat `B-15` | Master `2910–2989` | Local `0–79` | `80 f`)

- **V2 Narration Refs:** None (intentional narration pause)
- **On-Screen Copy:** `Question -> Evidence -> Team Hub`
- **Background:** `#F7F6F2`
- **Initial Composition:** obj.hubSharedCard scales from Hub slot to right triad slot.
- **Final Composition:** Three balanced cards settled horizontally: Question (left), Evidence (center), Team Hub (right).
- **Camera Behavior:** `{'id': 'cam.axialPull', 'scale': [1.05, 1.0], 'pivot': [960, 540], 'f': [2910, 2989], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Balanced Warm Pearl clarity.
- **Reading Hold:** 36 f (1.2s).
- **Transition Entry:** T-08 completes at f2930.
- **Transition Exit:** Cards soften beneath collective headline.
- **Audio Cue Opportunity:** CUE-28 (f2910: narration-free musical swell).
- **Asset Dependencies:** Conceptual summary triad
- **Product Evidence Requirements:** Synthesis of verified flows.
- **Quality Acceptance Criteria:** All 3 cards symmetrically spaced inside 1728px safe width.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s09.triadQ` | `L05` | `420x260` | `[440, 560]` | `center` | `{'op': 0.0, 'dx': -40}` | `{'op': 1.0, 'dx': 0}` | `m2920(l10): {'op': 0.0, 'dx': -40}; m2945(l35): {'op': 1.0, 'dx': 0}` | `ease.entrance` |
| `obj.s09.triadEv` | `L05` | `420x260` | `[960, 560]` | `center` | `{'op': 0.0, 'dy': 30}` | `{'op': 1.0, 'dy': 0}` | `m2925(l15): {'op': 0.0, 'dy': 30}; m2950(l40): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.hubSharedCard` | `L05` | `420x260` | `[1480, 560]` | `center` | `{'x': 620, 'y': 560}` | `{'x': 1480, 'y': 560}` | `m2910(l0): {'x': 620}; m2945(l35): {'x': 1480}` | `ease.transform` |

## Shot `S09-SH02` (Beat `B-15` | Master `2990–3079` | Local `80–169` | `90 f`)

- **V2 Narration Refs:** V2-VO-18
- **On-Screen Copy:** `From individual questions to collective understanding.`
- **Background:** `#F7F6F2`
- **Initial Composition:** 3 summary cards visible.
- **Final Composition:** 'From individual questions to collective understanding.' centered cleanly above triad.
- **Camera Behavior:** `{'id': 'cam.wideEstablish', 'scale': [1.0, 0.985], 'pivot': [960, 540], 'f': [2990, 3079], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Deep Teal #073B3A on #F7F6F2 (11.45:1).
- **Reading Hold:** 60 f (2.0s) headline read [f3016..3076].
- **Transition Entry:** Follows S09-SH01.
- **Transition Exit:** Horizon arc sweeps upward.
- **Audio Cue Opportunity:** Music sustains warmly.
- **Asset Dependencies:** Manrope Bold
- **Product Evidence Requirements:** V2-VO-18 narrative summary.
- **Quality Acceptance Criteria:** Zero empty static dead hold.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s09.collectiveTitle` | `L07` | `1240x160` | `[960, 280]` | `center` | `{'op': 0.0, 'dy': 20}` | `{'op': 1.0, 'dy': 0}` | `m2996(l86): {'op': 0.0, 'dy': 20}; m3016(l106): {'op': 1.0, 'dy': 0}` | `ease.entrance` |

## Shot `S09-SH03` (Beat `B-15` | Master `3080–3149` | Local `170–239` | `70 f`)

- **V2 Narration Refs:** None (intentional narration pause)
- **On-Screen Copy:** ``
- **Background:** `#F7F6F2 -> #092426`
- **Initial Composition:** Triad & headline settled.
- **Final Composition:** Soft Mint horizon arc sweeps upward clearing frame into Cinematic Teal (#092426).
- **Camera Behavior:** `{'id': 'cam.wideEstablish', 'scale': [0.985, 1.0], 'pivot': [960, 540], 'f': [3080, 3149], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Luminous Soft Mint arc stroke.
- **Reading Hold:** 15 f.
- **Transition Entry:** Follows S09-SH02.
- **Transition Exit:** T-09 horizon-arc wipe into S10 (f3120..3165).
- **Audio Cue Opportunity:** CUE-29 (f3120: soft ascending whoosh).
- **Asset Dependencies:** Vector horizon arc SVG
- **Product Evidence Requirements:** Original logo underline motif.
- **Quality Acceptance Criteria:** Clears triad completely prior to S10 headline.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.horizonArc` | `L03` | `1920x420` | `[960, 880]` | `center` | `{'y': 1120, 'op': 1.0}` | `{'y': -140, 'op': 1.0}` | `m3085(l175): {'y': 1120}; m3149(l239): {'y': -140}` | `ease.transform` |
