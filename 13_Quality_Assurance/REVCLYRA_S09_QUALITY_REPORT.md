# RevClyra — Scene 09 "Collective Understanding": Quality Report

**Date:** 2026-11-27 · **Phase:** 12, Scene 09 only · **Status:** V1 implemented internally, verified, **awaiting owner visual review**.
This is an internal preview, not approved for release. Phase 8 remains Partial Completion; Gates B and C remain BLOCKED. Scenes 01–08 are unchanged. **Scene 10 has not started** (`11_SCENE_10.md` not executed), and Phase 13 has not started.

## 1. Scope and canonical allocations

S09 runs on master frames 2910–3149 (local 0–239): 240 frames, 8.0 s at 30 fps, 3 shots, environment `env.spectrumConvergence`. Allocations are read from `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json` and match the blueprint, `S09_UNDERSTANDING.md` and `10_SCENE_09.md`. They are unchanged.

| Shot | Master (local) | Frames | Canonical on-screen copy | Blueprint camera | Reading hold |
|---|---|---|---|---|---|
| S09-SH01 Triad | 2910–2989 (0–79) | 80 | "Question -> Evidence -> Team Hub" | `cam.axialPull` 1.05 → 1 | 36 f |
| S09-SH02 Convergence | 2990–3079 (80–169) | 90 | "From individual questions to collective understanding." | `cam.wideEstablish` 1 → 0.985 | 60 f, read f3016–3076 |
| S09-SH03 Horizon arc | 3080–3149 (170–239) | 70 | (none) | `cam.wideEstablish` 0.985 → 1 | 15 f |

T-08 (f2885–2930) and T-09 (f3120–3165, `horizonArcWipe`) are unchanged. Narration and cues are unchanged:
- SH01 is narration-free (the CUE-28 musical swell is at f2910).
- V2-VO-18 runs f2990–3085.
- CUE-29 (horizon-arc whoosh) is at f3120.

The previews have no audio.

## 2. Design

**SH01 — the shared card becomes one part of the triad (T-08).** S08's last frame holds only the shared card. S09 continues that card with the same rect, camera, radius, border, ring, shadow, content and Separate Team Action badge. It reads geometry and camera from S08's exported `S08_HUB_CARD_HANDOFF`, which S09 imports read-only; S08 itself is untouched. The card travels from (620, 560) to the Team Hub slot (1480, 560) on the blueprint keyframes (f2910–2945). At the same time:
- **Question** (lavender) enters from the left (f2920–2945, dx −40) with the Scholar chip and an abstract question field with a caret;
- **Evidence** (lime) rises into the centre (f2925–2950, dy 30) with a "Sources" header and the two **empty, disclosed** CITE-01 / CITE-02 slots from `DEMO_EVIDENCE`;
- the three canonical words appear above the cards (Manrope 54 px), each with a semantic colour dot (lavender / lime / apricot 500).

The camera settles from 1.05 to 1.0 inside the same window. Everything is in place by f2950, and the frame is **byte-static f2951–2989 (39 f)**. A persistent disclosure sits top-left: *"CONCEPTUAL NARRATIVE SUMMARY · illustrative cards, not product captures"*.

**SH02 — convergence.** The labels fade and the cards draw into a gentle fan (`docConverge`, f2990–3016): ±5° tilt, scale 0.88, spaced 392 px so that no card covers another card's qualification badge. Three signature strands (lavender, lime, apricot 500) grow from beneath the cards and meet at a single point. From that point the **AST-GFX-012 horizon-arc geometry** opens outward: a spectrum outer arc and a lime inner arc. There are no arrowheads, no direction markers and no step order. The headline lands centred in two lines (80 px Manrope 800, `obj.s09.collectiveTitle` keyframes f2996–3016, with a 4-frame line stagger). The read is **byte-static f3017–3079 (63 f)**.

**SH03 — the frame clears (T-09).** The triad and headline hold. The content above y 880 is byte-static f3080–3094 (15 f), while the horizon arc enters from below on its blueprint keyframe (from f3085). `obj.horizonArc` rises from y 1120 to −140 (f3085–3149) and draws on with `prim.horizonArc` (28 f). Below the arc, the **off-white clarity environment** (S10's environment, painted with the shared `EnvironmentPaint`) is revealed. The triad and headline lift by 170 px and fade (f3096–3122), so nothing lingers behind the arc. From f3136 the frame is static off-white, and **f3149 is a clean off-white clarity frame** (std 2.0, the environment's own sweep gradient).

## 3. Question / Evidence / Team Hub treatment

| Concept | Accent (semantic, not verification) | Card content |
|---|---|---|
| Question | Signature Lavender (border 300, ring 100, dot 500) | Scholar chip, abstract question field (no question text), caret |
| Evidence | Citrus Lime (border 500, ring 100, dot 500); sky in the glyph | "Sources", CITE-01 / CITE-02 **empty source slot** |
| Team Hub | Sunset Apricot (the continuing S08 card) | "Shared answer", abstract lines, **Separate Team Action** badge |

All three cards share one card language (white surface, 1.5 px accent border, 3 px tint ring, radius 24, hero shadow), which is S08's shared-card language. The canonical "->" separators are **not drawn as arrows** (deviation S9-D1).

## 4. Signature Spectrum

- **Stage:** `env.spectrumConvergence` (Off-white canvas + `signatureSpectrum` lavender #C9B8FA → apricot #FFB88B → sky #A9D7FA at 85%), painted by the shared environment track. T-08 cross-fades from S08's apricot.
- **Colour use:** large spectrum field balanced by white cards and negative space. Ink text on every surface (runtime contrast guard passes). All colours are tokens, with 0 HEX literals in the scene. No teal.
- **Horizon arc visibility.** Phase 11 found GFX-012's pastel 300-level strokes faint on off-white and on the spectrum. The arc is therefore redrawn as vectors from the GFX-012 geometry with:
  - a **12 px spectrum stroke in the 500 tones** (lavender / apricot / sky 500);
  - a **7 px lime 500** inner arc;
  - a **30 px white under-glow at 70%** that separates the arc from the spectrum.

  It reads clearly on both the spectrum and the white clearing (full-resolution check at f3110). Only existing palette tokens are used.
- **Fonts:** Manrope (labels, headline, card titles), DM Sans (Scholar chip), JetBrains Mono (disclosure, slot labels, badge).

## 5. Product-claim safeguards

- The triad is a **narrative summary, disclosed as illustrative**. No product capture is implied.
- No question text, answer text, citation content, shared-record title, member, organisation, timestamp, count or metric. CITE-01 / CITE-02 stay **empty and labelled**, and A-01 is not shown.
- **Sharing stays deliberate:**
  - the Team Hub card keeps its **Separate Team Action** badge throughout SH01–SH02;
  - nothing flows into the Hub card;
  - the strands meet at a neutral point under the cards, not inside the Hub.
- **No sequential workflow:** no arrows, arrowheads, direction markers or numbered steps. The convergence is symbolic, with no implied retrieval trace, pipeline, publication, distribution or access enforcement.
- No productivity, ROI, accuracy, security or compliance claim. No new marketing copy: the only on-screen copy is canonical (triad words, SH02 headline) plus the disclosure.
- No missing-asset status was changed. The scene introduces no new product-interface functionality.

## 6. Silent exhibition

- **Strip:** the Phase 9 recommendation is implemented as a toggle (`SILENT_SH01_STRIP = true`). In the **Silent master only**, *"From individual questions to collective understanding."* appears on the separated caption plate in the 110 px lane from **local 50** (f2960). It carries the narration-free triad.
- **Hand-off:** the strip fades out as the headline lands (f3008–3016) instead of running to local 200. Showing the identical sentence twice on screen through the 60 f read would be redundant (S9-D6). Both are visible for about 10 frames during the hand-off.
- **Measured difference:** the Silent master differs from main **only in rows 976–1079** at f2965 / 2990 / 3005, and is identical at f3020. The caption covers no card, label, headline or disclosure.

## 7. Blueprint deviations (no master-timing change)

| ID | Deviation | Reason |
|---|---|---|
| S9-D1 | The canonical "Question -> Evidence -> Team Hub" is rendered as three labels with colour dots, with **no arrows**. | Owner brief §9: avoid arrows / sequential workflow indicators. |
| S9-D2 | Colours are Signature Spectrum, not Warm Pearl / Deep Teal / Soft Mint / Cinematic Teal (#092426). SH03 resolves to off-white. | Owner-confirmed override (`10_SCENE_09.md` colour mapping). |
| S9-D3 | Camera moves run only inside windows: SH01 f2910–2950, SH02 f2990–3014, SH03 f3095–3149. The blueprint's SH02/SH03 `ease.linear` drift across the whole shot is not used. | Byte-static reads (verified). |
| S9-D4 | SH02 adds a card fan (±5°, 0.88) and convergence strands with the GFX-012 arc. The blueprint has only "cards soften beneath headline". | Owner brief §9: cinematic convergence, not a feature grid. |
| S9-D5 | The horizon arc is redrawn as vectors at 500-level strokes with a white under-glow, at 1920 width; endpoints are placed so the arc is fully off-frame at y −140. | Phase 11 visibility finding; `prim.horizonArc` path draw; clean f3149. |
| S9-D6 | The silent strip runs local 50–106 (until the headline lands) instead of local 50–200. | Avoids the same sentence twice on screen; toggleable. |
| S9-D7 | SH03 clears into S09's own off-white clarity layer below the arc. The global T-09 ellipse continues underneath until f3165. | A clean, fully cleared f3149 (criterion: "clears triad completely prior to S10 headline"). |
| S9-D8 | Added the top-left conceptual disclosure, the semantic dots and the CITE slot labels. | Claim safeguards. |
| S9-D9 | The Evidence card border uses lime 500 (the other cards use 300). | Lime 300 on white is too faint to read as an edge. |

## 8. Verification

| Check | Result |
|---|---|
| `npm run verify` / `tsc` | PASS: stage, validation (timeline, blueprint, holds, audio timing, asset SHA-256, palette / contrast, hygiene), `tsc --noEmit`, compositions. Scene-S09 240 f; Main and Silent 3,600 f |
| ffprobe S09 MP4 | h264, 1920×1080, 30/1, **240 frames (counted), 8.000 s, video stream only (no audio)** |
| ffprobe S01–S09 combined MP4 | h264, 1920×1080, 30/1, **3,150 frames (counted), 105.000 s, video stream only (no audio)** |
| **T-08 boundary** | Master f2909 is **pixel-identical (max 0)** to the stored S08 f2909 frame (S08 unchanged). Mean delta **f2909→2910 is 0.54**, lower than its neighbours (0.77 / 0.88, the environment cross-fade). Inside the card region (x 380–860, y 400–720) the change is mean 0.115, **max 2/255**: the card continues with no flash or replacement |
| Reading holds (master PNG sequence) | SH01 f2951–2989 (39 f ≥ 36): **1 unique hash**; SH02 f3017–3079 (63 f ≥ 60): **1**; SH03 f3080–3094 (15 f): **1** above y 880. The rising arc moves below y 880 from its blueprint keyframe f3085 and reaches y 895 at f3094 |
| Motion | Peak delta 7.89 (f3107, horizon-arc sweep). Smooth ramps; the tail decays to 0 by f3136 |
| Headline / glyph masks | px-padded masks (30 px for 80 px type). "q", "g" and "d" are fully intact at full resolution (f3060). No clipping |
| Determinism | Scene-S09 local 0 / 60 / 125 / 205 / 239 (the `10_SCENE_09.md` stills), runs A and B: **byte-identical (5/5)**. 4/5 are also pixel-identical to the master sequence. At local 205 (f3115), 355 pixels (39 above 5/255, max 20) differ **only where the arc strokes leave the right frame edge** (x 1780–1919, y 186–274): edge rasterisation between a fresh one-frame tab and the warm sequence tab, not content |
| Silent caption | See §6 |
| Preservation (S01–S08) | S01 V2 f60 / f295, S02 l72, S03 l120, S04 l60 / l280, S05 l140, S06 l150 / l299, S07 l0 / 140 / 260 / 385 / 449 and S08 l0 / 55 / 190 / 360 / 449: **18 / 19 byte-identical**. **S02 l72 differs by max 1/255 in 32 pixels** in the bottom-right corner (x 1899–1919, y 1048–1069). It is **environmental, not code**: re-rendering S02 l72 from the earlier S08-era bundle (which produced a byte-identical frame earlier today) now gives the same 1/255 variant. All 48 baseline source files, S02 included, are unchanged |
| Prior exports | 431 / 431 pre-S08 files plus all 93 `Phase12_S08` files unchanged (S08 MP4 hashes match) |
| Source | Only `Scene09Understanding.tsx` (new) and `sceneRegistry.ts` (S09 entry) changed; Scene 08 is imported read-only |
| Scene S10 | Unchanged `SceneScaffold` |
| SAP_BRIM_Ai repos | Untouched: 0 working files newer than 2026-11-24 in either checkout |

## 9. Phase 14 correction register (do not fix before Phase 14 authorisation)

| # | Scene | Issue | Evidence | Suggested fix |
|---|---|---|---|---|
| P14-01 | S07 | **Headline descenders clipped.** "g" in "Knowledge" (SH01) and in "Grounding" (SH02) is cut flat | Stored `Phase12_S07/Frames` local 090 / 200, full-resolution crop | `Masked` uses `em` padding against the inherited 16 px → use px padding (as in S08/S09) |
| P14-02 | S06 | **Probable descender clipping**, same mask pattern. The "p" in "workspace" (SH03 headline) looks shortened / flat | Stored `Phase12_S06/Frames` local 250 | Same as P14-01; confirm at full resolution |
| P14-03 | S08 | SH01 share-dialog **static hold 49 f, required 54 f** (S8-D10) | S08 report §7 (now reconciled) | Shorten the cursor exit / start the headline exit later (about +5 f) |
| P14-04 | S07 | DisclosureTab hazard-stripe rasterisation variance (≤ 5/255, about 15 px) between one-frame and sequence renders | S07 report §7a | Optional: snap the stripe gradient to whole pixels |
| P14-05 | S09 | Arc-edge rasterisation variance at frame edges (single-frame vs sequence) at f3115 | §8 | Optional; content-neutral |
| P14-06 | env | S02 l72 1/255 environmental corner variance | §8 | None needed; re-baseline references if it persists |
| P14-07 | S01 | Brief SOM-fragment / statement overlap f245–260; SH01→SH02 cut-like hand-off; cropped foreground document | S01 report V2.5 | Polish |
| P14-08 | S02 | Lavender SOM band quiet on lavender; atmospheric first 0.8 s; visible logo-slot placeholder | S02 report §6 | Polish / logo ingest (Gate B) |
| P14-09 | S03 | Calm SH02 typing stretch; low camera energy; caption plate merges with the white window f790–826 | S03 report §6 | Plate tint (shared `ExhibitionCaption`) |
| P14-10 | S04 | Placeholder-tab density; abstract-bar hold needs re-validation with the real excerpt; empty lower third | S04 report §7 | After real captures |
| P14-11 | S05 | Light SH01 scale; small final anchor at readability floor; mid-expansion rectangles; 14-frame statement overlap | S05 report §7 | Polish |
| P14-12 | S06 | Quiet SH01 negative space; ink caps at wipe end; open SH03 lower half | S06 report §8 | Polish |
| P14-13 | S07 | Open lower-right after SH01 push; retrieval plane cropped in SH03; tight CITE labels; graphite space under the admin badge | S07 report §11 | Polish |
| P14-14 | S08 | Sparse empty Hub slots; late Collaborate row; empty lower Hub shell | S08 report §11 | Polish |
| P14-15 | S09 | ~10-frame caption/headline overlap during the silent hand-off; 14 static off-white frames before S10 (f3136–3149) | §6, §2 | Review with S10 timing |
| P14-16 | all | Playback reviewed by frame analysis, not in a video player | All reports | Owner playback review |

**Reconciliation:** the S08 report's reading-hold row listed SH01 as "1 unique hash" without stating that the 49 f static window misses the 54 f requirement. That row now states the 5-frame exception explicitly (S08 report §7, note added 2026-11-27). The S08 status entry already recorded it ("SH01 static part 49 f vs 54 f blueprint").

## 10. Rendering reliability

- **Pre-checks:** about 3.2 GB free RAM, no leftover headless render browsers. The user's Vite dev server, `npm run dev` and desktop Chrome were untouched.
- **Approach:** one bundle per iteration in the session scratchpad (outside OneDrive), with renders copied into `12_Exports` only when complete and hashes verified after copy. Concurrency was 2 for videos and sequences and 1 for stills. Every job ran under a hard `timeout`, with a stall monitor (3 minutes without log growth). The 35 verification stills were bounded one-frame jobs, all OK on the first attempt.
- **Timings:** master sequence f2895–3149 2m32s; S09 2m13s; combined 4m21s; stills 27 minutes (slower than S08, no stalls).
- **Workaround recorded:** after the draft review found the f3149 arc remnant, the in-progress final pipeline was stopped. Stopping the background task left its render tree (that run's bash, npx/node, cmd and its project-local `chrome-headless-shell` processes, all identified by this session's scratchpad / bundle path) running. Only that tree was ended with `taskkill /T`. No unrelated process was touched. The source was fixed and the whole chain rebuilt from a fresh bundle.
- The cause of the earlier S06 stall remains **unconfirmed**.

## 11. Hand-offs

- **T-08 (from S08):** consumed via `S08_HUB_CARD_HANDOFF` (imported read-only); S08 is unchanged.
- **T-09 → S10:** `S09_T09_HANDOFF` gives `clearedEnv: 'offWhiteClarity'`, the T-08 / T-09 windows and the arc's final y (−140). At f3149 the frame is fully S09's off-white clarity layer, while the global T-09 ellipse wipe continues underneath to f3165. **S10 must begin by painting the full off-white clarity environment** (or holding S09's cleared state) until f3165. Otherwise f3149 → 3150 will show the mid-wipe spectrum. f3150 currently cuts into the S10 scaffold.

## 12. Remaining visual concerns

- SH01 follows the blueprint's 420 × 260 cards, so the triad occupies the middle third of the frame. It is clean, but more restrained than the S01 V2 type scale.
- In SH02 the spectrum outer arc's apricot→sky span passes through a muted mid-tone. This is inherent in the token gradient.
- The SH03 horizon arc passes behind the fading headline (L03 per the blueprint) for a few frames (f3105–3115).
- The static off-white tail (f3136–3149) relies on S10 to continue the motion.
- **Playback:** inspected by full-sequence frame analysis, contact and boundary sheets and full-resolution crops, **not** in a video player.

## 13. Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S09/`)

- `_INTERNAL_PREVIEW_RevClyra_S09_CollectiveUnderstanding_v1.mp4` (8 s)
- `_INTERNAL_PREVIEW_RevClyra_S01_S09_Combined_v1.mp4` (master f0–3149, 105 s)
- `_INTERNAL_PREVIEW_S09_ContactSheet_v1.png` (12 chronological stills in `Frames/`)
- `_INTERNAL_PREVIEW_S09_T08_Boundary_Sheet.png` (+ `Boundary_T08/`: f2895–2930)
- `_INTERNAL_PREVIEW_S09_T09_Boundary_Sheet.png` (+ `Boundary_T09/`: f3080–3149)
- `_INTERNAL_PREVIEW_S09_Reading_Holds_Sheet.png` (+ `Reading_Holds/`)
- `_INTERNAL_PREVIEW_S09_Silent_Caption_Sheet.png` (+ `Silent_Caption/`)
- `Determinism/` (local 0, 60, 125, 205, 239; runs A and B)
- `Preservation/` (S01–S08 re-renders, plus the S02 retry)
- `Logs/` (pipeline, combined render, verification jobs, sequence analysis)

## 14. Files

- **Created:** `11_Remotion/src/scenes/Scene09Understanding.tsx`, this report, `12_Exports/_INTERNAL_PREVIEW/Phase12_S09/`.
- **Modified:**
  - `11_Remotion/src/scenes/sceneRegistry.ts` (S09 → `Scene09Understanding`, `IMPLEMENTED_INTERNAL`);
  - `PRODUCTION_STATUS.md`;
  - `13_Quality_Assurance/REVCLYRA_S08_QUALITY_REPORT.md` (documentation-only reconciliation note in §7).

  S09 reaches `RevClyraMainFilm` and `RevClyraSilentExhibition` through the registry (`FilmTimeline`).
- **Reused unchanged:** `S08_HUB_CARD_HANDOFF` (read-only import), `EnvironmentPaint`, `ScholarChip`, `ExhibitionCaption` (separated), `Layer`, `QualificationBadge`, `Text`, `getBlueprintShot` / `getTransition` / `layerZ`, `evaluateObject`, `pathReveal` / `horizonArc`, easing, `DEMO_EVIDENCE`, theme / typography tokens.
- **Not modified:** Scene 01–08 sources, every shared component, all earlier exports, the canonical timeline / blueprint / audio / tokens, the asset manifest and evidence statuses, and either SAP_BRIM_Ai repository.
