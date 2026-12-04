# S05 — Scholar and Sprint (`Act III` | Master `1440–1709` | Local `0–269`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S05 color mapping:** Bright neutral canvas (`env.offWhiteClarity`, entered via T-04 from `env.productNeutral`); lavender Scholar card, lime Sprint card. `Model-Only (Unverified)` badge stays neutral `#F5F5F7`/`#48484E` and always visible (DEC-15).
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

- **Environment:** Light Clarity + Multicolor
- **Duration:** `270 frames` (`9.0 s` at `30 fps`)
- **Approval Status:** Proposed Specification — Pending Owner Approval

---

## Shot `S05-SH01` (Beat `B-09` | Master `1440–1519` | Local `0–79` | `80 f`)

- **V2 Narration Refs:** V2-VO-09
- **On-Screen Copy:** `Scholar | Sprint`
- **Background:** `#092426 -> #F7F6F2`
- **Initial Composition:** Dark stage flips to Warm Pearl #F7F6F2.
- **Final Composition:** Isolated ModeToggle pill centered prominently at 1.35x scale showing 'Scholar | Sprint'.
- **Camera Behavior:** `{'id': 'cam.axialPush', 'scale': [1.0, 1.08], 'pivot': [960, 420], 'f': [1440, 1519], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Cursor hovers Sprint pill at f1495..1515.
- **Lighting Behavior:** Bright daylight Warm Pearl #F7F6F2.
- **Reading Hold:** 30 f.
- **Transition Entry:** T-04 completes at f1460.
- **Transition Exit:** Mode toggle expands into dual comparison cards.
- **Audio Cue Opportunity:** CUE-15 (f1440: bright harmonic shift).
- **Asset Dependencies:** ModeToggle.tsx UI capture/shell
- **Product Evidence Requirements:** README.md ~188 Sprint disclosure.
- **Quality Acceptance Criteria:** Zero mid-flip text contrast failure.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.modeToggle` | `L05` | `480x76` | `[960, 320]` | `center` | `{'scale': 1.0}` | `{'scale': 1.35}` | `m1440(l0): {'scale': 1.0}; m1465(l25): {'scale': 1.35}` | `ease.transform` |

## Shot `S05-SH02` (Beat `B-09` | Master `1520–1629` | Local `80–189` | `110 f`)

- **V2 Narration Refs:** V2-VO-09
- **On-Screen Copy:** `Scholar: Retrieved & Grounded | Sprint: Model-Only (Unverified)`
- **Background:** `#F7F6F2`
- **Initial Composition:** Centered ModeToggle.
- **Final Composition:** Dual side-by-side cards: Left Scholar (Soft Mint/Teal: Retrieved & Grounded) vs Right Sprint (Warm Stone/Apricot: Model-Only • Unverified).
- **Camera Behavior:** `{'id': 'cam.axialPull', 'scale': [1.08, 1.0], 'pivot': [960, 540], 'f': [1520, 1629], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Flat clean contrast; #073B3A on #EEF6F2 & #ECEBE4.
- **Reading Hold:** 75 f (2.5s) dual card read [f1552..1627].
- **Transition Entry:** Follows S05-SH01.
- **Transition Exit:** Cards contract inward toward anchor.
- **Audio Cue Opportunity:** CUE-16 (f1528: contrasting soft synth pluck).
- **Asset Dependencies:** Sprint owner approval
- **Product Evidence Requirements:** Sprint explicitly marked Unverified.
- **Quality Acceptance Criteria:** Zero comparative speed bars or accuracy scores.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s05.scholarCard` | `L06` | `680x380` | `[580, 560]` | `center` | `{'op': 0.0, 'dx': 80}` | `{'op': 1.0, 'dx': 0}` | `m1524(l84): {'op': 0.0, 'dx': 80}; m1548(l108): {'op': 1.0, 'dx': 0}` | `ease.entrance` |
| `obj.s05.sprintCard` | `L06` | `680x380` | `[1340, 560]` | `center` | `{'op': 0.0, 'dx': -80}` | `{'op': 1.0, 'dx': 0}` | `m1528(l88): {'op': 0.0, 'dx': -80}; m1552(l112): {'op': 1.0, 'dx': 0}` | `ease.entrance` |

## Shot `S05-SH03` (Beat `B-09` | Master `1630–1709` | Local `190–269` | `80 f`)

- **V2 Narration Refs:** V2-VO-10
- **On-Screen Copy:** `Different approaches. One conversational experience.`
- **Background:** `#F7F6F2`
- **Initial Composition:** Dual mode cards visible.
- **Final Composition:** Cards contract smoothly into single Deep Teal #073B3A anchor; 'Different approaches. One conversational experience.'
- **Camera Behavior:** `{'id': 'cam.wideEstablish', 'scale': [1.0, 1.0], 'pivot': [960, 540], 'f': [1630, 1709], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Clean Warm Pearl.
- **Reading Hold:** 45 f (1.5s).
- **Transition Entry:** Follows S05-SH02.
- **Transition Exit:** T-05 anchor expansion into S06 (f1685..1730).
- **Audio Cue Opportunity:** CUE-17 (f1695: clean resolve chime).
- **Asset Dependencies:** Vector anchor card
- **Product Evidence Requirements:** Single conversational workspace.
- **Quality Acceptance Criteria:** Anchor bounds match S06-SH01 exact rect.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.deepTealAnchor` | `L06` | `420x240` | `[960, 540]` | `center` | `{'op': 0.0, 'scale': 1.2}` | `{'op': 1.0, 'scale': 1.0}` | `m1670(l230): {'op': 0.0, 'scale': 1.2}; m1705(l265): {'op': 1.0, 'scale': 1.0}` | `ease.transform` |
