# RevClyra — Final Production Asset Readiness, Architecture Validation & Phase 14F.2 Handover Guide

**Document ID:** `REVCLYRA-QA-14F-READINESS`  
**Date:** 2026-11-28  
**Current Production Status:** `DESIGN_PREVIEW` Complete (`Phase 14E`) · **`FINAL_RELEASE` Blocked (`Gates B & C Remain Closed`)**  
**Cross-References:**  
- [REVCLYRA_PHASE_14F_PLACEHOLDER_INVENTORY.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/13_Quality_Assurance/REVCLYRA_PHASE_14F_PLACEHOLDER_INVENTORY.md)  
- [REVCLYRA_RUNTIME_CAPTURE_EXECUTION_PLAN.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/13_Quality_Assurance/REVCLYRA_RUNTIME_CAPTURE_EXECUTION_PLAN.md)

---

## 1. Official Logo & Brand Asset Audit (`02_Brand_Identity/` & `08_Assets/Brand/`)

| Location Checked | Observed Contents (`2026-11-28`) | Production Suitability |
|---|---|---|
| `02_Brand_Identity/` & `Style_Boards/` | `REVCLYRA_MASTER_BRAND_GUIDELINES.md`, `REVCLYRA_COLOR_SYSTEM.md`, `REVCLYRA_TYPOGRAPHY_SYSTEM.md`, JSON token files (`REVCLYRA_MINIMAL_PEACH_FILM_TOKENS.json`), `3` Style Board PNGs | Governance & design specs only (`0` standalone logo assets). |
| `08_Assets/Brand/Brand_References/` | **`RevClyra Brand Identity_ Flat and 3D.png`** (`AST-BRD-001`, `1774 × 887 px`, `2,287,925 B`, SHA-256 `c5c6ca7a...`) | **REFERENCE ONLY (`NEVER_RENDER`):** Opaque flat+3D composite sheet; blocked from film rendering by manifest & validator. |
| `08_Assets/Brand/Vector/` | **EMPTY (`0` files)** | Pending brand owner delivery. |
| `08_Assets/Brand/Transparent/` | **EMPTY (`0` files)** | Pending brand owner delivery. |
| `08_Assets/Brand/Original/` | **EMPTY (`0` files)** | Pending brand owner delivery. |

### Exact Remaining Official Logo Requirements
1. **`AST-MIS-LOGO-01` *(Mandatory for `FINAL_RELEASE`)*:** Official **RevClyra Light-Background Full Horizontal Lockup** supplied by the brand owner as clean vector **`.svg`** (preferred; `.ai`/`.eps` source retained in `Original/`) **and/or** high-resolution transparent **`.png`** (`>= 2000 px` wide), matching exact official colors/geometry with `>= 1x` cap-height clear space + written commercial broadcast/distribution ownership confirmation (`RC-P0-01`, `RC-P0-07`). Satisfies **both `S02-SH01` and `S10-SH02..03`**.
2. **`AST-MIS-LOGO-03` *(Optional)*:** Isolated `RC` monogram and isolated `"RevClyra"` vector/transparent PNG wordmark — needed **only** if separate symbol-then-wordmark animation is preferred over a unified `AST-MIS-LOGO-01` entrance (`LogoSlot.tsx:32-36`).
3. **`AST-MIS-LOGO-02` *(Obsolete)*:** Removed from active blockers under `DEC-10` (both `S02` and `S10` use light backgrounds).

---

## 2. Production Asset Mapping & Fate of the 13 Conceptual UI Mockups

Per [renderConfig.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/data/renderConfig.ts) and [UiScreen.tsx](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/components/UiScreen.tsx), **`FINAL_RELEASE` strictly prohibits every `AST-CONCEPT-UI-*` asset** (`stage-assets.mjs`, `validation.ts`, and `<UiScreen>` fail closed). Conceptual images remain strictly in `08_Assets/Conceptual_UI/` as archival `DESIGN_PREVIEW` references.

| Target Genuine Asset ID | Authentic Capture / Brand File Required | Scene(s) & Shot(s) | Phase 14E Conceptual Asset It Replaces | Release Rule & Conceptual Reference Fate |
|---|---|---|---|---|
| **`AST-MIS-LOGO-01`** *(optional `-03`)* | Official RevClyra Light Lockup (`SVG` / transparent `PNG >= 2000 px`) | `S02-SH01`, `S10-SH02`, `S10-SH03` | `Manrope` temporary display text inside `<LogoSlot>` | Replaces temporary text cleanly; `AST-BRD-001` stays `NEVER_RENDER`. |
| **`AST-MIS-UI-CHAT`** | Live `UI-01` (`/app` clean welcome), `UI-01B` (`High` hover tooltip), `UI-02` (`Q-01` typed & submitted clip/stills) | `S02-SH02..03`, `S03-SH01..03` | `AST-CONCEPT-UI-01` (`S02`, `S03`, `S04` fadeout) + emulated `<ConceptualComposer>` UI-02 state | `UI-01` architectural composition kept as framing guide only; **must be replaced** by verified capture in `FINAL_RELEASE`. *(Unused `UI-07` stays archived non-film reference.)* |
| **`AST-MIS-UI-SCHOLAR`** | Live `UI-03` (`A-01` stream + settled reading hold), `UI-04` (Super Admin `CitationModal` + `GroundingScoreBadge` with genuine `CITE-01/02`) + approved `demoEvidence.ts` entries | `S04-SH01..04`, `S07-SH03`, `S08-SH01`, `S09-SH01..02` | `AST-CONCEPT-UI-03` (`S04`, `S08`) & `AST-CONCEPT-UI-04` (`S04`) + empty `A-01` / `CITE-01/02` slots | **Must be replaced** in `FINAL_RELEASE`. Live `A-01` must fit `HOLD-01` (`f1090–1209`, `4.0 s`); `CITE-01/02` populate `S04`, `S07-SH03`, and `S09` Evidence card cleanly. |
| **`AST-MIS-UI-MODES`** | Live `UI-05` (`High` off — `RAG Pipeline`) & `UI-06` (`High` on — `Direct LLM`) + verified `High` toggle capture | `S05-SH01`, `S05-SH02` | `AST-CONCEPT-UI-05` & `AST-CONCEPT-UI-06` | **Must be replaced** in `FINAL_RELEASE`; keep permanent `Model-Only (Unverified)` badge (`DEC-15`). |
| **`AST-MIS-UI-ADMIN`** | Live `UI-10` (`/admin/documents` upload + SSE progress clip/stills) & `UI-09` (`/admin/brim` 8 folders with cleared synthetic docs) | `S07-SH04` | `AST-CONCEPT-UI-10` & `AST-CONCEPT-UI-09` *(note `UI-08` already excluded from cut)* | **Must be replaced** in `FINAL_RELEASE`; retain `Preliminary Keyword Topic Evidence` badge & authentic `"Keyword evidence, not verified knowledge"` text. |
| **`AST-MIS-UI-HUB`** | Live `UI-11` (Member 1 `SharePromptModal` -> `"Share to Knowledge Hub"`), `UI-12` (Member 1/2 `KnowledgeHubView`), `UI-13` (Member 2 `KnowledgeAnswerDrawer` with Like & Comment) | `S08-SH01`, `S08-SH02`, `S08-SH03` | `AST-CONCEPT-UI-03` (`S08` card crop), `AST-CONCEPT-UI-11`, `AST-CONCEPT-UI-12`, abstract `S08-SH03` members | **Must be replaced** in `FINAL_RELEASE`. Capturing `UI-13` promotes `S08-SH03` from abstract `"two-user flow not runtime-verified"` to verified `Separate Team Action` collaboration! |

*(Design-Reference Summary: Out of `UI-01..UI-13`, `0` raster `AST-CONCEPT-UI-*` PNGs are permitted in `FINAL_RELEASE`; `UI-07` & `UI-08` remain non-film archival design specs, `UI-01..06` and `UI-09..13` serve as visual crop/framing blueprints only while acquiring live runtime captures. Notice `S01`, `S06`, `S07-SH01..02`, `S09`, and `S10-SH01` use pure vector/kinetic graphics requiring no UI screenshot captures.)*

---

## 3. Architecture Validation (`BRIM_Deployment-` @ `6a6c48b` vs Film Depiction)

Read-only verification against `backend/app/services/` (`rag_service.py`, `retrieval_service.py`, `grounding_service.py`, `knowledge_classification_service.py`, `rag_stages/`) and `frontend/src/` confirms the film closely reflects implemented architecture, with **4 targeted refinements** recommended:

| Area | Implemented System Behavior (`BRIM_Deployment-`) | Film Depiction Check (`Phase 14E`) | Architectural Verdict & Wording Recommendation |
|---|---|---|---|
| **Dual Modes (`S03`, `S05`)** | `ChatMode = 'sprint' | 'scholar'` (default `scholar`). `ModeToggle.tsx` displays single **`High`** toggle + Zap icon; `welcomeContent.ts` names `scholar` = **`RAG Pipeline`** and `sprint` = **`Direct LLM`**. `Direct LLM` skips document retrieval and grounding. | **ACCURATE:** Matches `High` off / `High` on (`RC-14D-03`), `RAG Pipeline` / `Direct LLM` copy, and mandatory `Model-Only (Unverified)` safeguard. | Only clean up duplicate Sprint text (`RC-14E-05`, **Type D**). |
| **RAG Pipeline Order (`S07-SH01..03`)** | `rag_service.py` executes: Ingestion (`A`, offline) -> Query Routing/Understanding (`B`) -> Hybrid Retrieval (`C`: pgvector dense + BM25 lexical + exact SAP-ID + RRF + `rerank_kb`) -> Evidence Quality & optional 1-round Corrective Retrieval / Web (`D/E`) -> Bounded LLM Generation (`F`) -> Claim-Level Verification via `grounding_service.verify_answer` (`G`, repair once in strict mode; note `THIN_EVIDENCE_POLICY_ENABLED` defaults to `false`). | `S07` depicts `01 Indexed documents` -> `02 Hybrid retrieval` -> `03 Generation & grounding` (`"Answer generation"` then `"Answer-grounding check"`) -> `04 Supporting citations`, plus `SUB2`: `"Order as implemented: retrieve context · generate answer · check grounding"`. | **ACCURATE ORDER, DEV-LIKE SUBTITLE:** Pipeline sequence matches implemented seams cleanly (`no` invented automated loops or `100%` truth claims). Refine `SUB2` cleanly in `FINAL_RELEASE` from audit-style `"Order as implemented: ..."` -> **`"Pipeline sequence: retrieve context · generate answer · check grounding"`**. Also refine `CONCEPT_NOTE` (`PLH-S07-01`) to **`"Illustrative system architecture · not a live query trace"`**. |
| **Citations Role Scope (`S04-SH03..04`, `S07-SH03`, `S08-SH01`)** | `ChatMessage.tsx:585` gates `Sources (N)`, `<CitationModal />` (`"Verified Evidence Sources"`), and `GroundingScoreBadge` strictly to `user?.is_admin === true`. Backend strips `citations`, `grounding_score`, and `diagnostics` from non-admin responses (`AdminSystemPage.tsx:108-112`). `KnowledgeAnswerDrawer` (`UI-13`) shows no citations. | `S04-SH03..04` accurately flags `"Super Admin view · citations are admin-only"`. **Minor mismatches:** (1) `S07-SH03` says `"shown where available"` without noting admin scope; (2) `S08-SH01` `UI-03` crop shows `"SAP Knowledge Base"` admin pill (`Phase 14D §9 #4`). | **RECONCILE CLEANLY:** Update `S07-SH03` Plane `04` caption to **`"admin citations shown where available"`** (and populate `CITE-01/02` cards cleanly once captured), and capture `S08-SH01` using **non-admin Org Member 1** so no admin-only badge leaks into Practitioner sharing frames! |
| **BRIM Folders Independence (`S07-SH04`)** | `knowledge_classification_service.py:12` explicitly documents: *"Nothing here is read by retrieval or answer generation."* 8 folders (`SOM`, `CC`, `CI`, `FI-CA`, `CM`, `RAR`, `Cross-Module`, `Unclassified`) compute **keyword-based** `Preliminary Topic Coverage` separately from RAG. | `S07-SH04` shows `UI-10` upload + `UI-09` 8 folders, explicitly separating `"Preliminary Keyword Topic Evidence"` and showing `"Keyword evidence, not verified knowledge"`. | **ACCURATE:** Preserves exact implemented separation (`C-08`). Never imply BRIM folders are runtime retrieval indexes or verified coverage completeness. |
| **Knowledge Hub Sharing (`S08`)** | `ChatMessage.tsx` (`Org`) & `SharePromptModal.tsx` (`"Share to Knowledge Hub"`) perform deliberate 1-click user sharing with **no** pre-share category selector; topic editing happens post-share inside `KnowledgeAnswerDrawer.tsx`. | `S08` accurately shows deliberate `Share` click -> `Share response` modal (no category dropdown) -> Hub dock + `Separate Team Action` (`Phase 14D RC-14D-04`). | **ACCURATE:** Matches codebase cleanly; resolves once `UI-11/12/13` live captures replace mockups & abstract `SH03` nodes. |

---

## 4. Exact Action Checklist Required From the Owner Before Phase 14F.2

1. **Brand Owner — Official Vector/Transparent Logo (`AST-MIS-LOGO-01`, `RC-P0-01`):**
   - Supply clean `.svg` (preferred) and/or transparent `.png` (`>= 2000 px` wide) of the **official RevClyra light-background full horizontal lockup** into `08_Assets/Brand/Vector/` and `08_Assets/Brand/Transparent/`, plus confirm written commercial distribution rights (`AST-MIS-LOGO-03` optional).
2. **Product Owner — Authorize Isolated Synthetic Demo Tenant & Branding Rule:**
   - Provision/confirm isolated demo instance of `D:\Clyptus\BRIM_Deployment-` (`6a6c48b` or dedicated RevClyra-rebranded branch) using cleared external LLM keys (`HUMAN_ACTIONS.md §4`), synthetic org **`Acme Demo Corp`**, synthetic accounts (`Account A Member 1`, `Account B Member 2`, `Account C Super Admin`), and **cleared synthetic SAP BRIM corpus** (zero un-cleared `BR234`/`BR245`/Press Book PDFs).
   - State in writing whether live captures come from a RevClyra-branded demo build or whether legacy `Clyptus.AI` headers/avatars may be cropped cleanly.
3. **Execute Workflows 1–6 (`REVCLYRA_RUNTIME_CAPTURE_EXECUTION_PLAN.md`):**
   - Stage raw PNGs/MP4s in `08_Assets/Product_Captures/Raw/` and scrubbed/approved assets in `08_Assets/Product_Captures/Approved/`.
   - Have an SAP BRIM technical reviewer sign off on `Q-01`, captured `A-01` excerpt (`<= 35–50` words readable in `4.0 s`), and `CITE-01`/`CITE-02` in `08_Assets/REVCLYRA_PRODUCT_DEMO_EVIDENCE.md`.
4. **Legal / Rights Sign-Off (`RC-P0-07`, `REVCLYRA_RELEASE_CHECKLIST.md`):**
   - Written confirmation covering SAP/SAP BRIM domain marks, `Manrope` / `DM Sans` / `JetBrains Mono` SIL OFL attribution notices, synthetic corpus clearance, and Phase 15 audio stack selection (`09_Audio/REVCLYRA_PHASE_15_AUDIO_READINESS.md`).
5. **Phase 14E Playback Decisions (`RC-P1-07`, `RC-P2-03`, `RC-P2-09`, `RC-14E-04`, `RC-14E-05`):**
   - Review `Phase14E_FinalVisual` MP4s in real-time video playback and authorize `Phase 14F.2` (Asset Swaps & Cleanup) + subsequently `Phase 15B` (Audio Integration) when ready.

---

## 5. Exact Handover Instructions for Claude Code (`Phase 14F.2` Implementation — Do Not Start Until Owner Supplies Assets)

Once the owner delivers **`AST-MIS-LOGO-01`** and verified live captures **`AST-MIS-UI-*`** in `08_Assets/`:

1. **Manifest & Staging (`08_Assets/REVCLYRA_ASSET_MANIFEST.json`, `stage-assets.mjs`):**
   - Register `AST-MIS-LOGO-01` as `OFFICIAL_BRAND_ARTWORK` (`approvalStatus: "APPROVED"`, `evidenceStatus: "APPROVED_ARTWORK"`, SHA-256 verified) and remove it from `unresolvedPlaceholders` (and remove optional `AST-MIS-LOGO-03` if single unified lockup satisfies `S02` + `S10`).
   - Register live captures under `AST-MIS-UI-CHAT`, `AST-MIS-UI-SCHOLAR`, `AST-MIS-UI-MODES`, `AST-MIS-UI-ADMIN`, `AST-MIS-UI-HUB` as `PRODUCT_SCREENSHOT` / `PRODUCT_SCREEN_RECORDING` (`approvalStatus: "APPROVED"`, `evidenceStatus: "RUNTIME_CAPTURED"`, `runtimeVerificationStatus: "VERIFIED"`). Keep all `AST-CONCEPT-UI-*` entries untouched/archived as `DESIGN_PREVIEW` only.
2. **Evidence Binding (`11_Remotion/src/data/demoQuery.ts`, `demoEvidence.ts`):**
   - Promote `DEMO_Q01.status` to `APPROVED` once verified live.
   - Populate `DEMO_EVIDENCE.a01`, `cite01`, `cite02` (`CitationContent`) and `scholarUi` strictly from the owner-signed live Scholar run (`status: 'APPROVED'`), verifying every runtime guard in `demoEvidence.ts` passes cleanly.
3. **Scene Updates (Preserving All `3,600` Frames, Shot Boundaries, `9` Transitions, and `32` Audio Cues):**
   - **`S02` & `S10`:** `<LogoSlot>` automatically renders `AST-MIS-LOGO-01` and hides conceptual typography disclosures. Verify `S10-SH03` `HOLD-03` (`f3450–3599`) remains `150/150` byte-identical.
   - **`S02-SH03`, `S03`, `S04`, `S05`, `S07-SH04`, `S08`:** Swap `<UiScreen AST-CONCEPT-UI-*>` and abstract collaboration placeholders for `<ProductVisualAsset>` referencing the newly approved live captures (`AST-MIS-UI-*`), re-verifying `S04` `HOLD-01` (`f1090–1209`), `S08` share hold (`>= 54 f`), and non-admin Member 1 framing (`S08-SH01`).
   - **`S05` (`RC-14E-05`):** Remove duplicate `"Model-Only (Unverified)"` subtitle text (`Scene05Modes.tsx:80`) by using `"High on · Direct LLM (no document retrieval)"` while **keeping all `<QualificationBadge kind="modelOnlyUnverified" />` pills active**.
   - **`S07-SH01..03`:** Populate `citations` plane slots cleanly from `DEMO_EVIDENCE.cite01/02` with `"admin citations shown where available"`; polish `SUB2` (`"Pipeline sequence: ..."`) and `CONCEPT_NOTE` (`"Illustrative system architecture · not a live query trace"`).
   - **`S09`:** Populate `EvidenceContent` with verified `cite01/02` labels cleanly, and gate `Scene09Understanding.tsx:365-371` conceptual banner so `FINAL_RELEASE` renders clean symbolic triad storytelling without dev-style disclaimers (preserving `Separate Team Action` badge).
   - **Never weaken gates:** Keep `alwaysPreserveProductQualifications: true`, keep every **Type C** qualification active in `FINAL_RELEASE`, and keep `FINAL_RELEASE` failing closed until `RC-P0-06` (audio) and `RC-P0-07` (legal/rights clearances) are ALSO cleared in Phase 15–16.
4. **Verification Before Proceeding to Phase 15B Audio:**
   - Run `npm run verify`, `node scripts/test-render-modes.mjs`, check visual contact sheets (`S02`–`S10`), verify `HOLD-01..03` byte-identical static spans, and confirm `FINAL_RELEASE` picture readiness (blocked only on Phase 15 audio & Gate C clearances if audio runs next).
