# RevClyra — Scene 08 "Knowledge, Connected": Quality Report

**Date:** 2026-11-27 · **Phase:** 12, Scene 08 only · **Status:** V1 implemented internally, verified, **awaiting owner visual review**.
This is an internal preview, not approved for release. Phase 8 remains Partial Completion; Gates B and C remain BLOCKED. Scenes 01–07 are unchanged. **Scene 09 has not started** (`10_SCENE_09.md` not executed).

## 1. Scope and canonical allocations

S08 runs on master frames 2460–2909 (local 0–449): 450 frames, 15.0 s at 30 fps, 3 shots, environment `env.apricotCollab`. Allocations are read from `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json` and match the blueprint, `S08_KNOWLEDGE_HUB.md` and `09_SCENE_08.md`. They are unchanged.

| Shot | Master (local) | Frames | Canonical on-screen copy | Blueprint camera | Reading hold |
|---|---|---|---|---|---|
| S08-SH01 Deliberate sharing | 2460–2589 (0–129) | 130 | "Separate Team Action: Share to Organisation Hub" | `cam.axialPush` 1 → 1.1, pivot (960, 560) | 54 f |
| S08-SH02 Knowledge Hub | 2590–2749 (130–289) | 160 | "Organisation Knowledge Hub" | `cam.axialPull` 1.1 → 1, pivot (960, 540) | 75 f Hub scan |
| S08-SH03 Team discovery | 2750–2909 (290–449) | 160 | "Search • Review • Collaborate" | `cam.axialPush` 1 → 1.05, pivot (1100, 560) | 75 f |

T-07 (f2435–2480, `upwardCardReveal`) and T-08 (f2885–2930) are unchanged. Narration (V2-VO-15 f2470–2575, V2-VO-16 f2595–2690, V2-VO-17 f2755–2895) and cue frames (CUE-25 f2514 share click, CUE-26 f2624 dock, CUE-27 f2822) are unchanged. CUE-25 and CUE-26 land exactly on the blueprint keyframes they belong to. CUE-27 (comment / reaction chime) has no visual event, because no comment or reaction is shown (§5). The previews have no audio.

## 2. Design

**SH01 — the user chooses to share (T-07).** The apricot environment keeps rising on the shared environment track. S07's warm edge light continues on the live edge using the same formula, so the f2459 → 2460 seam is not visible. The conceptual answer card (`obj.s08.shareCard`, 1160 × 440) rises into the revealed region on its blueprint keyframes (op / dy +60 → 0, f2462–2486), so the card's arrival resolves the horizontal wipe. It reuses the established conversation conventions:
- the Scholar chip;
- an A-01 disclosure tab (*"answer not captured · abstract lines"*);
- abstract text bars instead of an answer;
- empty, disclosed CITE-01 / CITE-02 slots, from `DEMO_EVIDENCE`.

The headline is "Share to Organisation Hub", and the **Separate Team Action** badge (`obj.s08.sepBadge`, f2470–2486) sits under it. Support line: *"You choose what to share · nothing is published automatically"*; card footer: *"Sharing is optional · it happens only when you choose Share"*. The camera push (1 → 1.1) settles before the cursor arrives. The cursor appears at f2490, glides to the **Share** control (f2490–2510), and presses on **CUE-25 (f2514)**, releasing at f2522. The control turns to the deeper apricot and stays selected. A disclosed conceptual share dialog then opens (SHARE-01 tab: *"INTERNAL PLACEHOLDER — NOT FINAL · SHARE-01 · not captured"*). It has an empty "Category · chosen by you" field and a "Confirm share" button that is **never pressed**. No success state or confirmation toast appears.

**SH02 — the card becomes organisation knowledge.** The dialog closes and `prim.objectDock` carries the card from the 1160 × 440 hero into the 480 × 320 Hub slot at (620, 560) on the blueprint keyframes (f2590 → **2624, CUE-26**), under `cam.axialPull`. The full answer content scales down with the card and cross-fades to a compact "Shared answer" card, which carries its own Separate Team Action badge. The conceptual Hub shell (`obj.s08.hubShell`, 1520 × 560, f2612–2638) fades in around it. It contains:
- an INTERNAL PLACEHOLDER — NOT FINAL · **AST-MIS-UI-HUB** · HUB-01 tab;
- an empty search field (search is a documented capability);
- an unlabelled "Categories" rail, with no invented category names;
- two empty **"Shared-answer slot · conceptual"** slots.

Headline "Organisation Knowledge Hub"; support line *"Answers appear here only when a member chooses to share them"*. The Hub scan is byte-static from f2647 to f2745.

**SH03 — authorised discovery.** The empty slots and the search field clear, and the camera pushes to 1.05 about (1100, 560). Three connection paths (AST-GFX-010 geometry and colours: lavender, apricot, sky) draw from the shared card to three **abstract member nodes**, which are generic person glyphs with no portrait, initials or name. Each node has one capability row:
- **Search**: find answers members have shared;
- **Review**: open a shared answer and its sources;
- **Collaborate**: comments and reactions · *not captured*.

The `obj.s08.teammateBadge` position shows an information pill, **"Members of your organisation"**. The Hub tab changes to *"HUB-01 · two-user flow not captured"*. Support line: *"Within your organisation workspace · member access not yet runtime-verified"*. The hold is byte-static from f2803 to f2884. The SH03 geometry contrasts the individual card on the left with the organisation's members on the right.

**T-08 preparation.** From f2885 everything except the shared card fades out (f2885–2905). The card and camera settle to S09's entry geometry: `obj.hubSharedCard` 420 × 260 at (620, 560) under S09's entry camera (1.05 about (960, 540)). This is exported as `S08_HUB_CARD_HANDOFF` for S09's Question / Evidence / Team Hub triad. S09 itself is untouched and is still the scaffold.

## 3. Warm apricot and Signature Multicolor

- **Stage:** `env.apricotCollab` (Soft Apricot #FFF5EE, Peach Sunrise wash), painted by the shared environment track. It contrasts deliberately with S07's graphite.
- **Surfaces:** Pure White and Off-white cards, `lightCardHero` / `lightCardElevated` soft shadows, and Warm Apricot borders.
- **Share control:** Sunset Apricot (apricot 300 → 500 when pressed) with Signature Ink text.
- **Separate Team Action badge:** the canonical `QualificationBadge` (#FFF5EE / #A84920).
- **Member nodes:** lavender / apricot / sky 300 fills with ink glyphs. Paths use the 500 tones.
- **Team-access pill:** information styling (sky).
- **Tokens and contrast:** all colours come from `theme.ts` tokens, with 0 HEX literals in the scene. Dark text on every bright fill, and the runtime contrast guard passes.
- **Fonts:** Manrope (headlines, card titles, Share), DM Sans (UI), JetBrains Mono (support lines, disclosures, slot labels). All are the staged local fonts.
- No teal, Vibrant Orange or non-palette colour is used, and no particles or social icons.

## 4. Sharing interaction

The share is shown as an explicit user action, not a feature claim:
- **Before the click:** the Share control is a visible, unpressed button, and the card footer and support line state that sharing is optional and never automatic.
- **The click:** a restrained cursor glides to the control and clicks with a single ring, on the blueprint frames and CUE-25.
- **After the click:** the control stays selected, and a disclosed dialog opens asking the user to choose a category and confirm. The confirm is never shown being pressed, and no success or backend confirmation appears.
- **SH02:** the dock is framed by *"Answers appear here only when a member chooses to share them"* and the card's own Separate Team Action badge. The silent caption is *"Users intentionally publish helpful answers for workspace teammates."*, which covers the Silent-Exhibition validation recommendation (a deliberate-sharing callout distinct from RAG).
- No line, arrow or element connects Scholar retrieval or the S07 pipeline to the Hub.

## 5. Product-evidence safeguards

- **C-06** (Organisation Workspaces and Knowledge Hub) is **source-verified only**: `ShareModal.tsx`, `KnowledgeHubView.tsx`, `KnowledgeAnswerCard.tsx` and `organisations.py` 375–542. Cross-user visibility, moderation and role enforcement are not runtime-tested. Accordingly:
  - **no access guarantee** is stated (the support line says member access is not yet runtime-verified);
  - the team pill reads "Members of your organisation", not "secure", "isolated" or "permission-enforced";
  - nothing suggests cross-organisation access.
- **AST-MIS-UI-HUB is still MISSING.** `missingAssetForSlot` must return AST-MIS-UI-HUB for DEMO_SHARE_MODAL, DEMO_HUB01_CAPTURE and DEMO_HUB_TWO_USER, otherwise the render throws. Every Hub surface carries an INTERNAL PLACEHOLDER — NOT FINAL tab naming the asset (A-01, SHARE-01, HUB-01). The status of the missing asset is unchanged.
- **Nothing is fabricated:** no answer text, citation, user name, avatar, email, organisation name, category name, timestamp, shared-answer title, comment, reaction, like count or engagement number. CITE-01 / CITE-02 stay empty.
- **Blueprint SH03 items not shown:** the "second approved demo member opens shared card" and the "comment / reaction pill" (`obj.s08.commentPill`, teammate cursor f2770–2790) are **deliberately not depicted**. The blueprint itself requires "verified demo role visibility", and the two-user flow has not been captured. Collaborate is listed as a documented capability (likes and comments are source-evidenced in the positioning) and labelled *not captured*.
- The Hub is not presented as an automatic RAG stage, an automatic publication mechanism, a security / compliance feature or a global repository.

## 6. Blueprint deviations (no master-timing change)

| ID | Deviation | Reason |
|---|---|---|
| S8-D1 | Colours are Signature Multicolor on apricot (not Warm Pearl #F7F6F2 / #FF6238 CTA / mint). | Owner-confirmed override. |
| S8-D2 | Camera moves run only inside windows (push f2462–2508; pull f2590–2636; push f2750–2790; T-08 settle f2885–2909) instead of across whole shots. | Static reading holds (verified byte-identical); static click. |
| S8-D3 | Cursor target is the Share control's computed screen position, not the literal (1360, 690). The blueprint start point (1120, 660) and all cursor frames are kept. | The cursor tip lands on the control after the push. |
| S8-D4 | The share dialog is a disclosed conceptual reconstruction with an **empty** category and an unpressed confirm. The blueprint's "synthetic category selected" is not shown. | No approved category names; no simulated submission (owner §8). |
| S8-D5 | SH03 shows abstract member geometry and capability rows instead of a teammate cursor opening the card and a comment / reaction pill (`obj.s08.commentPill` omitted). CUE-27 has no visual event. | Two-user flow not runtime-verified (owner §10, C-06). |
| S8-D6 | The `obj.s08.teammateBadge` slot shows the "Members of your organisation" pill, top-right inside the Hub shell. | Qualification instead of a teammate identity. |
| S8-D7 | Added support lines, card footer, SH03 access qualification and Hub disclosure notes. | Claim qualification (C-06) and deliberate-sharing clarity. |
| S8-D8 | During the dock the full card content scales with the card before cross-fading to compact content. | It was clipped at the right edge mid-dock (draft finding, §8). |
| S8-D9 | T-08 settles the card to S09's entry rect (420 × 260) and camera inside S08 (f2885–2909). | Clean hand-off for S09's planned triad. |
| S8-D10 | The SH01 dialog read is 55 f from the dialog settling (f2534) to the headline exit (f2589). The **byte-static** part is 49 f (f2537–2585), because the cursor exit (to f2536) and the headline exit (from f2586) overlap the ends. | Recorded honestly against the 54 f blueprint hold. The dialog is fully legible from about f2530. A shorter cursor exit would recover about 5 f in a V2 if wanted. |
| S8-D11 | The silent caption runs during the SH02 Hub scan (f2640–2747, about 3.6 s) rather than spanning SH01–SH02. | The canonical caption length is 3.5 s; SH01 carries its own on-screen statements. Caption text is verbatim. |

## 7. Verification

| Check | Result |
|---|---|
| `npm run verify` / `tsc` | PASS: stage, validate (timeline, blueprint, holds, audio timing, asset SHA-256, palette / contrast, hygiene), `tsc --noEmit`, compositions. Scene-S08 450 f; Main and Silent 3,600 f |
| ffprobe S08 MP4 | h264, 1920×1080, 30/1, **450 frames (counted), 15.000 s, video stream only (no audio)** |
| ffprobe S01–S08 combined MP4 | h264, 1920×1080, 30/1, **2,910 frames (counted), 97.000 s, video stream only (no audio)** |
| **T-07 boundary** | Master f2459 is **pixel-identical (max abs 0)** to the stored S07 local 449 reference. Mean deltas: f2458→59 8.20, **f2459→60 4.60**, f2460→61 4.19, f2461→62 3.75. This continues the decaying reveal ramp (the T-07 peak is 13.39 at f2446, unchanged from S07) |
| T-08 | Deltas ramp smoothly from 0.48 to a 3.36 peak (f2895) and down to 0.77 (f2909). The last frame is the shared card at S09 entry geometry |
| Reading holds (master PNG sequence) | SH01 f2537–2585 (49 f): **1 unique hash**; SH02 Hub scan f2647–2745 (99 f): **1**; SH03 f2803–2884 (82 f): **1**. *Reconciliation (added 2026-11-27 during S09):* each window is byte-static, but only SH02 and SH03 meet their blueprint holds (75 f). **SH01 does not:** 49 static frames against the required 54 f, a 5-frame shortfall. This is an open exception (S8-D10), carried in the Phase 14 correction register (S09 report §9). |
| Motion (S08 MP4) | Peak delta 5.17 (local 10, card rise during T-07); no isolated spikes |
| Determinism | Scene-S08 local 0 / 55 / 190 / 360 / 449 (the `09_SCENE_08.md` still frames), runs A and B: **byte-identical (5/5)**, and **pixel-identical** to the master sequence |
| Docking | The card rect equals the slot rect from f2624 (`lerpBox(CARD, SLOT, 1)` = slot 480 × 320 at (620, 560)); no dashed slot edge is visible around the docked card (Hub crop) |
| Silent caption | Silent master differs from main **only in rows 976–1079** (caption lane) at f2650 / 2700 / 2740. The caption covers no label, disclosure, Hub title or qualification |
| Preservation (S01–S07) | S01 V2 f60 / f295, S02 l72, S03 l120, S04 l60 / l280, S05 l140, S06 l150 / l299 and S07 l0 / 140 / 260 / 385 / 449 re-render **byte-identical** to stored references (14/14) |
| Prior exports | **431 / 431 files unchanged** (SHA-256 against the pre-S08 baseline) |
| Source | Only `Scene08KnowledgeHub.tsx` (new) and `sceneRegistry.ts` changed; the other 48 source / script files match the baseline, including all shared components |
| Scenes S09–S10 | Unchanged `SceneScaffold` |
| SAP_BRIM_Ai repos | Untouched: 0 working files newer than 2026-11-24 in either checkout |

## 8. Issues found and fixed

1. **Headline descenders clipped.** The "g" in "Organisation" was cut flat. The mask used `em` padding, which resolves against the wrapper's inherited 16 px size, so the 88 px glyphs got only about 4 px. The S08 mask now uses px padding. *The same em-padding pattern exists in the S06 / S07 sources (for example S07's "Indexed Knowledge Documents"). It was not changed, because Scenes 01–07 are frozen. It is flagged for owner review.*
2. **Mid-dock clipping:** the card's full content was cropped at the right edge while shrinking (f2600) → it now scales with the card (S8-D8).
3. **Dialog collided with the A-01 tab:** the dialog's top edge touched the card's disclosure tab → the dialog now sits 8 px above the Share control.
4. **Access wording:** "access follows workspace permissions" implied verified role enforcement → replaced with the runtime-verification qualification (C-06).

## 9. Rendering reliability

- **Continuity:** a previous Claude Code session (same day) wrote the S08 source and draft renders but stopped before verification, the QA report and export. That session's draft outputs were inspected and then superseded. Everything in `Phase12_S08/` was re-rendered from the final source in this session.
- **Pre-checks:** about 3.0 GB free RAM of 15.7 GB, 99 GB disk free. No leftover headless render browsers. The user's Vite dev server (`D:\Clyptus\BRIM_Deployment-`), `npm run dev` and desktop Chrome were left untouched. No processes were terminated and no system settings were changed.
- **Approach:** one bundle in the session scratchpad (outside OneDrive), with renders written there and copied into `12_Exports` only when complete (hashes verified after copy). Concurrency was 2 for videos and the sequence, and 1 for stills. Every job ran under a hard `timeout`, with a stall monitor that flags 3 minutes without log growth. The 28 verification stills were bounded one-frame jobs from the same bundle, each with one retry available.
- **Outcome:** no stall and no retries (28/28 on the first attempt). Timings: S08 1m27s; master sequence f2440–2909 1m40s; combined 4m18s.
- The cause of the earlier (S06) stall is **still unconfirmed**.

## 10. Hand-offs

- **T-07 (from S07):** consumed with no change to S07. S08 continues the shared environment reveal and S07's edge light, and owns the rising card that completes the reveal by f2480.
- **T-08 → S09:** `S08_HUB_CARD_HANDOFF` gives `worldRect` (420 × 260 at (620, 560)), the camera (S09 entry 1.05 about (960, 540)) and the T-07 / T-08 windows. At f2909 the frame holds only the "Shared answer" card on the transitioning environment. f2909 → 2910 currently cuts into the S09 scaffold. S09 must pick up the card at this rect for its Question / Evidence / Team Hub convergence.

## 11. Remaining visual concerns

- The SH01 static hold is 49 f, against 54 f (S8-D10).
- In SH02 the right half of the Hub shell is two empty dashed slots. This is honest, but it reads as sparse.
- The "Collaborate" row fades in last, so it reads slightly weaker during the first frames of the SH03 hold.
- The Hub shell's lower 90 px is empty off-white.
- The S06 / S07 descender-clipping concern is noted in §8.
- **Playback:** inspected by full-sequence frame analysis, contact sheets and full-resolution crops, **not** in a video player.

## 12. Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S08/`)

- `_INTERNAL_PREVIEW_RevClyra_S08_KnowledgeConnected_v1.mp4` (15 s)
- `_INTERNAL_PREVIEW_RevClyra_S01_S08_Combined_v1.mp4` (master f0–2909, 97 s)
- `_INTERNAL_PREVIEW_S08_ContactSheet_v1.png` (12 chronological stills in `Frames/`)
- `_INTERNAL_PREVIEW_S08_T07_Boundary_Sheet.png` (+ `Boundary_T07/`: f2440–2490)
- `_INTERNAL_PREVIEW_S08_T08_Boundary_Sheet.png` (+ `Boundary_T08/`: f2870–2909)
- `_INTERNAL_PREVIEW_S08_Share_Interaction_Sheet.png` (+ `Share_Interaction/`: f2490–2540 crops)
- `Hub_Qualification/` (Hub shell disclosure and slots, shared card badge, team-discovery qualifications)
- `_INTERNAL_PREVIEW_S08_Reading_Holds_Sheet.png` (+ `Reading_Holds/`)
- `_INTERNAL_PREVIEW_S08_Silent_Caption_Sheet.png` (+ `Silent_Caption/`)
- `Determinism/` (local 0, 55, 190, 360, 449; runs A and B)
- `Preservation/` (S01–S07 re-renders)
- `Logs/` (render pipeline, combined render, verification jobs, sequence analysis, frame deltas)

## 13. Files

- **Created:** `11_Remotion/src/scenes/Scene08KnowledgeHub.tsx`, this report, `12_Exports/_INTERNAL_PREVIEW/Phase12_S08/`.
- **Modified:** `11_Remotion/src/scenes/sceneRegistry.ts` (S08 → `Scene08KnowledgeHub`, `IMPLEMENTED_INTERNAL`); `PRODUCTION_STATUS.md`. S08 reaches `RevClyraMainFilm` and `RevClyraSilentExhibition` through the registry (`FilmTimeline`); no composition file changed.
- **Reused unchanged:** `ScholarChip` (ConceptualComposer), `CursorLayer`, `DisclosureTab`, `ExhibitionCaption`, `Layer`, `environmentAt`, `QualificationBadge` / `QUALIFICATION_LABELS`, `Text`, `getBlueprintShot` / `getTransition` / `layerZ`, `DEMO_EVIDENCE`, `missingAssetForSlot`, `evaluateObject`, `cursorMove` / `cursorClick` / `pathReveal`, easing, and theme / typography tokens.
- **Not modified:** Scene 01–07 sources, every shared component, all earlier exports, the canonical timeline / blueprint / audio / tokens, the asset manifest and evidence statuses, and either SAP_BRIM_Ai repository.
