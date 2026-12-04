# RevClyra Launch Film — Phase 14E Final Visual Messaging & Exhibition Readability Report

**Report ID:** `REVCLYRA-QA-14E`
**Date:** 2026-11-28
**Status:** Complete; awaiting owner playback review. These are internal DESIGN_PREVIEW masters only. They are not final, not release-ready and not published. Phase 15 has not started.

---

## 1. Exact changes

### Messaging

| Location | Before (14D) | After (14E) |
|---|---|---|
| S04 silent caption (`Scene04Intelligence.tsx`) | "Inspect retrieved documentation sources before acting." | **"Review supporting sources before acting."** Timing, placement and reading duration unchanged. The "Super Admin view · citations are admin-only" and "Synthetic sources — not retrieved evidence" labels are retained. |
| S03-SH01 headline (canonical copy) | "Scholar Mode • Retrieved & Grounded" | **"Scholar • Knowledge-Grounded AI"** |
| S03 supporting line | "Scholar = RAG Pipeline (High off, default) · source-verified implementation · not runtime-verified" | **"RAG Pipeline · High off"** (30 px), followed by "retrieval-based · not an accuracy guarantee · not runtime-verified" (19 px mono) |
| S03 silent caption | "Scholar Mode (RAG Pipeline) is the default." | "Scholar (RAG Pipeline) is the default mode." Timing unchanged. |
| S05-SH01 toggle labels | "High off · RAG Pipeline (default)" / "High on · Direct LLM" (20 px) | **"RAG Pipeline · High off"** / **"High on · Model-Only (Unverified)"** (24 px) |
| S05-SH02 canonical copy | "Scholar: Retrieved & Grounded \| Sprint: Model-Only (Unverified)" | **"Scholar • Knowledge-Grounded AI \| Sprint • Direct AI Exploration"** |
| S05-SH02 Scholar column | "Retrieved & Grounded" + RAG line | "RAG Pipeline · High off", **"Knowledge-Grounded AI"**, "retrieval-based · not an accuracy guarantee" |
| S05-SH02 Sprint column | Model-Only badge + "Direct LLM · High on · no document retrieval" | Neutral **Model-Only (Unverified)** badge (unchanged position and timing; also travels through SH03), **"Direct AI Exploration"**, "High on · Model-Only (Unverified)" |

- Canonical copy was edited **text only** in `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json` and `07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json`. No frame values changed. Pre-14E copies are in `13_Quality_Assurance/Phase14E_Archive/`.
- Only the real single **High** toggle is used. The two-part selector was not reintroduced.
- Scholar wording describes retrieval and states "not an accuracy guarantee". It does not imply the synthetic answer passed a grounding check.

### Readability (approximate on-screen size at 1920×1080)

| Element | 14D | 14E | Method |
|---|---|---|---|
| Composer placeholder / canonical Q-01 / High toggle / tooltip | ~32 / ~40 / ~32 / ~27 px | unchanged (already in target) | — |
| S04 answer section labels (Overview, Core relationship, Process flow, Notes) | ~22 px | ~30 px | Crisp text overlays registered on UI-03 |
| S04 source names in the Sources modal | ~19 px | ~29–31 px | Overlays on UI-04 |
| S04 "Super Admin view" label / synthetic-sources label / grounding qualifier | 18 / 16 / 16 px | 22 / 18 / 20 px | Label row widened |
| S07 "Upload New Documents to Knowledge Base" | ~17 px | ~32 px | Upload card enlarged as the hero for 2360–2392, with a title overlay |
| S07 BRIM folder names | ~16 px | ~28 px | Reframe at 2392–2408 on the coverage disclaimer and the SOM/CC/CI/FI-CA rows; overlays use exact folder wording. The fade at the list edge shows that the full 8-folder list continues (all 8 are visible in the first beat). |
| S07 "Keyword evidence, not verified knowledge" / coverage disclaimer | ~14 px | ~21–22 px | Same reframe |
| S08 "Share to Knowledge Hub" button | ~19 px | ~34 px | Modal crop tightened to title and org-share card, drawn at 1380 px wide; label overlay in ink on orange |
| S08 "Share with your organisation" / modal title | ~24 / ~34 px | ~35 / ~52 px | Same |
| S08 hub Q-01 card title | ~15 px | ~30 px | Hub crop focused on the share note, card 1 and the Q-01 card; title overlay |

Small navigation and meta labels inside screenshots were intentionally left at native size. No features, statistics, answer text or ingestion outcomes were added, and the UI-10 status table stays out of frame.

Files edited: `Scene03Question.tsx`, `Scene04Intelligence.tsx`, `Scene05Modes.tsx`, `Scene07Architecture.tsx`, `Scene08KnowledgeHub.tsx`, and the two canonical JSON files (copy only). All 13 conceptual assets, the original images, the corrected production images and the manifest are unchanged.

## 2. Outputs

| Item | Path |
|---|---|
| Main preview | `12_Exports/_INTERNAL_PREVIEW/Phase14E_FinalVisual/_INTERNAL_PREVIEW_RevClyra_MainFilm_FinalVisual_v1.mp4` (22,642,941 B, sha256 `369b0004…45a5`) |
| Silent exhibition preview | `12_Exports/_INTERNAL_PREVIEW/Phase14E_FinalVisual/_INTERNAL_PREVIEW_RevClyra_SilentExhibition_FinalVisual_v1.mp4` (23,009,227 B, sha256 `6f0bbc7a…d8cf2`) |
| Before / after (9 pairs) | `…/Phase14E_FinalVisual/Before_After/_INTERNAL_PREVIEW_P14E_BA_Messaging_Readability_v1.png` |
| Scene joins | `…/QA_Sheets/_INTERNAL_PREVIEW_P14E_Scene_Joins_Sheet.png` |
| Silent captions | `…/QA_Sheets/_INTERNAL_PREVIEW_P14E_Silent_Caption_Sheet.png` |
| Final brand hold | `…/QA_Sheets/_INTERNAL_PREVIEW_P14E_Final_Brand_Hold_Sheet.png` |
| Logs | `…/Phase14E_FinalVisual/Logs/` |

Rendering followed the bounded workflow: representative stills and boundary frames were rendered and reviewed per track (DESIGN_PREVIEW, INTERNAL_PREVIEW smoke and silent) before the two full masters.

## 3. Technical verification

| Check | Result |
|---|---|
| `npm run verify` (stage, manifest/SHA-256 validation, timeline validation, `tsc --noEmit`, compositions) | **PASS**: 49 PASS, 0 FAIL, 15 compositions (`Logs/verify14e.log`) |
| Render-mode tests | **PASS**: FINAL_RELEASE fails loudly at staging, validation and bundle evaluation (`Logs/render_modes14e.log`) |
| ffprobe, both masters | **120.000 s, 1920×1080, 30/1 fps, 3,600 frames, H.264, video stream only (no audio)** (`Logs/ffprobe14e.log`) |
| Scene joins (decoded, mean abs diff at cut) | T-01 0.28, T-02 0.05, T-03 0.04, T-04 0.19, T-05 0.17, T-06 0.25, T-07 0.59, T-08 0.10, T-09 0.00. All continuous. |
| Final 150-frame hold | Max abs diff vs f3450 = **2/255** (decoded); static |
| S08 share-dialog static read (f2534–2586) | Source renders are **identical (max diff 0)**. The decoded H.264 shows 2 frames with up to 42 px at ≤ 41/255 on new large text edges; this is compression only. |
| S04 reading hold (f1100–1200) | Max 8/255 decoded; source byte-static per the track check |
| S09 caption hand-off | Unchanged code; caption readable at f2965 |
| Silent captions (805, 1290, 1600, 2420, 2700, 2965) | Readable; S04 shows the new wording |
| Previous exports | **All 30 earlier MP4s unchanged** (`sha256sum -c` against `Logs/prior_exports_sha256_before14E.txt`) |
| Scenes not targeted | Sampled mean difference vs 14D: S01 0.01, S02 0.02, S06 0.00, S09 0.02, S10 0.00 (unchanged) |
| Application repositories | Not accessed for writing |

**Limitations:**
- All results come from rendered stills and decoded frames. **No real-time playback was viewed.**
- Exhibition readability is estimated from pixel sizes on a 1080p frame. Real viewing distance, screen size and brightness were **not** tested.
- The pacing of the new S07 two-beat reframe (a ~28-frame focused folder read) needs playback review.

## 4. Open notes

1. **RC-14E-05:** "Model-Only (Unverified)" appears twice on the Sprint side (requested label plus mandatory badge). The owner may drop the label text; the badge must stay.
2. The modal title "Verified Evidence Sources" is the real frontend title. It sits next to the synthetic-sources label and the non-guarantee line.
3. Secondary upload-card text and the Super Admin / synthetic labels (18–22 px) are below the 32 px target. Layout constraints prevent enlarging them further.

## 5. Remaining asset dependencies

- **Official logo:** `AST-MIS-LOGO-01` is missing (`-03` optional).
- **Runtime evidence:** 0 of 6 live captures (`AST-MIS-UI-CHAT/SCHOLAR/MODES/ADMIN/HUB`). Q-01 runtime confirmation, A-01, CITE-01/02, ADMIN-01, SHARE-01 and HUB-01 are unverified.
- **Audio:** cleared narration, music and SFX stems are missing (DEC-13).
- **Rights:** clearances for SAP marks, fonts, AI-generated media disclosure and the corpus are outstanding. Gates B and C are blocked; FINAL_RELEASE fails closed.

## 6. Phase 15 readiness

The picture is ready for audio integration:
- timing, narration script and all 32 audio cues are unchanged;
- both masters have no audio stream;
- holds and the final 150-frame static hold are intact.

Phase 15 still needs the cleared audio stems and the owner's written authorization after playback review. **Phase 15 has not been started.**
