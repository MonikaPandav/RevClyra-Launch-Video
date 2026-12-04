# RevClyra — Scene 04 "Intelligence in Action": Quality Report

**Date:** 2026-11-26 · **Phase:** 12, Scene 04 only · **Status:** V1 implemented internally, verified, **awaiting owner visual review**.
This is an internal preview, not approved for release. Phase 8 remains Partial Completion; Gates B and C remain BLOCKED. Scene 01 V2, Scene 02 V1 and Scene 03 V1 (accepted for continued internal production, 2026-11-26) are unchanged. **Scene 05 has not started.**

## 1. Scope and canonical allocations

S04 runs on master frames 990–1439 (local 0–449): 450 frames, 15.0 s at 30 fps, 4 shots. Allocations are the canonical ones (timeline = blueprint = production lock) and are unchanged.

| Shot | Master (local) | Frames | Canonical copy | Blueprint camera (scale) |
|---|---|---|---|---|
| S04-SH01 Conversation + stream | 990–1089 (0–99) | 100 | "Streamed from indexed docs." | `axialPull` 1.28 → 1.18 |
| S04-SH02 Protected reading hold (HOLD-01) | 1090–1209 (100–219) | 120 | `[DEMO PLACEHOLDER: A-01]` | `wideEstablish` 1.18 → 1.16 (held at 1.18, see S4-D2) |
| S04-SH03 Source slots | 1210–1329 (220–339) | 120 | `[DEMO PLACEHOLDER: CITE-01/02]` | `axialPull` 1.16 → 1.06 |
| S04-SH04 Grounding qualification + T-04 prep | 1330–1439 (340–449) | 110 | "Grounding check aids verification" | `axialPull` 1.06 → 1.00 |

**Note on the brief:** the owner brief describes the beats as Shot 01 = expansion, Shot 02 = answer, Shot 03 = hold, Shot 04 = evidence. The canonical 4-shot allocation places expansion **and** streaming in SH01 (the blueprint stream is f1016–1085, inside SH01), the hold in SH02, sources in SH03 and grounding in SH04. The canonical allocation was used; every frame value the brief names (T-03 960–1005, stream 1016–1085, hold 1090–1209, T-04 1415–1460) is honoured.

T-03 (f960–1005, `cardExpand`) and T-04 (f1415–1460, `modeToggleMorph`) are unchanged. Narration (V2-VO-08 on SH01/SH03; SH02 and SH04 narration-free) and cue frames (CUE-11 f990, CUE-12 hold, CUE-13 f1215, CUE-14 f1345) are unchanged; the card entrance and badge frames are bound to those cues. The previews have no audio.

## 2. Design

**SH01 — continuous conversation expansion (T-03).** f990 is rendered from S03's exact end state (same composer component, props, DOM, camera matrix): f989 → f990 is pixel-identical. From f990 the docked composer **morphs into the lavender user-question bubble** (rect, fill white → `userMessageBg`, border, radius, focus ring; 20 f, `ease.transform`) while the question text glides into the bubble and stays fully readable; the send button retires (it has been pressed). The **Scholar chip migrates** out of the composer into the header of the answer panel. The workspace window grows into the **conversation container** in lock-step with the morph (the bubble never crosses the header). The answer panel expands on the blueprint keyframes (`obj.answerPanel` h 0 → 340, op 0 → 1, f990–1014). The reserved A-01 area then **streams abstract line geometry** with `prim.textStream` (f1016–1085): fixed grey bars in a deterministic word-length pattern, with a lavender leading edge while streaming. "Streamed from indexed docs." masks in below the panel with the evidence line *"Scholar streaming · source-verified implementation · not runtime-verified · pacing illustrative, not measured"*, and clears before the hold.

**SH02 — protected reading hold.** Camera, panel, bubble, chip and every disclosure are constant for f1090–1209 (no drift, no cursor, no caret, no stream edge). The framing centres question + answer.

**SH03 — supporting sources.** The camera pulls back on the blueprint scale curve while its focus pans down early so the sources land in frame. Two connectors draw from the answer panel's lower edge (lime, then sky; `prim.pathReveal`), and two **empty source slots** rise on the blueprint keyframes (`obj.s04.citeCard1/2`, op 0 → 1, dy 32 → 0, f1215–1237 / f1221–1243): white cards with a lime (CITE-01) / sky (CITE-02) accent rule, a generic document glyph, the slot ID (28 px mono), "Source slot — not yet captured" (26 px) and a per-card disclosure. Scan hold f1243–1318.

**SH04 — grounding qualification and T-04 prep.** The badge appears on the blueprint keyframes (`obj.s04.qualBadge` f1330–1345) between the connectors: **sky information styling** (`informationCardBg/Fg`), a magnifier glyph (no check mark), "Grounding check aids verification" (26 px) and *"supports source review · not an accuracy guarantee"*. CITE-01 then takes a lime rim (f1350–1368). T-04 prep (f1415–1439): the workspace recedes to 45 % while the Scholar chip (T-04 shared anchor `obj.modeToggle`) stays at full strength with a soft lavender halo, ready for S05's mode-toggle morph.

**Silent exhibition:** the canonical S04-SH03 caption *"Inspect retrieved documentation sources before acting."* (silent storyboard) appears **only in the Silent master**, f1250–1318, in the 110 px lane, using the new opt-in **separated plate** (hairline `NEUTRAL.border` + `lightCardElevated` shadow), which resolves the S03 note about the white plate merging with the white workspace.

## 3. Placeholder and evidence governance

| Slot | Data (`src/data/demoEvidence.ts`) | Status | On screen |
|---|---|---|---|
| Q-01 question | `DEMO_EVIDENCE.q01` (= `DEMO_Q01`) | **Populated — proposed working candidate (DEC-08), not runtime-verified** | Question text in the bubble + tab "Q-01 (DEC-08) · proposed demo question · not runtime-verified" |
| A-01 answer excerpt | `DEMO_EVIDENCE.a01`, `content: null` | **Unresolved** (AST-MIS-UI-SCHOLAR) | Abstract bars only + tab "A-01 · AST-MIS-UI-SCHOLAR · answer not captured · reserved answer area" |
| CITE-01 | `DEMO_EVIDENCE.cite01`, `content: null` | **Unresolved** | Empty slot + tab "CITE-01 · empty source slot" |
| CITE-02 | `DEMO_EVIDENCE.cite02`, `content: null` | **Unresolved** | Empty slot + tab "CITE-02 · empty source slot" |
| Scholar interface | `DEMO_EVIDENCE.scholarUi`, `content: null` | **Unresolved** (AST-MIS-UI-SCHOLAR) | Workspace tab "AST-MIS-UI-CHAT · conceptual workspace reconstruction, not a product capture" stays visible throughout |

A load-time guard fails the render if an unresolved slot carries content, or if a slot is marked APPROVED while its asset is still MISSING in the manifest. `SourceSlot` throws if a citation has content, so real citations cannot be rendered by accident in placeholder mode. **No answer text, SAP instructions, document names, links, page numbers, quotes, retrieval/grounding/confidence scores, verification results or green "verified" badge appear anywhere.** Grounding is worded per claim C-03 (code-level evidence checking, not an accuracy guarantee). The stream pacing is labelled illustrative. The manifest is unchanged: AST-MIS-UI-SCHOLAR and AST-MIS-UI-CHAT remain MISSING.

## 4. Deviations from the blueprint (no master-timing change)

| ID | Deviation | Reason |
|---|---|---|
| S4-D1 | Camera implemented as a continuous "scale + world focus" rig: blueprint **scale** keyframes kept; the per-shot **pivots** (440 / 460 / 540 / 420) are replaced by an eased focus path. | Switching pivots at shot boundaries would jump the frame by 3–13 px at f1090, f1210 and f1330, two of them at the edges of reading holds. |
| S4-D2 | SH02 camera held at 1.18 (blueprint 1.18 → 1.16, "1.5 % drift"); SH03 therefore pulls 1.18 → 1.06. | The spec's own acceptance criterion ("zero text motion during the 120-frame hold") and the owner brief ("no camera movement that affects readability") override the drift. |
| S4-D3 | SH03 focus pans over f1210–1250 (ahead of the scale pull). | With the blueprint ease alone, the cards entered partly below the frame edge. |
| S4-D4 | Layout differs from the blueprint absolute positions (panel 1420 × 288 world ≈ 1676 × 340 screen at the hold; cards 700 × 190; badge between the connectors at panel–card mid-gap rather than (960, 880)). | The blueprint positions overlap one another (panel 470–810 vs cards 645–835 vs badge 856–904) and assume the pre-handover layout; this layout keeps everything inside the safe area and clear of the caption lane. |
| S4-D5 | The workspace window's expansion runs f990–1010 (with the morph), not with the panel (f990–1014). | Keeps the question bubble below the header line throughout the morph. |
| S4-D6 | Q-01 disclosure fades out f990–996, relocates under the bubble, fades back in f1006–1016; the A-01 tab fades in f1004–1016. | Prevents the two disclosures crossing the question text mid-morph. The workspace disclosure stays visible throughout. |
| S4-D7 | Stream headline sits below the panel (screen space), not above. | The window header occupies the top band while the camera pulls back. |
| S4-D8 | Colors: Signature Multicolor (`productNeutral`, lavender AI, lime evidence, sky information) instead of the spec's Dark Intelligence / mint. | Owner-confirmed override (spec banner). |

## 5. Verification

| Check | Result |
|---|---|
| `npm run verify` / `tsc` | PASS: timeline, HOLD-01 = S04-SH02, asset SHA-256, palette/contrast, hygiene across 46 files. Scene-S04 450 f; Main and Silent 3,600 f |
| ffprobe S04 MP4 | h264, 1920×1080, 30/1, **450 frames, 15.000 s, video stream only (no audio)** |
| ffprobe S01–S04 combined MP4 | h264, 1920×1080, 30/1, **1,440 frames, 48.000 s, video stream only (no audio)** |
| **T-03 boundary** | Master f989 → f990: **0.00** (pixel-identical; S03's f989 itself re-renders identical). The morph then ramps smoothly (f991 4.4 → peak ≈ 9 → settles) |
| **Reading hold f1090–1209** | Every value constant; entry f1089→1090 and exit f1209→1210 deltas 0.00. Pixel hashes show 2 rasterisation states: 768 px (0.04 %) differ by ≤ 4/255 in soft-shadow edges, with no position or opacity change. Imperceptible |
| Motion (sequence f955–1445) | No isolated spikes. Largest deltas are the SH03 focus pan (smooth ramp, peak 9.4 at f1224) and the morph. T-04 prep ≤ 0.82 per frame |
| Determinism | local 0, 60, 160, 280, 449 rendered twice: **byte-identical (5/5)**. Still vs sequence: 4/5 identical; local 160 (inside the hold) differs by the same ≤ 4/255 shadow rasterisation |
| Silent caption | Silent master differs from main only in rows y 976–1079 at f1260 / f1290; main frames identical to the sequence. The separated plate is visibly distinct from the white workspace and covers no card |
| Evidence integrity | A-01 / CITE-01 / CITE-02 / Scholar UI unresolved, `content: null`, guarded; no fabricated text, sources, scores or "verified" styling |
| Preservation | S01 V2 f60 / f330 / silent f190, S02 l72 / l336, S03 l120 / l205 / silent f815 re-render **byte-identical** to stored references. `ConceptualComposer` / `ExhibitionCaption` changes are DOM-identical by default; 0 earlier export files modified |
| Scenes S05–S10 | Scaffolds at the time of S04 sign-off |
| SAP_BRIM_Ai repos | Untouched (no files newer than 2026-11-24) |

### Issues found during iteration and fixed

1. Q-01 and A-01 disclosure tabs crossed each other and the question text mid-morph (f996–1002) → S4-D6.
2. The question bubble briefly rose above the window header line (f998–1004) → S4-D5.
3. Source cards entered partly below the frame edge (f1220–1230) → S4-D3.

## 6. Hand-offs

- **T-03 (from S03):** consumed exactly. S04 reuses `S03_COMPOSER_HANDOFF` (docked box, world offset) and S03's camera rig structure.
- **T-04 → S05 (required of the Scene 05 implementation):** `S04_MODE_TOGGLE_HANDOFF` in `Scene04Intelligence.tsx`: Scholar chip at world (286, 382) in S02 space, final camera scale 1.00 with focus (960, 564) about origin (960, 480); everything else is at 45 % opacity at f1439, and the background is crossfading to `offWhiteClarity`. S05 must lift the chip into its centred Scholar | Sprint toggle and must not cut at f1440 (currently a 7.8 delta into the S05 scaffold).

## 7. Remaining visual concerns

- **Placeholder density:** five disclosure tabs are on screen in SH03/SH04. They are required, but they compete with the composition until real captures replace them.
- **Abstract bars read as "text shapes".** They are deliberately content-free; the 4-second hold is spent on bars + the A-01 disclosure, so the hold will need re-validation when the real ≤ 35-word excerpt arrives.
- **Lower third during the hold** is empty white workspace (the sources arrive in SH03).
- **Final second (T-04 prep)** is deliberately low-contrast except for the Scholar chip.
- **Playback:** motion was inspected by full-sequence frame analysis, contact sheets and full-resolution crops, **not** by watching in a video player.

## 8. Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S04/`)

- `_INTERNAL_PREVIEW_RevClyra_S04_Intelligence_v1.mp4` (15 s)
- `_INTERNAL_PREVIEW_RevClyra_S01_S04_Combined_v1.mp4` (master f0–1439, 48 s)
- `_INTERNAL_PREVIEW_S04_ContactSheet_v1.png` (12 chronological stills in `Frames/`)
- `_INTERNAL_PREVIEW_S04_T03_Boundary_Sheet.png` (+ `Boundary_T03/`: f960, 975, 988, 989, 990, 991, 995, 1005)
- `_INTERNAL_PREVIEW_S04_T04_Boundary_Sheet.png` (+ `Boundary_T04/`: f1400, 1415, 1425, 1432, 1439, 1440, 1445)
- `_INTERNAL_PREVIEW_S04_Reading_Hold_Sheet.png` (+ `Reading_Hold/`: f1089, 1090, 1120, 1150, 1180, 1209, 1210)
- `_INTERNAL_PREVIEW_S04_Silent_Caption_Sheet.png` (+ `Silent_Caption/`)
- `Prompt_Stills/` (local 0, 60, 160, 280, 449 per `05_SCENE_04.md`) and `Determinism/` (runs A/B)

## 9. Files

- **Created:** `11_Remotion/src/scenes/Scene04Intelligence.tsx`, `11_Remotion/src/data/demoEvidence.ts`, this report, `12_Exports/_INTERNAL_PREVIEW/Phase12_S04/`.
- **Modified:** `src/scenes/sceneRegistry.ts` (S04 → `Scene04Intelligence`); `src/components/ConceptualComposer.tsx` (extracted `ScholarChip` / `SendButton`, exported `COMPOSER_LAYOUT`; same DOM); `src/components/ExhibitionCaption.tsx` (opt-in `separated`, default off); `PRODUCTION_STATUS.md`.
- **Not modified:** Scene 01–03 sources, all earlier exports, canonical timeline / blueprint / audio / tokens, the asset manifest, either SAP_BRIM_Ai repository.
