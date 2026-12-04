# RevClyra — Phase 14 Cinematic Polish Report

**Date:** 2026-11-27 · **Implementer:** Claude Code · **Brief:** `10_Claude_Handover/Claude_Prompts/13_CINEMATIC_POLISH.md` plus the owner's Phase 14 task.
**Authorization:** the owner authorized Phase 14 for internal production on **2026-11-27**. This is not a public-release approval.
**Classification:** INTERNAL PREVIEW. The film is **technically polished but not owner-approved, not final and not release-ready.** Phase 8 remains PARTIAL COMPLETION; **Gates B and C remain BLOCKED.**

Evidence for this report lives in:
- `13_Quality_Assurance/REVCLYRA_POLISHED_MASTER_VALIDATION.json`
- `13_Quality_Assurance/REVCLYRA_PHASE_14_BEFORE_AFTER_REVIEW.md`
- `12_Exports/_INTERNAL_PREVIEW/Phase14_Polish/`

---

## 1. Status

| Item | Result |
|---|---|
| Phase 14 implementation | **Complete technically.** Pending owner visual review. |
| Master lock | Unchanged: 1920×1080, 30 fps, 3,600 frames, 120.000 s, 10 scenes, 32 shots, 6 acts, 9 transitions. |
| Canonical data | Unchanged and verified by sha256: timeline, blueprint, audio cue timeline, Signature Multicolor tokens, typography, production lock, assets. |
| Source changes | 10 files, 65 changed lines, all traceable. See `13_Quality_Assurance/Phase14_Baseline/PHASE14_SOURCE_CHANGES.diff`. |
| Polished masters | `12_Exports/_INTERNAL_PREVIEW/Phase14_Polish/_INTERNAL_PREVIEW_RevClyra_MainFilm_Polished_v1.mp4` and `…_SilentExhibition_Polished_v1.mp4`. Both are 3,600 frames, 120.000 s, with no audio stream. |
| Playback review | **Not performed.** No perceptual video playback is available in this environment. Every motion and pacing statement below is inferred from lossless frame analysis and must be confirmed in owner playback. |
| Phase 15 | Not started. |

## 2. Baseline (Section 6 of the task)

- The **Phase 13 assembly exports are unchanged.** All 763 files under `12_Exports` keep their pre-Phase 14 sha256 (`Phase14_Baseline/exports_pre_phase14_sha256.txt`).
- The **pre-polish source** is archived at `13_Quality_Assurance/Phase14_Baseline/source_pre_polish/src`. That is the complete `src`, 482 KB; `node_modules` is not included.
- **Checksums** are recorded before and after the polish:
  - `remotion_source_and_assets_sha256.txt` / `_POST_PHASE14.txt`;
  - `canonical_and_assets_sha256.txt`, covering 62 canonical, token, asset and brand files, all unchanged.
- The **correction register as it stood before Phase 14** is archived at `Phase14_Baseline/REVCLYRA_PHASE_14_CORRECTION_REGISTER_pre_phase14.md`.
- The **comparison baseline** is the Phase 13 lossless PNG sequences of both masters, 3,600 frames each, rendered from the unchanged Phase 13 bundle. Every Phase 14 frame was compared against its Phase 13 counterpart (`Phase14_Polish/Logs/baseline_comparison.json`).
- No Git operations were performed and no dependencies were installed.

## 3. Playback review (Section 7)

**This environment cannot play video perceptually.** No claim of perceptual playback review is made. Where the task asked how a passage *feels*, this report says what the frames show and leaves the judgement to the owner:
- 48–57 s, Scholar / Sprint;
- about 66 s, light → graphite;
- about 81 s, graphite → apricot;
- about 105 s, the off-white pause.

That judgement is item RC-P1-07.

## 4. Changes made

| # | Register ID | Scene / frames | Problem observed | Minimal fix | Verification |
|---|---|---|---|---|---|
| 1 | RC-P1-01, -02, -03 | S02 (f471–597, 616–621, 728–737), S03, S04, S05 (f1477–1708), S06 (f1929–1992), S07 (f2027–2361, 2444–2458) | Each scene's `Masked` reveal wrapper set its clip padding in `em`. That resolved against the wrapper's inherited 16 px (0.24 em = 3.8 px), not against the 60–150 px headline, so the descenders of g / p / y were cut | The padding is now px constants (`MASK_PAD_TOP = 12`, `MASK_PAD_BOTTOM = 40`) with matching negative margins, so layout is unchanged. This is the approach S08–S10 already use. Font size, line-height, timing and position are untouched | Full-resolution crops: "AI Knowledge Assistant", "Sprint" in both shots, "workspace", "Indexed Knowledge Documents", "Hybrid Retrieval → Answer Grounding Checks" and "Supporting Citation Evidence" all have complete descenders. No glyph moved, and no new clipping appeared. Reading holds stay byte-static. During reveals and exits, slightly more of the moving glyph is visible while it is nearly transparent; this is expected |
| 2 | RC-P1-03 (audit) | S01 | Audit requested | **No change.** "Fragmented knowledge." and "Teams need specialist clarity." are intact at full resolution, and S01 V2 remains the protected benchmark | Crops at f90 and f300 |
| 3 | RC-P1-04 | S08 f2486–2536 | The cursor's opacity was applied only to the click ring. The pointer stayed fully opaque on the share dialog and vanished in one frame at f2536. The static read was 51 frames by measurement; the S08 report said 49 | `CursorLayer` gets an optional `opacity` prop. At the default of 1 it emits no style, so S03 and the foundation preview are unchanged. S08 now passes `cursorOp`, and `cursorOut` moves from `[RELEASE+8, +14]` to `[RELEASE+2, +10]`. The pointer fades and is gone by f2532. The pointer's entry also becomes a 4-frame fade (f2487–2488) instead of a pop. A new module assertion requires at least 54 static frames | Frames **f2532–2586 are byte-static: 55 frames, at least the 54 required.** CUE-25 (f2514), CUE-26 (f2624), the scene duration and the narration are unchanged. The "Separate Team Action" badge and the "nothing is published automatically" qualification stay visible |
| 4 | RC-P1-05 | S09, Silent master, f2988–2996 | The silent caption was still fading (f3008–3016) while the identical headline revealed (from f2996). The same sentence was on screen twice for about 10 frames | `silentOut` is now `[TITLE.kf0 − 8, TITLE.kf0]` = f2988–2996, with a module assertion. The canonical caption text and position are unchanged. The main composition is untouched | The caption occupies f2961–2995 and the headline starts at f2996: **0 overlap frames.** The caption stays in its lane (rows ≥ 976) and does not persist across scenes |
| 5 | RC-P2-01 | S10 f3150–3188 (T-09 tail) | 37 frames (about 1.2 s) of uniform off-white across the S09 → S10 cut | **Treatment: a controlled continuation of horizon geometry.** S10's existing spectrum hairline, which later bends into the horizon arc, now draws outward from the centre over f3152–3182. Before, it drew over f3212–3230. The 30-frame draw sits within the `prim.pathReveal` 20–30 frame spec; the old 18 frames were below it. No new element was added, and S09 is untouched | Uniform off-white is now 22 frames (f3132–3153), about 0.7 s, so a breath remains. The T-09 seam delta is still 0.00 (the hairline has zero length at f3150). Line 1 still lands at f3168–3188 and the paired read at f3240 is pixel-identical to Phase 13. Clearance by f3298, settling at f3428 and the hold from f3450 are unchanged. **Provisional, pending owner playback** |
| 6 | RC-P3-01 | S07 f2248–2361 | The "CITE-0x · empty source slot" labels sat 16 px from the left of their slot but only about 12 px from the right dashed edge | The labels are now centred, with equal inner margins. Text, size and colour are unchanged | Before/after crop at f2300 |

**What was deliberately not changed, and why**
- **S05 Scholar / Sprint, 48–57 s (RC-P2-07, and the brief's §14).**
  - What the frames show: the opening (f1440–1458) is a small Scholar chip on a nearly blank light frame before the toggle forms.
  - Why it wasn't changed: that entrance is bound to the T-04 hand-off (`S04_MODE_TOGGLE_HANDOFF`: chip position and camera) and to the blueprint mode-toggle keyframes. Strengthening it means re-choreographing a protected continuity anchor, and that can't be justified without seeing it in motion.
  - Already sound: the comparison hold (f1554–1629, 76 frames) and the Model-Only badge, visible from f1452 before any Sprint lettering at f1454, are preserved.
  - Status: **Requires playback review.**
- **T-07 near-empty apricot (RC-P2-04).**
  - What the frames show: f2455–2461 are not uniform; the moving warm edge light and the rising environment are present.
  - Why it wasn't changed: moving the S08 card rise earlier would change blueprint-bound keyframes.
  - Status: **Requires playback review.**
- **Polarity ramps (RC-P2-06).** These are unchanged: −8 to −11 per frame over f1996–2003 and +8 to +10 per frame over f2446–2459. The task asks for owner comfort review, not a change. Status: **Requires playback review.**
- **Film-wide headline scale ladder (RC-P2-03).** This would change hierarchy and reading holds across every scene, which goes beyond "minimum necessary". Status: **Requires owner decision.**

## 5. Global transition review (§16)

All nine canonical windows and ownership rules are unchanged. Seam deltas, from lossless frames:

| ID | Seam | Phase 13 Δ | Phase 14 Δ | Window peak | Notes |
|---|---|---|---|---|---|
| T-01 | 359→360 | 1.40 | 1.40 | 6.81 @ f351 | unchanged |
| T-02 | 749→750 | 0.16 | 0.16 | 2.20 @ f730 | headline exit now shows complete glyph tops |
| T-03 | 989→990 | 0.02 | 0.02 | 7.61 @ f995 | unchanged |
| T-04 | 1439→1440 | 0.04 | 0.04 | 1.77 @ f1458 | unchanged (P2-05: playback) |
| T-05 | 1709→1710 | 0.00 | 0.00 | 4.41 @ f1705 | the S06 hold of S05 is unchanged (f1709 is still byte-equal across the seam) |
| T-06 | 2009→2010 | 3.42 | 3.42 | 11.99 @ f2030 | the S07 hold of S06 at f2009 is identical to the stored reference; the polarity ramp is unchanged |
| T-07 | 2459→2460 | 4.60 | 4.60 | 13.49 @ f2446 | the S07 headline exit is slightly fuller; the ramp is unchanged |
| T-08 | 2909→2910 | 0.54 | 0.54 | 3.51 @ f2897 | the shared card is unchanged |
| T-09 | 3149→3150 | 0.00 | 0.00 | 2.87 @ f3120 | uniform frames reduced from 37 to 22 (P2-01) |

- No new blank or black frames, flashes, duplicated objects or hard cuts.
- The held-frame dependencies were re-verified:
  - S06 → S05;
  - S07 → S06;
  - S08 → S07 edge light;
  - S09 → `S08_HUB_CARD_HANDOFF`;
  - S10 → `S09_T09_HANDOFF`.
- Of the 30 stored per-scene preservation references, the ones that differ are explained:
  - S05 f1580: the Sprint descender (intended).
  - S07 f2150 / f2270: headline descenders and centred citation labels (intended).
  - S02 f432, S07 f2395, S09 f3115: the known environmental rasterisation variants, RC-P3-06.
  - All others are pixel-identical.

## 6. Brand and visual consistency (§17–18)

- **Colour and type:** no colour, gradient, token or font change. Lavender / Lime / Apricot / Sky / White / Ink, S07 graphite, S08 apricot, the S09 Spectrum, the S10 off-white finale and Manrope / DM Sans / JetBrains Mono are untouched.
- **Logo:** no logo or monogram was drawn; the `LogoSlot` disclosure is intact.
- **Composition:** the only composition changes are the six listed in §4. Intentional negative space is preserved; animation intensity was not raised anywhere.

## 7. Silent exhibition (§19)

- Genuine caption intervals stay in the caption lane (rows ≥ 976) in S02, S03, S05, S06, S08 and S09, as in Phase 13.
- S09 no longer duplicates its headline.
- No qualification is hidden: captions sit below the 970 px safe line.
- The Silent master has no audio stream.
- **Still open: RC-P3-02**, the S03 caption plate merging with the workspace window. It is deferred because the fix belongs to the shared `ExhibitionCaption`, and a shared change would re-open every caption interval.

## 8. Final brand hold (§20)

| Measure | Main | Silent |
|---|---|---|
| Source PNG f3450–3599 identical to f3450 | **150 / 150** (1 hash) | **150 / 150** (1 hash) |
| Main ≡ Silent in the hold | yes | yes |
| Last changing frame before the hold | f3428 | f3428 |
| Decoded preview MP4 (Remotion default CRF, yuvj420p full range) | 1 / 150 identical, ≤ 8/255 | 1 / 150 identical, ≤ 8/255 |

**Full-length delivery-encode trial (new in Phase 14).** In Phase 13 this setting was tested on a 171-frame clip only; here it ran over the whole polished main film.

| Field | Value |
|---|---|
| Encoder | ffmpeg (Remotion-bundled) libx264, High profile, preset slow |
| Settings | `-qp 18 -bf 0 -force_key_frames expr:eq(n,3429)`; `yuv420p` limited range; BT.709 tags; `+faststart`; no audio |
| File size | 27,721,905 bytes (27.7 MB) for 120 s |
| Decoded hold | **150 / 150 identical** (1 hash) |
| Difference from source | 4:2:0 chroma subsampling at coloured edges: max 106, mean 1.07 |
| Playback compatibility | H.264 High / yuv420p / limited range is the standard consumer and web profile. Not tested in an actual player here |
| Archival suitability | Not archival, because it is lossy. Keep a lossless master (PNG sequence, ProRes 4444 or FFV1) |

- **Exact versus indistinguishable:** the source frames are exactly equal. The preview MP4 is visually indistinguishable but not equal. The constant-QP encode is equal across the hold after decoding.
- **Lossless consumer delivery is not required by the acceptance criteria.** The recommendation stays with Phase 16: constant-QP, no B-frames, a keyframe at the settle (f3429), limited-range `yuv420p`, BT.709 tags.
- The trial file is evidence only and is not a release master: `Phase14_Polish/Encoding_Test/`.

## 9. Product claims and disclosures (§21)

The diff confirms that no copy, qualification label, disclosure tab, placeholder or evidence binding changed. In the polished frames:
- **Scholar** keeps "not an accuracy guarantee" (S04, S07).
- **Sprint** keeps a neutral Model-Only (Unverified) badge, visible from f1452 before any Sprint lettering at f1454.
- **CITE-01 / CITE-02** remain empty, labelled slots, and A-01 stays abstract.
- **Sharing** stays deliberate: the dialog is never submitted; "Separate Team Action" and "nothing is published automatically" are shown.
- **Access** is still qualified as "member access not yet runtime-verified".
- **Missing assets:** all INTERNAL PLACEHOLDER tabs and the logo slot disclosure are present.

No performance, accuracy, ROI or outcome claims were added.

## 10. Verification

| Check | Result |
|---|---|
| `npm run verify` (stage-assets, validate-foundation, `tsc --noEmit`, compositions) | rc = 0, before render and again on the final source |
| Canonical timeline validation (10 checks) | 10 / 10 PASS |
| Composition metadata | MainFilm and SilentExhibition: 30 fps, 1920×1080, 3,600 frames (120.00 s) |
| Asset and canonical checksums | 62 / 62 canonical and asset files, 10 / 10 `src/data` files unchanged; 8 `AST-MIS-*` still MISSING; no new external assets |
| ffprobe | Both polished MP4s: h264 High, 1920×1080, 30/1, 3,600 frames counted, 120.000 s, 1 stream (no audio) |
| Deterministic rendering | 9 / 9 single-frame re-renders byte-identical to the sequence (f0, 540, 1490, 2090, 2560, 3170, 3599; Silent f2980, 3599) |
| Glyph completeness | Verified on full-resolution crops for every corrected headline |
| Reading holds | S08 55 frames (≥ 54). S04 answer 117 frames of content (sequence 116 because of one RC-P3-06 variant frame; single renders prove the hold). S09 triad f2950–2990 (41 frames) and headline f3016–3084 (69 frames), identical to Phase 13. S10 paired read f3225–3284 (60 frames). S10 settle and hold f3428–3599 (172 frames) |
| Previous exports | 763 / 763 unchanged |
| Application repositories | 0 files newer than 2026-11-24 in either checkout |
| Perceptual playback | **Not available, not performed** |

**Rendering reliability**
- **Timings:** bundle 33 s; main sequence 11.4 min; silent sequence 12.7 min; main MP4 10.6 min; silent MP4 7.7 min.
- **Settings:** concurrency 2 throughout, with finite timeouts on every job and scratch storage outside OneDrive.
- **Robustness:** 0 retries, 0 stalls, 0 processes terminated.
- **Tool issues, all worked around, none affecting output:**
  1. The analysis ran past the 10-minute foreground limit and continued in the background.
  2. One analysis block failed silently behind a `tail` pipe and was rerun on its own.
  3. The bundled ffmpeg rejected select/trim filters passed through the shell, so output-side seeking was used instead.
  4. An intermediate edit normalised line endings; each file was restored to its original LF or CRLF.

## 11. Correction register outcome

Of the 31 items, none was closed automatically. Per-item detail is in the register.

| Classification | Count | Items |
|---|---|---|
| Fixed | 6 | RC-P1-01, P1-02, P1-03, P1-04, P1-05, P3-01 |
| Fixed provisionally, needs playback confirmation | 1 | RC-P2-01 |
| Verified acceptable | 1 | RC-P3-05 |
| Deferred | 8 | RC-P1-06 (Ph 16), P2-02, P2-08, P2-10, P3-02, P3-03, P3-04, P3-06 (Ph 16) |
| Blocked by external asset | 6 | RC-P0-01 … P0-06 |
| Requires owner decision | 3 | RC-P0-07, P2-03, P2-09 |
| Requires playback review | 6 | RC-P1-07, P2-04, P2-05, P2-06, P2-07, P2-11 |

## 12. Remaining blockers and readiness

**P0 items still blocking:**
- the official logos (AST-MIS-LOGO-01..03);
- 0 / 6 authentic UI captures;
- a verified Scholar answer and the CITE-01 / CITE-02 citations;
- live confirmation of Q-01;
- the two-user Hub flow and access check;
- cleared music, VO and SFX;
- rights clearances.

**Phase 15 readiness:** technically ready, since the timeline and audio cue values are unchanged. It still needs the owner's picture-review approval of the polished masters, and cleared audio media, which don't exist yet. **Phase 15 was not started.**
