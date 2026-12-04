# RevClyra — Scene 06 "SAP BRIM Knowledge Domains": Quality Report

**Date:** 2026-11-26 · **Phase:** 12, Scene 06 only · **Status:** V1 implemented internally, verified, **awaiting owner visual review**.
This is an internal preview, not approved for release. Phase 8 remains Partial Completion; Gates B and C remain BLOCKED. Scenes 01–05 are unchanged. **Scene 07 has not started.**

## 1. Scope and canonical allocations

S06 runs on master frames 1710–2009 (local 0–299): 300 frames, 10.0 s at 30 fps, 3 shots. Allocations are the canonical ones and are unchanged.

| Shot | Master (local) | Frames | Canonical on-screen copy | Blueprint camera |
|---|---|---|---|---|
| S06-SH01 Expanding specialist knowledge | 1710–1799 (0–89) | 90 | "Built for SAP BRIM." | `wideEstablish` static |
| S06-SH02 Four domain identities | 1800–1919 (90–209) | 120 | "SOM (Lavender) • CC (Lime) • CI (Apricot) • FI-CA (Sky Blue)" (a colour-mapping descriptor, shown through the domain treatments) | `wideEstablish` static |
| S06-SH03 Connected knowledge | 1920–2009 (210–299) | 90 | "Focused conversational workspace." | `lateralGlide` dx 0 → −140 |

T-05 (f1685–1730, `cardContractAnchor`) and T-06 (f1985–2030, `pathConvergence`, env `offWhiteClarity → graphiteCinematic`) are unchanged. Narration (V2-VO-11 f1720–1904, naming the four domains; V2-VO-12 f1908–2005) and cue frames (CUE-18 f1716, CUE-19 f1804–1822 stagger, CUE-20 f1985) are unchanged; the headline (f1716), banner stagger (f1804/1809/1814/1819) and T-06 darkening are bound to them. The previews have no audio.

## 2. Design

**SH01 — the anchor becomes the knowledge structure (T-05).** S05 is re-evaluated at f1709 as a held layer above an identical ink anchor, so f1709 → f1710 is pixel-identical. Over f1710–1722 the held layer fades, removing the **Scholar | Sprint chips, the Model-Only (Unverified) badge and the AST-MIS-UI-MODES disclosure together**; the ink anchor remains. "Built for SAP BRIM." (120 px Manrope 800) lands at x = 96 on the blueprint keyframes (`obj.s06.domainTitle` f1716–1736). The anchor then stretches into a full-width ink rail under the headline (f1724–1756), and the four domain colours **wipe in** across the rail as it splits into four tabs labelled SOM / CC / CI / FI-CA (f1758–1784): the prepared module slots. A one-line scope note sits under the headline: *"Specialist SAP BRIM domain focus · answers depend on the indexed documentation"* (claim C-02 caveat).

**SH02 — four domain identities.** On the canonical stagger (`obj.s06.modSOM/CC/CI/FICA`, f1804/1809/1814/1819 → f1822…1837, `ease.entrance`), each tab **unfolds downward into a 420 × 600 colour banner**: hanging banners of equal size, so nothing reads as a bar chart or coverage measure. Each banner carries the oversized acronym (150 px; FI-CA 132 px in the same 150 px line box), the **full module name** (38 px Manrope 700) and the staged module card (AST-GFX-003..006 through `ModuleCard`, label drawn in real Manrope). All text is ink on the signature fill. Stable module read f1840–1919 (**one pixel-identical frame across 80 frames**).

**SH03 — connected knowledge.** The banners compress (600 → 300 px), tighten into a cluster and shed their module cards. Four **orthogonal domain-coloured paths** (`obj.modulePaths`, f1925–1960, 3-frame offsets) drop from the banners and bundle into one stream running right, ordered so no lanes cross. There are no arrows, labels or directional semantics, so it does not read as a transaction or system flow. The headline hands over to "Focused conversational workspace." (92 px, reading hold f1942–1981). The blueprint lateral glide (dx −140) carries the cluster to the safe margin, and T-06 darkens the stage toward graphite while the stream exits right, the motivation for S07's incoming stream.

**Silent exhibition:** the canonical S06-SH02 caption *"Subscription Order Mgmt, Convergent Charging, Invoicing & FI-CA."* appears **only in the Silent master**, f1846–1907, on the separated plate in the 110 px lane, below the banners (banner bottom y 930 < lane 970).

## 3. Domain colours and typography

| Domain | Full name (as narrated, V2-VO-11) | Fill (token `BRIM_DOMAINS`) | Text |
|---|---|---|---|
| SOM | Subscription Order Management | Signature Lavender `#C9B8FA` | Ink `#232323` |
| CC | Convergent Charging | Citrus Lime `#C9E96D` | Ink |
| CI | Convergent Invoicing | Sunset Apricot `#FFB88B` | Ink |
| FI-CA | Contract Accounting | Clear Sky Blue `#A9D7FA` | Ink |

All colours are read from the token file (no HEX literals in source; hygiene check). FI-CA uses the canonical narrated full name "Contract Accounting". The canonical silent caption's abbreviated wording ("Subscription Order Mgmt … Invoicing & FI-CA") is used verbatim, not rewritten. No white text sits on any signature fill (runtime contrast guard). Fonts: Manrope (acronyms, names, headlines), JetBrains Mono (scope note), DM Sans (silent caption); all local OFL fonts. No label depends on the SVG's system-font text: the `ModuleCard` overlays real Manrope.

## 4. Evidence safeguards

- No coverage figures, document counts, completeness or exhaustiveness wording; the scope note states answers depend on the indexed documentation.
- No SAP endorsement, live connectivity, transaction execution or data integration is depicted; the paths are conceptual knowledge-domain lines.
- No product UI and no answers or citations appear in S06, so no new placeholder slot is needed. The S05 modes disclosure leaves together with the mode content it described.
- The domain colours are labelled in the token file as a RevClyra film convention, not an SAP standard.

## 5. Deviations from the blueprint (no master-timing change)

| ID | Deviation | Reason |
|---|---|---|
| S6-D1 | Domain treatments are 420 × 600 hanging colour banners (full-name editorial type + staged module card) instead of 400 × 320 cards at y 560; the blueprint op/dy keyframes drive the unfold. | Owner brief: large editorial colour surfaces, not dashboard cards. |
| S6-D2 | Added SH01 rail-and-tabs transformation (anchor → ink rail → four colour tabs). | Owner brief: transform the S05 anchor into the four-domain composition, not a card fade-in. |
| S6-D3 | In SH03 the banners compress (600 → 300) and converge into a cluster offset by +140 px so the blueprint glide (dx −140) ends at the safe margin. | Under the glide the SOM banner was clipped at the left edge (observed, fixed). |
| S6-D4 | Paths are drawn from the live banner positions, bundling into one stream that runs off-frame right rather than "tracking rightward into Cinematic Teal". | Teal is superseded; the stream is the T-06 motivation into the graphite S07. |
| S6-D5 | SH03 headline: 92 px (the S01-style 120 px overflowed the frame width). | Fit inside the safe area. |
| S6-D6 | Scope note added under the headline. | Claims C-02 caveat; owner brief "must not claim complete coverage". |
| S6-D7 | Colours are Signature Multicolor on off-white / graphite instead of Warm Pearl / teal / mint. | Owner-confirmed override. |

## 6. Verification

| Check | Result |
|---|---|
| `npm run verify` / `tsc` | PASS: timeline, asset SHA-256, palette/contrast, hygiene across 48 files. Scene-S06 300 f; Main and Silent 3,600 f |
| ffprobe S06 MP4 | h264, 1920×1080, 30/1, **300 frames, 10.000 s, video stream only (no audio)** |
| ffprobe S01–S06 combined MP4 | h264, 1920×1080, 30/1, **2,010 frames, 67.000 s, video stream only (no audio)** |
| **T-05 boundary** | Master f1709 → f1710: **0.00** (pixel-identical); f1711–1713 ≤ 0.19 while the S05 mode content fades |
| Reading holds | SH01 headline read f1772–1799 max delta 0.28 (tabs settling); **SH02 module read f1840–1919: 1 unique pixel hash across 80 frames (zero motion)**; SH03 headline f1942–1981 static (screen-space; the cluster glides beneath it) |
| Motion (sequence f1680–2015) | No isolated spikes; peak 10.96 at f2000 (T-06 crossfade to graphite, smooth ramp) |
| Determinism | local 0, 94, 150, 250, 299 rendered twice: **byte-identical (5/5)**; stills identical to the sequence render (5/5) |
| Module-name readability | Full-resolution crops at f1880 / f1960: acronyms 150 px, names 38 px (≈ 31 px in the SH03 cluster), ink on each fill, shared baseline |
| Domain colours | SOM / CC / CI / FI-CA fills from `BRIM_DOMAINS` tokens (lavender / lime / apricot / sky); no HEX in source |
| Silent caption | Silent master differs from main only in rows y 976–1079 at f1860 / f1895; main frames identical to the sequence; the caption sits below the banners and covers no module name |
| Claims | No coverage figures, completeness wording, SAP endorsement, connectivity, transaction flow, answers or citations |
| **Preservation (S01–S05)** | S01 V2 f60 and silent f190, S02 l72, S03 l120, S04 l60, S05 l140 / l269 and silent f1610 re-render **byte-identical** to stored references (8/8); 0 earlier export files modified; no shared component changed |
| Scenes S07–S10 | Unchanged `SceneScaffold` (4) |
| SAP_BRIM_Ai repos | Untouched (no files newer than 2026-11-24 in either checkout) |
| Render note | One background batch of single-frame `remotion still` renders stalled (the same stall seen during S04). It was stopped, its headless browsers were cleared, and the remaining frames were rendered as one-frame `remotion render --sequence` jobs from the same bundle |

### Issues found during iteration and fixed

1. The SH03 headline at 120 px ran off the right edge → 92 px (S6-D5).
2. The blueprint glide clipped the SOM banner → cluster convergence (S6-D3).
3. The incoming SH03 headline's glyph tops peeked through the text mask while the old headline faded (dotted artefact at f1925) → the new headline now enters only after the old one has gone, with the hold kept at 39 frames.
4. The ink → domain colour blend passed through muddy mid-tones → crisp left-to-right colour wipe over the ink rail.
5. Tab labels lingered above the unfolding acronyms → they clear within the first third of each unfold.
6. The "Contract Accounting" line sat about 18 px higher than the other names (FI-CA's smaller acronym) → common 150 px acronym line box.
7. A reading-hold guard caught a 33-frame SH03 hold during development → retimed to 39 frames.

## 7. Hand-offs

- **T-05 (from S05):** consumed via `S05_ANCHOR_HANDOFF.rect` and a held S05 layer. S05 source is unchanged.
- **T-06 → S07 (required of the Scene 07 implementation):** `S06_STREAM_HANDOFF`: four domain lanes (SOM lowest, y 762 / 746 / 730 / 714, 8 px, domain fills) running right off-frame, the banner cluster at the safe margin after the dx −140 glide, and the background mid-crossfade to graphite at f2009 (T-06 continues to f2030). S07 must land this stream ("incoming stream lands on stage") and must not cut at f2010 (currently a 30.4 delta into the S07 scaffold, mostly the graphite environment jump).

## 8. Remaining visual concerns

- **SH01 negative space:** for about 1 s (f1772–1803) the frame is headline + thin tabs over an empty lower two-thirds. This is deliberate breathing room before the unfold, but it is the quietest beat of the scene.
- **The end of the colour wipe (f1770–1784)** briefly shows an ink cap at each tab's right end.
- **SH03 lower half** stays open once the cluster compresses; the stream carries the eye right, toward S07.
- **The module card pills** repeat each acronym (they belong to the staged AST-GFX artwork).
- **Playback:** inspected by full-sequence frame analysis, contact sheets and full-resolution label crops, **not** in a video player.

## 9. Deliverables (`12_Exports/_INTERNAL_PREVIEW/Phase12_S06/`)

- `_INTERNAL_PREVIEW_RevClyra_S06_BRIMDomains_v1.mp4` (10 s)
- `_INTERNAL_PREVIEW_RevClyra_S01_S06_Combined_v1.mp4` (master f0–2009, 67 s)
- `_INTERNAL_PREVIEW_S06_ContactSheet_v1.png` (12 chronological stills in `Frames/`)
- `_INTERNAL_PREVIEW_S06_T05_Boundary_Sheet.png` (+ `Boundary_T05/`: f1685, 1700, 1709, 1710, 1711, 1716, 1722, 1730)
- `_INTERNAL_PREVIEW_S06_T06_Boundary_Sheet.png` (+ `Boundary_T06/`: f1985, 1995, 2005, 2009, 2010, 2015)
- `_INTERNAL_PREVIEW_S06_Reading_Holds_Sheet.png` (+ `Reading_Holds/`)
- `Label_Readability/` (full-resolution module-name crops at f1880 and f1960)
- `_INTERNAL_PREVIEW_S06_Silent_Caption_Sheet.png` (+ `Silent_Caption/`)
- `Prompt_Stills/` (local 0, 94, 150, 250, 299 per `07_SCENE_06.md`) and `Determinism/` (runs A/B)

## 10. Files

- **Created:** `11_Remotion/src/scenes/Scene06BrimDomains.tsx`, this report, `12_Exports/_INTERNAL_PREVIEW/Phase12_S06/`.
- **Modified:** `src/scenes/sceneRegistry.ts` (S06 → `Scene06BrimDomains`); `PRODUCTION_STATUS.md`.
- **Reused unchanged:** `ModuleCard` (+ AST-GFX-003..006), `ExhibitionCaption` (separated plate), `Text`, `Layer`, `evaluateObject`, `evaluateCamera`, `pathReveal`, theme / typography tokens, `Scene05Modes` (held layer).
- **Not modified:** Scene 01–05 sources, every shared component, all earlier exports, canonical timeline / blueprint / audio / tokens, the asset manifest, either SAP_BRIM_Ai repository.
