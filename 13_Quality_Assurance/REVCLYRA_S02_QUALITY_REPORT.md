# RevClyra — Scene 02 "Introducing RevClyra": Quality Report

**Date:** 2026-11-25 · **Phase:** 12, Scene 02 only · **Status:** V1 implemented internally, verified, **awaiting owner visual review**.
This is an internal preview, not approved for release. Phase 8 remains Partial Completion; Gates B and C remain BLOCKED. Scene 01 V2 (owner-approved) is unchanged.

## 1. Scope and allocations

S02 runs on master frames 360–749 (local frames 0–389): 390 frames, 13.0 s at 30 fps. The shot ranges are the canonical ones and are unchanged.

| Shot | Master (local) | Canonical copy | Blueprint camera |
|---|---|---|---|
| S02-SH01 Brand introduction | 360–479 (0–119) | "Meet RevClyra" | `wideEstablish` 1.0 → 1.01 |
| S02-SH02 Product identity | 480–599 (120–239) | "SAP BRIM AI Knowledge Assistant" | `wideEstablish` static |
| S02-SH03 Workspace reveal | 600–749 (240–389) | "One focused conversation." | `axialPush` 1.0 → 1.2 @ (960,480) |

T-01 (f336–383) and T-02 (f720–765) are unchanged. Narration (V2-VO-04..06) and cue frames (CUE-05..07) are unchanged, and the preview has no audio. Silent caption for SH03: "Ask SAP BRIM questions in plain language." (from the silent storyboard).

## 2. Design

- **SH01:** S02 exists only inside the region the T-01 wipe has revealed, and animates in, which fixes the S01→S02 pop at f360. Translucent 45° planes continue S01's bands. A white bloom (the blueprint `radialGlow`) lights the brand. **"RevClyra" lands at 240 px on the blueprint `logoPlaceholder` keyframes (f384–410)**, inside a dashed, replaceable `LogoSlot` with a permanent disclosure tab: *"INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-LOGO-01 / AST-MIS-LOGO-03 · temporary display type, not the official logo"*. "Meet" settles above it (blueprint `meetHeadline`, f392–414). The S01 four-colour domain underline returns beneath the name. Brand hold f414–468.
- **SH02:** The disclosure retires with the slot. The name **docks** to an eyebrow, and the four-colour underline **grows into a full-bleed SOM/CC/CI/FI-CA band** carrying 220 px "SAP BRIM", with "AI Knowledge Assistant" (96 px) rising word by word. It states the positioning (knowledge assistant for SAP BRIM) with no performance, accuracy or execution claims.
- **SH03:** The band **collapses into the accent strip** of a **disclosed conceptual workspace** (*"INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-CHAT · conceptual workspace reconstruction, not a product capture"*). The composer is built from neutral geometry and documented structure only (ChatInput + ModeToggle "Scholar" + send): the input is an empty skeleton line with a caret, with **no typed question, no answer, no history and no user data**. `cam.axialPush` closes in, the headline holds, and the composer takes a lavender focus ring (f688–716) to prepare T-02. The headline clears before f749.

**New shared components** (S03 and S10 will reuse them):
- `DisclosureTab`: the compact placeholder disclosure.
- `LogoSlot`: the official logo replaces its children, and the disclosure then disappears automatically.
- `ConceptualComposer`: continues across T-02.

**Reused:** `CameraRig`, `ExhibitionCaption`, `Text`, `diagonalWipe`, `evaluateObject`, `evaluateCamera` and the theme tokens.

## 3. Deviations from the blueprint (no master-timing change)

| ID | Deviation | Reason |
|---|---|---|
| S2-D1 | "Meet" placed **above** the name, not below it at y 580; name at 240 px. | Reads "Meet / RevClyra" without repeating the name. Blueprint frames are kept (name f384–410, Meet f392–414). |
| S2-D2 | The `workspaceShell` entrance moves from SH02 (f495–525) to the start of SH03 (f596–626), keeping the same dy/scale/opacity curve. | Owner direction: establish the product identity before entering the workspace. |
| S2-D3 | New elements: translucent 45° planes (f360–510), the domain underline (f410–439) that grows into the band (f480–517) and collapses into the strip (f588–618), and the name docking (f470–496). | Continuity with S01 V2 and a motivated typographic and colour transformation. |
| S2-D4 | Oversized display type (240 / 220 / 96 px) above the 84–96 px token scale. | Consistent with the S01 V2 benchmark. |
| S2-D5 | The SH01 camera's 1% drift is applied only to world layers. Typography is screen-space. | Stable reading; avoids a 1% scale jump at the f479→480 camera hand-off. |

## 4. Verification

| Check | Result |
|---|---|
| `npm run verify` / `tsc` | PASS. Scene-S02 390 f; Main and Silent 3,600 f; hygiene across 42 files |
| ffprobe S02 MP4 | h264, 1920×1080, 30/1, **390 frames, 13.000 s, video stream only (no audio)** |
| ffprobe S01+S02 combined MP4 | h264, 1920×1080, 30/1, **750 frames, 25.000 s, video stream only (no audio)** |
| Determinism | local 72 and local 336 rendered twice: byte-identical |
| Still vs sequence renders | 8/12 pixel-identical. Four differ only in a right-edge strip (x ≥ 1779, ≤ 0.44% of pixels, max 1/255 except one 26-pixel patch at 8/255): rasterisation variance where the translucent planes and gradient meet the frame edge. Imperceptible. |
| Motion (390-frame sequence analysis) | No isolated spikes. Reading-hold max deltas: brand f416–466 **0.07**, category f530–584 **0.00**, composer f660–686 0.66 (the blueprint camera push only) |
| **T-01 boundary** | Master f359 → f360 delta **1.8**, down from 6.51 in S01 V1/V2, inside a smooth ramp (2.7 / 2.2 / 1.8 / 2.9). No flash; the wipe edge is continuous; S02 elements emerge only inside the revealed region. |
| **T-02 preparation** | S02 is steady to f749 (delta 0.2). The f750 jump (18.1) is the **S03 scaffold** replacing the composer, an S03 dependency (§5). |
| Silent master | Caption differs from main only inside the 110 px lane (y 995–1056) at f690 |
| Palette and contrast | Signature Multicolor tokens only; ink on every signature fill; runtime contrast guard passed |
| Evidence integrity | No logo tracing or recreation; the composite brand PNG is not rendered; no fabricated UI content; both placeholders are disclosed with asset IDs |
| S01 preservation | All 58 S01 V1+V2 export files and the S01 V1/V2 source are byte-identical |
| Scenes S03–S10 | Unchanged `SceneScaffold` |
| Governance | Phase 8 PARTIAL; AST-MIS-LOGO-01/02/03 MISSING; Gate B and Gate C BLOCKED |
| SAP_BRIM_Ai repos | Untouched (newest files dated 2026-11-23 and 2026-10-31) |

### Issues found during iteration and fixed

1. The `y` descender of "RevClyra" touched the dashed logo-slot boundary. The slot height went from 290 to 320.
2. The SOM (lavender) band segment blended into the lavender environment. The band now has the token card shadow while in band form.

## 5. Dependencies and hand-offs

- **Official logo:** `AST-MIS-LOGO-01` / `AST-MIS-LOGO-03` are still MISSING. Swap the `LogoSlot` children for the official `<Img>`; the disclosure clears automatically.
- **Product UI:** `AST-MIS-UI-CHAT` is still MISSING. The conceptual composer must be replaced by, or verified against, an approved isolated capture before Gate B.
- **T-02 → S03 (required of the Scene 03 implementation):** continue the composer as the shared anchor `obj.chatComposer`. At f749 the composer's screen rect is **centre (960, 576), 1344 × 276 px**: world rect 1120 × 230 at (960, 560) under `axialPush` at 1.2× about (960, 480). S03 must start from this rect and must not cut to a new layout at f750.

## 6. Remaining visual concerns

- **SOM band separation:** the lavender segment is still the quietest of the four against the lavender environment, even with the lift shadow.
- **SH01 opening (f360–383):** the first beat is the wipe plus emerging planes. The brand type arrives at f384 per the blueprint, so the first ~0.8 s of S02 is atmospheric by design.
- **The dashed logo slot and disclosure tab are deliberately visible.** They will look like a placeholder until the official logo arrives.
- **Playback:** motion was inspected through full-sequence frame analysis, filmstrips and stills, **not** by watching in a video player.

## 7. Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S02/`)

- `_INTERNAL_PREVIEW_RevClyra_S02_Introduction_v1.mp4`
- `_INTERNAL_PREVIEW_RevClyra_S01_S02_Combined_v1.mp4` (master f0–749)
- `_INTERNAL_PREVIEW_S02_ContactSheet_v1.png` (12 stills in `Frames/`)
- `_INTERNAL_PREVIEW_S02_T01_Boundary_Sheet.png` (+ `Boundary_T01/`: f336, 355, 358, 359, 360, 361, 372, 383)
- `_INTERNAL_PREVIEW_S02_T02_Boundary_Sheet.png` (+ `Boundary_T02/`: f716, 720, 736, 748, 749, 750, 765)
- `_INTERNAL_PREVIEW_S02_Silent_Caption_Sheet.png` (+ `Silent_Caption/`)
- `Determinism/`

## 8. Re-verification (2026-11-26)

The Scene 02 brief was re-issued. The V1 implementation was re-checked; it was not rebuilt and no exports were overwritten.
- `npm run verify`: PASS.
- ffprobe on both MP4s: same results as §4.
- Local frames 72 and 336 re-rendered byte-identical to `Determinism/`.
- The S01 source and all 58 S01 exports are unmodified.
- S03–S10 are still scaffolds.
- No SAP_BRIM_Ai files changed.
- Governance is unchanged: Phase 8 PARTIAL, AST-MIS-LOGO-01/02/03 and AST-MIS-UI-CHAT MISSING, Gates B and C BLOCKED.
