# RevClyra — Phase 14 Before / After Review

**Date:** 2026-11-27 · **Classification:** internal preview QA, not an approval.

- **Before** is the Phase 13 assembly: lossless PNG frames rendered from the unchanged Phase 13 bundle.
- **After** is the Phase 14 polished masters: lossless PNG frames rendered from the Phase 14 bundle.

Both come from the master compositions. Comparisons are pixel-level, and every crop is full resolution unless stated otherwise.

Evidence paths below are relative to `12_Exports/_INTERNAL_PREVIEW/Phase14_Polish/`. The Phase 13 references are preserved, unchanged, in `12_Exports/_INTERNAL_PREVIEW/Phase13_Assembly/`.

## Comparison sheets

| Sheet | Contents |
|---|---|
| `Before_After/_INTERNAL_PREVIEW_P14_BA_Typography_S02_S05_S06_v1.png` | S02 "AI Knowledge Assistant" (f560); S05 "Sprint" (f1500, f1590); S06 "Focused conversational workspace." (f1960) |
| `Before_After/_INTERNAL_PREVIEW_P14_BA_Typography_S07_S05_v1.png` | S07 SH01 "Indexed Knowledge Documents" (f2090), SH02 "Hybrid Retrieval → Answer Grounding Checks" (f2200), SH03 "Supporting Citation Evidence" with the centred citation labels (f2300); S05 "Different approaches." (f1660) |
| `Before_After/_INTERNAL_PREVIEW_P14_BA_S08_ShareDialogHold_v1.png` | S08 f2528 (cursor fading) and f2532 (first frame of the static hold) |
| `Before_After/_INTERNAL_PREVIEW_P14_BA_S09_SilentCaption_v1.png` | Silent f2994 (caption fading out) and f3006 (headline revealing, now without the duplicate caption) |
| `Before_After/_INTERNAL_PREVIEW_P14_BA_S10_FinaleOpening_v1.png` | S10 f3160 (hairline drawing on the off-white clearing), f3180 (line 1 over the settled hairline), f3240 (paired read, identical before and after) |
| `QA_Sheets/_INTERNAL_PREVIEW_P14_AllNine_Transitions_Sheet.png` | Start, out, seam−1, seam, in and end for T-01 … T-09 (compare `Phase13_Assembly/QA_Sheets/_INTERNAL_PREVIEW_P13_AllNine_Transitions_Sheet.png`) |
| `QA_Sheets/_INTERNAL_PREVIEW_P14_SilentCaption_Review_Sheet.png` | Every main-vs-Silent difference interval in the Silent master |
| `QA_Sheets/_INTERNAL_PREVIEW_P14_FinalBrandHold_Sheet.png` | f3429, 3449, 3450 … 3599 |
| `QA_Sheets/_INTERNAL_PREVIEW_P14_FullFilm_Chronological_ContactSheet.png`, `…SixAct_Narrative_Sheet.png` | Full-film overview |
| `Frames/` | Polished full-frame references: f0560, 1500, 1590, 1960, 2090, 2200, 2300, 2532, 3160, 3180, 3450, 3599; Silent f2994 |

## Per-item review

### RC-P1-01 / -02 / -03 — headline descenders (S02, S05, S06, S07)

| Headline | Frame | Before | After |
|---|---|---|---|
| S02 "AI Knowledge Assistant" | f560 | "g" flattened at the mask edge | Complete "g" |
| S05 "Sprint" (SH01 word pair) | f1490–1530 | "p" cut | Complete "p" |
| S05 "Sprint" (SH02 panel title) | f1560–1629 | "p" cut | Complete "p" (preservation reference f1580: changed pixels confined to the "p" descender at x1189–1207, y327–339) |
| S05 "Different approaches." | reveal f1636–1650 | "p"s cut while revealing | Complete during the reveal. At the hold (f1660) both versions are complete |
| S06 "Focused conversational workspace." | f1929–1983 | "p" shortened | Complete "p" |
| S07 "Indexed Knowledge Documents" | f2027–2113 | "g" cut | Complete |
| S07 "Hybrid Retrieval → Answer Grounding Checks" | f2123–2237 | "y" and "g"s cut | Complete |
| S07 "Supporting Citation Evidence" | f2245–2361 | "pp" and "g" cut | Complete |

- **Layout:** no baseline or position change; the negative margins keep layout identical. No size reduction.
- **Motion:** during each reveal and exit, the larger clip box shows slightly more of the moving glyph. The text is nearly transparent at those moments (opacity follows the reveal), and the exits now show complete glyph tops: S02 f728–737, S03 f830–837 and f978–985, S07 f2444–2458.
- **Holds:** all reading holds remain byte-static (see the validation JSON, `reading_holds.static_runs_ge20f`).
- **S01:** audited and intact, so it is unchanged.

### RC-P1-04 — S08 share-dialog hold

| | Before | After |
|---|---|---|
| Cursor exit | Pointer fully opaque until f2535, then gone in one frame (f2536) | Fades over f2524–2532 |
| Cursor entry | Pops in at f2487 | 4-frame fade, f2487–2488 differ |
| Byte-static read | f2536–2586 = **51 frames** (measured; the S08 report said 49) | f2532–2586 = **55 frames** (required: 54) |
| CUE-25 click f2514, CUE-26 dock f2624 | — | Unchanged |

### RC-P1-05 — S09 Silent caption

| | Before | After |
|---|---|---|
| Caption interval | f2961–3015 | f2961–2995 |
| Headline reveal | from f2996 | from f2996 |
| Frames with caption and headline together | 20 (f2996–3015): the caption is at full opacity until f3008 while the headline reveals | **0** |
| Main composition | — | Unchanged in this interval |

### RC-P2-01 — S09 → S10 off-white pause (provisional)

| | Before | After |
|---|---|---|
| Uniform off-white frames | f3132–3168 (37) | f3132–3153 (22) |
| Hairline draw | f3212–3230 (18 f), with line 2 | f3152–3182 (30 f), before line 1 |
| T-09 seam f3149 → 3150 | 0.00 | 0.00 |
| Paired read f3240 | — | Pixel-identical to before |

The changed pixels are confined to rows 685–690, the hairline itself (f3153–3214). This needs owner playback; reverting it means changing one constant (`W.hair` in `Scene10BrandFinale.tsx`).

### RC-P3-01 — S07 citation labels

Before: 16 px left margin and about 12 px right margin against the dashed edge. After: centred, with equal margins (f2300 crop).

## Unchanged regions (regression check)

- **Main:** 961 of 3,600 frames differ from Phase 13. **Silent:** 1,027 of 3,600.
- **Intended differences** are everything listed above.
- **Content-neutral differences** are isolated single frames of 1–110/255 at glyph and stroke edges, in scenes including **S01, whose source is unchanged**, and S04 and S09. These are the multi-tab sequence rasterisation variance already registered as RC-P3-06.
- **Proof that the variance is environmental:**
  - 9 / 9 single-frame re-renders are byte-identical to the polished sequence.
  - Single-frame renders of S04 f1094 and f1095 are byte-identical to each other, while the sequence's f1095 differs.
- **Scenes or ranges with no intended change** are identical apart from that variance: S01, S03 and S04 holds, S08 after f2536, S09 in the main composition, and S10 from f3215 on.
