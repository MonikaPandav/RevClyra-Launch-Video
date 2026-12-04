# RevClyra — Full-Film Transition Audit (Phase 13)

**Date:** 2026-11-27 · **Classification:** internal preview QA. This is not a release approval.
**Source:** the complete `RevClyraMainFilm` rendered as a **lossless PNG sequence** (3,600 frames, one bundle, concurrency 2) from the existing master composition. These measurements do not use MP4 decodes.
**Evidence:** `12_Exports/_INTERNAL_PREVIEW/Phase13_Assembly/QA_Sheets/_INTERNAL_PREVIEW_P13_AllNine_Transitions_Sheet.png` (start / outgoing / seam−1 / seam / incoming / end for each transition) and `Logs/dynamic_validation.json`.

## How to read this audit

- **Numerical (verified):** the mean absolute per-pixel change between consecutive frames (0–255 scale), measured at the scene seam and across the transition window. "Uniform" means frame standard deviation < 3, which flags a blank or flat frame. A luminance ramp is a mean-brightness change of more than 8/255 between consecutive frames, which flags flashes.
- **Visual (from rendered stills):** continuity of objects, background, camera and layers, judged from the boundary stills.
- **Perceptual playback:** **not performed.** No video-player review was possible in this environment. Statements about how a transition *feels* in motion are inferred from frame analysis and must be confirmed by owner playback.

## Ownership

All nine windows come from the canonical blueprint and match the brief. Each joins two adjacent scenes and straddles their boundary.

The shared environment track (`TransitionLayer`, L01/L02) owns the background blend. The incoming scene owns its foreground from its first master frame (`FilmTimeline` mounts exactly one scene `Sequence` per frame, so no frame is double-counted). Outgoing scenes prepare their exit inside their own range, and the incoming scenes that need it continue the outgoing state from exported hand-offs or held layers:
- S06 holds S05;
- S07 holds S06;
- S08 continues the S07 edge light;
- S09 continues the S08 card (`S08_HUB_CARD_HANDOFF`);
- S10 continues S09's cleared state (`S09_T09_HANDOFF`).

## Results

| ID | Range (out / in frames) | Type · shared anchor | Seam f−1→f (mean Δ) | Δ before / after seam | Window peak | Flash / blank | Visual continuity (stills) | Classification |
|---|---|---|---|---|---|---|---|---|
| T-01 S01→S02 | 336–383 (24 / 24) | diagonalWipe45 · diagonalSeam | 359→360: **1.40** | 1.71 / 2.22 | 6.81 @ f351 | none | The four-colour bands sweep into the lavender diagonal field; same field either side of the seam | **PASS** |
| T-02 S02→S03 | 720–765 (30 / 16) | axialPush · obj.chatComposer | 749→750: **0.16** | 0.23 / 0.50 | 2.15 @ f730 | none | Composer and workspace continuous; the "One focused conversation." headline exits before the seam | **PASS** |
| T-03 S03→S04 | 960–1005 (30 / 16) | cardExpand · obj.chatComposer | 989→990: **0.02** | 0.01 / 4.33 | 7.61 @ f995 | none | The question composer contracts into the conversation; the motion peak is just after the seam, inside S04 (deliberate card expand) | **PASS** |
| T-04 S04→S05 | 1415–1460 (25 / 21) | modeToggleMorph · obj.modeToggle | 1439→1440: **0.04** | 0.43 / 0.27 | 1.77 @ f1458 | none | S04 dims to low contrast; the S05 mode toggle (Scholar / Sprint, Model-Only badge) emerges | **PASS** (intentionally quiet; see P2 pacing) |
| T-05 S05→S06 | 1685–1730 (25 / 21) | cardContractAnchor · obj.deepTealAnchor (ink anchor) | 1709→1710: **0.00** | 0.18 / 0.20 | 4.28 @ f1705 | none | The ink anchor holds across the seam; "Built for SAP BRIM." lands; the anchor becomes the domain rail | **PASS** (small anchor on an open frame; P2) |
| T-06 S06→S07 | 1985–2030 (25 / 21) | pathConvergence · obj.modulePaths | 2009→2010: **3.42** | 4.69 / 4.05 | 10.91 @ f2000 | luminance ramp −8.0 to −10.8 /frame f1996–2003 (white → graphite) | The S06 cluster and lanes are held pixel-identical at f2009 and fly into the index plane; the background flips to graphite | **PASS** (the ramp is the intended polarity change; owner playback should confirm comfort) |
| T-07 S07→S08 | 2435–2480 (25 / 21) | upwardCardReveal · roundedCardFrame | 2459→2460: **4.60** | 8.20 / 4.19 | **13.39 @ f2446** (film maximum) | luminance ramp +8.1 to +9.9 /frame f2446–2459 (graphite → apricot) | The S07 admin view lowers out as the apricot rises; the S08 answer card rises in from f2462 and lands at f2486. About 6 near-empty apricot frames (f2455–2461) sit between S07 clearing and the card | **PASS with note** (P2-04) |
| T-08 S08→S09 | 2885–2930 (25 / 21) | objectDockPull · obj.hubSharedCard | 2909→2910: **0.54** | 0.77 / 0.88 | 3.51 @ f2897 | none | The shared card is the same object on both sides (card-region max change 2/255) and travels into the triad | **PASS** (exemplary) |
| T-09 S09→S10 | 3120–3165 (30 / 16) | horizonArcWipe · obj.horizonArc | 3149→3150: **0.00** | 0.00 / 0.00 | 2.87 @ f3120 | **34 uniform off-white frames** in the window (intended clearing) | The arc sweeps up and clears to off-white; S10 opens on the identical frame | **PASS (seam)**, pacing note (P2-01) |

### Summary

- **9 / 9 transitions continuous at the seam.** No transition has an unexpected flash, black frame or blank frame. The only uniform frames are T-09's intended off-white clearing.
- **No duplicated objects at any seam:** the outgoing foreground has cleared or been handed to the incoming scene in every case.
- **No hard cuts.** No transition is classified as an intentional hard cut. S01's internal SH01→SH02 change is cut-like but sits inside S01, not on a scene seam (P2-09).
- **Heaviest visual change:** T-06 and T-07. These are the film's two environment polarity changes (white → graphite → apricot), and both are by design. Their luminance ramps are spread over 8–14 frames, not single-frame jumps.

## Recommendations (Phase 14; no changes made in Phase 13)

| Item | Transition | Recommendation |
|---|---|---|
| P2-01 | T-09 / S10 open | f3132–3168 is 37 frames (≈1.2 s) of uniform off-white: S09's clearing tail (f3136–3149) plus S10 until "Complex knowledge." begins (canonical f3168). In stills it reads as a breath before the finale. Without playback it cannot be judged whether it feels intentional or empty. **Recommendation:** owner playback decision. If it feels long, keep a quiet element alive across it (for example, let the S09 arc's last trace or a faint spectrum hairline persist into S10 SH01) rather than changing master timing. |
| P2-04 | T-07 | Fill f2455–2461 by starting the S08 card rise a few frames earlier within T-07, or by carrying S07's warm edge light a little longer. |
| P2-05 | T-04, T-05 | Both are deliberately quiet. Consider a slightly stronger carried element (the toggle at T-04, a larger anchor at T-05) so the S04→S05→S06 run keeps momentum. |
| P2-06 | T-06, T-07 | Keep the polarity flips but confirm viewer comfort in playback (no strobing, at a ~1 s total ramp). |
