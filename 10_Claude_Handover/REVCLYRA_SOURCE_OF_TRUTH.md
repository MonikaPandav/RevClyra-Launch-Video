# RevClyra Launch Film — Authoritative Source-of-Truth Hierarchy

**Precedence Rule:** When pre-production documents overlap or evolve across sequential phases, Claude Code and human reviewers **must** resolve priority using the hierarchy below. Never merge two versions silently or promote a `PROPOSED` spec into `APPROVED` without written owner sign-off.

---

## 1. Governing Priority Order (Highest to Lowest)

1. **`AGENTS.md` (Root Governance)** — Permanent repository safety, claim-evidence, privacy, licensing, and handover boundary rules override every creative document.
2. **Confirmed Owner Decisions (`PRODUCTION_STATUS.md §3`)** — Confirmed public name (`RevClyra`), tagline (`Revenue intelligence, made clear.`), `SAP BRIM` domain accuracy, NIVO reference role, Antigravity vs. Claude Code split, and **(2026-11-25) the Signature Multicolor film color override**: `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` + `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`. For **every film color value** these two files override all lower-ranked documents, including `REVCLYRA_DESIGN_TOKENS.json` color sections and any HEX values or teal/pearl/mint/orange descriptions in prose specs.
3. **Claims & Safety Constraints (`01_Product_Research/REVCLYRA_PRODUCT_CLAIMS_REGISTER.md`, `08_Assets/REVCLYRA_PRODUCT_DEMO_EVIDENCE.md`)** — Mandatory qualification rules (`Model-Only Unverified`, `Preliminary Keyword Topic Evidence`, `Separate Team Action`) override stylistic brevity.
4. **Latest Machine-Readable & Detail Blueprints (Proposed — Pending Approval):**
   - **Master Timeline & Scenes/Shots:** `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json` (plus `REVCLYRA_SHOT_LIST.md`)
   - **Scene & Object Animation:** `07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json` & `07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S01..S10.md`
   - **Design Tokens:** `02_Brand_Identity/REVCLYRA_DESIGN_TOKENS.json`
   - **Asset Status & Checksums:** `08_Assets/REVCLYRA_ASSET_MANIFEST.json` & `08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md`
   - **Audio Timing & Cues:** `09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json` & `07_Animation_Specifications/REVCLYRA_AUDIO_CUE_MAP_PROPOSED.json`
   - **Production Lock Index:** `10_Claude_Handover/REVCLYRA_PRODUCTION_LOCK.json`
5. **Earlier Prose Specifications (`03_`..`06_`) & Phase 0 Archive (`01_Product_Research/Phase_0_Archive/`):** Authoritative context where consistent; treated as historical background wherever later JSON/validation docs refine timing or layout details.

---

## 2. Domain-by-Domain Source-of-Truth Map

| Domain | Authoritative Document (Relative Path) | Historical / Superseded Reference Only |
|---|---|---|
| **Product Positioning & Audience** | `01_Product_Research/REVCLYRA_PRODUCT_POSITIONING.md` | `01_Product_Research/Phase_0_Archive/BRIM_PRODUCT_SOURCE_AUDIT.md` |
| **Product Claims & Restrictions** | `01_Product_Research/REVCLYRA_PRODUCT_CLAIMS_REGISTER.md` + `05_Scripts/REVCLYRA_SCRIPT_CLAIMS_VALIDATION.md` | `01_Product_Research/Phase_0_Archive/BRIM_ASSET_INVENTORY.md` |
| **Public Brand & Visual Identity** | `02_Brand_Identity/REVCLYRA_MASTER_BRAND_GUIDELINES.md` (with `AST-BRD-001` unmodified PNG ref) | `01_Product_Research/Phase_0_Archive/BRIM_BRAND_IDENTITY_AUDIT.md` (`Clyptus.AI` historical) |
| **Color Tokens (Film)** | **`02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`** & **`02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md`** (Owner-confirmed 2026-11-25) | `REVCLYRA_DESIGN_TOKENS.json` `colors`/`gradients`/`shadows`/`cinematicEnvironments` (superseded; file preserved, its typography/spacing/radii/motion sections stay active), `REVCLYRA_COLOR_SYSTEM.md`, Phase 1 `REVCLYRA_BRAND_FOUNDATION.md` sampled notes, Style Board 01/02 teal-pearl treatments |
| **Official Logo Colors** | Official logo artwork as supplied (`AST-BRD-001`, future `AST-MIS-LOGO-01..03`) — **never recolored** | — |
| **Typography & Scoped Font Assets** | `02_Brand_Identity/REVCLYRA_TYPOGRAPHY_SYSTEM.md` & `08_Assets/REVCLYRA_FONT_ASSET_VALIDATION.md` | Early provisional font notes prior to SIL OFL 1.1 staging |
| **Creative Concept & Direction** | `04_Creative_Direction/REVCLYRA_CREATIVE_DIRECTION.md` & `REVCLYRA_CREATIVE_GUARDRAILS.md` | `03_Reference_Analysis/` NIVO analysis (inspiration benchmark only) |
| **Narration Script** | `06_Storyboard/REVCLYRA_SCRIPT_REFINEMENT_V2_PROPOSED.md` (`153` words) + `09_Audio/REVCLYRA_NARRATOR_RECORDING_GUIDE.md` (`V2-VO-08a/08b` split) | `05_Scripts/REVCLYRA_VOICEOVER_SCRIPT.md` (`185`-word Phase 5 script — historical baseline; caused Act I overflow) & `105 s` compact script option |
| **On-Screen & Silent Copy** | `05_Scripts/REVCLYRA_ONSCREEN_COPY.md`, `06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md`, & `09_Audio/REVCLYRA_SILENT_EXHIBITION_VALIDATION.md` | `05_Scripts/REVCLYRA_SILENT_EXHIBITION_SCRIPT.md` (early pre-storyboard copy) |
| **Master Timeline (`3,600 f`)** | `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json` & `06_Storyboard/REVCLYRA_TIMELINE_VALIDATION.md` | Provisional 5-phase timing estimates inside `04_Creative_Direction/REVCLYRA_NARRATIVE_ARCHITECTURE.md` |
| **Shot Allocation (`32` shots)** | `06_Storyboard/REVCLYRA_SHOT_LIST.md` & `06_Storyboard/REVCLYRA_MASTER_STORYBOARD.md` | Earlier beat ranges before `S01`–`S10` shot split |
| **Scene & Object Animation (`55` IDs)** | `07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json` & `07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S01..S10.md` | High-level motion notes in `02_Brand_Identity/REVCLYRA_MOTION_IDENTITY.md` |
| **Transitions (`T-01`..`T-09`)** | `07_Animation_Specifications/REVCLYRA_TRANSITION_MOTION_SPEC.md` | `06_Storyboard/REVCLYRA_TRANSITION_BLUEPRINT.md` (pre-motion refinement) |
| **Asset Metadata & Status** | `08_Assets/REVCLYRA_ASSET_MANIFEST.json` & `08_Assets/REVCLYRA_ASSET_QA_REPORT.md` | `08_Assets/REVCLYRA_ASSET_REGISTER.md` (Phase 1 pre-staging baseline) |
| **Product Demo Evidence** | `08_Assets/REVCLYRA_PRODUCT_DEMO_EVIDENCE.md` & `08_Assets/REVCLYRA_PRODUCT_CAPTURE_PLAN.md` | Historical 43 screenshots in `BRIM_ASSET_INVENTORY.md` (**REJECTED `AST-REJ-002`**) |
| **Audio Timing & Mixing** | `09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json` & `09_Audio/REVCLYRA_AUDIO_MIXING_SPEC.md` | `07_Animation_Specifications/REVCLYRA_AUDIO_CUE_MAP_PROPOSED.json` (cue anchors preserved inside Phase 9 JSON) |
| **Release Gate Checklist** | `13_Quality_Assurance/REVCLYRA_RELEASE_CHECKLIST.md` & `10_Claude_Handover/REVCLYRA_QUALITY_ACCEPTANCE.md` | `01_Product_Research/Phase_0_Archive/BRIM_RELEASE_READINESS_CHECKLIST.md` |

---

## 3. Documented Cross-Phase Spec Conflicts & Reconciliations

1. **Legacy Plan Phase Numbering vs. Actual Production Sequence:** `PRODUCTION_PLAN.md` originally grouped pre-production into Phases `1–6`; sequential execution split work cleanly into Phases `0–10` (Antigravity) followed by Phases `11–16` (`Claude Code`). **`10_Claude_Handover/REVCLYRA_IMPLEMENTATION_SEQUENCE.md` governs Phase `11–16`.**
2. **Phase 5 (`185` words) vs. Phase 6 `V2` (`153` words) & Phase 9 `08a/08b` Split:** Phase 5 `185`-word narration overflowed Act I and compressed reading holds; **`V2` (`153` words)** with Phase 9's **`V2-VO-08a` (`f995–1078`) / `V2-VO-08b` (`f1215–1332`)** hold split resolves timing cleanly inside `3,600` frames while remaining **Proposed** pending owner approval.
3. **Dark Finale (`#092426` / `#073B3A`) vs. Light Warm Pearl End Card (`S10`):** ~~Open (`DEC-10`).~~ **RESOLVED 2026-11-25 by the Signature Multicolor override:** S10 uses the bright off-white environment (`env.offWhiteClarity`) with the unchanged official logo. The `f3450–3599` static hold is preserved.
6. **Teal-Dominant Palette vs. Signature Multicolor (2026-11-25):** Phases 3–8 prose specs, the Style Boards, the Concept Boards and the storyboard panels show the superseded teal/pearl palette. Their **motion, timing, layout and copy remain authoritative; their colors do not**. Resolve every color through the override tokens and the `env.*` references in the blueprint. Pre-override copies of the modified JSON specs are kept in `06_Storyboard/Superseded_Pre_Multicolor/` and `07_Animation_Specifications/Superseded_Pre_Multicolor/`.
4. **Application Repo Paths on Disk:** Phase 0 docs reference `D:\New folder\SAP_BRIM_Ai`; on-disk checkouts reside under `D:\Clyptus\...`. Neither path is copied or accessed by Remotion builds—all launch film paths stay relative to this workspace.
5. **Dual Check of Silent Mode:** Never implement Silent Exhibition via `volume={0}` gain on an audio track (`0 dB` gain is **full nominal volume**, and even muted tracks risk codec click/auto-audio issues). Use explicit audio-track omission (`includeAudio: false`).
