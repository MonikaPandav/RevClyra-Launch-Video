# RevClyra — Scene 07 "Behind the Intelligence": Quality Report

**Date:** 2026-11-27 · **Phase:** 12, Scene 07 only · **Status:** V1 implemented internally, verified, **awaiting owner visual review**.
This is an internal preview, not approved for release. Phase 8 remains Partial Completion; Gates B and C remain BLOCKED. Scenes 01–06 are unchanged. **Scene 08 has not started** (`09_SCENE_08.md` not executed).

## 1. Scope and canonical allocations

S07 runs on master frames 2010–2459 (local 0–449): 450 frames, 15.0 s at 30 fps, 4 shots. The allocations are read from `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json` and are identical in the blueprint and `08_SCENE_07.md`. They are unchanged.

| Shot | Master (local) | Frames | Canonical on-screen copy | Blueprint camera | Reading hold |
|---|---|---|---|---|---|
| S07-SH01 Indexed specialist knowledge | 2010–2119 (0–109) | 110 | "Indexed Knowledge Documents" | `cam.tilt25D` rx 8 / ry −5 | 45 f |
| S07-SH02 Intelligent retrieval | 2120–2239 (110–229) | 120 | "Hybrid Retrieval -> Answer Grounding Checks" | `cam.tilt25D` rx 8 / ry −3 | 60 f sequence read |
| S07-SH03 Citations | 2240–2349 (230–339) | 110 | "Supporting Citation Evidence" | `cam.tilt25D` rx 6 / ry 0 | 45 f |
| S07-SH04 Knowledge organisation | 2350–2459 (340–449) | 110 | "Structured BRIM Folders • Preliminary Keyword Topic Evidence" | `cam.depthFlatten` rx 6 → 0 | 54 f badge read |

T-06 (f1985–2030, `pathConvergence`) and T-07 (f2435–2480, `upwardCardReveal`) are unchanged. Narration (V2-VO-13 f2020–2215, V2-VO-14 f2352–2448) and cue frames (CUE-21 f2016, CUE-22 f2125/2155, CUE-23 f2272, CUE-24 f2410) are unchanged. The plane entrances are bound to the blueprint keyframes that carry these cues. The previews have no audio.

## 2. Design

**SH01 — the domains become the index (T-06).** S06 is re-evaluated at f2009 as a held layer (same technique S06 used for S05). Two clipped copies are used: the banner cluster above y 630, and the drops and lanes below it. S07 draws its own four lanes at the identical S06 hand-off geometry (x 294/650/1006/1362 → off-frame right, y 762/746/730/714, 8 px, domain fills, SOM lowest), so f2009 → f2010 has no visible cut. The camera then eases from S06's flat frame into the canonical 2.5D tilt (rx 8°, ry −5°, f2014–2040). The banner cluster flies back into the **Indexed documents** plane (`obj.s07.corpusPlane`, AST-GFX-002, arriving f2016–2040 on CUE-21) and dissolves into four domain chips, SOM / CC / CI / FI-CA. The camera pushes in on the index (scale 1 → 1.4). Meanwhile the four lanes rise, keeping their order and never crossing, into a single spine that leaves the plane to the right, in the same direction as the S06 stream. Headline: "Indexed Knowledge Documents" (96 px). Support line: *"Answers draw on the documents that have been indexed."* Stable read f2060–2111.

**SH02 — retrieval in source order.** The camera pulls back (1.4 → 1.1) as **Hybrid retrieval** (AST-GFX-007, f2125–2148) and then **Generation & grounding** (AST-GFX-008, f2155–2178) lock onto the spine, on the CUE-22 frames. The grounding plane's two rows carry real-font labels: "Answer generation" and "Answer-grounding check". A lavender **retrieved context** arc links retrieval to generation, so the order reads retrieval → generation → grounding check, which is the blueprint acceptance criterion. The index plane dims to keep the focus on the stages being introduced. The headline renders the canonical "->" as a drawn lavender arrow. Support line: *"Order as implemented: retrieve context · generate answer · check grounding."* The world and headline are byte-static f2179–2235, and the world stays static to f2239.

**SH03 — the output terminates at citations.** The camera tracks along the spine to the output (scale 1.22, rx 8 → 6, ry −3 → 0, f2240–2272). The spine is trimmed so it **stops inside the grounding plane**. The AST-GFX-009 geometry (one origin splitting into a sky branch and a lime branch) is redrawn as animatable vectors and branches into the **Supporting citations** plane (`obj.s07.citeOutPlane`, f2248–2272, CUE-23). Its two source slots are **empty and disclosed**: "CITE-01 · empty source slot" and "CITE-02 · empty source slot", read from `src/data/demoEvidence.ts`. A note says "shown where available". Nothing leaves the citations plane: there is no connection to the Knowledge Hub or any sharing target. Support line: *"Citations where available · grounding checks support source review, not an accuracy guarantee."* Stable read f2273–2345.

**SH04 — knowledge organisation.** `prim.depthFlatten` takes the camera to 0° over f2350–2372, before any SH04 text reads. The pipeline clears by f2362, and the admin view arrives flat on the blueprint keyframes (`obj.s07.adminFolderUI`, 1280 × 380 at (960, 540), f2360–2382). It is a **disclosed conceptual representation** (§5). The **Preliminary Keyword Topic Evidence** badge (`obj.s07.prelimBadge`, (960, 770)) arrives on the same keyframes as the folders (0 f lag) at 26 px. It is byte-static f2382–2435 (54 f). Headline: "Structured BRIM Folders". Support line: *"Admins can review and reclassify documents across folders"* (C-08 source: reclassify endpoint).

**T-07 preparation.** From f2436 the admin view, badge and headline lower by 70 px and fade into the global upward apricot reveal, finishing exactly at f2459. A soft apricot light and a thin warm edge ride the rising environment edge (read from `environmentAt`, so it tracks the shared transition exactly). This softens the hard wipe line and motivates the move into the warm collaboration scene. S08 itself is untouched and is still the scaffold.

**Persistent disclosure, SH01–SH03:** *"CONCEPTUAL ARCHITECTURE · illustrative, not a live retrieval trace"* (JetBrains Mono 20 px, secondary text, bottom-left above the caption lane).

**Silent exhibition:** the canonical S07-SH04 caption *"Admins upload docs and view preliminary keyword topic folders."* appears **only in the Silent master**, f2364–2454, on the graphite caption plate in the 110 px lane (y ≥ 970). The badge bottom (≈ y 800) and the panel (y 350–730) sit above the lane.

## 3. Graphite and Signature Multicolor

- Stage: `env.graphiteCinematic` (#19191D, AST-GFX-015 lavender-dark bloom), painted by the shared environment track. Planes use the dark surface tokens (#232328 / #29292F), with #414149 borders and the `darkStudioRim` shadow.
- A lavender key light (`dark.lavenderSurface`) sits behind the focal plane and moves only inside camera-move windows.
- Pathways: the four domain lanes (lavender / lime / apricot / sky, `BRIM_DOMAINS`), a lavender retrieved-context arc, and sky / lime citation branches (AST-GFX-009 colours, scale 500). Plane kickers use sky / lavender / lime / sky 300.
- Text: #F5F5F7 primary and #C4C4CD secondary on graphite. Ink text on every signature fill (chips, folders). The runtime contrast guard passes on every element. No HEX literals in source (hygiene check). No teal and no non-palette neon.
- Fonts: Manrope (headlines, plane titles, acronyms), DM Sans (row labels, upload label), JetBrains Mono (kickers, support lines, disclosures, badge, slot labels). All are the staged local OFL fonts.

## 4. Technical-claim safeguards

- No retrieval results, similarity scores, latency, document counts, coverage figures, filenames, page numbers or document titles.
- No answer text, citation content, confidence percentage or verification result. CITE-01 / CITE-02 remain unresolved, empty, labelled slots.
- Grounding is qualified on screen as supporting source review, **not an accuracy guarantee** (same wording family as S04).
- The architecture is labelled conceptual and "not a live retrieval trace". The plane graphics are original staged SVGs, not screenshots.
- Only components named in the approved documents are shown: indexed documents, hybrid retrieval, answer generation, grounding check, citations, admin upload, BRIM Knowledge Folders. The retrieval plane's three nodes stay **unlabelled**, so no sub-components are invented.
- The domain lanes are knowledge organisation, not SAP transaction flows. No SAP connectivity, execution, endorsement or compliance is depicted.
- No path, arrow or element links the RAG chain to the Knowledge Hub. The spine terminates in the grounding plane and the citation branches terminate in the citations plane.

## 5. Admin placeholder treatment (AST-MIS-UI-ADMIN)

The evidence register and manifest (1.2.0) still list **ADMIN-01 / AST-MIS-UI-ADMIN as MISSING**, and `08_Assets/Product_Captures/Admin/` is empty. `missingAssetForSlot('DEMO_ADMIN01_CAPTURE')` must return AST-MIS-UI-ADMIN, otherwise the render fails. SH04 therefore shows a conceptual reconstruction:

- a `DisclosureTab` reading **"INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-ADMIN · conceptual admin view, not a product capture"**;
- **Document upload:** an "Upload documents" drop area and a "Processing status · live in product" label over an **empty dashed track**. There is no filename, no percentage, no progress fill and no completion state. CUE-24 ("upload completion ping") is not visualised as a completion;
- **BRIM Knowledge Folders:** four domain-coloured folders (SOM / CC / CI / FI-CA) with **no counts or topic metrics**, marked *"Illustrative folder labels · exact categories pending ADMIN-01."* No production document lists the exact category names, and `knowledge_categories.py` is not present in the documented `SAP_BRIM_Ai` checkout. So no category names were invented; only the film's existing domain set is used, and it is flagged as illustrative;
- the mandatory **Preliminary Keyword Topic Evidence** badge, visible from f2382 to the T-07 exit, so routing is never shown as verified or complete.

## 6. Blueprint deviations (no master-timing change)

| ID | Deviation | Reason |
|---|---|---|
| S7-D1 | Camera framing adds scale and translation (SH01 push 1 → 1.4 on the index; SH02 pull to 1.1; SH03 track to the output at 1.22). Blueprint tilt values are kept. | At the blueprint's 1:1 framing the 420 × 260 planes and labels read too small (observed in draft 1). The moves follow the information flow. |
| S7-D2 | Camera changes run only inside transition windows (tilt-in f2014–2040; SH02 f2120–2150; SH03 f2240–2272; flatten f2350–2372) instead of across whole shots (SH02 `ease.linear`). | Reading holds must be static (verified byte-identical). |
| S7-D3 | The SH01 tilt eases in from 0° instead of starting at 8° on f2010. | No cut against S06's flat final frame (transition spec: "settling into 8° tilt"). |
| S7-D4 | Citations plane world x 1900 (blueprint 1660). | At 1660 the 340-wide plane overlaps the grounding plane (1090–1510). The SH03 track brings it to screen x ≈ 1350. |
| S7-D5 | Citations plane 380 × 250 (blueprint 340 × 240). | Space for the disclosed slot labels at a 19 px mono minimum. |
| S7-D6 | AST-GFX-009 path geometry redrawn as animatable vectors at 6 px stroke. | The 600 × 180 asset would render at ~1 px in the 220 px gap and cannot be path-revealed as an `<img>`. |
| S7-D7 | `depthFlatten` window f2350–2372 (22 f, primitive maximum) inside the prompt's local 340–365. | Flat before the SH04 reads; primitive duration limit. |
| S7-D8 | SH04 uses a disclosed conceptual reconstruction plus `DisclosureTab` instead of a full hazard `<PlaceholderFrame />`. | Same treatment as S02–S05, as the owner brief requested ("explicitly disclosed conceptual representation… INTERNAL PLACEHOLDER — NOT FINAL… AST-MIS-UI-ADMIN"). |
| S7-D9 | Added support lines, a persistent conceptual-architecture note, a retrieved-context arc, plane kickers and titles, and a warm T-07 edge light. | Claim qualification (C-03, C-07, C-08) and legibility for non-technical viewers; T-07 motivation. |
| S7-D10 | Colours are Signature Multicolor on graphite (not teal / mint / orange). | Owner-confirmed override. |

## 7. Verification

| Check | Result |
|---|---|
| `npm run verify` / `tsc` | PASS: timeline, blueprint, holds, audio timing, asset SHA-256 (23 staged), palette / contrast, hygiene across 49 files. Scene-S07 450 f; Main and Silent 3,600 f |
| ffprobe S07 MP4 | h264, 1920×1080, 30/1, **450 frames (counted), 15.000 s, video stream only (no audio)** |
| ffprobe S01–S07 combined MP4 | h264, 1920×1080, 30/1, **2,460 frames (counted), 82.000 s, video stream only (no audio)** |
| **T-06 boundary** | Master f2009 is **pixel-identical (max abs 0)** to the stored S06 reference. Mean deltas f2008→09 4.69, **f2009→10 4.05**, f2010→11 2.63, all inside the ongoing global crossfade ramp (was 30.4 into the scaffold) |
| Reading holds (master PNG sequence) | SH01 f2060–2111 (52 f): **1 unique hash**; SH02 f2179–2235 (57 f): **1**, world band f2179–2239 (61 f): **1**; SH03 f2273–2345 (73 f): **1**; SH04 badge f2385–2435: **1**, badge band f2382–2435 (54 f): **1** |
| Motion (sequence f2000–2465) | No isolated spikes. Peak 13.39 at f2446 (T-07 global upward reveal, smooth ramp, comparable to S06's 10.96 T-06 peak) |
| Flatten | rx = 0° from f2372; admin view and badge arrive f2360–2382 in a flat, untransformed layer |
| Determinism | Local 0 / 140 / 260 / 385 / 449 rendered twice: **byte-identical (5/5)** |
| Silent caption | Silent master differs from main only in the caption lane (rows 994–1055) at f2370 / f2440; see §7a for f2400 |
| Preservation (S01–S06) | 9/9 references **byte-identical**; master f2009 pixel-identical to the stored S06 frame; **all 357 prior export files unchanged** (SHA-256 against a pre-work baseline); the only modified source file is `sceneRegistry.ts` |
| Scenes S08–S10 | Unchanged `SceneScaffold` (3) |
| SAP_BRIM_Ai repos | Untouched: 0 working files newer than 2026-11-24 in either checkout (`.git/FETCH_HEAD` 2026-11-25 11:57 predates this work) |

### 7a. Repeat-render, silent and preservation results

All verification stills were bounded one-frame renders from the same bundle (22 jobs, 22 OK on the first attempt, no retries needed; log in `Logs/verification_jobs.log`).

- **Repeat rendering:** Scene-S07 local 0, 140, 260, 385 and 449, runs A and B, are byte-identical (5/5). Against the two-tab master PNG sequence, 4/5 are pixel-identical. At local 385 (f2395), 15 pixels differ by at most 5/255 inside the DisclosureTab's diagonal hazard-stripe gradient (x 350–355, y 372–406). This is a rasterisation variance between a fresh one-frame tab and a warm sequence tab, not content: the sequence's SH04 hold is byte-static, and same-mode repeats are identical.
- **Silent exhibition:** at f2370 and f2440 the Silent master differs from main only in rows 994–1055 (the caption plate). At f2400 it additionally shows the same ≤ 5/255 stripe-gradient variance, plus 36 badge pixels at 1/255, for the reason above. The caption covers no label, the badge or the panel.
- **Preservation:** S01 V2 f60 and f295, S02 l72, S03 l120, S04 l60 and l280, S05 l140, and S06 l150 and l299 re-render **byte-identical** to the stored runA references (9/9).

## 8. Issues found during iteration and fixed

1. The architecture read too small at 1:1 framing (draft 1) → purposeful camera framing (S7-D1).
2. The banners and domain chips cross-dissolved into a double image around f2040 → the banners clear before the chips arrive, and the asset's pill row is masked during the dissolve.
3. The pipeline ghosted behind the arriving admin panel (f2370) → the world clears by f2362.
4. The citation-slot and processing-status labels overflowed their boxes → wider citations plane and upload card, shorter labels.
5. The retrieval plane's title was clipped at the left frame edge in SH03 → it fades out as the plane dims.
6. The T-07 warm band looked muddy over graphite → lower-intensity, shorter gradient.
7. **Render-order-dependent rasterisation in the SH03 hold:** with two render tabs, a thin column at the dimmed retrieval plane's edge (partly off-frame inside the 3D-transformed rig) alternated between 2–3 pixel states (9 unique hashes in a static hold). A one-tab render was stable, which isolated the cause to compositor state, not motion. Fix: dimmed planes drop the blurred studio shadow, and the dim overlay no longer overflows the plane. Afterwards the hold is 1 unique hash at concurrency 2.

## 9. Rendering reliability

- **Pre-checks:** no leftover headless render browsers from this project; the user's own Remotion Studio (PIDs 14384/7244), a Vite dev server on `D:\Clyptus\BRIM_Deployment-` and the user's desktop Chrome were left untouched. Free RAM was about 2.5 GB of 15.7 GB, disk had 99.9 GB free, and OneDrive was running.
- **Approach:** one bundle per iteration in the session scratchpad. All renders write outside OneDrive first and are copied into `12_Exports` only when finished, to avoid sync and file-lock interference. Concurrency is 2 for videos and sequences, and 1 for single-frame checks. Every render ran under a hard `timeout`; the long render ran in the background with a progress log and a stall monitor that flags 3 minutes without progress. Verification stills ran as bounded one-frame `render --sequence` jobs from the same bundle, with one individual retry each (the S06 workaround).
- **Outcome:** no stall occurred. Timings: S07 3m06s; combined 6m; f2000–2465 sequence 3.5–4.3 min.
- The S06 stall's root cause is **not confirmed**. The isolation above is a workaround, not a diagnosis.

## 10. Hand-offs

- **T-06 (from S06):** consumed via a held S06 layer at f2009 and `S06_STREAM_HANDOFF` (lane y, domains, glide). Lane x geometry is duplicated from S06 (cluster 340 / gap 16 / corner 28) and verified by the pixel-identical f2009 frame and the f2009→10 delta. S06 source is unchanged.
- **T-07 → S08 (required of the Scene 08 implementation):** S07 content has fully cleared by f2459. The environment is mid-reveal (apricot rising from below, edge at y ≈ 1080·(1 − t)), with S07's warm edge light ending at f2459. S08 owns its rising answer card (`roundedCardFrame`, dy +80 → 0) and the remaining reveal to f2480. Currently f2459 → f2460 cuts into the S08 scaffold (delta 3.61). `S07_TRANSITIONS` exports the windows.

## 11. Remaining visual concerns

- SH01 leaves the lower-right of the frame open after the push; the spine carries the eye there.
- In SH03 the retrieval plane is partly off-frame left (dimmed context). This is deliberate, but some viewers may read it as cropped.
- The "CITE-0x · empty source slot" labels sit close to the slot's right dashed edge (inside it).
- The admin panel follows the blueprint 1280 × 380 and leaves graphite space below the badge.
- The T-07 wipe edge belongs to the shared environment track. S07 only softens it; it stays a horizontal edge until S08 lands its card.
- **Playback:** inspected by full-sequence frame analysis, contact sheets and full-resolution crops, **not** in a video player.

## 12. Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S07/`)

- `_INTERNAL_PREVIEW_RevClyra_S07_Architecture_v1.mp4` (15 s)
- `_INTERNAL_PREVIEW_RevClyra_S01_S07_Combined_v1.mp4` (master f0–2459, 82 s)
- `_INTERNAL_PREVIEW_S07_ContactSheet_v1.png` (12 chronological stills in `Frames/`)
- `_INTERNAL_PREVIEW_S07_T06_Boundary_Sheet.png` (+ `Boundary_T06/`: f2000, 2005, 2009, 2010, 2011, 2016, 2026, 2040)
- `_INTERNAL_PREVIEW_S07_T07_Boundary_Sheet.png` (+ `Boundary_T07/`: f2425, 2435, 2436, 2440, 2445, 2450, 2455, 2459, 2460, 2465)
- `_INTERNAL_PREVIEW_S07_Reading_Holds_Sheet.png` (+ `Reading_Holds/`)
- `Label_Readability/` (full-resolution crops at local 90, 200, 300, 400)
- `_INTERNAL_PREVIEW_S07_Silent_Caption_Sheet.png` (+ `Silent_Caption/`)
- `Determinism/` (local 0, 140, 260, 385, 449; runs A and B; these are also the `08_SCENE_07.md` prompt stills)
- `Preservation/` (S01–S06 re-renders compared to stored references)

## 13. Files

- **Created:** `11_Remotion/src/scenes/Scene07Architecture.tsx`, this report, `12_Exports/_INTERNAL_PREVIEW/Phase12_S07/`.
- **Modified:** `11_Remotion/src/scenes/sceneRegistry.ts` (S07 → `Scene07Architecture`, `IMPLEMENTED_INTERNAL`); `PRODUCTION_STATUS.md`.
- **Reused unchanged:** `Scene06BrimDomains` (held layer and `S06_STREAM_HANDOFF`), `SvgAsset` (AST-GFX-002/007/008), `DisclosureTab`, `QualificationBadge` / `QUALIFICATION_LABELS`, `Text`, `ExhibitionCaption`, `Layer`, `environmentAt`, `evaluateObject`, `tilt25D`, `depthFlatten`, `pathReveal`, easing, `DEMO_EVIDENCE`, `missingAssetForSlot`, theme / typography tokens.
- **Not modified:** Scene 01–06 sources, every shared component, all earlier exports, the canonical timeline / blueprint / audio / tokens, the asset manifest, either SAP_BRIM_Ai repository.
