# RevClyra — Phase 14 Correction Register (authoritative)

**Established:** 2026-11-27 (Phase 13 assembly) · **Status of every item:** OPEN. Nothing here has been implemented.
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
| RC-P0-01 | S02, S10 | S02 384–749 (logo slot); S10 3310–3599 | **Official RevClyra logo missing.** Temporary display type sits in a disclosed `LogoSlot`; no RC monogram is shown | Phase12_S10 Typography_Crops; Phase13 PlaceholderDisclosure sheet (S02 f450, S10 f3500); manifest 1.2.0 | Obtain AST-MIS-LOGO-01 (light lockup), -03 (isolated RC / wordmark) and -02 (dark lockup, if used); verify provenance, manifest status, variant and dimensions; swap `LogoSlot` children; restore the monogram position (blueprint (610, 480)) | Official files approved in the manifest; slot disclosure disappears automatically; the S10 hold re-verified 150/150; no recolouring | Brand owner delivery; DEC-11 | Ph 8 → Ph 14 | **BLOCKED** | P14-18, P14-19; S10-D2/D3; S02 report §6 |
| RC-P0-02 | S03, S04, S05, S07, S08 | 750–1709, 2350–2459, 2460–2909 | **Authentic product-interface captures missing**: AST-MIS-UI-CHAT, -SCHOLAR, -MODES, -ADMIN, -HUB (**0 / 6 captured**). Conceptual reconstructions are shown with INTERNAL PLACEHOLDER tabs | PlaceholderDisclosure sheet; demo evidence register | Capture from an approved isolated demo environment with synthetic, rights-cleared data; replace reconstructions; keep the qualification badges | Every product-UI frame is an approved capture, or remains disclosed; no real user data | Demo environment, synthetic data, Gate B | Ph 8 → Ph 14 | **BLOCKED** | P14-20; S03–S08 reports |
| RC-P0-03 | S04, S08, S09 | 1090–1439; 2462–2589; 2920–3079 | **Verified Scholar response and citations missing**: A-01 answer, CITE-01 / CITE-02 sources. Empty, labelled slots are shown | `src/data/demoEvidence.ts` (content null); S04 / S08 / S09 frames | Populate only from an approved live Scholar run with SAP BRIM reviewer sign-off; re-validate the S04 4-second answer hold with real text (≤ 35 words) | Slot status APPROVED with provenance; holds re-verified | Live runtime evidence; reviewer sign-off | Ph 8 → Ph 14 | **BLOCKED** | P14-10, P14-20 |
| RC-P0-04 | S03, S04 | 830–1439 | **Q-01 demo question** is a proposed working candidate (DEC-08), not runtime-verified | Q-01 disclosure tab (S03 f900) | Confirm the question in a live run, or replace it with an approved one | Q-01 status approved; tab updated or removed | DEC-08 | Ph 8 | **OPEN** | DEC-08 |
| RC-P0-05 | S08, S09 | 2750–2909; 2910–3079 | **Two-user Knowledge Hub flow and access enforcement not runtime-verified** (C-06). Shown as abstract members, "member access not yet runtime-verified" | S08 report §5; Hub crops | Capture the synthetic two-user flow (share → teammate discovers); keep the access qualification unless verified | Runtime evidence recorded; no security claim without verification | Demo tenant; C-06 | Ph 8 | **BLOCKED** | S8-D5 |
| RC-P0-06 | All | 0–3599 | **Cleared audio missing**: licensed or original music, VO recording (REV-kly-rah pronunciation sign-off), cleared SFX; 48 kHz / 24-bit stems. CUE-01 … CUE-32 are visual references only | `09_Audio/`; AudioTrackLayer bindings empty | Acquire and clear media; integrate against the unchanged audio timeline; sync CUE-31 (f3376) and CUE-32 decay (f3450–3599) | Cleared rights on file; mix checked against the master; Silent master stays without an audio stream | Phase 9 / 15 | Ph 9 → Ph 15 | **BLOCKED** | P14-21 |
| RC-P0-07 | All | 0–3599 | **Rights clearances** outstanding: SAP marks and terminology use, font licences (Manrope / DM Sans / JetBrains Mono; SAP 72 NOTICE if used), knowledge-base document imagery, any AI-generated media disclosure | AGENTS.md §8; release checklist | Obtain written clearances | Clearances recorded in the rights register | Legal / brand owner | Gate C | **OPEN** | AGENTS §8 |

## P1 — Required visual or technical corrections

| ID | Scene | Master frames | Issue | Evidence | Recommended correction | Acceptance criteria | Dependencies | Phase | Status | History |
|---|---|---|---|---|---|---|---|---|---|---|
| RC-P1-01 | **S07** | 2010–2119 (headline f≈2030–2111); 2120–2239 | **Confirmed descender clipping:** "g" in "Indexed Knowledge Documents" and "Hybrid Retrieval → Answer Grounding Checks" | Phase12_S07 Frames l090 / l200; Phase 13 full-resolution crops | Replace the `Masked` em-relative padding (resolves against the inherited 16 px) with px padding sized to the glyph, as already done in S08–S10 | Full-resolution crops show complete g/p/q/y descenders in every frame of the read; holds still byte-static | None (code only) | Ph 14 | OPEN | P14-01 |
| RC-P1-02 | **S06** | 1920–2009 (headline "Focused conversational workspace.") | **Probable descender clipping:** "p" in "workspace" appears shortened | Phase 13 crop f1960; S06 Frames l250 | Same fix as RC-P1-01 | As RC-P1-01 | — | Ph 14 | OPEN | P14-02 |
| RC-P1-03 | **S02, S05** *(new in Phase 13)* | S02 480–599 ("AI Knowledge Assistant", f≈540); S05 1630–1709 ("Different approaches.", f≈1697) | **Probable descender clipping:** the "g" in "Knowledge" (S02) and the "p"s in "approaches" (S05) look flat-cut | Phase 13 full-resolution crops f540, f1697 | Same mask fix. **Audit every em-padded mask in S01–S07** (`Scene01`–`Scene07` all use `paddingBottom: '0.24em'`-style padding; S01's "Fragmented knowledge." is intact) | No clipped descenders in any headline of S01–S07 at full resolution | — | Ph 14 | OPEN | Phase 13 finding |
| RC-P1-04 | S08 | 2534–2589 | **Share-dialog static hold 49 f, required 54 f** (byte-static f2537–2585) | S08 report §7 (reconciled), S8-D10 | Shorten the cursor exit (ends f2536) and / or start the SH01 headline exit later, inside SH01 | ≥ 54 byte-static frames with the dialog fully legible; CUE-25 / CUE-26 frames unchanged | — | Ph 14 | OPEN | P14-03 |
| RC-P1-05 | S09 (Silent master) | 3006–3016 | **Silent caption overlaps the landing headline** (identical sentence on screen twice for ~10 frames) | Phase13 SilentCaption sheet (f3009); S09 §6 | End the strip before the headline reveal (≤ f2996), or crossfade without overlap; keep the canonical caption text | Silent master: never both caption and headline at once; caption lane only | — | Ph 14 | OPEN | P14-15 |
| RC-P1-06 | S10 / master | 3450–3599 | **Final-hold compression variance.** The source frames are bit-identical (150/150, both masters), but the H.264 preview decodes vary ≤ 8–9/255 on glyph edges (1/150 identical) | `Phase13_Assembly/Logs/encoding_tests.json`; `REVCLYRA_MASTER_ASSEMBLY_VALIDATION.json` | **Delivery:** a lossy H.264 encode *can* hold bit-identically. Tested: constant QP 18, no B-frames, keyframe at f3429 → 150/150 identical decoded frames. Use an equivalent setting (or a closed GOP starting in the static settle) and limited-range `yuv420p` (the preview is full-range `yuvj420p`). **Archival:** lossless master (PNG / ProRes 4444 / FFV1) | Decoded delivery file: 150/150 identical hold frames; correct colour range tagging | Ph 16 encode spec | Ph 16 | OPEN | P14-22 |
| RC-P1-07 | All | 0–3599 | **Owner playback review not yet performed.** All motion, pacing and transition findings come from frame analysis | All reports | Owner reviews both Phase 13 MP4s in a player; findings feed P2 decisions | Signed-off playback notes | Owner | Ph 14 entry | OPEN | P14-16 |

## P2 — Cinematic enhancements

| ID | Scene | Master frames | Issue | Evidence | Recommendation | Acceptance criteria | Phase | Status | History |
|---|---|---|---|---|---|---|---|---|---|
| RC-P2-01 | S09 / S10 | 3132–3168 | **≈1.2 s of uniform off-white** (37 frames) across the S09→S10 cut: S09 cleared tail + S10 before line 1 (canonical f3168) | Transition audit T-09; activity curve | Owner playback decision. If too long, keep a quiet carried element (arc trace / spectrum hairline) alive through it; **no master-timing change** | Owner approves the pacing in playback | Ph 14 | OPEN | P14-17, S10-D8, P14-15 (part) |
| RC-P2-02 | S03, S04 | 630–1439 | **Long run of visually similar white workspace frames** (~27 s), dense placeholder tabs, a 117-frame static answer hold (f1094–1210), calm SH02 typing, low camera energy | Contact sheet; activity curve; S03 §6, S04 §7 | Strengthen camera / framing variety inside the canonical shots; revisit once real captures exist (RC-P0-02 / 03) | Owner playback: the act keeps momentum | Ph 14 | OPEN | P14-09, P14-10 |
| RC-P2-03 | All | — | **Headline scale varies** (80–120 px in S06–S10 vs larger S01 / S02 display type) | Typography / safe-area sheet | Define a film-wide display scale ladder and apply it consistently | Consistent hierarchy across scenes | Ph 14 | OPEN | Phase 13 finding |
| RC-P2-04 | S07 → S08 | 2455–2461 | ~6 near-empty apricot frames between S07 clearing and the S08 card | Transition audit T-07 | Start the card rise slightly earlier within T-07 or extend the warm edge light | No empty interval perceived in playback | Ph 14 | OPEN | Phase 13 finding |
| RC-P2-05 | S04 → S06 | 1415–1460; 1685–1803 | Quiet T-04 / T-05 hand-offs; small ink anchor on an open frame; S06 SH01 negative space (f1772–1803) | Transition audit; S06 §8 | Stronger carried element or framing | Owner playback | Ph 14 | OPEN | P14-12 (part) |
| RC-P2-06 | S06 → S08 | 1996–2003; 2446–2459 | White → graphite → apricot polarity flips (luminance ramps of 8–11 per frame over ~8–14 frames) | Transition audit | Confirm comfort in playback; soften the ramp if needed | No perceived flash | Ph 14 | OPEN | Phase 13 finding |
| RC-P2-07 | S05 | 1440–1709 | Light SH01 scale; small final anchor at the readability floor (24 px chips); mid-expansion rectangles f1526–1532; 14-frame statement overlap f1636–1650 | S05 §7 | Polish within the canonical timing | Owner review | Ph 14 | OPEN | P14-11 |
| RC-P2-08 | S07 | 2010–2459 | Open lower-right after the SH01 push; retrieval plane cropped left in SH03; graphite space under the admin badge | S07 §11 | Re-frame | Owner review | Ph 14 | OPEN | P14-13 |
| RC-P2-09 | S01 | 0–359 | SOM fragment / statement overlap f245–260; SH01 → SH02 cut-like hand-off; cropped foreground document; restrained f0; subtle clarity seam | S01 §5, V2.5 | Polish (S01 V2 is the approved benchmark: change only with owner approval) | Owner review | Ph 14 | OPEN | P14-07 |
| RC-P2-10 | S08 | 2590–2909 | Sparse empty Hub slots; Collaborate row arrives last; empty lower Hub shell | S08 §11 | Composition polish (content stays disclosed / empty until RC-P0-02 / 05) | Owner review | Ph 14 | OPEN | P14-14 |
| RC-P2-11 | S09 | 2910–3149 | Restrained triad scale (blueprint 420 × 260 cards); muted apricot → sky mid-tone in the spectrum arc; arc passes behind the fading headline f3105–3115 | S09 §12 | Polish | Owner review | Ph 14 | OPEN | P14-15 (part) |

## P3 — Optional refinements

| ID | Scene | Master frames | Issue | Evidence | Recommendation | Phase | Status | History |
|---|---|---|---|---|---|---|---|---|
| RC-P3-01 | S07 | 2273–2345 | "CITE-0x · empty source slot" labels sit close to the slot's right dashed edge | S07 §11 | Add inner padding | Ph 14 | OPEN | P14-13 (part) |
| RC-P3-02 | S03 (Silent) | 790–826 | Caption plate merges with the white workspace window's bottom edge | S03 §6 | Tint or lift the plate (shared `ExhibitionCaption`; check S01–S10 after any change) | Ph 14 | OPEN | P14-09 (part) |
| RC-P3-03 | S02 | 360–749 | Lavender SOM band quiet on lavender; atmospheric first 0.8 s | S02 §6 | Polish | Ph 14 | OPEN | P14-08 |
| RC-P3-04 | S06 | 1770–1784; 1800–1919 | Ink caps at the end of the colour wipe; module-card pills repeat the acronyms (staged artwork) | S06 §8 | Polish | Ph 14 | OPEN | P14-12 (part) |
| RC-P3-05 | S04 | 1415–1439 | Final second deliberately low-contrast except the Scholar chip | S04 §7 | Optional | Ph 14 | OPEN | P14-10 (part) |
| RC-P3-06 | Render env. | various | **Rendering variance, content-neutral:** (a) multi-tab sequence rasterisation on glyph / stroke edges, up to 110/255 on ~100–550 edge pixels in isolated frames, e.g. f1005 / f1237 (single-frame renders of Main and Silent are byte-identical there); (b) S07 tab-stripe ≤ 5/255 at f2395; (c) S09 arc-edge ≤ 12/255 at f3115; (d) S02 f432 1/255 corner variant since the S09 session | Phase13 Variance_Test; dynamic validation | For the final master, render every deliverable from one bundle with a fixed concurrency and verify against a reference; optionally snap thin stripes and edges to whole pixels | Ph 16 | OPEN | P14-04, P14-05, P14-06 |

---

### Totals

| Class | Items |
|---|---|
| P0 | 7 (all external dependencies: 5 BLOCKED, 2 OPEN) |
| P1 | 7 |
| P2 | 11 |
| P3 | 6 |

No item is resolved. Phase 14 must not start until the owner authorises `13_CINEMATIC_POLISH.md`.
