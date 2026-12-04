# S01 — The Complexity (`Act I` | Master `0–359` | Local `0–359`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S01 color mapping:** Bright off-white canvas (`env.offWhiteClarity`) with lavender + sky accents; SH03 wipes (T-01) into `env.lavenderReveal`.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

- **Environment:** Light Clarity
- **Duration:** `360 frames` (`12.0 s` at `30 fps`)
- **Approval Status:** Proposed Specification — Pending Owner Approval

---

## Shot `S01-SH01` (Beat `B-01` | Master `0–119` | Local `0–119` | `120 f`)

- **V2 Narration Refs:** V2-VO-01
- **On-Screen Copy:** `Complex billing. Fragmented knowledge.`
- **Background:** `#F7F6F2`
- **Initial Composition:** Clean Warm Pearl canvas; hero headline masked below baseline; 4 module tags off-right.
- **Final Composition:** Deep Teal hero display settled left-center; 4 subtle BRIM tags floating quietly on right perimeter.
- **Camera Behavior:** `{'id': 'cam.wideEstablish', 'scale': [1.0, 1.015], 'pivot': [960, 540], 'f': [0, 119], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Warm ambient pearl daylight; zero harsh shadows.
- **Reading Hold:** 45 f (1.5s) headline read [f32..77].
- **Transition Entry:** Film start (0).
- **Transition Exit:** Hands off to doc cards arrival.
- **Audio Cue Opportunity:** CUE-01 (f0: opening pulse), CUE-02 (f12: subtle typography lift).
- **Asset Dependencies:** Font: Manrope Bold (pending license)
- **Product Evidence Requirements:** Domain framing only (no runtime UI).
- **Quality Acceptance Criteria:** Title settled by f32; clear inside 96px/72px margins; contrast >= 11.45:1.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s01.bgPearl` | `L01` | `1920x1080` | `[960, 540]` | `center` | `{'op': 1.0, 'color': '#F7F6F2'}` | `{'op': 1.0, 'color': '#F7F6F2'}` | `m0(l0): {'op': 1.0}; m119(l119): {'op': 1.0}` | `ease.linear` |
| `obj.s01.heroHeadline` | `L07` | `920x260` | `[556, 420]` | `center` | `{'op': 0.0, 'dy': 24}` | `{'op': 1.0, 'dy': 0}` | `m12(l12): {'op': 0.0, 'dy': 24}; m32(l32): {'op': 1.0, 'dy': 0}; m119(l119): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.s01.moduleTagsCluster` | `L04` | `460x360` | `[1460, 480]` | `center` | `{'op': 0.0, 'dx': 40}` | `{'op': 0.92, 'dx': 0}` | `m28(l28): {'op': 0.0, 'dx': 40}; m56(l56): {'op': 0.92, 'dx': 0}` | `ease.entrance` |

## Shot `S01-SH02` (Beat `B-02` | Master `120–239` | Local `120–239` | `120 f`)

- **V2 Narration Refs:** V2-VO-02
- **On-Screen Copy:** `Scattered SAP BRIM docs.`
- **Background:** `#F7F6F2`
- **Initial Composition:** Hero headline exits upward; doc stack hidden below right.
- **Final Composition:** Problem headline settled left; 4 overlapping BRIM manual/config cards arranged in 2.5D parallax right.
- **Camera Behavior:** `{'id': 'cam.parallaxLayer', 'scale': [1.015, 1.0], 'pivot': [960, 540], 'f': [120, 239], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Soft tinted teal card shadow rgba(7,59,58,0.08).
- **Reading Hold:** 30 f (1.0s) settled read.
- **Transition Entry:** Follows S01-SH01.
- **Transition Exit:** Cards align toward diagonal seam.
- **Audio Cue Opportunity:** CUE-03 (f130: soft staggered doc ticks).
- **Asset Dependencies:** Conceptual vector doc cards (no real PDFs)
- **Product Evidence Requirements:** README problem framing.
- **Quality Acceptance Criteria:** No unreadable tiny document body text; tilt <= 8 deg.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s01.probHeadline` | `L07` | `760x180` | `[476, 390]` | `center` | `{'op': 0.0, 'dy': 20}` | `{'op': 1.0, 'dy': 0}` | `m124(l124): {'op': 0.0, 'dy': 20}; m142(l142): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.s01.docStackA` | `L04` | `340x420` | `[1260, 480]` | `center` | `{'op': 0.0, 'dy': 60, 'ry': 8}` | `{'op': 1.0, 'dy': 0, 'ry': 6}` | `m130(l130): {'op': 0.0, 'dy': 60}; m152(l152): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.s01.docStackB` | `L04` | `340x420` | `[1460, 530]` | `center` | `{'op': 0.0, 'dy': 70, 'ry': 8}` | `{'op': 1.0, 'dy': 0, 'ry': 6}` | `m136(l136): {'op': 0.0, 'dy': 70}; m158(l158): {'op': 1.0, 'dy': 0}` | `ease.entrance` |

## Shot `S01-SH03` (Beat `B-03` | Master `240–359` | Local `240–359` | `120 f`)

- **V2 Narration Refs:** V2-VO-03
- **On-Screen Copy:** `Teams need specialist clarity.`
- **Background:** `#F7F6F2 -> #092426`
- **Initial Composition:** Stacked doc cards + problem headline.
- **Final Composition:** Cards aligned along 45-deg Soft Mint diagonal seam; incoming S02 mask sweeps halfway across at f359.
- **Camera Behavior:** `{'id': 'cam.lateralGlide', 'dx': [0, -48], 'pivot': [960, 540], 'f': [240, 359], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Soft Mint #9AC8B2 seam glow.
- **Reading Hold:** 45 f (1.5s) headline read [f262..307].
- **Transition Entry:** Follows S01-SH02.
- **Transition Exit:** T-01 diagonal wipe into S02 (f336..383).
- **Audio Cue Opportunity:** CUE-04 (f336: filtered diagonal whoosh).
- **Asset Dependencies:** Vector diagonal mask
- **Product Evidence Requirements:** Bridge to specialist clarity.
- **Quality Acceptance Criteria:** Clean single-seam sweep; zero white flash.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s01.clarityHeadline` | `L07` | `760x160` | `[476, 400]` | `center` | `{'op': 0.0, 'dy': 18}` | `{'op': 1.0, 'dy': 0}` | `m245(l245): {'op': 0.0, 'dy': 18}; m262(l262): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.s01.diagonalSeam` | `L03` | `1920x1080` | `[960, 540]` | `center` | `{'progress': 0.0}` | `{'progress': 1.0}` | `m336(l336): {'progress': 0.0}; m359(l359): {'progress': 0.52}` | `ease.transform` |
