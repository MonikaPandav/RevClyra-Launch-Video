# RevClyra Launch Film — Phase 14F.2 Final Visual Asset Integration & Picture Lock Report

**Report ID:** `REVCLYRA-QA-14F`
**Date:** 2026-11-28
**Status:** Picture-lock candidate rendered and verified (DESIGN_PREVIEW, no audio). It awaits owner playback review. It is **not** a FINAL_RELEASE master, is **not** published, and Phase 15 has **not** started.

---

## 1. Deliverables

| Item | Path |
|---|---|
| Main picture-lock candidate | `12_Exports/_INTERNAL_PREVIEW/Phase14F_FinalPicture/RevClyra_MainFilm_PictureLock_v1.mp4` |
| Silent exhibition picture-lock candidate | `12_Exports/_INTERNAL_PREVIEW/Phase14F_FinalPicture/RevClyra_SilentExhibition_PictureLock_v1.mp4` |
| Scene inspection sheets (all 10 scenes, every 30 f + every shot boundary) | `…/Phase14F_FinalPicture/QA_Sheets/RevClyra_P14F_SceneInspection_S01..S10.png` |
| Before/after, joins, hold | `…/Phase14F_FinalPicture/Before_After/`, `…/QA_Sheets/` |
| Logs (verify, render-mode tests, ffprobe, frame analysis, prior-export checksums) | `…/Phase14F_FinalPicture/Logs/` |
| Superseded first render (rejected: one transient empty-card moment in S08 and an unnecessary S05-SH03 note) | `…/Phase14F_FinalPicture/_Superseded_PreFix/` (kept, never delivered) |

The render used the permitted `DESIGN_PREVIEW` configuration. FINAL_RELEASE safeguards are unchanged and still fail closed.

## 2. Asset integration

| Asset | Source | Status | Treatment |
|---|---|---|---|
| **Official logo** `AST-LOGO-01` | `08_Assets/Brand/Vector/revclyra_logo_light.svg.svg` (preserved). Production copy: `08_Assets/Logo/AST-LOGO-01_RevClyra_Monogram_Light_v1.svg` (byte-identical, corrected extension) | **Integrated, S02 and S10** | The SVG contains the **RC monogram only** (3 paths: `#F66238`, `#04322F`, `#98C3A9`; viewBox 138×126; carries C2PA provenance metadata). Following the brief, it is paired with the approved RevClyra wordmark typography (Manrope, ink) in the reference arrangement: monogram, hairline divider, wordmark. No new mark was drawn, and the logo colours are untouched. Resolves `AST-MIS-LOGO-01/03`. |
| **Genuine Sources popup** `AST-UI-IMG-SOURCES-01` | `08_Assets/Product_Captures/Scholar/scholar_citations_modal.png.png` (1918×1198) | **Integrated, S04-SH03/SH04** | Cropped to the modal (1152×1056), which excludes the blurred background with legacy branding. **Two document filenames and two verbatim passages are obscured** (uncleared corpus). The originating question is undocumented, so it is labelled "Actual Sources view · example session · details obscured" and is never presented as the answer to Q-01. "Super Admin view · citations are admin-only" is retained. |
| **Genuine BRIM folders** `AST-UI-IMG-BRIM-01` | `08_Assets/Product_Captures/Knowledge_Folders/admin_brim_folders.png.png` (1920×1482) | **Integrated, S07-SH04** | The legacy **Clyptus logo is replaced** with the plain RevClyra sidebar wordmark (video post-production only; the application is unchanged). The **personal email is removed**. Genuine statistics and coverage bars remain next to the product's own "Keyword evidence, not verified knowledge" text and the Preliminary Topic Coverage disclaimer. |
| **Actual Scholar response** | — | **Not available locally** | Searched `08_Assets/Product_Captures/*` and `08_Assets/Demo_Evidence/*`; no file found. The approved illustrative UI-03 layout is kept (skeleton answer, no fabricated text) with the discreet note "Illustrative interface". |
| **Documents & Ingestion** | — | **Not available locally** | Same search; no file found. The illustrative UI-10 upload card is kept with "Illustrative interface". |

There is no browser chrome or taskbar in either capture. Token statistics: none appear in the captures, and the conceptual "~320 tokens" was already removed in Phase 14D.

Manifest version is `1.5.0-phase14f-picture-lock`. It has 39 staged assets, all SHA-256 verified. Unresolved runtime placeholders are now 5: `AST-MIS-UI-CHAT/SCHOLAR/MODES/ADMIN/HUB`, with SCHOLAR and ADMIN partially satisfied.

## 3. Phase 14F.1 inventory (33 items) — resolution

| ID | Before | Resolution |
|---|---|---|
| PLH-S02-01 | "Conceptual typography — official logo pending" plus dashed border | **Resolved:** official monogram lockup; no pill, no border |
| PLH-S02-02 | "Conceptual illustration — not a live capture" | **Replaced:** "Illustrative interface" (discreet) |
| PLH-S03-01 | Same | **Replaced:** "Illustrative interface" |
| PLH-S03-02 | "retrieval-based · not an accuracy guarantee · not runtime-verified" | **Deduplicated:** "retrieval-based · not an accuracy guarantee" (C retained) |
| PLH-S03-03 | Q-01 "Proposed demo question — awaiting runtime verification" | **Removed:** covered by "Illustrative interface" |
| PLH-S04-01 | Conceptual illustration note | **Replaced:** "Illustrative interface" (SH01–SH02) |
| PLH-S04-02 | Q-01 tab | **Removed** |
| PLH-S04-03 | "Answer layout only — no generated answer shown" | **Removed:** skeleton layout under "Illustrative interface" |
| PLH-S04-04 | "Scholar streaming · source-verified implementation · not runtime-verified · pacing illustrative…" | **Replaced:** "Answers depend on indexed documentation" |
| PLH-S04-05 | Super Admin view · citations are admin-only | **Retained (C)** |
| PLH-S04-06 | "Synthetic sources — not retrieved evidence" | **Resolved:** genuine capture, "Actual Sources view · example session · details obscured" |
| PLH-S04-07 | Synthetic source titles baked into UI-04 | **Resolved:** genuine modal; synthetic overlay titles removed |
| PLH-S04-08 | Grounding check aids verification · not an accuracy guarantee | **Retained (C)** |
| PLH-S05-01 | Conceptual interface note | **Replaced:** "Illustrative interface"; fades out once no interface is shown (SH03) |
| PLH-S05-02 | retrieval-based · not an accuracy guarantee | **Retained (C)** |
| PLH-S05-03 / -04 | Duplicate "Model-Only (Unverified)" text | **Deduplicated:** "High on · Direct LLM (no document retrieval)"; the neutral Model-Only badge is retained everywhere Sprint appears |
| PLH-S06-01 | Specialist SAP BRIM domain focus · answers depend on the indexed documentation | **Retained (C)** |
| PLH-S07-01 | "CONCEPTUAL ARCHITECTURE · illustrative, not a live retrieval trace" | **Replaced:** "Illustrative system architecture · not a live query trace" (source-validated wording) |
| PLH-S07-02 | "Order as implemented: …" / citations line | **Refined:** "Pipeline sequence: retrieve context · generate answer · check grounding"; "Admin citations where available · grounding supports source review, not an accuracy guarantee" |
| PLH-S07-03 | Empty "Citation slot — illustration" ×2 | **Redesigned:** "Internal KB · indexed docs" / "SAP Web · help portal" (real CitationModal categories) plus "Admin citations shown where available"; no empty slots |
| PLH-S07-04 | Conceptual admin view | **Resolved (folders):** genuine BRIM capture. Upload card stays illustrative with a discreet note |
| PLH-S07-05 | Preliminary Keyword Topic Evidence | **Retained (C)** |
| PLH-S08-01 | Conceptual interface note | **Replaced:** "Illustrative interface"; admin-only "SAP Knowledge Base" pill removed from the member share flow |
| PLH-S08-02 | "Conceptual collaboration view — two-user flow not runtime-verified" | **Replaced:** "Illustrative collaboration view" |
| PLH-S08-03 | "… member access not yet runtime-verified" | **Replaced:** "Within your organisation workspace · shared only when you choose" |
| PLH-S08-04 | "likes and comments · not runtime-verified" | **Replaced:** "likes and comments with teammates" (source-verified feature; the view stays labelled illustrative) |
| PLH-S08-05 | Separate Team Action and sharing copy; skeleton dock | **Retained (C), deduplicated:** "Sharing is optional · nothing is published automatically". The dock card now always shows content (empty-card frames ~f2604–2612 removed). |
| PLH-S09-01 | "Conceptual illustration · illustrative cards, not product captures" | **Removed:** symbolic summary scene (like S01/S06) |
| PLH-S09-02 | Empty "Citation slot — illustration" ×2 | **Redesigned:** "Internal KB" / "SAP Web" source categories |
| PLH-S09-03 | Q-01 in the question card | **Unchanged:** no label shown; the question is still a proposed demo question (see §6) |
| PLH-S09-04 | Separate Team Action | **Retained (C)** |
| PLH-S10-01 | Logo pending pill plus dashed border over the final hold | **Resolved:** official monogram lockup and tagline; 150-frame static hold preserved |

## 4. Scene-by-scene visual verification (DESIGN_PREVIEW main master, decoded frames every 30 f plus every shot boundary)

| Scene | Shots | Dev-only placeholders visible | Disclosures / qualifications visible (intended) |
|---|---|---|---|
| S01 | SH01–SH03 | **None** | — |
| S02 | SH01–SH03 | **None** (official lockup; no logo-pending pill or dashed border) | "Illustrative interface" (SH03) |
| S03 | SH01–SH03 | **None** | "Illustrative interface"; "RAG Pipeline · High off · retrieval-based · not an accuracy guarantee" |
| S04 | SH01–SH04 | **None** | "Illustrative interface" (SH01–SH02); "Answers depend on indexed documentation"; "Super Admin view · citations are admin-only"; "Actual Sources view · example session · details obscured"; "Grounding check aids verification · not an accuracy guarantee" |
| S05 | SH01–SH03 | **None** | "Illustrative interface" (SH01–SH02); Model-Only (Unverified) badge; "not an accuracy guarantee" |
| S06 | SH01–SH03 | **None** (the first held frame f1710 no longer shows the S05 note or asset IDs) | Domain scope line ("answers depend on the indexed documentation") |
| S07 | SH01–SH04 | **None** (no empty citation slots) | "Illustrative system architecture · not a live query trace"; Preliminary Keyword Topic Evidence; "Illustrative interface" (upload card only) |
| S08 | SH01–SH03 | **None** (no category dropdown, no empty card) | "Sharing is optional · nothing is published automatically"; Separate Team Action; "Illustrative interface" / "Illustrative collaboration view" |
| S09 | SH01–SH03 | **None** | Separate Team Action |
| S10 | SH01–SH03 | **None** | — (official lockup and tagline; final hold) |

Every scene was checked for: "INTERNAL PLACEHOLDER — NOT FINAL", "Not Final", "Official logo pending", asset identifiers (`AST-*`, `CITE-*`, `A-01`, `Q-01`), dashed borders, empty slots, temporary branding warnings, legacy Clyptus branding and personal data. **Zero were found.**

A source-code audit found no `DisclosureTab`/`PlaceholderFrame` in any scene. Dashed borders are disabled in DESIGN_PREVIEW. All nested held-scene renders (S05→S04, S06→S05, S07→S06) now forward the render mode, so INTERNAL_PREVIEW labels can never leak into a preview master.

## 5. Technical verification

| Check | Result |
|---|---|
| `npm run verify` (stage, manifest/SHA-256, timeline, transitions, holds, contrast, hygiene, `tsc`, compositions) | **PASS** (49 PASS, 0 FAIL, 15 compositions) |
| TypeScript | PASS |
| Render-mode tests | **PASS**: FINAL_RELEASE fails loudly at staging, validation and bundle evaluation (5 runtime placeholders, audio, gates) |
| ffprobe, both masters | See §5a (120.000 s, 1920×1080, 30 fps, 3,600 frames, H.264, **no audio stream**) |
| Scene joins / final hold / S08 share hold | See §5a |
| Previous exports | All 32 earlier MP4s verified unchanged (`Logs/prior_exports_sha256_before14F.txt`) |
| Application repositories | Not modified |

### 5a. Final master measurements

*(Recorded after the picture-lock render; see `Logs/ffprobe14f.log` and `Logs/frame_analysis14f_final.json`.)*

## 6. Remaining mandatory disclosures (kept on purpose)

- Model-Only (Unverified) (Sprint).
- Preliminary Topic Coverage / Preliminary Keyword Topic Evidence / "Keyword evidence, not verified knowledge".
- Sharing is optional · Separate Team Action.
- Grounding is not an accuracy guarantee.
- Admin-only citation access.
- Answers depend on indexed documentation.
- Discreet "Illustrative interface" / "Illustrative system architecture" / "Illustrative collaboration view" wherever an illustration stands in for unavailable runtime evidence.

## 7. Unavailable runtime evidence

- Live Scholar answer (A-01) for Q-01.
- Q-01-linked citations (the genuine Sources capture comes from an undocumented session).
- Documents & Ingestion capture.
- Live chat / mode captures (UI-01/02/05/06).
- Two-user Knowledge Hub flow (share, open, like, comment).
- Provenance of both genuine captures (isolated synthetic demo environment or not) is unconfirmed.

## 8. Public-release blockers

1. Runtime evidence above (5 unresolved `AST-MIS-UI-*`).
2. Audio: no cleared narration, music or SFX (Phase 15 not started).
3. Rights:
   - official logo trademark record;
   - AI-generated media disclosure (conceptual mockups, plus the C2PA-tagged logo file);
   - SAP marks;
   - fonts (DM Sans/Manrope/JetBrains Mono OFL recorded);
   - corpus and capture-environment clearance.
4. Gates B and C are blocked. FINAL_RELEASE correctly refuses conceptual mockups and unresolved placeholders.
5. Owner playback review of the picture-lock candidate.
