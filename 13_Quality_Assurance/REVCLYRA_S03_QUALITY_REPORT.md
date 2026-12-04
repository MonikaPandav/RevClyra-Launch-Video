# RevClyra — Scene 03 "The Question": Quality Report

**Date:** 2026-11-26 · **Phase:** 12, Scene 03 only · **Status:** V1 implemented internally, verified, **awaiting owner visual review**.
This is an internal preview, not approved for release. Phase 8 remains Partial Completion; Gates B and C remain BLOCKED. Scene 01 V2 (owner-approved) and Scene 02 V1 (owner-accepted for continued internal production, 2026-11-26) are unchanged. **Scene 04 has not started.**

## 1. Scope and allocations

S03 runs on master frames 750–989 (local 0–239): 240 frames, 8.0 s at 30 fps. Shot ranges are canonical and unchanged.

| Shot | Master (local) | Canonical copy | Blueprint camera |
|---|---|---|---|
| S03-SH01 Scholar mode | 750–829 (0–79) | "Scholar Mode • Retrieved & Grounded" | `macroCloseUp` 1.20 → 1.24 @ (960,440) |
| S03-SH02 Typing Q-01 | 830–929 (80–179) | `[DEMO PLACEHOLDER: Q-01]` | `macroCloseUp` 1.24 → 1.28 |
| S03-SH03 Submit | 930–989 (180–239) | "Ask across SAP BRIM." | `macroCloseUp` 1.28 static |

T-02 (f720–765) and T-03 (f960–1005) are unchanged. Narration (V2-VO-07; SH03 is an intentional narration pause) and cue frames (CUE-08 f780 Scholar click, CUE-09 f836–920 typing, CUE-10 f950 send) are unchanged; the click and keystroke frames are bound to those cues. The preview has no audio.

## 2. Design

- **SH01 (T-02 arrival):** S03 continues the *same* conceptual workspace and composer handed over by S02 (shared anchor `obj.chatComposer`). The S03 blueprint camera is applied as a mathematically equivalent "scale about S02's pivot + translation" with a world offset, so at f750 the composer's screen rect is exactly S02's hand-off rect (centre (960, 576), 1344 × 276) and the layer structure is identical. The cursor enters on the blueprint delta ((520,480) → (420,385), f752–768) and clicks the **Scholar** chip at f780–788 (click dip 0.92 → 1.0, lavender pulse). The chip takes its rim glow (`obj.modeToggle` glow 0 → 1, f765–790). Click-motivated headline "Scholar Mode • Retrieved & Grounded" masks in at the top (f784–805), with a small evidence line beneath it: *"Scholar mode · source-verified implementation · not runtime-verified"* (claim C-03, Verified (Source), not runtime-tested).
- **SH02 (typing):** the headline clears, the cursor parks below-right of the composer and hides while the question types (it is not needed for reading). The skeleton line fades as **Q-01 "How do SOM, CC and CI connect in SAP BRIM?"** types with `prim.textType` (`Math.floor(progress × len)`, linear f836–920). The caret is solid while typing and blinks 15 f on / 15 f off before and after, continuing S02's blink phase. A permanent disclosure tab sits under the composer from f826: *"INTERNAL PLACEHOLDER — NOT FINAL · Q-01 (DEC-08) · proposed demo question · not runtime-verified"*. Question holds fully readable f920–929 and through SH03.
- **SH03 (submit):** "Ask across SAP BRIM." masks in (f931–947). The cursor reappears, glides from the park to the **ink send button** (f930–948, override colour `#232323`/white, not `#FF6238`) and clicks at f950 (button scale 1.0 → 0.94 → 1.0 by f960, ripple ring). The caret hides after the send. The cursor fades out (f958–970), the headline clears (f974–986), and the composer **lifts under the workspace header** (`prim.objectDock`, f962–988), leaving the open area below for the S04 answer container. **No answer, citation, streaming or processing state is shown**, and nothing implies a response speed.
- **Silent exhibition:** the optional S03-SH01 caption recommended by `09_Audio/REVCLYRA_SILENT_EXHIBITION_VALIDATION.md` — *"Scholar Mode: grounded SAP BRIM Q&A"* — is implemented behind a toggle (`SILENT_SH01_CAPTION_ENABLED = true`) and appears **only in the Silent Exhibition master**, f790–826, in the 110 px bottom-safe lane.

**Shared-component change:** `ConceptualComposer` gained an optional `interaction` prop (typed text, skeleton fade, Scholar glow/press, send scale/ripple) and `composerGeometry()` for cursor hit targets. With no `interaction` (S02) it renders exactly as before — S02 frames re-render byte-identical (§4). **Reused:** `CursorLayer` (28×32, ink fill, white stroke), `DisclosureTab`, `ExhibitionCaption`, `Text`, `evaluateObject`, `evaluateCamera`, `textType`, `cursorMove`, `cursorClick`, `objectDock`. `DEMO_Q01` lives in `src/data/demoQuery.ts` as the single replaceable source.

## 3. Deviations from the blueprint (no master-timing change)

| ID | Deviation | Reason |
|---|---|---|
| S3-D1 | Environment `lavenderSoft` with white UI and ink send button, not Dark Intelligence `#092426` / `#FF6238` / mint glow. | Signature Multicolor override (owner-confirmed); stated in the S03 prompt and spec banners. |
| S3-D2 | Camera applied as an equivalent transform about S02's pivot plus a world offset; scale/timing follow the blueprint exactly. | Guarantees zero jump at f749→750 (a wrapper transform or re-layout caused ~0.5 px shifts). |
| S3-D3 | Cursor targets are derived from the composer geometry (chip, send button, park relative to the composer), not the blueprint's absolute pixels; the SH01 entry delta and all frame windows are kept. | The blueprint coordinates assume the pre-handover layout; deriving them keeps the cursor inside its targets. |
| S3-D4 | Cursor hidden during typing (f846–856 fade out, back at f926–932). | Presence policy: no idle cursor over a reading hold. |
| S3-D5 | Evidence line under the SH01 headline; Q-01 disclosure tab under the composer. | Claims governance (C-03 qualification; DEC-08 Q-01 not runtime-verified). |
| S3-D6 | Composer docks upward during the T-03 tail (f962–988). | Motivated preparation for the S04 answer container; no response content shown. |
| S3-D7 | Caret 4 × 40 world px (spec 3 × 40); query 31 world px ≈ 37–40 px on screen. | Matches S02's caret; screen size inside the 32–40 px spec. |
| S3-D8 | Headlines in screen space (76 / 88 px), above the token scale. | Consistent with the S01 V2 / S02 editorial treatment; stable reading. |

## 4. Verification

| Check | Result |
|---|---|
| `npm run verify` / `tsc` | PASS. Scene-S03 240 f; Main and Silent 3,600 f; hygiene across 44 files |
| ffprobe S03 MP4 | h264, 1920×1080, 30/1, **240 frames, 8.000 s, video stream only (no audio)** |
| ffprobe S01–S03 combined MP4 | h264, 1920×1080, 30/1, **990 frames, 33.000 s, video stream only (no audio)** |
| Determinism | local 0, 50, 120, 140, 200, 205, 239 rendered twice: **byte-identical** (7/7) |
| Still vs sequence renders | 5/7 pixel-identical; local 200/205 differ by ≤ 6/255 on 0.011% of pixels (send-ripple rasterisation). Imperceptible. |
| **T-02 continuity** | Master f749 → f750 mean delta **0.21** (neighbours 0.22 / 0.26 / 0.53): no jump. Composer, workspace, disclosure and caret continue; S02 frames f716–749 unchanged. |
| Motion (sequence f700–1005) | No isolated spikes inside S03. Largest in-scene deltas are the composer dock f962–988 (≤ 4.3, smooth ramp). Holds: mode headline f805–826 ≤ 0.5 (camera push only); question f920–929 ≤ 1.0 (camera push + caret blink); f930–931 0.00. |
| **T-03 boundary** | S03 settles by f988 (delta 0.03, f989 0.00). f990 jump (16.8) is the **S04 scaffold** replacing the composer, an S04 dependency (§5) — same situation S02 had before S03. |
| Cursor hit-boxes | Scholar click f780–788: tip inside the chip (lower-right, inside the pill bounds), pulse centred on the tip. Send click f950–960: tip on the button centre. Inspected at full resolution. |
| Typing determinism | `textType` = `Math.floor(progress × len)`; caret on/off by `floor(frame/15) % 2`; no wall-clock or random APIs (hygiene check). |
| Caption overlap | Silent caption differs from main only inside the 110 px bottom lane at f800 / f815 (rows y 1011–1055 only, ~1.3% of pixels); main-master stills identical to the sequence render; no overlap with the composer, disclosure or headline. Main master shows no caption. |
| Evidence integrity | No answer, citations, history, user data or processing state; Q-01 and the workspace are disclosed as placeholders (DEC-08, AST-MIS-UI-CHAT); no speed claims |
| S01 / S02 preservation | S02 local 72/336 and master f716/720/736/748/749 re-rendered **byte-identical** to the stored S02 references; S01/S02 source unchanged since 2026-11-25; 0 of 97 S01/S02 export files modified |
| Scenes S04–S10 | Unchanged `SceneScaffold` |
| SAP_BRIM_Ai repos | Untouched (no files newer than 2026-11-24 in either checkout) |

### Issues found during iteration and fixed

1. The implementation session was interrupted before reporting. Its last source edit (12:15) post-dated its renders (11:56–12:12): fresh renders differ from those stills only around the cursor in SH01 (Scholar target moved into the chip's right padding, so the label stays readable during the click) and by ≤ 4/255 in the T-03 tail. The stale exports were replaced; all S03 MP4s, stills, boundary frames and sheets now come from the final source.

## 5. Dependencies and hand-offs

- **Product UI:** `AST-MIS-UI-CHAT` is still MISSING. Composer, Scholar chip and send button are conceptual reconstructions and must be replaced by, or verified against, an approved isolated capture before Gate B.
- **Q-01:** `DEC-08` wording is a working candidate only. Swap `src/data/demoQuery.ts` once a live run is approved. No answer (A-01) or citations (CITE-01/02) exist and none may be shown.
- **T-03 → S04 (required of the Scene 04 implementation):** continue the composer as `obj.chatComposer` from its docked position (`S03_COMPOSER_HANDOFF` in `Scene03Question.tsx`: S02-space box + world offset under `macroCloseUp` 1.28 @ (960,440)). The background track is already moving toward S04's White Product Surface by f989. S04 must not cut to a new layout at f990.

## 6. Remaining visual concerns

- **SH02 is calm by design:** 100 frames of typing in a close-up with the top band empty (the headline clears to give the question the stage). It reads as focused, but it is the quietest stretch so far; a faster pace would need a change to the master timing or copy.
- **Low camera energy:** the blueprint macro push is only 1.20 → 1.28; the "macro" feel is restrained compared with S01 V2's full-frame typography.
- **Cursor over the ink send button** relies on its white stroke for contrast; it stays legible but is understated.
- **Silent caption plate:** its white plate touches the white workspace window's bottom edge, so the two read as one shape at f790–826. No text overlaps; a tint or lift on the plate would separate them (shared `ExhibitionCaption`, left unchanged).
- **Placeholder tabs are deliberately visible** (workspace and Q-01).
- **Playback:** motion was inspected through full-sequence frame analysis, contact sheets and full-resolution crops, **not** by watching in a video player.

## 7. Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S03/`)

- `_INTERNAL_PREVIEW_RevClyra_S03_Question_v1.mp4` (8 s)
- `_INTERNAL_PREVIEW_RevClyra_S01_S03_Combined_v1.mp4` (master f0–989, 33 s)
- `_INTERNAL_PREVIEW_S03_ContactSheet_v1.png` (12 stills in `Frames/`)
- `Prompt_Stills/` (local 0, 50, 140, 200, 239 as requested by `04_SCENE_03.md`)
- `_INTERNAL_PREVIEW_S03_T02_Boundary_Sheet.png` (+ `Boundary_T02/`: f716, 720, 736, 748, 749, 750, 751, 765)
- `_INTERNAL_PREVIEW_S03_T03_Boundary_Sheet.png` (+ `Boundary_T03/`: f948, 950, 954, 960, 966, 972, 980, 989, 990, 1005)
- `_INTERNAL_PREVIEW_S03_Silent_Caption_Sheet.png` (+ `Silent_Caption/`: main vs silent f800, f815)
- `Determinism/` (local 120 and 205, runs A/B)
