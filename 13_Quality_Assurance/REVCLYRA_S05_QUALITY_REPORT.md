# RevClyra — Scene 05 "Scholar and Sprint": Quality Report

**Date:** 2026-11-26 · **Phase:** 12, Scene 05 only · **Status:** V1 implemented internally, verified, **awaiting owner visual review**.
This is an internal preview, not approved for release. Phase 8 remains Partial Completion; Gates B and C remain BLOCKED. Scenes 01–04 (S01 V2 approved; S02–S04 V1 accepted for continued internal production) are unchanged. **Scene 06 has not started.**

## 1. Scope and canonical allocations

S05 runs on master frames 1440–1709 (local 0–269): 270 frames, 9.0 s at 30 fps, 3 shots. Allocations are the canonical ones and are unchanged.

| Shot | Master (local) | Frames | Canonical on-screen copy | Blueprint camera |
|---|---|---|---|---|
| S05-SH01 Mode introduction | 1440–1519 (0–79) | 80 | "Scholar \| Sprint" | `axialPush` 1.00 → 1.08 @ (960, 420) |
| S05-SH02 Scholar vs Sprint | 1520–1629 (80–189) | 110 | "Scholar: Retrieved & Grounded \| Sprint: Model-Only (Unverified)" | `axialPull` 1.08 → 1.00 |
| S05-SH03 One conversational experience | 1630–1709 (190–269) | 80 | "Different approaches. One conversational experience." | `wideEstablish` 1.00 static |

T-04 (f1415–1460, `modeToggleMorph`, anchor `obj.modeToggle`) and T-05 (f1685–1730, `cardContractAnchor`, anchor `obj.deepTealAnchor`) are unchanged. Narration (V2-VO-09, V2-VO-10) and cue frames (CUE-15 f1440, CUE-16 f1528, CUE-17 f1695) are unchanged; the field expansions are bound to the blueprint card keyframes around CUE-16. The previews have no audio.

## 2. Design

**SH01 — the chip becomes the selector (T-04).** S05 re-evaluates Scene 04 at its final master frame (f1439) as a held layer, so f1439 → f1440 is seamless. The held workspace recedes over f1440–1450 while S04's lit Scholar chip waits exactly on top of its held twin. It then flies to centre and grows into the **Scholar | Sprint toggle** (f1448–1465, landing on the blueprint `obj.modeToggle` end frame and scale 1.35). The white track draws out to the right and reveals the lime **Sprint** segment. Its neutral **Model-Only (Unverified)** badge is fully visible before the word "Sprint" is legible. Oversized editorial type "Scholar | Sprint" (150 px, Deep Lavender / Deep Lime, ink divider) lands below, then the selection passes from Scholar to Sprint (f1496–1510; it replaces the blueprint's cursor hover).

**SH02 — two environments.** The two toggle segments **expand into full-bleed environments**: lavender Scholar (left) and lime Sprint (right), on the blueprint card keyframes (f1524–1548 / f1528–1552). The oversized words fly into place as each environment's title, and the Sprint badge rides directly under the flying "Sprint" word. A stable dual read follows over f1556–1629, with **zero pixel change** across all 74 frames.
- *Scholar:* "Retrieved & Grounded" (56 px, Deep Lavender), then "Retrieval & grounding checks", then *"source-verified implementation · not runtime-verified"* (claim C-03). Graphic: three conceptual document sheets, a retrieval lens and lines converging on a lavender node. These are abstract, with no titles, sources, scores or results.
- *Sprint:* the **Model-Only (Unverified)** badge at 34 px (neutral `#F5F5F7` / `#48484E`, DEC-15), then "Model-only responses · no document retrieval" (claim C-04). Graphic: a lone model node with concentric rings and a dotted open exploration arc. There are **no documents, citations, evidence cards, grounding indicators or check marks**.

**SH03 — one conversational experience.** The environments contract to a two-tone card at the anchor rect, then shrink into **the two mode chips** of a single **ink anchor** (`obj.deepTealAnchor`, rendered Signature Ink per the override; blueprint keyframes f1670–1705: op 0 → 1, scale 1.2 → 1.0). "Different approaches. / One conversational experience." reads above (84 px, 45-frame hold f1656–1701) and clears by f1709, leaving the centred anchor for S06. The Sprint badge travels with the Sprint half into the anchor, so it never leaves the screen.

**Silent exhibition:** the canonical S05-SH02 caption *"Optional Sprint mode is fast, model-only, and unverified."* (silent storyboard) appears **only in the Silent master**, f1560–1620, on the separated plate. It stays clear of mode labels and the badge.

## 3. Qualification safeguards

- **Model-Only (Unverified)** appears with the first sliver of the Sprint segment (f1451) and is fully opaque before the word "Sprint" is legible. It then stays on screen through the final frame (f1709): toggle badge (≥ 26 px on screen), then environment badge (34 px), then anchor badge (24 px). This covers and exceeds the silent-validation window f1480–1680. The handovers overlap, so no frame lacks the badge.
- The badge always uses the neutral `QualificationBadge` (DEC-15). Sprint never takes evidence styling.
- Differences are carried by **words and graphics, not colour alone**: retrieval/grounding wording plus document graphics for Scholar; model-only wording, the badge and no-document graphics for Sprint.
- No speed, latency, accuracy or comparison numbers appear anywhere. The word "fast" appears only in the canonical silent caption, unquantified and next to "model-only, and unverified".
- No answers, citations, grounding scores or verification results are shown.
- Disclosure `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-MODES · conceptual mode reconstruction, not a product capture` stays visible from f1448 to the end.
- The asset manifest is unchanged: AST-MIS-UI-MODES stays MISSING.

## 4. Deviations from the blueprint (no master-timing change)

| ID | Deviation | Reason |
|---|---|---|
| S5-D1 | The toggle's flight starts at f1448 (the blueprint grow starts at f1440) and lands on the blueprint end frame f1465 at scale 1.35. | The live chip must sit exactly over S04's held chip until the held frame has faded; otherwise two Scholar chips show (observed and fixed). |
| S5-D2 | The cursor hover on Sprint (f1495–1515) is replaced by a selection hand-off (Scholar glow → Sprint glow, f1496–1510). | The same idea without an extra moving element during the reading beat. |
| S5-D3 | Full-bleed environments instead of two 680 × 380 cards; the card keyframes drive the expansion progress. | The owner brief asks for two cinematic environments and large brand-colour surfaces rather than a comparison layout. |
| S5-D4 | The SH02 pull (1.08 → 1.00) completes by f1552 instead of spanning the shot. | Gives a fully static dual read (spec reading hold f1552–1627). |
| S5-D5 | A single camera pivot (960, 420) is used for SH01–SH02. | Avoids a ~10 px jump at f1520 from the pivot change; at scale 1.0 the pivot is irrelevant. |
| S5-D6 | The anchor holds a Scholar \| Sprint toggle and the Sprint badge. | Expresses "one conversational experience" and keeps the mandatory badge on screen to the end. S06 must account for this content (§6). |
| S5-D7 | Colours are Signature Multicolor (lavender Scholar, lime Sprint, off-white canvas, ink anchor), not Warm Pearl / teal / stone. | Owner-confirmed override. |
| S5-D8 | Descriptor lines "Retrieval & grounding checks" / "Model-only responses · no document retrieval" and the Scholar evidence line are added. | Owner brief (purpose wording; no reliance on colour) and claims C-03 / C-04. |

## 5. Verification

| Check | Result |
|---|---|
| `npm run verify` / `tsc` | PASS: timeline, asset SHA-256, palette/contrast, hygiene across 47 files. Scene-S05 270 f; Main and Silent 3,600 f |
| ffprobe S05 MP4 | h264, 1920×1080, 30/1, **270 frames, 9.000 s, video stream only (no audio)** |
| ffprobe S01–S05 combined MP4 | h264, 1920×1080, 30/1, **1,710 frames, 57.000 s, video stream only (no audio)** |
| **T-04 boundary** | Master f1439 → f1440: **0.03** (no abrupt transition); f1441 0.22, f1442 0.34 as the held frame recedes |
| Reading holds | SH01 toggle read f1497–1519 max delta 0.31 (selection glow only); **SH02 dual read f1556–1629: 1 unique pixel hash across 74 frames (zero motion)**; SH03 statement f1656–1701: text static; deltas ≤ 0.88 come from the anchor resolving beneath it |
| Motion (sequence f1400–1720) | No isolated spikes; peak 8.1 at f1529 (environment expansion, smooth ramp) |
| Determinism | local 0, 50, 140, 220, 269 rendered twice: **byte-identical (5/5)**. Still vs sequence: 4/5 identical; local 50 differs by ≤ 2/255 on 0.001 % of pixels |
| Silent caption | Silent master differs from main only in rows y 976–1079 at f1580 / f1610; main frames identical to the sequence; the caption covers no label, badge or graphic |
| Sprint qualification | Neutral badge on screen f1451–1709 with no gap (toggle → environment → anchor); ≥ 24 px throughout; never lime/evidence-styled |
| Claims | No answers, citations, scores, speed/latency numbers or accuracy claims; Scholar wording qualified (C-03), Sprint per C-04 |
| **Preservation (S01–S04)** | S01 V2 f60 and silent f190, S02 l72 / l336, S03 l120 / l205 and silent f815, S04 l60 / l280 and silent f1290 re-render **byte-identical** to stored references (10/10); 0 earlier export files modified; no shared component changed for S05 |
| Scenes S06–S10 | Unchanged `SceneScaffold` (5) |
| SAP_BRIM_Ai repos | Untouched (no files newer than 2026-11-24 in either checkout) |

### Issues found during iteration and fixed

1. `obj.modeToggle` exists in both S03 and S05; the generic lookup returned S03's object. A load-time guard caught it, and S05 now resolves its own shot's object (other S05 objects are guarded too).
2. Wrapping the held S04 in an opacity group placed it at z-index 0, under the film background (L01), so it vanished after f1440. The wrapper now carries the L03 z-index. `Freeze` was tried first and dropped.
3. Two Scholar chips were visible while the held frame faded → S5-D1.
4. The Model-Only badge wrapped onto two lines → `nowrap`.
5. The toggle badge was wiped in after the word "Sprint" → it is now fully opaque before the label is legible.
6. The SH02 field badge collided with the flying "Sprint" word, and the toggle overlapped the rising titles → the badge is attached under the word and the toggle exits in 8 frames.
7. Graphic draw-ins ran into the dual read → all settle by f1554 (the dual read is now byte-identical).
8. An ink anchor fading over the pastel halves produced a grey mid-state → the halves now sit above the anchor and shrink into its chips.

## 6. Hand-offs

- **T-04 (from S04):** consumed. S05 uses `S04_MODE_TOGGLE_HANDOFF` (chip world position, final camera) and re-evaluates `Scene04Intelligence` at f1439 for the held layer. S04 source is unchanged.
- **T-05 → S06 (required of the Scene 06 implementation):** `S05_ANCHOR_HANDOFF.rect` = ink anchor **420 × 240 centred at (960, 540)**, radius 28, camera 1.0, background `offWhiteClarity`. At f1709 it holds the Scholar | Sprint chips and the Model-Only badge. S06 must continue from this rect (`cardContractAnchor`) and must not cut at f1710 (currently an 11.1 delta into the S06 scaffold).

## 7. Remaining visual concerns

- **SH01 scale:** the toggle follows the blueprint's 1.35× (about 490 × 103 px on screen), so the opening beat is lighter than the S01 V2 benchmark until the oversized words arrive at f1476.
- **The final anchor is small** (blueprint 420 × 240), and its chips and badge sit at the readability floor (24 px).
- **Mid-expansion frames (f1526–1532)** show the fields as growing rectangles before they meet the frame edges.
- **The SH03 statement overlaps the contracting pastel halves** for about 14 frames (f1636–1650); ink on pastel stays readable.
- **Playback:** inspected by full-sequence frame analysis, contact sheets and crops, **not** in a video player.

## 8. Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S05/`)

- `_INTERNAL_PREVIEW_RevClyra_S05_ScholarSprint_v1.mp4` (9 s)
- `_INTERNAL_PREVIEW_RevClyra_S01_S05_Combined_v1.mp4` (master f0–1709, 57 s)
- `_INTERNAL_PREVIEW_S05_ContactSheet_v1.png` (12 chronological stills in `Frames/`)
- `_INTERNAL_PREVIEW_S05_T04_Boundary_Sheet.png` (+ `Boundary_T04/`: f1415, 1430, 1439, 1440, 1441, 1446, 1452, 1460)
- `_INTERNAL_PREVIEW_S05_T05_Boundary_Sheet.png` (+ `Boundary_T05/`: f1685, 1695, 1705, 1709, 1710, 1720)
- `_INTERNAL_PREVIEW_S05_Reading_Holds_Sheet.png` (+ `Reading_Holds/`)
- `_INTERNAL_PREVIEW_S05_Silent_Caption_Sheet.png` (+ `Silent_Caption/`)
- `Prompt_Stills/` (local 0, 50, 140, 220, 269 per `06_SCENE_05.md`) and `Determinism/` (runs A/B)

## 9. Files

- **Created:** `11_Remotion/src/scenes/Scene05Modes.tsx`, this report, `12_Exports/_INTERNAL_PREVIEW/Phase12_S05/`.
- **Modified:** `src/scenes/sceneRegistry.ts` (S05 → `Scene05Modes`); `PRODUCTION_STATUS.md`.
- **Not modified:** Scene 01–04 sources and every shared component (no shared change was needed for S05), all earlier exports, canonical timeline / blueprint / audio / tokens, the asset manifest, either SAP_BRIM_Ai repository.
