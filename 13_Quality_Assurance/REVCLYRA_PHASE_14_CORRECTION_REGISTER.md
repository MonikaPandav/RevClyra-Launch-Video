# RevClyra — Phase 14 Correction Register (authoritative)

**Established:** 2026-11-27 (Phase 13 assembly) · **Updated:** 2026-11-27 (Phase 14 cinematic polish).
**Phase 14 status:** 6 fixed, 1 treatment applied pending playback, 1 verified acceptable, 8 deferred, 6 blocked by external assets, 3 requiring an owner decision, 6 requiring playback review (detail in the "Phase 14 outcome" section at the end). IDs, severities, evidence and history are unchanged; only the Status cells were updated. The register as it stood before Phase 14 is archived at `13_Quality_Assurance/Phase14_Baseline/REVCLYRA_PHASE_14_CORRECTION_REGISTER_pre_phase14.md`.
This register **supersedes and consolidates** the per-scene registers, without losing their history:
- S09 report §9 (P14-01 … P14-16);
- S10 report §9 (P14-17 … P14-22);
- the "remaining visual concerns" sections of the S01–S10 quality reports;
- the Phase 13 assembly and transition audits.

The original IDs are kept in the **History** column. The scene reports themselves are preserved unchanged, apart from the S08 §7 reconciliation note added in S09.

**Severity classes**
- **P0 — Release blocker.** Usually an external dependency. **These are not defects to be "fixed" by inventing substitutes.** No placeholder may be replaced by fabricated content.
- **P1 — Required visual or technical correction** before release.
- **P2 — Cinematic enhancement.**
- **P3 — Optional refinement.**

**Phases:** Ph 8 = asset acquisition; Ph 9 = media acquisition; Ph 14 = cinematic polish; Ph 15 = audio integration; Ph 16 = final render. Evidence paths are relative to `12_Exports/_INTERNAL_PREVIEW/` unless stated. "Playback" means owner review in a video player, which has not been done yet.

---

## P0 — Release blockers (external dependencies)

| ID | Scene | Master frames | Issue | Evidence | Recommended action | Acceptance criteria | Dependencies | Phase | Status | History |
|---|---|---|---|---|---|---|---|---|---|---|
| RC-P0-01 | S02, S10 | S02 384–749 (logo slot); S10 3310–3599 | **Official RevClyra logo missing.** Temporary display type sits in a disclosed `LogoSlot`; no RC monogram is shown | Phase12_S10 Typography_Crops; Phase13 PlaceholderDisclosure sheet (S02 f450, S10 f3500); manifest 1.2.0 | Obtain AST-MIS-LOGO-01 (light lockup), -03 (isolated RC / wordmark) and -02 (dark lockup, if used); verify provenance, manifest status, variant and dimensions; swap `LogoSlot` children; restore the monogram position (blueprint (610, 480)) | Official files approved in the manifest; slot disclosure disappears automatically; the S10 hold re-verified 150/150; no recolouring | Brand owner delivery; DEC-11 | Ph 8 → Ph 14 | **BLOCKED** (external asset; re-checked in Ph 14: still MISSING) | P14-18, P14-19; S10-D2/D3; S02 report §6 |
| RC-P0-02 | S03, S04, S05, S07, S08 | 750–1709, 2350–2459, 2460–2909 | **Authentic product-interface captures missing**: AST-MIS-UI-CHAT, -SCHOLAR, -MODES, -ADMIN, -HUB (**0 / 6 captured**). Conceptual reconstructions are shown with INTERNAL PLACEHOLDER tabs | PlaceholderDisclosure sheet; demo evidence register | Capture from an approved isolated demo environment with synthetic, rights-cleared data; replace reconstructions; keep the qualification badges | Every product-UI frame is an approved capture, or remains disclosed; no real user data | Demo environment, synthetic data, Gate B | Ph 8 → Ph 14 | **BLOCKED** (external asset; 0 / 6 captured) | P14-20; S03–S08 reports |
| RC-P0-03 | S04, S08, S09 | 1090–1439; 2462–2589; 2920–3079 | **Verified Scholar response and citations missing**: A-01 answer, CITE-01 / CITE-02 sources. Empty, labelled slots are shown | `src/data/demoEvidence.ts` (content null); S04 / S08 / S09 frames | Populate only from an approved live Scholar run with SAP BRIM reviewer sign-off; re-validate the S04 4-second answer hold with real text (≤ 35 words) | Slot status APPROVED with provenance; holds re-verified | Live runtime evidence; reviewer sign-off | Ph 8 → Ph 14 | **BLOCKED** (external evidence) | P14-10, P14-20 |
| RC-P0-04 | S03, S04 | 830–1439 | **Q-01 demo question** is a proposed working candidate (DEC-08), not runtime-verified | Q-01 disclosure tab (S03 f900) | Confirm the question in a live run, or replace it with an approved one | Q-01 status approved; tab updated or removed | DEC-08 | Ph 8 | **BLOCKED** (needs live run / owner approval) | DEC-08 |
| RC-P0-05 | S08, S09 | 2750–2909; 2910–3079 | **Two-user Knowledge Hub flow and access enforcement not runtime-verified** (C-06). Shown as abstract members, "member access not yet runtime-verified" | S08 report §5; Hub crops | Capture the synthetic two-user flow (share → teammate discovers); keep the access qualification unless verified | Runtime evidence recorded; no security claim without verification | Demo tenant; C-06 | Ph 8 | **BLOCKED** (external evidence) | S8-D5 |
| RC-P0-06 | All | 0–3599 | **Cleared audio missing**: licensed or original music, VO recording (REV-kly-rah pronunciation sign-off), cleared SFX; 48 kHz / 24-bit stems. CUE-01 … CUE-32 are visual references only | `09_Audio/`; AudioTrackLayer bindings empty | Acquire and clear media; integrate against the unchanged audio timeline; sync CUE-31 (f3376) and CUE-32 decay (f3450–3599) | Cleared rights on file; mix checked against the master; Silent master stays without an audio stream | Phase 9 / 15 | Ph 9 → Ph 15 | **BLOCKED** (external media) | P14-21 |
| RC-P0-07 | All | 0–3599 | **Rights clearances** outstanding: SAP marks and terminology use, font licences (Manrope / DM Sans / JetBrains Mono; SAP 72 NOTICE if used), knowledge-base document imagery, any AI-generated media disclosure | AGENTS.md §8; release checklist | Obtain written clearances | Clearances recorded in the rights register | Legal / brand owner | Gate C | OPEN — requires owner decision (legal / brand clearances) | AGENTS §8 |

## P1 — Required visual or technical corrections

| ID | Scene | Master frames | Issue | Evidence | Recommended correction | Acceptance criteria | Dependencies | Phase | Status | History |
|---|---|---|---|---|---|---|---|---|---|---|
| RC-P1-01 | **S07** | 2010–2119 (headline f≈2030–2111); 2120–2239 | **Confirmed descender clipping:** "g" in "Indexed Knowledge Documents" and "Hybrid Retrieval → Answer Grounding Checks" | Phase12_S07 Frames l090 / l200; Phase 13 full-resolution crops | Replace the `Masked` em-relative padding (resolves against the inherited 16 px) with px padding sized to the glyph, as already done in S08–S10 | Full-resolution crops show complete g/p/q/y descenders in every frame of the read; holds still byte-static | None (code only) | Ph 14 | **FIXED** (Ph 14) | P14-01 |
| RC-P1-02 | **S06** | 1920–2009 (headline "Focused conversational workspace.") | **Probable descender clipping:** "p" in "workspace" appears shortened | Phase 13 crop f1960; S06 Frames l250 | Same fix as RC-P1-01 | As RC-P1-01 | — | Ph 14 | **FIXED** (Ph 14) | P14-02 |
| RC-P1-03 | **S02, S05** *(new in Phase 13)* | S02 480–599 ("AI Knowledge Assistant", f≈540); S05 1630–1709 ("Different approaches.", f≈1697) | **Probable descender clipping:** the "g" in "Knowledge" (S02) and the "p"s in "approaches" (S05) look flat-cut | Phase 13 full-resolution crops f540, f1697 | Same mask fix. **Audit every em-padded mask in S01–S07** (`Scene01`–`Scene07` all use `paddingBottom: '0.24em'`-style padding; S01's "Fragmented knowledge." is intact) | No clipped descenders in any headline of S01–S07 at full resolution | — | Ph 14 | **FIXED** (Ph 14) | Phase 13 finding |
| RC-P1-04 | S08 | 2534–2589 | **Share-dialog static hold 49 f, required 54 f** (byte-static f2537–2585) | S08 report §7 (reconciled), S8-D10 | Shorten the cursor exit (ends f2536) and / or start the SH01 headline exit later, inside SH01 | ≥ 54 byte-static frames with the dialog fully legible; CUE-25 / CUE-26 frames unchanged | — | Ph 14 | **FIXED** (Ph 14) | P14-03 |
| RC-P1-05 | S09 (Silent master) | 3006–3016 | **Silent caption overlaps the landing headline** (identical sentence on screen twice for ~10 frames) | Phase13 SilentCaption sheet (f3009); S09 §6 | End the strip before the headline reveal (≤ f2996), or crossfade without overlap; keep the canonical caption text | Silent master: never both caption and headline at once; caption lane only | — | Ph 14 | **FIXED** (Ph 14) | P14-15 |
| RC-P1-06 | S10 / master | 3450–3599 | **Final-hold compression variance.** The source frames are bit-identical (150/150, both masters), but the H.264 preview decodes vary ≤ 8–9/255 on glyph edges (1/150 identical) | `Phase13_Assembly/Logs/encoding_tests.json`; `REVCLYRA_MASTER_ASSEMBLY_VALIDATION.json` | **Delivery:** a lossy H.264 encode *can* hold bit-identically. Tested: constant QP 18, no B-frames, keyframe at f3429 → 150/150 identical decoded frames. Use an equivalent setting (or a closed GOP starting in the static settle) and limited-range `yuv420p` (the preview is full-range `yuvj420p`). **Archival:** lossless master (PNG / ProRes 4444 / FFV1) | Decoded delivery file: 150/150 identical hold frames; correct colour range tagging | Ph 16 encode spec | Ph 16 | DEFERRED to Ph 16 (encode spec verified on the full film) | P14-22 |
| RC-P1-07 | All | 0–3599 | **Owner playback review not yet performed.** All motion, pacing and transition findings come from frame analysis | All reports | Owner reviews both Phase 13 MP4s in a player; findings feed P2 decisions | Signed-off playback notes | Owner | Ph 14 entry | OPEN — requires playback review | P14-16 |

## P2 — Cinematic enhancements

| ID | Scene | Master frames | Issue | Evidence | Recommendation | Acceptance criteria | Phase | Status | History |
|---|---|---|---|---|---|---|---|---|---|
| RC-P2-01 | S09 / S10 | 3132–3168 | **≈1.2 s of uniform off-white** (37 frames) across the S09→S10 cut: S09 cleared tail + S10 before line 1 (canonical f3168) | Transition audit T-09; activity curve | Owner playback decision. If too long, keep a quiet carried element (arc trace / spectrum hairline) alive through it; **no master-timing change** | Owner approves the pacing in playback | Ph 14 | TREATMENT APPLIED (Ph 14) — requires playback review | P14-17, S10-D8, P14-15 (part) |
| RC-P2-02 | S03, S04 | 630–1439 | **Long run of visually similar white workspace frames** (~27 s), dense placeholder tabs, a 117-frame static answer hold (f1094–1210), calm SH02 typing, low camera energy | Contact sheet; activity curve; S03 §6, S04 §7 | Strengthen camera / framing variety inside the canonical shots; revisit once real captures exist (RC-P0-02 / 03) | Owner playback: the act keeps momentum | Ph 14 | DEFERRED (until RC-P0-02 / 03 captures) | P14-09, P14-10 |
| RC-P2-03 | All | — | **Headline scale varies** (80–120 px in S06–S10 vs larger S01 / S02 display type) | Typography / safe-area sheet | Define a film-wide display scale ladder and apply it consistently | Consistent hierarchy across scenes | Ph 14 | OPEN — requires owner decision | Phase 13 finding |
| RC-P2-04 | S07 → S08 | 2455–2461 | ~6 near-empty apricot frames between S07 clearing and the S08 card | Transition audit T-07 | Start the card rise slightly earlier within T-07 or extend the warm edge light | No empty interval perceived in playback | Ph 14 | OPEN — requires playback review | Phase 13 finding |
| RC-P2-05 | S04 → S06 | 1415–1460; 1685–1803 | Quiet T-04 / T-05 hand-offs; small ink anchor on an open frame; S06 SH01 negative space (f1772–1803) | Transition audit; S06 §8 | Stronger carried element or framing | Owner playback | Ph 14 | OPEN — requires playback review | P14-12 (part) |
| RC-P2-06 | S06 → S08 | 1996–2003; 2446–2459 | White → graphite → apricot polarity flips (luminance ramps of 8–11 per frame over ~8–14 frames) | Transition audit | Confirm comfort in playback; soften the ramp if needed | No perceived flash | Ph 14 | OPEN — requires playback review | Phase 13 finding |
| RC-P2-07 | S05 | 1440–1709 | Light SH01 scale; small final anchor at the readability floor (24 px chips); mid-expansion rectangles f1526–1532; 14-frame statement overlap f1636–1650 | S05 §7 | Polish within the canonical timing | Owner review | Ph 14 | OPEN — requires playback review | P14-11 |
| RC-P2-08 | S07 | 2010–2459 | Open lower-right after the SH01 push; retrieval plane cropped left in SH03; graphite space under the admin badge | S07 §11 | Re-frame | Owner review | Ph 14 | DEFERRED (label readability addressed via RC-P3-01) | P14-13 |
| RC-P2-09 | S01 | 0–359 | SOM fragment / statement overlap f245–260; SH01 → SH02 cut-like hand-off; cropped foreground document; restrained f0; subtle clarity seam | S01 §5, V2.5 | Polish (S01 V2 is the approved benchmark: change only with owner approval) | Owner review | Ph 14 | OPEN — requires owner decision (S01 V2 benchmark) | P14-07 |
| RC-P2-10 | S08 | 2590–2909 | Sparse empty Hub slots; Collaborate row arrives last; empty lower Hub shell | S08 §11 | Composition polish (content stays disclosed / empty until RC-P0-02 / 05) | Owner review | Ph 14 | DEFERRED (content blocked by RC-P0-02 / 05) | P14-14 |
| RC-P2-11 | S09 | 2910–3149 | Restrained triad scale (blueprint 420 × 260 cards); muted apricot → sky mid-tone in the spectrum arc; arc passes behind the fading headline f3105–3115 | S09 §12 | Polish | Owner review | Ph 14 | OPEN — requires playback review | P14-15 (part) |

## P3 — Optional refinements

| ID | Scene | Master frames | Issue | Evidence | Recommendation | Phase | Status | History |
|---|---|---|---|---|---|---|---|---|
| RC-P3-01 | S07 | 2273–2345 | "CITE-0x · empty source slot" labels sit close to the slot's right dashed edge | S07 §11 | Add inner padding | Ph 14 | **FIXED** (Ph 14) | P14-13 (part) |
| RC-P3-02 | S03 (Silent) | 790–826 | Caption plate merges with the white workspace window's bottom edge | S03 §6 | Tint or lift the plate (shared `ExhibitionCaption`; check S01–S10 after any change) | Ph 14 | DEFERRED (shared `ExhibitionCaption`) | P14-09 (part) |
| RC-P3-03 | S02 | 360–749 | Lavender SOM band quiet on lavender; atmospheric first 0.8 s | S02 §6 | Polish | Ph 14 | DEFERRED | P14-08 |
| RC-P3-04 | S06 | 1770–1784; 1800–1919 | Ink caps at the end of the colour wipe; module-card pills repeat the acronyms (staged artwork) | S06 §8 | Polish | Ph 14 | DEFERRED | P14-12 (part) |
| RC-P3-05 | S04 | 1415–1439 | Final second deliberately low-contrast except the Scholar chip | S04 §7 | Optional | Ph 14 | VERIFIED ACCEPTABLE (deliberate) | P14-10 (part) |
| RC-P3-06 | Render env. | various | **Rendering variance, content-neutral:** (a) multi-tab sequence rasterisation on glyph / stroke edges, up to 110/255 on ~100–550 edge pixels in isolated frames, e.g. f1005 / f1237 (single-frame renders of Main and Silent are byte-identical there); (b) S07 tab-stripe ≤ 5/255 at f2395; (c) S09 arc-edge ≤ 12/255 at f3115; (d) S02 f432 1/255 corner variant since the S09 session | Phase13 Variance_Test; dynamic validation | For the final master, render every deliverable from one bundle with a fixed concurrency and verify against a reference; optionally snap thin stripes and edges to whole pixels | Ph 16 | DEFERRED to Ph 16 (re-confirmed content-neutral) | P14-04, P14-05, P14-06 |

---

### Totals

| Class | Items |
|---|---|
| P0 | 7 (all external dependencies: 5 BLOCKED, 2 OPEN) |
| P1 | 7 |
| P2 | 11 |
| P3 | 6 |

*(Phase 13 note, kept for history: "No item is resolved. Phase 14 must not start until the owner authorises `13_CINEMATIC_POLISH.md`." The owner authorised Phase 14 on 2026-11-27.)*


---

## Phase 14 outcome (2026-11-27)

Source: `13_Quality_Assurance/REVCLYRA_PHASE_14_POLISH_REPORT.md`, `REVCLYRA_PHASE_14_BEFORE_AFTER_REVIEW.md`, `REVCLYRA_POLISHED_MASTER_VALIDATION.json`; evidence under `12_Exports/_INTERNAL_PREVIEW/Phase14_Polish/`. No severity was changed. **Perceptual playback was not available**, so every "requires playback review" item stays open.

| ID | Classification | Code change | Before → after evidence | Verification | Remaining limitation |
|---|---|---|---|---|---|
| RC-P0-01 | Blocked by external asset | — | AST-MIS-LOGO-01/02/03 still MISSING in the manifest; `LogoSlot` disclosure retained | Manifest re-checked; no new brand files | Needs official files |
| RC-P0-02 | Blocked by external asset | — | AST-MIS-UI-* 0 / 6; placeholder tabs retained | Manifest re-checked; `Product_Captures` empty | Needs demo environment |
| RC-P0-03 | Blocked by external asset | — | A-01 abstract, CITE-01/02 empty | `demoEvidence.ts` unchanged (sha256) | Needs live run plus reviewer |
| RC-P0-04 | Blocked by external asset | — | Q-01 tab retained | — | Needs live confirmation |
| RC-P0-05 | Blocked by external asset | — | Access qualification retained | — | Needs runtime evidence |
| RC-P0-06 | Blocked by external asset | — | `09_Audio` media folders empty; cue values unchanged | `audioTimeline.ts` unchanged (sha256) | Ph 9 / 15 |
| RC-P0-07 | Requires owner decision | — | — | — | Clearances |
| RC-P1-01 | **Fixed** | `Scene07Architecture.tsx`: `Masked` padding to px (`MASK_PAD_TOP 12 / MASK_PAD_BOTTOM 40`) | `Before_After/…Typography_S07_S05_v1.png` (f2090, f2200, f2300) | Complete descenders on full-resolution crops; holds byte-static | — |
| RC-P1-02 | **Fixed** | `Scene06BrimDomains.tsx`: same | `Before_After/…Typography_S02_S05_S06_v1.png` (f1960) | Complete "p" | — |
| RC-P1-03 | **Fixed** | `Scene02/03/04/05`: same; S01 audited, intact, unchanged | Same sheets (f560, f1500, f1590, f1660) | All headlines in S01–S07 checked | Reveal and exit frames show slightly more of the moving glyph (nearly transparent) |
| RC-P1-04 | **Fixed** | `CursorLayer.tsx`: optional `opacity` (no style at 1); `Scene08KnowledgeHub.tsx`: `cursorOut` to `[RELEASE+2, +10]`, pointer fades, new ≥ 54 f assertion | `Before_After/…S08_ShareDialogHold_v1.png` | **f2532–2586 byte-static = 55 f** (Phase 13 measured 51, reported 49); CUE-25 / CUE-26 unchanged | Cursor entry is now a 4-frame fade (f2487–2488) |
| RC-P1-05 | **Fixed** | `Scene09Understanding.tsx`: `silentOut` to f2988–2996, plus an assertion | `Before_After/…S09_SilentCaption_v1.png` | Caption f2961–2995, headline from f2996: 0 overlap; main unchanged | — |
| RC-P1-06 | Deferred (Ph 16) | — | Full-length trial `Encoding_Test/…qp18_bf0_key3429_v1.mp4` (27.7 MB) | Decoded hold **150 / 150 identical**; source 150 / 150 both masters; previews ≤ 8/255 | Apply the spec at final render |
| RC-P1-07 | Requires playback review | — | — | Not available in this environment | Owner playback |
| RC-P2-01 | Treatment applied; requires playback review | `Scene10BrandFinale.tsx`: hairline draw f3152–3182 (was f3212–3230) | `Before_After/…S10_FinaleOpening_v1.png` | Uniform 37 → 22 frames; T-09 seam 0.00; f3240 identical | Owner to confirm the pacing (one-constant revert) |
| RC-P2-02 | Deferred | — | — | — | Revisit with real captures |
| RC-P2-03 | Requires owner decision | — | — | — | Film-wide hierarchy change |
| RC-P2-04 | Requires playback review | — | f2455–2461 not uniform (edge light moving) | Transition audit | Card timing is blueprint-bound |
| RC-P2-05 | Requires playback review | — | T-04 / T-05 deltas unchanged | — | — |
| RC-P2-06 | Requires playback review | — | Ramps unchanged (−8…−11 / +8…+10 per frame) | — | Comfort check |
| RC-P2-07 | Requires playback review | — | S05 entrance f1440–1458 unchanged (T-04 hand-off anchor); Model-Only badge from f1452 before Sprint lettering f1454 | — | Re-choreography only after playback |
| RC-P2-08 | Deferred | — | — | — | Reframing would touch the T-06 / T-07 holds |
| RC-P2-09 | Requires owner decision | — | — | — | S01 V2 is the approved benchmark |
| RC-P2-10 | Deferred | — | — | — | Hub content blocked |
| RC-P2-11 | Requires playback review | — | — | — | — |
| RC-P3-01 | **Fixed** | `Scene07Architecture.tsx`: slot labels centred | f2300 crop | Equal inner margins | — |
| RC-P3-02 | Deferred | — | — | — | Shared component; a change re-opens every caption |
| RC-P3-03 | Deferred | — | — | — | — |
| RC-P3-04 | Deferred | — | — | — | — |
| RC-P3-05 | Verified acceptable | — | — | Deliberate low-contrast end of S04 | — |
| RC-P3-06 | Deferred (Ph 16) | — | `Phase14_Polish/Logs/baseline_comparison.json` | Isolated frame variants up to 110/255 recur, including in unchanged S01; 9 / 9 single-frame renders are deterministic | Render the final master from one bundle and verify against a reference |

---

## Phase 14D — Visual integration corrections (2026-11-28)

| ID | Status | Change | Evidence | Notes |
|---|---|---|---|---|
| RC-14D-01 | **Fixed** | Global Minimal Premium Peach theme (DEC-16) via `REVCLYRA_MINIMAL_PEACH_FILM_TOKENS.json`; `canonical.ts` and the validator now read it | `Phase14D_VisualIntegration/QA_Sheets/*Theme_Consistency*` | Signature Multicolor tokens kept as history |
| RC-14D-02 | **Fixed** | S07 graphite → light architecture studio; light-on-dark text recoloured to 700 tones / ink; plane graphics redrawn light (`s07LightPlanes.tsx`) | Before/After S07 | AST-GFX-002/007/008 are no longer rendered in S07 (files unchanged) |
| RC-14D-03 | **Fixed** | Invented "Scholar" chip and Scholar \| Sprint segmented control removed; real single "High" toggle used (DEC-18) | Before/After S03, S05 | S03 cursor hovers and shows the real tooltip; no mode change |
| RC-14D-04 | **Fixed** | S08 share dialog: removed the "CATEGORY · CHOSEN BY YOU" selector and "Confirm share"; real UI-11 "Share response" modal with a single "Share to Knowledge Hub" | Before/After S08 | Share-dialog reading hold preserved (≥ 54 f assertion retained) |
| RC-14D-05 | **Fixed** | S06 FI-CA on-screen name changed to "Contract Accounts Receivable & Payable"; module name size reduced from 38 to 32 px so the name is not clipped | Before/After S06 | Narration V2-VO-11 unchanged |
| RC-14D-06 | **Fixed** | DESIGN_PREVIEW disclosures are concise ("Conceptual interface illustration — not a live product capture"); no dev IDs or dashed borders | Placeholder disclosure comparison sheet | INTERNAL_PREVIEW still shows the full labels |
| RC-14D-07 | Requires owner decision | S04 silent caption "Inspect retrieved documentation sources before acting." sits over a modal of synthetic sources | — | The caption is Phase 14 canonical; reword if desired |
| RC-14D-08 | Requires owner decision | Canonical on-screen copy "Scholar Mode • Retrieved & Grounded" (S03/S05) is unchanged | — | Consider "RAG Pipeline" wording |
| RC-14D-09 | Requires playback review | Screenshot text in full-UI context views is ~14–22 px on screen; hero components are exhibition-scale | Readability sheet | Exhibition-screen check |
| RC-14D-10 | Known, unchanged | S08 dock moment f2604–2612: the card is briefly empty white | — | Behaviour from before Phase 14D |

---

## Phase 14E — Final visual messaging and exhibition readability (2026-11-28)

| ID | Status | Change | Notes |
|---|---|---|---|
| RC-14D-07 → RC-14E-01 | **Fixed** | S04 silent caption is now "Review supporting sources before acting." (`Scene04Intelligence.tsx`); timing and placement unchanged | Owner wording; the Super Admin view and synthetic-source labels are retained |
| RC-14D-08 → RC-14E-02 | **Fixed** | Canonical copy updated (text only; frames untouched) in `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json` and `07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json`: S03-SH01 "Scholar • Knowledge-Grounded AI"; S05-SH02 "Scholar • Knowledge-Grounded AI \| Sprint • Direct AI Exploration". Pre-14E copies in `13_Quality_Assurance/Phase14E_Archive/` | S03 supporting label "RAG Pipeline · High off" plus "retrieval-based · not an accuracy guarantee · not runtime-verified"; S05 labels "RAG Pipeline · High off" / "High on · Model-Only (Unverified)"; the neutral Model-Only badge is still always visible. S03 silent caption is now "Scholar (RAG Pipeline) is the default mode." |
| RC-14D-09 → RC-14E-03 | **Improved; requires exhibition-screen check** | Readability. S04 answer section labels ~22 → 30 px; S04 source names ~19 → 30 px; Super Admin label 18 → 22 px; S07 upload title ~17 → 32 px; S07 folder names ~16 → 28 px; S08 "Share to Knowledge Hub" ~19 → 34 px; "Share with your organisation" ~24 → 35 px; S08 hub Q-01 title ~15 → 30 px. Crisp text overlays repeat the exact frontend wording | Composer, Q-01 and High toggle were already ~32–40 px. Small navigation and meta text stays small by design |
| RC-14E-04 | Requires playback review | S07-SH04 is now two beats (upload card hero 2360–2392, then folder reframe 2392–2408 with a ~28 f focused read) inside the unchanged window | Pacing check |
| RC-14E-05 | Note | "Model-Only (Unverified)" appears twice on the Sprint side (requested label plus mandatory badge) | Owner may drop the duplicate label text; the badge must stay |

---

## Phase 14F.2 — Final visual asset integration & picture lock (2026-11-28)

| ID | Status | Change |
|---|---|---|
| RC-P0-01 | **Resolved (preview)** | Official monogram `AST-LOGO-01` (owner-supplied SVG, original colours) integrated in S02/S10 as monogram \| divider \| approved RevClyra wordmark typography (`LogoSlot.tsx`). `AST-MIS-LOGO-01/03` resolved. "Official logo pending" pill and dashed border no longer render. |
| RC-P0-02 / RC-P0-03 | **Partially resolved** | Genuine captures integrated: `AST-UI-IMG-SOURCES-01` (S04 Sources modal; filenames and passages obscured; labelled "Actual Sources view · example session · details obscured" because the originating question is undocumented) and `AST-UI-IMG-BRIM-01` (S07 BRIM folders; Clyptus logo replaced in post; email removed). Scholar response (A-01) and Documents & Ingestion captures were **not supplied**; illustrative mockups remain, with a discreet "Illustrative interface" note. |
| RC-14F-01 | **Fixed** | All 33 Phase 14F.1 inventory items resolved, replaced, deduplicated or retained as genuine qualifications (see `REVCLYRA_PHASE_14F_FINAL_PICTURE_REPORT.md` §3). |
| RC-14E-05 | **Fixed** | Sprint duplicate removed: "High on · Direct LLM (no document retrieval)" plus the single mandatory Model-Only badge. |
| RC-14F-02 | **Fixed** | Architecture wording per source validation: "Pipeline sequence: retrieve context · generate answer · check grounding"; "Illustrative system architecture · not a live query trace"; plane 04 empty citation slots replaced by "Internal KB" / "SAP Web" source categories with "Admin citations shown where available". |
| RC-14F-03 | **Fixed** | S08 admin-only "SAP Knowledge Base" pill covered in the member share flow; S09 conceptual badge and empty citation chips removed. |
