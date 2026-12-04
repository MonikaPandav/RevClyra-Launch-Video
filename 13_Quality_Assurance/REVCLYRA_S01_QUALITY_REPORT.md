# RevClyra — Scene 01 "The Complexity": Quality Report

**Date:** 2026-11-25 · **Phase:** 12, Scene 01 only · **Status:** Implemented internally, verified, **awaiting owner visual review**.
This is an internal preview, not approved for release. Gates B and C remain blocked, and Phase 8 remains Partial Completion.

## 1. Scope and allocations

S01 runs on master frames 0–359 (local frames 0–359): 360 frames, 12.0 s at 30 fps. The shot ranges are the canonical ones and are unchanged.

| Shot | Frames | On-screen copy (canonical) | Camera (blueprint) |
|---|---|---|---|
| S01-SH01 Establish complexity | 0–119 | "Complex billing. Fragmented knowledge." | `cam.wideEstablish` 1.0 → 1.015 |
| S01-SH02 Fragmented knowledge | 120–239 | "Scattered SAP BRIM docs." | `cam.parallaxLayer` 1.015 → 1.0 |
| S01-SH03 Toward clarity | 240–359 | "Teams need specialist clarity." | `cam.lateralGlide` dx 0 → −48 |

The T-01 diagonal wipe runs f336–383 and is unchanged. Narration and audio-cue frames are unchanged, and the preview has no audio.

## 2. Verification

| Check | Result |
|---|---|
| `npm run verify` (stage + validator + `tsc` + compositions) | PASS: all foundation checks; Scene-S01 360 f; Main and Silent 3,600 f |
| ffprobe `_INTERNAL_PREVIEW_RevClyra_S01_Complexity_v1.mp4` | h264, 1920×1080, 30/1 fps, 360 frames, 12.000 s, **video stream only (no audio)** |
| Determinism | f204 and f300 rendered twice: byte-identical. Still renders also match the full-sequence render pixel for pixel. |
| Motion continuity | All 360 frames analysed sequentially: mean delta 0.65; no isolated single-frame spikes; smooth ramps across both shot cuts; near-zero deltas during reading holds |
| T-01 boundary (master film) | No S01 remnant past the wipe edge at f358/359, and the wipe edge is continuous across f359 → 360. The delta spike at f360 is the **S02 foundation scaffold** appearing (see §5). |
| Silent master | f180 caption ("Dense technical manuals and config guides obscure clear answers.") differs from the main film only inside the 110 px caption lane |
| Palette | Every color comes from the Signature Multicolor tokens; no HEX values in source; no teal, orange or mint |
| Typography and contrast | Manrope / DM Sans / JetBrains Mono from local files; headlines are ink on off-white (≈15:1); runtime contrast guard passed on every frame |
| Safe areas | Headlines start at x=96 and are screen-space, so the camera cannot move them; nothing enters the 110 px caption lane |
| Scenes S02–S10 | Still `SceneScaffold`; `SceneScaffold.tsx` unmodified |
| Assets and evidence | Only the staged v2 SVGs (GFX-001, 003–006, 014) and fonts. No screenshots, SAP document titles, answers or citations. No new media. |
| SAP_BRIM_Ai repos | Untouched: newest files are dated 2026-11-23 and 2026-10-31 |

## 3. Deviations from the blueprint (frame windows changed; master timing unchanged)

| ID | Deviation | Reason |
|---|---|---|
| D1 | Headline exits added: hero exits f108–122 and the problem headline exits f228–242. Each headline's first line leads its second by 4 f. The mask rise travels a full line height instead of 24 px, with the same frames and easing. | The blueprint has no exit keyframes, so headlines would overlap. The hero still settles by f32 and every reading hold is preserved. |
| D2 | A third document card, `docStackC`, added at f142–164 (continuing the A→B stagger). | The spec calls for 4–5 cards, and V2-VO-02 names three knowledge categories; the blueprint lists only two cards. |
| D3 | Document field positions spaced at least 270 px apart (A x 1040, B x 1310, C x 1580). | The blueprint's 140 px overlap hid the category labels (iteration-2 finding). |
| D4 | Domain cards stagger 4 f each within the blueprint window (28–56). They then scatter into blurred depth (f108–155) and converge into a SOM/CC/CI/FI-CA pill index under the clarity statement (f232–272). | A motivated "fragments → order" convergence that also keeps the clarity reading hold clear (iteration-1 finding). |
| D5 | A lavender clarity seam (replacing the superseded mint) draws in f280–310. The cards dissolve into it at f324–350, and the seam fades out by f356. | S01 unmounts at f360 while T-01 is only about 52% complete, so anything left right of the wipe edge would pop out of existence. |
| D6 | Headlines, the accent rule and the pills are in screen space; the camera moves only the world layers. | `lateralGlide` (−48 px) would otherwise break the 96 px margin and move text during reading holds. |
| D7 | Added a lavender/sky ambient light (L02) and an accent rule (f0–20). | Gives the opening frame an intentional first state; uses token colors only. |

Document category labels ("Technical manuals", "Configuration guides", "Team documentation") come from the approved narration V2-VO-02. They are conceptual labels, not SAP titles.

## 4. Issues found during iteration and fixed

1. **Label occlusion.** Card A hid card B's label. A z-order swap only moved the problem, so the card spacing was fixed instead (D3).
2. **Domain fragments crossed the clarity statement during its reading hold.** Their convergence now happens before the hold (D4).
3. **Connector lines swept across the incoming headline.** They were still attached to moving fragments; they now fade out before the fragments move.
4. **SVG `<text>` used a system font** (Phase 11 finding). Fixed by the new `ModuleCard` component, which overlays real Manrope labels.

## 5. Open items for owner review

- **S02 hand-off:** at f360 the S02 *scaffold* appears instantly over the still-running T-01 wipe. The Scene 02 implementation must enter through the T-01 revealed region (clip to the wipe polygon). This is not an S01 defect.
- **Opening frame (f0):** off-white with ambient lavender/sky light and a single accent dot; type begins rising at f12 (0.4 s). This is deliberate restraint, but the owner may prefer type visible at f0.
- **Clarity seam:** it is mostly hidden behind the aligned cards until they dissolve (f324+). It is subtle by design and could be strengthened if preferred.
- **Playback:** the motion was inspected through full 360-frame sequence analysis, a 30-frame filmstrip and stills, **not** by watching in a video player.
- **Silent caption source:** the caption text is copied from `06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md`, which is a Markdown document rather than a JSON source.

## 6. Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S01/`)

- `_INTERNAL_PREVIEW_RevClyra_S01_Complexity_v1.mp4`: the 12 s scene preview
- `_INTERNAL_PREVIEW_S01_ContactSheet_v1.png`: 12 chronological frames
- `Frames/`: 12 representative stills (f0, 20, 32, 60, 150, 160, 204, 268, 290, 300, 340, 359)
- `Boundary_T01/` and `_INTERNAL_PREVIEW_S01_T01_Boundary_Sheet.png`: master-film frames f335, 336, 358–361, 383 and 384
- `Silent_Caption/`: silent vs main at f180
- `Determinism/`: run-A/run-B pairs at f204 and f300

---

# Scene 01 — VERSION 2: Cinematic Refinement (2026-11-25)

**Status:** V2 implemented internally and verified; **awaiting owner visual review**. It is the active S01 in `Scene-S01`, `RevClyraMainFilm` and `RevClyraSilentExhibition`. The V1 record above is kept for history.
**Kept for comparison:** V1 source is preserved as `Scene01ComplexityV1.tsx` (Internal-QA composition `Scene-S01-V1-Superseded`, not used by either master). All 29 V1 export files were verified **byte-identical** after the V2 work.
**Unchanged:** 360 frames; shots 0–119 / 120–239 / 240–359; canonical copy; narration; audio-cue frames; T-01 f336–383; no shared components modified.

## V2.1 What changed, shot by shot

| Shot | V1 | V2 |
|---|---|---|
| SH01 (0–119) | Near-empty f0 (one dot); 96 px two-line headline left; small domain cards right | **f0 is full-frame Signature Lavender** (brand anchor). It collapses from f1 into a bleeding editorial band behind **176 px** "Complex billing.". "Fragmented knowledge." (128 px) **assembles letter by letter from scattered baselines**, and a **4-colour domain underline** assembles from offset fragments. Exit: the band retracts left and the letters scatter. |
| SH02 (120–239) | Headline left, three small cards right (same layout as SH01) | **Immersive document field with 3 depth planes**: a foreground close-up (1.7×, bleeding off the right edge), a mid-ground pair (1.0–1.08×) and blurred background domain cards (0.42×). Each plane has its own parallax (−110 / −60 / −25 px). The headline moves to the **lower left**. All category labels stay unobstructed. |
| SH03 (240–359) | Same left/right layout again; tiny pills; faint diagonal line | **Centred composition**: a one-line 104 px statement over **four large domain tiles** (SOM lavender, CC lime, CI apricot, FI-CA sky). The tiles are the blurred background cards coming forward, sharpening and **morphing** into position. After the read, the tiles **shear into 45° bands parallel to the T-01 seam** and flow left into the incoming lavender wipe, which owns the hand-off. |

## V2.2 Deviations from the blueprint (frame windows only; no master-timing change)

| ID | Deviation |
|---|---|
| D8 | SH01/SH03 type at 176 / 128 / 104 px, above the 84–96 px token scale (owner asked for oversized editorial type). SH02 at 112 px. |
| D9 | New SH01 elements: a full-frame lavender block collapsing f1–26 into the band; per-letter fragment settle f12–46 (line 2 fully legible by ~f46; the reading hold continues to f77); domain underline f30–59; SH01 exit f102–122. |
| D10 | SH02 layout replaces the blueprint docStack positions: foreground (1720,560), mid A (1010,360), mid B (1180,700), with per-plane parallax. Blueprint entry keyframes for A and B (130–152, 136–158) are still used. |
| D11 | SH03 tile morph f242–285 (staggered), per-tile labels as each tile lands, statement exit f308–320 (**after** the canonical read f262–307), shear f315–336, band flow f336–357 into T-01. |
| D12 | The blueprint SH01 camera (`wideEstablish`, 1.0→1.015) is not applied, because SH01 has only screen-space type and band (keeping the 96 px margin). SH02/SH03 cameras apply to the world document layers. |
| D1–D7 | The V1 deviations still apply where relevant (headline exits, conceptual category labels from V2-VO-02, screen-space typography, content clipped to the not-yet-wiped region at T-01). |

## V2.3 Issues found during V2 iteration and fixed

1. The domain underline never appeared: its window was anchored to the hero's last keyframe (f119) instead of its settle frame (f32).
2. Tile morph paths crossed (FI-CA's source card was left of CI's); the background cards were reordered left to right.
3. SH03 sat high in frame; the statement and tiles are now centred vertically.
4. The clarity statement overlapped the shearing bands; the exit now follows the canonical read and the shear starts after it.
5. Tile labels appeared before their tiles had landed (f268); each label is now keyed to its own tile's arrival.

## V2.4 Verification (final code)

| Check | Result |
|---|---|
| `npm run verify` / `tsc` | PASS. Scene-S01 360 f; Main and Silent 3,600 f; hygiene across 38 files (no HEX, no wall-clock/random) |
| ffprobe `_INTERNAL_PREVIEW_RevClyra_S01_Complexity_v2.mp4` | h264, 1920×1080, 30/1, **360 frames, 12.000 s, video stream only (no audio)** |
| Determinism | f60, f295 and f330 rendered twice: byte-identical. All 12 representative stills are pixel-identical to the full-sequence render. |
| Motion (360-frame sequence analysis) | Mean delta 1.10, max 5.21 (band collapse at f11–12 and band flow at f347–350, both continuous). **No isolated spikes.** |
| Reading holds (max frame delta) | SH01 f40–75: 0.08 · SH02 f150–225: 1.09 (background parallax only; headline static) · SH03 f290–307: **0.00** |
| T-01 boundary | f359 is pixel-identical to V1's f359 (environment only; no S01 remnant at unmount). The f359→360 jump (6.51) is the S02 **scaffold** appearing, as in V1. |
| Silent master | Caption differs from main only inside the 110 px lane (y 994–1056) |
| Palette | Signature Multicolor tokens only (lavender, lime, apricot, sky, white, ink); ink on every signature fill; no white-on-fill |
| Scenes S02–S10 | Unchanged `SceneScaffold` |
| SAP_BRIM_Ai repos | Untouched (newest files dated 2026-11-23 and 2026-10-31) |

**Earlier variance, now resolved:** an intermediate V2 render showed a 7-pixel edge anti-aliasing difference (≤ 5/255) at f330 between single-still and sequence rendering. On the final code, all 12 stills match the sequence exactly, and same-mode renders of f330 were byte-identical.

## V2.5 Remaining visual concerns (for owner review)

- **f245–260:** while the clarity statement rises, the SOM fragment travels behind it toward its tile. This is before the reading hold (f262), and the text stays on top, but it is a brief overlap.
- **The SH01 → SH02 hand-off is a cut-like change** (the band retracts and letters scatter while the documents arrive). It is purposeful, but there is no shared object carrying across, unlike SH02 → SH03 (blurred cards become tiles).
- **Foreground document (SH02)** is intentionally cropped by the right frame edge (close-up). Its label is fully visible.
- **The S02 hand-off requirement remains:** Scene 02 must enter through the T-01 revealed region.
- **Playback:** motion was inspected through full 360-frame sequence analysis, filmstrips and stills, **not** by watching in a video player.

## V2.6 Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S01_v2/`)

- `_INTERNAL_PREVIEW_RevClyra_S01_Complexity_v2.mp4`
- `_INTERNAL_PREVIEW_S01_ContactSheet_v2.png` (12 chronological stills in `Frames/`)
- `_INTERNAL_PREVIEW_S01_V1_vs_V2_Comparison.png` (12 pairs at identical frame numbers)
- `_INTERNAL_PREVIEW_S01_T01_Boundary_Sheet_v2.png` (+ `Boundary_T01/`)
- `Silent_Caption/`, `Determinism/`
