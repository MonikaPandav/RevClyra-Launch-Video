# RevClyra — Scene 10 "The Clarity Moment": Quality Report

**Date:** 2026-11-27 · **Phase:** 12, Scene 10 only · **Status:** V1 implemented internally, verified, **awaiting owner visual review**.
With S10, **all ten scenes are implemented internally (Phase 12 scene implementation complete, pending visual acceptance and asset reconciliation)**. The film is **not final and not release-ready**:
- the official logo, live product captures and cleared audio are missing;
- Phase 8 remains Partial Completion, and Gates B and C remain BLOCKED;
- Phases 13–16 have not started (`12_FULL_FILM_ASSEMBLY.md` not executed), and no audio is integrated.

## 1. Scope and canonical allocations

S10 runs on master frames 3150–3599 (local 0–449): 450 frames, 15.0 s at 30 fps, 3 shots, environment `env.offWhiteClarity` (DEC-10, light finale). Allocations are read from `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json` and match the blueprint, `S10_BRAND_FINALE.md` and `11_SCENE_10.md`. They are unchanged.

| Shot | Master (local) | Frames | Canonical on-screen copy | Key milestones |
|---|---|---|---|---|
| S10-SH01 Closing statement | 3150–3299 (0–149) | 150 | "Complex knowledge. A clearer perspective." | line 1 f3168–3188, line 2 f3210–3230, paired read f3230–3284, **cleared by f3298** |
| S10-SH02 Brand reveal | 3300–3449 (150–299) | 150 | "RevClyra — Revenue intelligence, made clear." | slot f3310–3348, wordmark f3342–3376, tagline + arc f3380–**3428** |
| S10-SH03 Final hold | 3450–3599 (300–449) | 150 | "RevClyra — Revenue intelligence, made clear." | `cam.lockedFinale` + `prim.finalHold`: **150 identical frames** |

T-09 (f3120–3165) is unchanged. Narration and cues are unchanged and used only as timing references:
- V2-VO-19 f3168–3212 and V2-VO-20 f3218–3280 (SH01 statement);
- V2-VO-21 "RevClyra." f3340–3375 and V2-VO-22 (tagline) f3380–3442 (SH02 reveal);
- CUE-30 f3168, CUE-31 f3376 (wordmark settles on it), CUE-32 f3450–3599 (decay; a visual hold only).

The previews have no audio.

## 2. Design

**SH01 — the closing statement (T-09 completion).** S09 ends on a fully cleared off-white clarity frame while the global T-09 ellipse wipe keeps running underneath until f3165. S10 therefore paints the same `EnvironmentPaint(offWhiteClarity)` as its base layer through f3165. f3149 → 3150 is **pixel-identical**, and so is f3165 → 3166, where S10 hands the background back to the shared environment track. No S09 cards, headline or arc are replayed.

"Complex knowledge." rises through a px-padded mask on its blueprint keyframes (120 px Manrope 700, ink-secondary: the quieter idea). "A clearer perspective." follows (116 px Manrope 800, full ink: the resolved idea). A thin **signature-spectrum hairline** (lavender → apricot → sky 500) draws outward from centre beneath it. The paired read is **static f3231–3284 (54 f)**. The lines fade on the blueprint exit keyframes and have cleared at f3298. The hairline stays.

**SH02 — brand reveal (one object carries across).**
1. The hairline descends, widens and **bends into the horizon arc** (AST-GFX-012 geometry, 9 px spectrum stroke), f3300–3340. The statement's underline becomes the brand's horizon. This is the closing object transformation, and it recalls S01's single clarity line without its document fragments.
2. On the `obj.s10.rcMonogram` keyframes (f3310–3348, op 0 → 1, scale 0.92 → 1), the **replaceable logo slot** opens: the shared `LogoSlot` with its dashed boundary and `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-LOGO-01 / AST-MIS-LOGO-03 · temporary display type, not the official logo` tab. **No monogram is drawn.**
3. "RevClyra" reveals as disclosed temporary display type (188 px Manrope 800) with a left-to-right mask wipe and a tracking settle (+0.02 → −0.04 em, the same treatment as S02) on the wordmark keyframes (f3342–3376, landing on CUE-31).
4. The tagline rises in (54 px Manrope 700), and the **lime inner arc** draws on the blueprint `arcDash` keyframes (f3380–3428).

The whole lockup settles with a controlled scale of 0.97 → 1 (f3310–3428). There is no glow, particle, rotation, bounce or 3D reconstruction. **Last changing frame: f3428.** f3429–3449 is the settle buffer.

**SH03 — the final clarity moment.** Every animated value is evaluated at min(frame, 3428), and the hold window is guarded by `prim.finalHold`, so f3429–3599 render one constant composition:
- the centred logo slot with temporary "RevClyra" and its disclosure;
- the tagline;
- the two-tone horizon arc;
- the off-white clarity environment.

The open perimeter is generous (the lockup spans x 340–1580, y 295–815). There is no caption, end card, call to action, URL or QR code. The final frame is the end of the film.

## 3. Logo asset status and placeholder treatment

| Asset | Status (manifest 1.2.0, DEC-11) | Use in S10 |
|---|---|---|
| AST-MIS-LOGO-01 RevClyra vector full lockup (light BG) | **MISSING** | Named in the slot disclosure (light finale primary) |
| AST-MIS-LOGO-02 vector full lockup (dark BG) | **MISSING** | Not applicable to the light finale (DEC-10) |
| AST-MIS-LOGO-03 transparent PNGs, isolated RC / wordmark | **MISSING** | Named in the slot disclosure |
| AST-BRD-001 composite brand sheet | Reference only | **Never rendered** (`assetSrc` refuses it); not traced |

- `08_Assets/Brand/` contains only the reference composite (2026-11-25). No new official files exist, so no provenance check was needed and no status was changed.
- The timeline placeholder `LOGO_VECTOR_MASTER` is resolved through `missingAssetForSlot`. The render **throws** if the logo asset is ever un-listed as missing, which forces a verification before the official mark can be dropped in.
- The slot is replaceable: swapping the `LogoSlot` children for the official `<Img>` removes the boundary and the tab automatically.
- The RC monogram is **not** recreated, and no type is presented as the official logo.

## 4. Tagline and name

- **Product name:** "RevClyra" exactly.
- **Tagline:** "Revenue intelligence, made clear." exactly (comma and full stop included).
- Both are bound from the canonical SH02 copy and asserted in code: the render fails if either changes or if SH03's copy differs from SH02's.
- No Clyptus.AI or BRIM product naming, and no additional claim.

## 5. Blueprint deviations (no master-timing change)

| ID | Deviation | Reason |
|---|---|---|
| S10-D1 | Light off-white finale, not Cinematic Teal #092426 / studio bloom #144649 / dark rim lighting. | DEC-10 owner override (light finale). |
| S10-D2 | **No RC monogram.** The `obj.s10.rcMonogram` keyframes drive the replaceable logo slot (boundary + disclosure) instead. | Official marks missing; tracing or substitute monogram prohibited (AGENTS §5, owner brief §9). |
| S10-D3 | The lockup is centred (slot centre x 960, 1240 × 250) instead of monogram (610, 480) + wordmark (1080, 470). The slot width matches its disclosure tab. | With no monogram, the blueprint's left offset would unbalance the frame; owner brief §10 asks for a clean centred composition. |
| S10-D4 | Temporary display type inside `LogoSlot`, as in S02, rather than a `<PlaceholderFrame />`. | Owner brief §9 (reuse LogoSlot and the established temporary type, with the disclosure). |
| S10-D5 | Added a spectrum hairline in SH01 that becomes the horizon arc in SH02. The lime inner arc keeps the blueprint `arcDash` timing. | "Meaningful object transformation"; S01 / S09 continuity. |
| S10-D6 | S10 paints its own off-white base through f3165. | Completes T-09 visually, matching S09's cleared f3149 (S09 hand-off requirement). |
| S10-D7 | No silent caption. | Silent storyboard: "none needed"; the tagline is not duplicated. |
| S10-D8 | f3136–3167 is about 1 s of empty off-white (S09's cleared tail plus S10 until line 1 at f3168). | Canonical keyframes (line 1 / CUE-30 at f3168). Flagged for Phase 14 review. |

## 6. Verification

| Check | Result |
|---|---|
| `npm run verify` / `tsc` | PASS: stage, validation (timeline, blueprint, holds, audio timing, asset SHA-256, palette / contrast, hygiene across 52 files), `tsc --noEmit`, compositions. Scene-S10 450 f; Main and Silent 3,600 f |
| ffprobe S10 MP4 | h264, 1920×1080, 30/1, **450 frames (counted), 15.000 s, video stream only (no audio)** |
| ffprobe complete S01–S10 internal review MP4 | h264, 1920×1080, 30/1, **3,600 frames (counted), 120.000 s, video stream only (no audio)**. Internal visual review export only, not the Phase 13 master |
| **T-09 boundary** | Master f3149 is **pixel-identical (max 0)** to S09's final-bundle f3149. **f3149 → 3150: zero difference (max 0).** f3165 → 3166 (S10 base layer → shared environment) is also identical. No change at all until line 1 starts at f3169 |
| SH01 paired read | f3231–3284 (54 f): **54 / 54 decoded frames identical** |
| Settle + hold | f3429–3599 (171 f): **171 / 171 decoded frames identical**; last frame with any change: **f3428** |
| **Final hold, Main** | f3450–3599: **150 / 150 decoded frames identical** to f3450 (every frame compared, not sampled); **1 unique PNG hash**; f3450 ≡ f3599 bit-identical |
| **Final hold, Silent** | f3450–3599: **150 / 150 decoded frames identical**, 1 unique hash; Silent ≡ Main at f3450 and f3599 and across f3440–3449 (S10 has no caption) |
| Rendering variance in the hold | **None in the rendered frames** of either master. **Encoding note (reported separately):** the H.264 *preview* MP4s are lossy. Decoded, the S10 MP4 hold has 29 / 150 frames identical to its first hold frame (max 9/255) and the combined MP4 1 / 150 (max 8/255). The differences are B/P-frame residuals on about 190 glyph-edge pixels of the wordmark and tagline; the maximum mean consecutive-frame delta is 0.004 (not visible). A CRF 1 test encode reduced this to max 2/255 (34 / 150 identical). A bit-identical *delivered* hold needs a lossless or intra-only master encode, which is recorded for Phase 16 (P14-22). Details: `Logs/final_hold_verification.json` |
| Typography | Full-resolution crops: "Complex knowledge." / "A clearer perspective." ("p", "g" intact); "RevClyra" ("y" intact inside the slot); "Revenue intelligence, made clear." ("g" intact). No clipped glyphs |
| Determinism | Scene-S10 local 0 / 90 / 240 / 300 / 449 (the `11_SCENE_10.md` stills), runs A and B: **byte-identical (5/5)** and **pixel-identical (5/5)** to the master sequence |
| Silent exhibition | S10 has no caption (silent storyboard: none needed). The Silent master is **pixel-identical to Main** at f3240, 3400 and 3500 (one-frame jobs) and across f3440–3599 (sequence) |
| Preservation (S01–S09) | S01 V2 f60 / f295, S02 l72, S03 l120, S04 l60 / l280, S05 l140, S06 l150 / l299, S07 l0 / 140 / 260 / 385 / 449, S08 l0 / 55 / 190 / 360 / 449 and S09 l0 / 60 / 125 / 205 / 239: **23 / 24 byte-identical**. S02 l72 is the same environmental 1/255 corner variant (32 px) already documented in the S09 report, identical to that run's output |
| Prior exports | 431 / 431 pre-S08 files, 93 / 93 `Phase12_S08` and 90 / 90 `Phase12_S09` files unchanged (MP4 hashes match) |
| Source | Only `Scene10BrandFinale.tsx` (new) and `sceneRegistry.ts` (S10 entry; the now-unused `SceneScaffold` import removed, with the `SceneScaffold.tsx` file kept) changed. S09 is imported read-only for `S09_T09_HANDOFF` |
| SAP_BRIM_Ai repos | Untouched: 0 working files newer than 2026-11-24 in either checkout |

## 7. Issues found during iteration and fixed

1. The disclosure tab (about 1,238 px) overhung the 1,000 px slot to the right and unbalanced the centred lockup → slot widened to 1,240 px; tab and slot now align.
2. The statement read light against the S01 V2 type scale → 104 / 100 px raised to 120 / 116 px; the hairline moved to y 688, clear of the "p" descender.

## 8. Rendering reliability

- **Pre-checks:** 3.0 GB free RAM, 97.5 GB disk free, no leftover headless render browsers. The user's dev servers and desktop Chrome were untouched.
- **Approach:** one bundle per iteration in the session scratchpad (outside OneDrive), with outputs copied into `12_Exports` only when complete and hashes verified. Concurrency was 2 for videos and sequences and 1 for stills. Hard `timeout`s throughout, a stall monitor, and bounded one-frame verification jobs with one retry each.
- **Timings:** master sequence f3140–3599 2m42s; S10 MP4 1m32s; Silent hold sequence f3440–3599 1m08s; combined 120 s 4m43s; 37 verification stills 38m39s, all OK on the first attempt; no stall.
- No render was cancelled during S10, so no process clean-up was needed. The cause of the earlier S06 stall remains unconfirmed.

## 9. Phase 14 correction register (carried forward; no fixes made)

The S09 report §9 entries P14-01 to P14-16 carry forward unchanged:
- S07 **confirmed** descender clipping ("Knowledge", "Grounding");
- S06 probable clipping ("workspace");
- S08 SH01 hold 49 f vs 54 f;
- S07 tab-stripe and S09 arc-edge rasterisation variances;
- S02 1/255 environmental corner variance;
- S01–S08 earlier visual concerns;
- S09 ~10-frame silent caption / headline overlap and the off-white tail;
- playback not yet reviewed in a video player.

Added for S10:

| # | Scene | Item | Note |
|---|---|---|---|
| P14-17 | S09/S10 | About 1 s of empty off-white across the cut (f3136–3167) | Canonical keyframes; review pacing in full-film playback |
| P14-18 | S10 | **Official logo replacement** (AST-MIS-LOGO-01 light lockup, AST-MIS-LOGO-03 isolated marks; AST-MIS-LOGO-02 dark variant for S02 if needed) | On delivery: verify provenance, manifest status, variant and dimensions; swap `LogoSlot` children for the official mark; re-verify the hold. The monogram position (blueprint (610, 480)) can then be restored |
| P14-19 | S02, S10 | Temporary display type and its disclosure visible in the brand moments | Removed only by P14-18 |
| P14-20 | all | Product-asset replacements: AST-MIS-UI-CHAT / SCHOLAR / MODES / ADMIN / HUB (0 / 6 live captures), A-01 / CITE-01 / CITE-02 content | Gate B |
| P14-22 | master | H.264 preview encodes add sub-visible glyph-edge variance (≤ 9/255) to the static hold | Phase 16: deliver the hold from a lossless / intra-only intermediate or lossless final encode, and re-verify all 150 decoded frames |
| P14-21 | all | Audio: licensed music, VO recording (REV-kly-rah sign-off), SFX; CUE-31 / CUE-32 sync to the visual settle and hold | Phase 9 / 15 |

## 10. Phase 12 status and blockers

- **Scene implementation:** S01 (V2, approved), S02–S09 (V1, accepted for continued internal production) and S10 (V1, this report) are all `IMPLEMENTED_INTERNAL`; no scaffold remains in the registry.
- **Not final:** the S01–S10 combined MP4 is an **internal visual review export only**, not the Phase 13 assembled master and not a release render.
- **Release blockers (unchanged):** official logos (DEC-11), 0 / 6 live demo captures, cleared audio, SAP mark / font / KB clearances. Phase 8 remains partial; Gates B and C remain blocked.
- **Phase 13 readiness:** technically ready to begin assembly once the owner has reviewed all ten scenes and explicitly authorises `12_FULL_FILM_ASSEMBLY.md`. Not started.

## 11. Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S10/`)

- `_INTERNAL_PREVIEW_RevClyra_S10_ClarityMoment_v1.mp4` (15 s)
- `_INTERNAL_PREVIEW_RevClyra_S01_S10_Combined_v1.mp4` (master f0–3599, 120 s, internal review)
- `_INTERNAL_PREVIEW_S10_ContactSheet_v1.png` (12 chronological stills in `Frames/`)
- `_INTERNAL_PREVIEW_S10_T09_Boundary_Sheet.png` (+ `Boundary_T09/`: f3140–3188)
- `_INTERNAL_PREVIEW_S10_BrandReveal_Verification_Sheet.png` (+ `BrandReveal/`: f3296–3428)
- `_INTERNAL_PREVIEW_S10_FinalHold_Verification_Sheet.png` (+ `FinalHold/`: f3429, 3449, 3450 … 3599)
- `Typography_Crops/` (closing statement, wordmark + disclosure + tagline, tagline + arc; full resolution)
- `_INTERNAL_PREVIEW_S10_Silent_Caption_Sheet.png` (+ `Silent_Caption/`)
- `Determinism/`, `Preservation/`, `Logs/` (including the 150-frame hold analysis for both masters)

## 12. Files

- **Created:** `11_Remotion/src/scenes/Scene10BrandFinale.tsx`, this report, `12_Exports/_INTERNAL_PREVIEW/Phase12_S10/`.
- **Modified:** `11_Remotion/src/scenes/sceneRegistry.ts`, `PRODUCTION_STATUS.md`. S10 reaches `RevClyraMainFilm` and `RevClyraSilentExhibition` through the registry.
- **Reused unchanged:** `LogoSlot` (+ `DisclosureTab`, `PRODUCTION_LOCK` label), `EnvironmentPaint`, `Layer`, `Text`, `getBlueprintShot` / `getTransition`, `evaluateObject`, `brandReveal` / `finalHold` / `pathReveal`, easing, `missingAssetForSlot`, `S09_T09_HANDOFF` (read-only), theme / typography tokens.
- **Not modified:** Scene 01–09 sources, every shared component, all earlier exports, the canonical timeline / blueprint / audio / tokens, the asset manifest and statuses, and either SAP_BRIM_Ai repository.
