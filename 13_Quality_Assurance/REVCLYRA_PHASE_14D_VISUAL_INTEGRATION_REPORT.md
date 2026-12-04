# RevClyra Launch Film — Phase 14D Visual Integration Report

**Report ID:** `REVCLYRA-QA-14D`
**Date:** 2026-11-28
**Phase:** 14D. Approved conceptual UI asset integration, global Minimal Premium Peach theme, and DESIGN_PREVIEW cleanup.
**Status:** Complete and awaiting owner playback review. These are internal design-preview masters only. They are **not** final, **not** release-ready and **not** published.

---

## 1. Deliverables

| Item | Path |
|---|---|
| Main design-preview film | `12_Exports/_INTERNAL_PREVIEW/Phase14D_VisualIntegration/_INTERNAL_PREVIEW_RevClyra_MainFilm_VisualIntegration_v1.mp4` (21,703,858 B, sha256 `4f6ffc77…b9d8`) |
| Silent design-preview film | `12_Exports/_INTERNAL_PREVIEW/Phase14D_VisualIntegration/_INTERNAL_PREVIEW_RevClyra_SilentExhibition_VisualIntegration_v1.mp4` (22,160,541 B, sha256 `fdec4a6e…f4ee`) |
| UI asset inventory contact sheet | `…/QA_Sheets/_INTERNAL_PREVIEW_P14D_UI_Asset_Inventory_ContactSheet.png` |
| Ten-scene before/after | `…/Before_After/_INTERNAL_PREVIEW_P14D_BA_TenScene_v1.png` |
| Global theme consistency | `…/QA_Sheets/_INTERNAL_PREVIEW_P14D_Global_Theme_Consistency_Sheet.png` |
| Product interface readability | `…/QA_Sheets/_INTERNAL_PREVIEW_P14D_Product_Interface_Readability_Sheet.png` (plus `…Silent_Caption_Readability_Sheet.png`) |
| Placeholder disclosure comparison | `…/QA_Sheets/_INTERNAL_PREVIEW_P14D_Placeholder_Disclosure_Comparison.png` |
| Nine transition boundary sheets | `…/QA_Sheets/_INTERNAL_PREVIEW_P14D_Transition_T-01_Sheet.png` … `T-09` |
| Final brand-hold verification | `…/QA_Sheets/_INTERNAL_PREVIEW_P14D_Final_Brand_Hold_Sheet.png` |
| Logs | `…/Logs/` (verify, render-mode tests, render logs, ffprobe, frame analysis) |
| UI asset QA | `13_Quality_Assurance/REVCLYRA_UI_ASSET_QA_REPORT.md` |

Earlier exports, including `Phase14_Polish/`, were not modified. The render script refuses to overwrite an existing output.

## 2. UI assets

All 13 images were present, accepted and corrected where needed. None were rejected and no mobile mockups were included. Details are in `REVCLYRA_UI_ASSET_QA_REPORT.md`.

Main corrections:
- Removed a personal email address (UI-09, UI-10).
- Replaced the legacy Clyptus logo (UI-09).
- Neutralised invented statistics (UI-03, 08, 09, 10, 12).
- Fixed "CC = Contract & Contract Account" and replaced fabricated answers and comments with skeleton lines (UI-12, UI-13).
- Applied the canonical Q-01 (UI-11, 12, 13).
- Changed the citation subtitle so it no longer claims retrieval (UI-04).
- Removed unsupported share icons (UI-11).

Registration: `AST-CONCEPT-UI-01..13` in manifest `1.4.0-phase14d-conceptual-ui-integration`, classified `CONCEPTUAL_DESIGN_MOCKUP`, `NOT_RUNTIME_VERIFIED`, and blocked in FINAL_RELEASE.

Used in the cut: UI-01, 03, 04, 05, 06, 09, 10, 11, 12. Registered but unused: UI-07, UI-08, UI-13.

## 3. Theme (DEC-16)

New tokens are in `02_Brand_Identity/REVCLYRA_MINIMAL_PEACH_FILM_TOKENS.json` (v3.0.0). They use the same schema, so all loaders work unchanged. `canonical.ts` and `validate-foundation.mjs` now read this file. The Signature Multicolor tokens and the proposal file are preserved unmodified.

- **Surfaces:** warm white `#FFFBF7`, white and paper `#F8FAFC` dominate. Soft and warm peach are used as washes only.
- **Accent and ink:** `#FF6600` is used only for primary actions and the cursor pulse. Ink is `#0F172A`, and text on orange is always ink.
- **Functional accents:** lavender (Scholar/SOM), lime (evidence/CC) and sky (information/FI-CA) remain, de-saturated.
- **No dark scene:** S07 graphite is now a light architecture studio.
- **Qualification badges:** Model-Only uses neutral slate (DEC-15); Preliminary Keyword Topic Evidence uses sky; Separate Team Action uses peach with `#B34700` text.
- **Logo:** colours are untouched. Official artwork is still missing, so LogoSlot shows disclosed display type.

## 4. Scene-by-scene results

| Scene | Integration |
|---|---|
| S01 | Recoloured to peach (the f0 colour block is now warm peach 100 instead of lavender 300). Choreography unchanged. |
| S02 | Lavender planes are now peach. In SH03, the UI-01 welcome workspace sits behind a rebuilt, frontend-faithful composer (placeholder text, `+`, single **High** toggle, mic, orange send). The screenshot's own composer is cropped out. LogoSlot is retained. |
| S03 | The cursor hovers the High toggle and the real tooltip appears ("…the RAG Pipeline is the default"). There is no mode change. Q-01 types as separate text and caret layers, then the send click lands. No response-speed claim is made. |
| S04 | The composer becomes a peach user bubble, and the UI-03 answer card stages in. Only skeleton lines are shown, so no answer text is fabricated. The UI-04 citation modal rises over a softened backdrop, labelled "Super Admin view · citations are admin-only" and "Synthetic sources — not retrieved evidence". The "Grounding check aids verification … not an accuracy guarantee" line is retained. |
| S05 | Scholar = RAG Pipeline (High off, UI-05) and Sprint = Direct LLM (High on, UI-06). Model-Only (Unverified) appears with zero lag. The invented segmented control is removed. The halves are light tints and end in the ink anchor holding a single High toggle. |
| S06 | Four narrative modules, with FI-CA shown on screen as "Contract Accounts Receivable & Payable" (narration unchanged). Name size is 32 px so it is not clipped. |
| S07 | Light studio. Plane graphics are redrawn light (`s07LightPlanes.tsx`), and light accent text is moved to 700 tones for contrast. In SH04, the UI-10 upload card (status table excluded) and UI-09 (all 8 folders, "Keyword evidence, not verified knowledge") appear with the Preliminary Keyword Topic Evidence badge. |
| S08 | **Share flow corrected:** the category dropdown and "Confirm share" are removed, and the UI-11 "Share response" modal with a single "Share to Knowledge Hub" button is shown. Separate Team Action is retained; nothing is published automatically. The card docks next to a UI-12 hub list crop. The SH03 network stays conceptual, labelled "two-user flow not runtime-verified". |
| S09 | The triad is kept. The Question card shows canonical Q-01, the evidence slots stay empty, and the arcs are restrained peach. The Phase 14 caption correction is retained. |
| S10 | Peach horizon arcs. Product name and tagline are exact. Static 150-frame hold, with no end card, QR code, URL or contact details. |

## 5. Placeholder cleanup (DESIGN_PREVIEW)

- Long `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-…` labels and dashed slot borders are replaced by concise pills: "Conceptual interface illustration — not a live product capture" and "Conceptual typography — official RevClyra logo pending".
- INTERNAL_PREVIEW still shows full labels and asset IDs.
- There is no global hide-disclosures switch; `alwaysPreserveProductQualifications` is still a literal `true`.
- Genuinely unresolved items (official logo, A-01, CITE-01/02, runtime captures) keep their missing-asset handling.

## 6. Mandatory qualifications retained

- Model-Only (Unverified) on S05 and the Sprint labels.
- Preliminary Keyword Topic Evidence on S07 SH04.
- Separate Team Action on S08 and S09.
- The non-guarantee grounding line on S04.
- "Proposed demo question — awaiting runtime verification" on Q-01.
- "Super Admin view · citations are admin-only" on S04.
- "not runtime-verified" on the S03 evidence line and the S08 collaboration view.

The render-mode tests confirm the qualification badges in S05, S07, S08 and S09.

## 7. Modified files

- **New:**
  - `02_Brand_Identity/REVCLYRA_MINIMAL_PEACH_FILM_TOKENS.json`
  - `08_Assets/Conceptual_UI/Production/*` (13 PNG files plus `NORMALIZATION_LOG.json`)
  - `11_Remotion/scripts/normalize-conceptual-ui.py`
  - `11_Remotion/scripts/_p14d_stills.mjs` (QA still renderer)
  - `11_Remotion/src/components/UiScreen.tsx`
  - `11_Remotion/src/scenes/workspaceStage.tsx`
  - `11_Remotion/src/scenes/s07LightPlanes.tsx`
  - `13_Quality_Assurance/Phase14D_Archive/` (pre-14D manifest and mapping copies)
  - both reports.
- **Edited:**
  - `11_Remotion/src/data/canonical.ts`
  - `11_Remotion/scripts/validate-foundation.mjs`
  - `11_Remotion/src/components/ConceptualComposer.tsx`
  - `11_Remotion/src/components/LogoSlot.tsx` (internal dashed colour only)
  - `Scene01`–`Scene10` (except S06 geometry)
  - `08_Assets/REVCLYRA_ASSET_MANIFEST.json`
  - `08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md`
  - `13_Quality_Assurance/REVCLYRA_VIDEO_UI_ASSET_MAPPING.json`
  - `10_Claude_Handover/REVCLYRA_DECISION_REGISTER.md` (DEC-16/17/18)
  - `13_Quality_Assurance/REVCLYRA_PHASE_14_CORRECTION_REGISTER.md` (RC-14D-01..10)
  - `PRODUCTION_STATUS.md`
- **Unchanged:** master timeline, animation blueprint, audio timeline (all 32 cues), production lock, narration, original UI downloads, all earlier exports, and both application repositories.

## 8. Verification

| Check | Result |
|---|---|
| `npm run verify` (stage → validate → `tsc --noEmit` → compositions) | **PASS**: 49 PASS lines and 0 FAIL ("ALL FOUNDATION CHECKS PASSED"); 15 compositions listed (`Logs/verify14d.log`) |
| TypeScript | PASS (`tsc --noEmit`, inside verify) |
| Render-mode tests (`scripts/test-render-modes.mjs`) | **PASS**: INTERNAL_PREVIEW, DESIGN_PREVIEW and fail-closed FINAL_RELEASE (`Logs/render_modes14d.log`) |
| Manifest and checksum validation | PASS: 36 assets staged in DESIGN_PREVIEW (8 fonts, 15 graphics, 13 conceptual), SHA-256 verified on source and staged copies; conceptual assets refused in FINAL_RELEASE |
| Timeline validation | PASS: 3,600 frames, 10 scenes, 32 shots, 9 transitions, holds and audio timing (validator) |
| Representative deterministic rendering | Single-frame stills rendered by all three scene tracks and by me in DESIGN_PREVIEW, INTERNAL_PREVIEW and silent mode, without errors |
| ffprobe, both masters | **120.000 s, 1920×1080, 30/1 fps, 3,600 decoded frames, H.264, video stream only (no audio stream)** (`Logs/ffprobe14d.log`) |
| Final hold f3450–3599 | Max abs difference from f3450 = **2/255** on decoded H.264 frames, 0 frames above 8. The source is a constant composition, so this is static. |
| Scene-cut continuity (decoded) | Mean abs difference at the cut: T-01 0.28, T-02 0.05, T-03 0.02, T-04 0.09, T-05 0.17, T-06 0.25, T-07 0.59, T-08 0.10, T-09 0.00. All continuous (`Logs/frame_analysis14d.json`). |
| Headline clipping | No clipping found on the representative and boundary frames reviewed. S06 FI-CA name clipping was fixed. |
| Silent captions | Readable on frames 805, 1290, 1600, 2400, 2700, 2965 and 3100 |
| S08 share-dialog hold / S09 caption window | Code assertions retained (≥ 54 f static share read; S09 strip clears by f2996) and validated by the render |
| App repositories | `D:\Clyptus\BRIM_Deployment-` HEAD `6a6c48b`; `D:\Clyptus\SAP_BRIM_Ai` HEAD `2946a21`. Unchanged; only read-only `rev-parse`/`log` were run. |

**Frame analysis vs playback:** every result above comes from rendered stills and decoded frames. **No real-time playback review was carried out.** Motion feel, pacing, the comfort of the S04 and S08 layered transitions, and readability on real exhibition screens need the owner's playback review.

## 9. Open items for owner review

1. **RC-14D-07:** the S04 silent caption "Inspect retrieved documentation sources before acting." plays over a modal of synthetic sources. Rewording is optional.
2. **RC-14D-08:** the canonical on-screen copy "Scholar Mode • Retrieved & Grounded" is unchanged, with a supporting line clarifying "RAG Pipeline (High off, default)".
3. **RC-14D-09:** full-UI context text is about 14–22 px on screen. The hero components (composer, question, toggle, labels) are at exhibition scale.
4. The S08 SH01 answer card crop (UI-03) includes the "SAP Knowledge Base" badge, which the real frontend shows only to admins.
5. **RC-14D-10:** the empty-card moment around f2604–2612 existed before this phase.
6. Plane graphics AST-GFX-002, 007 and 008 are no longer rendered in S07 because they were redrawn light in code. The asset files are unchanged.

## 10. Remaining dependencies and blockers

- **Official logo:** `AST-MIS-LOGO-01` is missing (`AST-MIS-LOGO-03` optional). S02 and S10 use disclosed display type.
- **Runtime evidence:** 0 of 6 live captures (`AST-MIS-UI-CHAT/SCHOLAR/MODES/ADMIN/HUB`). Q-01 runtime confirmation, A-01, CITE-01/02, ADMIN-01, SHARE-01 and the HUB-01 two-user flow are all unverified.
- **Audio readiness:** the video track is ready for Phase 15. Timing, the 32 cues and narration are unchanged and both masters have no audio stream. Cleared narration, music and SFX stems are still missing (DEC-13). **Phase 15 has not started.**
- **Release blockers:** Gates B and C are blocked; FINAL_RELEASE still fails closed (render-mode tests); rights clearances are outstanding (SAP marks, fonts, AI-generated media disclosure, corpus); owner playback approval of DEC-16 and DEC-17 is pending.
