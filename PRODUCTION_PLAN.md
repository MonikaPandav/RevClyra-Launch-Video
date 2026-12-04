# RevClyra Cinematic Product Launch Film — Production Plan

**Public Product:** RevClyra — *Revenue intelligence, made clear.*  
**Provisional Specs:** 120s (3,600 frames) | 1920×1080 | 30 fps | 16:9 | Remotion | Audio + Silent Exhibition Versions

---

## Lifecycle Overview

| Stage | Owner | Phases | Gate Requirement |
|---|---|---|---|
| **0. Discovery (Archived)** | Prior Audit | Phase 0: Source & Brand Audit | Completed & archived in `01_Product_Research/Phase_0_Archive/` |
| **1. Antigravity Pre-Production** | Antigravity | Phases 1–6 | Sequential user approval at every phase gate; ends with approved Claude Code Handover |
| **2. Claude Code Implementation & Editing** | Claude Code | Phase 7 | Only starts after Phase 6 Handover approval |
| **3. Cinematic Review** | Antigravity / Owner | Phase 8 | Visual, motion, timing, legibility, and claim-accuracy sign-off |
| **4. Audio & Final Delivery** | Claude Code / Audio / Owner | Phase 9 | Master audio mix, synced captions, and silent exhibition export |
| **5. Release Approval** | Product / Brand / Legal | Phase 10 | Full `REVCLYRA_RELEASE_CHECKLIST.md` sign-off |

---

## Detailed Phase Breakdown

### Stage 0 — Phase 0: Source & Brand Discovery (Completed / Archived)
- **Deliverables (Archived):** Six `BRIM_*.md` audit files in `01_Product_Research/Phase_0_Archive/`.
- **Key Output:** Source-level capability map, historical `Clyptus.AI` / `#FF6600` brand evidence, 43-screenshot historical inventory note, claim risks, and unexplained concurrent Git-state warning.

### Stage 1 — Antigravity Pre-Production

#### Phase 1: Independent Workspace, Audit Consolidation & Product Positioning *(CURRENT)*
- **Dependencies:** Phase 0 audit reports; supplied RevClyra brand reference image.
- **Deliverables:**
  - Workspace folder hierarchy (`01_` through `13_`)
  - `PROJECT_BRIEF.md`, `AGENTS.md`, `PRODUCTION_PLAN.md`, `PRODUCTION_STATUS.md`
  - `01_Product_Research/REVCLYRA_PRODUCT_POSITIONING.md`
  - `01_Product_Research/REVCLYRA_PRODUCT_CLAIMS_REGISTER.md`
  - `01_Product_Research/Phase_0_Archive/` (unmodified copies of 6 Phase 0 docs)
  - `02_Brand_Identity/REVCLYRA_BRAND_FOUNDATION.md`
  - `08_Assets/REVCLYRA_ASSET_REGISTER.md`
  - `13_Quality_Assurance/REVCLYRA_RELEASE_CHECKLIST.md`
- **Approval Checkpoint 1:** Product owner approves public positioning, target audience recommendation, allowed claims register, brand-token status, and supplies missing Phase 2 inputs (NIVO AI reference, vector logo, demo environment plan).

#### Phase 2: Reference Film Analysis & Creative Direction
- **Dependencies:** Checkpoint 1 approval; supplied *Introducing NIVO AI with Innovid Agents* reference video; confirmed brand palette/typography direction.
- **Deliverables (`03_Reference_Analysis/` & `04_Creative_Direction/`):**
  - Shot-by-shot pacing, structure, typography, and motion grammar breakdown of *Introducing NIVO AI with Innovid Agents*.
  - Creative direction brief: narrative tone, light/dark surface system, approved RevClyra brand tokens, transition language, and dual-version (audio vs. silent exhibition) visual strategy.
- **Approval Checkpoint 2:** Owner approves creative direction, visual system, and confirmed duration/aspect targets.

#### Phase 3: Narrative Architecture & Script Development
- **Dependencies:** Checkpoint 2 approval; approved claims boundaries from `REVCLYRA_PRODUCT_CLAIMS_REGISTER.md`.
- **Deliverables (`05_Scripts/`):**
  - Beat sheet and timecoded narrative outline (for both narrated cut and silent exhibition caption track).
  - Draft and final voiceover script + on-screen kinetic text copy, cross-checked line-by-line against `REVCLYRA_PRODUCT_CLAIMS_REGISTER.md`.
- **Approval Checkpoint 3:** Product owner & brand/legal sign off on final locked script and copy accuracy.

#### Phase 4: Storyboard & Animation Specifications
- **Dependencies:** Checkpoint 3 script lock; confirmed technical specs (1920×1080, 30 fps, frame budget).
- **Deliverables (`06_Storyboard/` & `07_Animation_Specifications/`):**
  - Frame-accurate scene-by-scene storyboard (frame ranges, visual layouts, UI states, camera/zoom, typography hierarchy, silent-exhibition overlays).
  - Deterministic Remotion animation specification (component tree, spring/easing curves, safe areas, typography scale, color tokens, asset slots).
- **Approval Checkpoint 4:** Owner approves complete storyboard and motion specification.

#### Phase 5: Asset Acquisition, Cleared Demo Captures & Audio Prep
- **Dependencies:** Checkpoint 4 approval; isolated demo deployment with synthetic SAP BRIM corpus; cleared vector/transparent RevClyra logos & font licenses.
- **Deliverables (`08_Assets/` & `09_Audio/`):**
  - Official vector/transparent RevClyra logos (light & dark lockups).
  - Runtime-verified, privacy-scrubbed product screen captures / UI recordings from the approved demo build.
  - Licensed font files + notices, voiceover stems/timing guide, licensed music bed, and SFX palette.
  - Updated `REVCLYRA_ASSET_REGISTER.md` showing 100% cleared production media.
- **Approval Checkpoint 5:** Asset & privacy audit pass; zero unapproved screenshots, PII, or unlicensed media.

#### Phase 6: Claude Code Handover Package
- **Dependencies:** Checkpoints 1–5 approved; all assets staged and verified.
- **Deliverables (`10_Claude_Handover/`):**
  - Self-contained implementation specification for Claude Code: scene manifests, frame timings, exact brand tokens, asset map, caption/audio sync cues, dual-render targets (Audio Master + Silent Exhibition), and QA acceptance criteria.
- **Approval Checkpoint 6 (Handover Gate):** Explicit user authorization to hand off to **Claude Code** for Remotion implementation.

---

### Stage 2 — Phase 7: Claude Code Implementation & Editing
- **Owner:** Claude Code (strictly **post-handover**)
- **Dependencies:** Checkpoint 6 Handover approval.
- **Deliverables (`11_Remotion/` & `12_Exports/` draft renders):**
  - Remotion project initialization and dependency installation inside `11_Remotion/`.
  - Modular scene compositions, typography/brand token implementation, data-driven UI motion, audio/caption tracks, and silent-exhibition composition variant.
  - Work-in-progress preview renders for review.
- **Approval Checkpoint 7:** Technical build verification (zero missing assets, exact frame count, deterministic 30 fps playback, clean audio/silent builds).

---

### Stage 3 — Phase 8: Cinematic Review
- **Owner:** Antigravity / Commissioning Owner
- **Dependencies:** Checkpoint 7 preview renders.
- **Deliverables (`13_Quality_Assurance/`):**
  - Frame-by-frame cinematic critique: pacing vs. NIVO AI benchmark, UI readability at 1080p, contrast/accessibility, silent-cut comprehension without audio, and strict claim-accuracy audit.
  - Revision log and locked edit sign-off.
- **Approval Checkpoint 8:** Picture lock for both main audio film and silent exhibition cut.

---

### Stage 4 — Phase 9: Audio Mastering & Final Delivery Renders
- **Owner:** Claude Code / Audio Finishing
- **Dependencies:** Checkpoint 8 picture lock.
- **Deliverables (`09_Audio/` & `12_Exports/`):**
  - Mastered audio mix (loudness-normalized VO, music, SFX; zero clipping).
  - Final main launch film export (`1920×1080`, 30 fps, H.264/ProRes as approved) + captions/SRT if required.
  - Final silent exhibition export (`1920×1080`, 30 fps, no audio track / muted track as specified, self-contained on-screen titles).
- **Approval Checkpoint 9:** Technical QC pass on playback across target exhibition/web environments.

---

### Stage 5 — Phase 10: Release Approval
- **Owner:** Product Owner, Brand Owner, Legal / Release Owner
- **Dependencies:** Checkpoint 9 final masters; completed evidence across `01_`, `02_`, `08_`, `13_`.
- **Deliverables (`13_Quality_Assurance/`):**
  - Completed and signed `REVCLYRA_RELEASE_CHECKLIST.md`.
- **Approval Checkpoint 10 (Final Release Gate):** Written authorization to publish RevClyra launch film and exhibition cut.
