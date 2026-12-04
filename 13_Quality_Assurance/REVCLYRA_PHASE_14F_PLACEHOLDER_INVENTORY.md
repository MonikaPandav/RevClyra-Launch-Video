# RevClyra — Phase 14F.1 Complete Placeholder, Disclosure & Warning Inventory

**Document ID:** `REVCLYRA-QA-14F-INVENTORY`  
**Date:** 2026-11-28  
**Audit Scope:** All 10 Remotion scenes (`S01`–`S10`), shared components, [renderConfig.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/data/renderConfig.ts), [demoEvidence.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/data/demoEvidence.ts), [placeholderSlots.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/scenes/placeholderSlots.ts), `Phase 14C`/`14D`/`14E` reports, and `Phase 14E` QA sheets (`3,600 frames @ 30 fps`).  
**Task Type:** Inspection & Audit Only *(No Remotion, audio, or application code modified)*.

---

## 1. Classification System

Every visible placeholder badge, disclosure pill, dashed frame, conceptual note, warning, or qualification appearing in the Phase 14E `DESIGN_PREVIEW` build (and its corresponding `INTERNAL_PREVIEW` label) is classified into one of four governance categories:

| Class | Meaning & Treatment Rule |
|---|---|
| **A — Development-Only Placeholder Requiring Asset Replacement** | Exists solely because an official logo (`AST-MIS-LOGO-01`), live isolated UI capture (`AST-MIS-UI-*`), or runtime-verified answer/citation (`Q-01`, `A-01`, `CITE-01/02`) is missing. **Must be resolved by supplying genuine approved assets/captures** — never suppressed by hiding disclosures over unresolved slots. |
| **B — Conceptual Disclosure Requiring Verified Evidence or Truthful Redesign** | Labels explaining conceptual illustrations (`S07` architecture planes, `S09` triad, `S07-SH03` empty `"Citation slot — illustration"` boxes, or transitional unverified clauses). Either supply verified evidence or redesign cleanly into truthful architectural/symbolic language appropriate for a finished launch film. |
| **C — Genuine Product Limitation / Mandatory Qualification *(Must Remain)*** | Source-verified truths and Claims Register (`REVCLYRA_PRODUCT_CLAIMS_REGISTER.md`) guardrails (`Model-Only (Unverified)`, `Preliminary Keyword Topic Evidence`, `Separate Team Action`, non-accuracy-guarantee copy, Super Admin citation scope). **Never hide or delete in `FINAL_RELEASE`** (`renderConfig.ts` enforces `alwaysPreserveProductQualifications: true`). |
| **D — Duplicate or Unnecessary Label *(Safe to Remove / Deduplicate)*** | Redundant wording duplicating an immediately adjacent permanent qualification badge (e.g., `RC-14E-05` Sprint duplicate text). |

---

## 2. Executive Count Summary

| Metric | Count | Notes |
|---|---:|---|
| **Total Visible Film Disclosure / Qualification Line Items Audited (`S01`–`S10`)** | **33** | `S01` = `0`, `S02` = `2`, `S03` = `3`, `S04` = `8`, `S05` = `4`, `S06` = `1`, `S07` = `5`, `S08` = `5`, `S09` = `4`, `S10` = `1` (covering every visible pill, baked-in mockup notice, qualifier subtitle, empty slot, and permanent `QualificationBadge`) |
| **Active Blocking Missing Assets (`REVCLYRA_ASSET_MANIFEST.json`)** | **7** | `AST-MIS-LOGO-01` (mandatory), `AST-MIS-LOGO-03` (optional split), `AST-MIS-UI-CHAT`, `AST-MIS-UI-SCHOLAR`, `AST-MIS-UI-MODES`, `AST-MIS-UI-ADMIN`, `AST-MIS-UI-HUB` (`AST-MIS-LOGO-02` obsolete per `DEC-10`) |
| **Phase 14E Conceptual Mockups Active in Cut** | **9 of 13** | `AST-CONCEPT-UI-01`, `03`, `04`, `05`, `06`, `09`, `10`, `11`, `12` (`07`, `08`, `13` registered, unused in current cut; **all `AST-CONCEPT-*` blocked in `FINAL_RELEASE`**) |
| **Active Release Blockers (`Phase 14` Correction Register)** | **7 `P0`** | `RC-P0-01` (Logo), `RC-P0-02` (UI captures), `RC-P0-03` (`A-01`/`CITE`), `RC-P0-04` (`Q-01`), `RC-P0-05` (Two-user Hub), `RC-P0-06` (Audio), `RC-P0-07` (Rights) |

---

## 3. Complete Scene-by-Scene Inventory (`S01`–`S10`)

*Note: Timestamps are exact seconds at `30 fps` (`frame / 30`). Both `Phase 14E DESIGN_PREVIEW` wording and `INTERNAL_PREVIEW` wording are listed.*

### Scene `S01` — *The Complexity* (`f0–359` · `0.00–11.97 s`)
- **Visible Placeholders / Conceptual Warnings / Missing Labels:** **None (`0`)**. Uses pure kinetic typography and vector graphics (`AST-GFX-001`, `AST-GFX-003..006`, `AST-GFX-011`, `AST-GFX-014`). Pending only formal SAP terminology/design sign-off (`RC-P0-07`).

---

### Scene `S02` — *Introducing RevClyra* (`f360–749` · `12.00–24.97 s`)

| ID | Shot | Master Frames | Approx. Time | Exact Displayed Wording (`DESIGN_PREVIEW` / `INTERNAL_PREVIEW`) | Component & Source Location | Root Cause & Missing Asset | Class | Required Replacement & Removal Rule |
|---|---|---|---|---|---|---|---|---|
| **PLH-S02-01** | `S02-SH01` | `f384–474` | `12.80–15.80 s` | **DP:** `"Conceptual typography — official RevClyra logo pending"`<br>**IP:** `"INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-LOGO-01 / AST-MIS-LOGO-03 · temporary display type, not the official logo"` + dashed apricot border over `240 px` `Manrope` `"RevClyra"` | `<LogoSlot>` -> `<DisclosureTab>` (`LogoSlot.tsx:92-110`; `Scene02Introduction.tsx:252-254`) | Official light logo master not delivered. **`AST-MIS-LOGO-01`** (`-03` optional) | **A** | Supply approved official SVG / transparent PNG light lockup (`AST-MIS-LOGO-01`). **Cannot remove pill before replacement** (`LogoSlot` auto-clears once `OFFICIAL_BRAND_ARTWORK` is approved). |
| **PLH-S02-02** | `S02-SH03` | `f596–749` | `19.87–24.97 s` | **DP:** `"Conceptual illustration — not a live capture"`<br>**IP:** `"Conceptual illustration — not a live capture · AST-CONCEPT-UI-01"` (top-left pill over `AST-CONCEPT-UI-01` + `<ConceptualComposer>`) | `<WorkspaceNote>` (`workspaceStage.tsx:26-27`; `Scene02Introduction.tsx:207-213`) | Conceptual welcome UI mockup used because live `/app` capture is missing. **`AST-MIS-UI-CHAT`** (`AST-CONCEPT-UI-01` temp) | **A** | Replace `AST-CONCEPT-UI-01` backdrop with authentic isolated capture of `/app` welcome screen (**UI-01**). Keep animation continuity on genuine captured/composited UI before removing note in `FINAL_RELEASE`. |

---

### Scene `S03` — *The Question* (`f750–989` · `25.00–32.97 s`)

| ID | Shot | Master Frames | Approx. Time | Exact Displayed Wording (`DESIGN_PREVIEW` / `INTERNAL_PREVIEW`) | Component & Source Location | Root Cause & Missing Asset | Class | Required Replacement & Removal Rule |
|---|---|---|---|---|---|---|---|---|
| **PLH-S03-01** | `S03-SH01..03` | `f750–989` | `25.00–32.97 s` | **DP:** `"Conceptual illustration — not a live capture"`<br>**IP:** `"Conceptual illustration — not a live capture · AST-CONCEPT-UI-01"` | `<WorkspaceNote>` (`workspaceStage.tsx:26-27`; `Scene03Question.tsx:230-241`) | Conceptual workspace backdrop + reconstructed composer (`UI-02` emulated). **`AST-MIS-UI-CHAT`** | **A** | Replace with verified `/app` + active `High` hover + typed `Q-01` + click capture (`UI-01`/`UI-02`). Pill auto-eliminated when `FINAL_RELEASE` drops `AST-CONCEPT-*`. |
| **PLH-S03-02** | `S03-SH01` | `f784–838` | `26.13–27.93 s` | **Both:** `"retrieval-based · not an accuracy guarantee · not runtime-verified"` (`19 px` mono under `"RAG Pipeline · High off"`) | Headline subline `SUPPORT_QUALIFIER` (`Scene03Question.tsx:95, 273`) | Combines mandatory `C-03` guardrail with missing live verification state. **`AST-MIS-UI-CHAT`** / **`AST-MIS-UI-SCHOLAR`** | **C** *(part 1)* + **A/B** *(part 2)* | **Retain** `"retrieval-based · not an accuracy guarantee"` permanently (**Type C**). Remove only `"· not runtime-verified"` once live `Q-01` Scholar run is captured and approved. |
| **PLH-S03-03** | `S03-SH02..03` | `f826–989` | `27.53–32.97 s` | **DP:** `"Proposed demo question — awaiting runtime verification"`<br>**IP:** `"INTERNAL PLACEHOLDER — NOT FINAL · Q-01 (DEC-08) · proposed demo question · not runtime-verified"` | `<DisclosureTab>` (`Scene03Question.tsx:254-258`; `demoQuery.ts:13`) | Canonical `Q-01` (`"How do SOM, CC and CI connect in SAP BRIM?"`) not yet run on live demo backend. **`AST-MIS-UI-CHAT`** / `DEC-08` | **A** | Execute `Q-01` cleanly in isolated demo build, mark `DEMO_Q01` `APPROVED`, capture `UI-02`. Removal permitted only after `FINAL_RELEASE` live `Q-01` verification. |

---

### Scene `S04` — *Intelligence in Action* (`f990–1439` · `33.00–47.97 s`)

| ID | Shot | Master Frames | Approx. Time | Exact Displayed Wording (`DESIGN_PREVIEW` / `INTERNAL_PREVIEW`) | Component & Source Location | Root Cause & Missing Asset | Class | Required Replacement & Removal Rule |
|---|---|---|---|---|---|---|---|---|
| **PLH-S04-01** | `S04-SH01..02` | `f990–1215` | `33.00–40.50 s` | **DP:** `"Conceptual illustration — not a live capture"`<br>**IP:** `"Conceptual illustration — not a live capture · AST-CONCEPT-UI-01, AST-CONCEPT-UI-03, AST-CONCEPT-UI-04"` | `<WorkspaceNote>` (`Scene04Intelligence.tsx:292`; `workspaceStage.tsx:26-27`) | Conceptual mockup backdrop & response panel. **`AST-MIS-UI-SCHOLAR`** | **A** | Replace `UI-01/03/04` mockups with authentic live Scholar captures. |
| **PLH-S04-02** | `S04-SH01..02` | `f990–1215` *(hidden under modal `f1215+`)* | `33.00–40.50 s` | **DP:** `"Proposed demo question — awaiting runtime verification"`<br>**IP:** `"INTERNAL PLACEHOLDER — NOT FINAL · Q-01 (DEC-08) · proposed demo question · not runtime-verified"` | `<DisclosureTab>` (`Scene04Intelligence.tsx:168-169, 356-358`) | Proposed `Q-01` not yet runtime-executed. **`AST-MIS-UI-CHAT`** | **A** | Same as `PLH-S03-03` — cleared once live `Q-01` run is verified. |
| **PLH-S04-03** | `S04-SH01..02` | `f1004–1215` | `33.47–40.50 s` | **DP:** `"Answer layout only — no generated answer shown"`<br>**IP:** `"INTERNAL PLACEHOLDER — NOT FINAL · A-01 · AST-MIS-UI-SCHOLAR · answer not captured · reserved answer area"` *(over `AST-CONCEPT-UI-03` skeleton bars)* | `<DisclosureTab>` + `<UiScreen AST-CONCEPT-UI-03>` (`Scene04Intelligence.tsx:297-317`; `demoEvidence.ts:34`) | Live Scholar answer `A-01` not captured; only skeleton structure exists. **`AST-MIS-UI-SCHOLAR` (`A-01`)** | **A** | Replace skeleton `UI-03` with authentic live Scholar `A-01` stream + settled excerpt (`<= 35` words above fold for `4.0 s` `HOLD-01`), approved by SAP BRIM reviewer (`RC-P0-03`). |
| **PLH-S04-04** | `S04-SH01` | `f1018–1086` | `33.93–36.20 s` | **Both:** `"Scholar streaming · source-verified implementation · not runtime-verified · pacing illustrative, not measured"` | `STREAM_EVIDENCE` subline (`Scene04Intelligence.tsx:95, 415`) | Live streaming latency/output uncaptured; pacing follows animation blueprint (`69 f`). **`AST-MIS-UI-SCHOLAR`** | **A/B** *(part 1)* + **C** *(part 2)* | Replace `"source-verified implementation · not runtime-verified"` once real `A-01` capture runs. If animation timing differs from raw capture speed, keep concise **`"Stream pacing adjusted for clarity"`** (**Type C** truth). |
| **PLH-S04-05** | `S04-SH03..04` | `f1215–1439` | `40.50–47.97 s` | **Both:** `"Super Admin view · citations are admin-only"` (`22 px` apricot pill top-left of modal) | Custom pill (`Scene04Intelligence.tsx:378-380`) | Source-verified backend/UI restriction (`ChatMessage.tsx:585`: `Sources (N)` & `CitationModal` are Super Admin only). | **C** | **MUST REMAIN permanently** unless product access behavior itself changes in a later release *(out of film scope)*. Truthful role qualification prevents implying standard users see citations. |
| **PLH-S04-06** | `S04-SH03..04` | `f1215–1439` | `40.50–47.97 s` | **DP:** `"Synthetic sources — not retrieved evidence"`<br>**IP:** `"Synthetic sources — not retrieved evidence · AST-CONCEPT-UI-04, CITE-01, CITE-02"` | `<ConceptualNote>` (`Scene04Intelligence.tsx:381`; `UiScreen.tsx:72-86`) | `AST-CONCEPT-UI-04` contains invented synthetic card placeholders (`CITE-01`/`02` null). **`AST-MIS-UI-SCHOLAR` (`CITE-01/02`)** | **A** | Replace `AST-CONCEPT-UI-04` with live admin `CitationModal` capture showing genuine cleared KB/SAP citations (`CITE-01`/`02`). |
| **PLH-S04-07** | `S04-SH03..04` | `f1215–1439` | `40.50–47.97 s` | **Baked into UI-04 bitmap & overlays:** `"Illustrative synthetic sources for design review — not retrieved runtime evidence"`, `"Synthetic BRIM Integration Guide"`, `"Configuration Reference Example"` | `AST-CONCEPT-UI-04` pixels + `SOURCE_TITLES` (`Scene04Intelligence.tsx:149-152, 366-371`) | Normalized AI mockup titles substituting for uncaptured `CITE-01`/`02`. **`AST-MIS-UI-SCHOLAR`** | **A** | Replaced automatically when genuine `UI-04` capture renders authentic cleared document titles (`CITE-01`/`02`). *(Keep `"Verified Evidence Sources"` modal header truthful to `CitationModal.tsx` alongside `PLH-S04-08`.)* |
| **PLH-S04-08** | `S04-SH04` | `f1330–1439` | `44.33–47.97 s` | **Both:** `"Grounding check aids verification"` / `"supports source review · not an accuracy guarantee"` | Sky information card (`Scene04Intelligence.tsx:96, 386-396`) | Mandatory `C-03` & Claims Register §2 non-guarantee qualification. | **C** | **MUST REMAIN permanently** in `FINAL_RELEASE` (protects against `"Verified Evidence Sources"` header implying guaranteed truth). |

---

### Scene `S05` — *Scholar and Sprint* (`f1440–1709` · `48.00–56.97 s`)

| ID | Shot | Master Frames | Approx. Time | Exact Displayed Wording (`DESIGN_PREVIEW` / `INTERNAL_PREVIEW`) | Component & Source Location | Root Cause & Missing Asset | Class | Required Replacement & Removal Rule |
|---|---|---|---|---|---|---|---|---|
| **PLH-S05-01** | `S05-SH01..03` | `f1448–1709` | `48.27–56.97 s` | **DP:** `"Conceptual interface illustration — not a live product capture"`<br>**IP:** `"Conceptual interface illustration — not a live product capture · AST-MIS-UI-MODES, AST-CONCEPT-UI-05, AST-CONCEPT-UI-06"` | `<ConceptualNote>` (`Scene05Modes.tsx:387-391`) | Uses `AST-CONCEPT-UI-05` & `AST-CONCEPT-UI-06` design mockups. **`AST-MIS-UI-MODES`** | **A** | Replace `UI-05` / `UI-06` mockups with authentic `WelcomeScreen` & `ModeToggle` (`High` off vs `High` on) captures (`AST-MIS-UI-MODES`). |
| **PLH-S05-02** | `S05-SH02` | `f1538–1638` | `51.27–54.60 s` | **Both:** `"retrieval-based · not an accuracy guarantee"` (under `Knowledge-Grounded AI`) | `SCHOLAR_QUAL` (`Scene05Modes.tsx:79, 330`) | Mandatory `C-03` non-guarantee qualification. | **C** | **MUST REMAIN permanently** in `FINAL_RELEASE`. |
| **PLH-S05-03** | `S05-SH01` | `f1450–1528` | `48.33–50.93 s` | **Badge:** `"Model-Only (Unverified)"` + **Subtitle directly above it:** `"High on · Model-Only (Unverified)"` | `<QualificationBadge kind="modelOnlyUnverified" />` (`line 377`) + `SPRINT_DESC` (`line 80, 374`) | Mandatory `DEC-15` / `C-04` qualification; `Phase 14E` added `"Model-Only (Unverified)"` into `SPRINT_DESC` creating verbatim duplication (`RC-14E-05`). | **C** *(badge)* + **D** *(dup text)* | **KEEP** `<QualificationBadge kind="modelOnlyUnverified" />` (**Type C**). Change adjacent `SPRINT_DESC` subtitle cleanly to `"High on · Direct LLM (no retrieval)"` (**Type D** dedupe) so `"Model-Only (Unverified)"` stays crisp once rather than twice. |
| **PLH-S05-04** | `S05-SH02..03` | `f1520–1709` | `50.67–56.97 s` | **Badge:** `"Model-Only (Unverified)"` (field top `f1451–1640`, travels to anchor `f1640–1709`) + **Row-3 text (`SH02`):** `"High on · Model-Only (Unverified)"` + `UI-06` badge (`AST-CONCEPT-UI-06`) | `<QualificationBadge>` (`lines 346-350`) + `SPRINT_DESC` (`line 341`) | Same `RC-14E-05` duplicate text on Sprint column below field badge. | **C** *(badge)* + **D** *(dup text)* | **KEEP** `<QualificationBadge kind="modelOnlyUnverified" />` (**Type C**, continuous `f1451–1709` through SH03). Deduplicate Row-3 copy per `PLH-S05-03` (`"High on · Direct LLM · no document retrieval"`). |

---

### Scene `S06` — *SAP BRIM Knowledge Domains* (`f1710–2009` · `57.00–66.97 s`)

| ID | Shot | Master Frames | Approx. Time | Exact Displayed Wording (`DESIGN_PREVIEW` / `INTERNAL_PREVIEW`) | Component & Source Location | Root Cause & Missing Asset | Class | Required Replacement & Removal Rule |
|---|---|---|---|---|---|---|---|---|
| **PLH-S06-01** | `S06-SH01..02` | `f1740–1928` | `58.00–64.27 s` | **Both:** `"Specialist SAP BRIM domain focus · answers depend on the indexed documentation"` | `SCOPE_LINE` (`Scene06BrimDomains.tsx:73, 247-251`) | Mandatory `C-02` / Claims Register §2 scope guardrail preventing implied corpus completeness. | **C** | **MUST REMAIN permanently** in `FINAL_RELEASE`. Clean executive phrasing; zero dev language. |

---

### Scene `S07` — *Behind the Intelligence* (`f2010–2459` · `67.00–81.97 s`)

| ID | Shot | Master Frames | Approx. Time | Exact Displayed Wording (`DESIGN_PREVIEW` / `INTERNAL_PREVIEW`) | Component & Source Location | Root Cause & Missing Asset | Class | Required Replacement & Removal Rule |
|---|---|---|---|---|---|---|---|---|
| **PLH-S07-01** | `S07-SH01..03` | `f2046–2360` | `68.20–78.67 s` | **Both:** `"CONCEPTUAL ARCHITECTURE · illustrative, not a live retrieval trace"` | `CONCEPT_NOTE` (`Scene07Architecture.tsx:91, 459-465`) | Explains that `01–04` planes (`s07LightPlanes.tsx`) depict pipeline topology, not live telemetry. | **B** | **Retain truthful meaning, polish tone:** Replace ALL-CAPS dev prefix with restrained executive caption in `FINAL_RELEASE` (e.g., `"Illustrative system architecture · not a live query trace"`). Never claim to be a live trace. |
| **PLH-S07-02** | `S07-SH02..03` | `f2134–2352` | `71.13–78.40 s` | **Both:** `"Order as implemented: retrieve context · generate answer · check grounding"` (`SH02`) & `"Citations where available · grounding checks support source review, not an accuracy guarantee"` (`SH03`) | `SUB2`, `SUB3` (`Scene07Architecture.tsx:88-89, 453-454`) | `C-03` pipeline truth + accuracy guardrail (also note `Citations` are Super Admin-only in app). | **C** | **MUST REMAIN** (optional phrasing polish in `14F.2`: change `"Order as implemented:"` -> `"Pipeline flow:"` and note `"Admin citations where available..."` for strict alignment with `S04`!). |
| **PLH-S07-03** | `S07-SH03` | `f2248–2352` | `74.93–78.40 s` | **DP:** `"Citation slot — illustration"` (×2) + `"shown where available"`<br>**IP:** `"CITE-01 · empty source slot"`, `"CITE-02 · empty source slot"` + dashed borders | Empty slots inside `<Plane id="citations">` (`Scene07Architecture.tsx:392-399`) | Empty slots because genuine `CITE-01/02` evidence is null. **`AST-MIS-UI-SCHOLAR`** | **B** *(redesign or populate)* | In `FINAL_RELEASE`, replace `"Citation slot — illustration"` either by populating the real verified `CITE-01`/`CITE-02` document names from `demoEvidence.ts` OR redrawing Plane `04` cards cleanly as `"Indexed SAP Manual · Ref"` / `"SAP Help Portal · Ref"` with `"Admin citations shown where available"` (**zero** empty slot wording!). |
| **PLH-S07-04** | `S07-SH04` | `f2360–2459` | `78.67–81.97 s` | **DP:** `"Conceptual interface illustration — not a live product capture"`<br>**IP:** `"Conceptual interface illustration — not a live product capture · AST-CONCEPT-UI-10, AST-CONCEPT-UI-09"` *(plus neutralized `"—"` counts & `Synthetic_*` inside UI-09/UI-10 crops)* | `<ConceptualNote>` (`Scene07Architecture.tsx:560-562`) + `<AdminMockups>` | Missing isolated Super Admin upload + BRIM folder capture. **`AST-MIS-UI-ADMIN`** | **A** | Replace `AST-CONCEPT-UI-10` & `AST-CONCEPT-UI-09` with live captured Super Admin upload dropzone (`/admin/documents`) + live BRIM Knowledge Folders (`/admin/brim`) populated cleanly with synthetic cleared documents (`AST-MIS-UI-ADMIN`). *(Keep real product copy `"Keyword evidence, not verified knowledge"` & `"Preliminary Topic Coverage..."` — that is authentic app UI, Type C!)* |
| **PLH-S07-05** | `S07-SH04` | `f2360–2459` | `78.67–81.97 s` | **Both:** `"Preliminary Keyword Topic Evidence"` pill | `<QualificationBadge kind="preliminaryKeywordTopicEvidence" />` (`Scene07Architecture.tsx:426-432`) | Mandatory `C-08` qualification preventing confusion between keyword scans and verified completeness. | **C** | **MUST REMAIN permanently** in `FINAL_RELEASE`. |

---

### Scene `S08` — *Knowledge, Connected* (`f2460–2909` · `82.00–96.97 s`)

| ID | Shot | Master Frames | Approx. Time | Exact Displayed Wording (`DESIGN_PREVIEW` / `INTERNAL_PREVIEW`) | Component & Source Location | Root Cause & Missing Asset | Class | Required Replacement & Removal Rule |
|---|---|---|---|---|---|---|---|---|
| **PLH-S08-01** | `S08-SH01..02` | `f2480–2749` | `82.67–91.63 s` | **DP:** `"Conceptual interface illustration — not a live product capture"`<br>**IP:** `"... · AST-CONCEPT-UI-03, AST-CONCEPT-UI-11"` (`SH01`) / `"... · AST-CONCEPT-UI-12"` (`SH02`) | `<ConceptualNote>` (`Scene08KnowledgeHub.tsx:401-411`) | Conceptual crops (`UI-03` answer card, `UI-11` share modal, `UI-12` hub list); note `UI-03` crop also includes admin-only `"SAP Knowledge Base"` pill. **`AST-MIS-UI-HUB`** | **A** | Replace with genuine isolated Member 1 captures (`ChatMessage` -> `SharePromptModal` -> `KnowledgeHubView`). Capture Member 1 as non-admin Org Member so admin-only pills stay absent. |
| **PLH-S08-02** | `S08-SH03` | `f2750–2905` | `91.67–96.83 s` | **DP:** `"Conceptual collaboration view — two-user flow not runtime-verified"`<br>**IP:** `"Conceptual collaboration view — two-user flow not runtime-verified · AST-MIS-UI-HUB"` | `<ConceptualNote>` (`Scene08KnowledgeHub.tsx:405-406`) | Two-user org share/review flow (`UI-13`) never executed live (`RC-P0-05`). **`AST-MIS-UI-HUB` (`UI-13`)** | **A/B** | Execute live Member 1 share -> Member 2 open/like/comment (`UI-13`), verify tenant scoping, replace abstract diagram or mark `TWO_USER_ASSET` approved so pill clears cleanly in `FINAL_RELEASE`. |
| **PLH-S08-03** | `S08-SH03` | `f2794–2905` | `93.13–96.83 s` | **Both:** `"Within your organisation workspace · member access not yet runtime-verified"` | `SUB3` (`Scene08KnowledgeHub.tsx:94, 391, 427-432`) | Combines factual scope with missing two-user runtime test (`C-06`, `RC-P0-05`). | **C** *(part 1)* + **A/B** *(part 2)* | Verify Member 2 org access & isolation on isolated demo tenant; then refine cleanly to **`"Within your organisation workspace · shared only when you choose"`** (**Type C** boundary without dev caveat). If unverified, must stay! |
| **PLH-S08-04** | `S08-SH03` | `f2778–2905` | `92.60–96.83 s` | **Both:** Title `"Collaborate"` · `"likes and comments · not runtime-verified"` | `MEMBER_ROWS[2]` (`Scene08KnowledgeHub.tsx:171, 310-321`) | Unverified like/comment runtime capture. **`AST-MIS-UI-HUB` (`UI-13`)** | **A/B** | Capture Member 2 liking & commenting inside `KnowledgeAnswerDrawer` (`UI-13`); then update label to **`"likes and comments with teammates"`**. |
| **PLH-S08-05** | `S08-SH01..03` | `f2470–2909` | `82.33–96.97 s` | **Both:** `"Separate Team Action"` badges + `"You choose what to share · nothing is published automatically"` + `"Answers appear here only when a member chooses to share them"` + `"SHARED BY YOU · ORGANISATION ONLY"` + `"Members of your organisation"` pill + skeleton compact card | `<QualificationBadge>` (`lines 362, 396`), `SUB1/2`, `Team badge` (`327`), dashed/solid dock slot (`283`) | Badges/sublines = mandatory voluntary-share truth (`C-06`); dock outline (`dashed` in `IP`, `solid` in `DP`) & skeleton compact card (`lines 359-361`) track `HUB-01`. | **C** *(badges/sublines)* + **A** *(skeleton card/dock)* | **Retain** `Separate Team Action` and explicit-choice copy permanently (**Type C**). Populate compact docked card & two-user view cleanly once `UI-12`/`UI-13` are captured (**Type A**). |

---

### Scene `S09` — *Collective Understanding* (`f2910–3149` · `97.00–104.97 s`)

| ID | Shot | Master Frames | Approx. Time | Exact Displayed Wording (`DESIGN_PREVIEW` / `INTERNAL_PREVIEW`) | Component & Source Location | Root Cause & Missing Asset | Class | Required Replacement & Removal Rule |
|---|---|---|---|---|---|---|---|---|
| **PLH-S09-01** | `S09-SH01..03` | `f2918–3136` | `97.27–104.53 s` | **DP:** `"Conceptual illustration · illustrative cards, not product captures"`<br>**IP:** `"CONCEPTUAL NARRATIVE SUMMARY · illustrative cards, not product captures"` | Top-left text badge (`Scene09Understanding.tsx:75, 365-371`) | Currently **always renders** in every `RenderMode` (lines `365-371` lack a `FINAL_RELEASE` resolution branch) because `EvidenceContent` still holds unresolved placeholder slots. | **B** | Once `Q-01`, `CITE-01/02`, and `S08` shared answer are runtime-verified (and `PLH-S09-02` below is populated), omit this redundant `"not product captures"` disclaimer in `FINAL_RELEASE` (symbolic synthesis scenes `S01` and `S06` operate cleanly without UI disclaimers!). Keep in `INTERNAL_PREVIEW` / `DESIGN_PREVIEW`. |
| **PLH-S09-02** | `S09-SH01..03` | `f2925–3136` | `97.50–104.53 s` | **DP:** `"Citation slot — illustration"` (×2)<br>**IP:** `"CITE-01 · empty source slot"`, `"CITE-02 · empty source slot"` + dashed borders | `<EvidenceContent>` (`Scene09Understanding.tsx:199-214`) | `DEMO_EVIDENCE.cite01` & `cite02` are null. **`AST-MIS-UI-SCHOLAR` (`CITE-01/02`)** | **A/B** | Once genuine `CITE-01` & `CITE-02` exist in `demoEvidence.ts` (`APPROVED`), render their concise verified document titles + page refs inside the two `Evidence` card pills (or clean symbolic source tags if reviewer prefers brevity). |
| **PLH-S09-03** | `S09-SH01..03` | `f2920–3136` | `97.33–104.53 s` | **Both:** `"How do SOM, CC and CI connect in SAP BRIM?"` | `<QuestionContent>` (`Scene09Understanding.tsx:186-198`) | Displays proposed `DEMO_Q01` (`PROPOSED_NOT_RUNTIME_VERIFIED`). | **A** | Zero visual label shown here, but requires live runtime approval of `Q-01` (`RC-P0-04`) to promote from proposed to verified. |
| **PLH-S09-04** | `S09-SH01..03` | `f2910–3136` | `97.00–104.53 s` | **Both:** `"Separate Team Action"` pill on `Shared answer` card | `<HubContent>` -> `<QualificationBadge>` (`Scene09Understanding.tsx:225`) | Inherited `S08` mandatory qualification. | **C** | **MUST REMAIN permanently** in `FINAL_RELEASE`. |

---

### Scene `S10` — *The Clarity Moment* (`f3150–3599` · `105.00–120.00 s`)

| ID | Shot | Master Frames | Approx. Time | Exact Displayed Wording (`DESIGN_PREVIEW` / `INTERNAL_PREVIEW`) | Component & Source Location | Root Cause & Missing Asset | Class | Required Replacement & Removal Rule |
|---|---|---|---|---|---|---|---|---|
| **PLH-S10-01** | `S10-SH02..03` | `f3310–3599` | `110.33–120.00 s` *(includes entire `5.0 s` `HOLD-03`)* | **DP:** `"Conceptual typography — official RevClyra logo pending"`<br>**IP:** `"INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-LOGO-01 / AST-MIS-LOGO-03 · temporary display type, not the official logo"` + dashed border around `Manrope` `"RevClyra"` | `<LogoSlot>` -> `<DisclosureTab>` (`LogoSlot.tsx:92-110`; `Scene10BrandFinale.tsx:197-203`) | Official light logo master not delivered; `AST-BRD-001` is `NEVER_RENDER`. **`AST-MIS-LOGO-01`** (`-03` optional) | **A** | Replace with approved official light lockup (`AST-MIS-LOGO-01`). **Cannot remove pill before replacement**; once approved in manifest, `LogoSlot` renders `<Img>` cleanly with zero pill and intact `150/150` static `HOLD-03` (`f3450–3599`). |

---

### Non-Film Compositions (`SceneScaffold.tsx` & `RevClyraFoundationPreview.tsx`)
- `SceneScaffold.tsx:39` and `RevClyraFoundationPreview.tsx:66, 81, 105, 110, 174, 201, 227` contain explicit `<PlaceholderFrame>` and `{PLACEHOLDER_LABEL}` strings (`INTERNAL PLACEHOLDER — NOT FINAL`). These compositions are **internal QA tools only** and never render inside `RevClyraMainFilm` or `RevClyraSilentExhibition`. Leave them gated strictly to non-release QA.

---

## 4. Safe Cleanup & Deduplication Summary (`Phase 14F.2` Pre-Authorization Reference)

1. **Immediate Safe Type D Cleanup (Visual Polish Within `DESIGN_PREVIEW` / `FINAL_RELEASE`):**
   - **Sprint Duplicate (`RC-14E-05`, `S05`):** Change `SPRINT_DESC` (`Scene05Modes.tsx:80`) from `"High on · Model-Only (Unverified)"` to `"High on · Direct LLM (no document retrieval)"` while keeping every `<QualificationBadge kind="modelOnlyUnverified" />` (`lines 348, 377`) permanently visible. Eliminates doubled identical text without touching the mandatory badge!
2. **Prohibited Premature Removals (Must NOT Happen Before Dependencies Clear):**
   - Do **not** hide `<LogoSlot>` pills in `S02` / `S10` before `AST-MIS-LOGO-01` arrives.
   - Do **not** hide `<WorkspaceNote>` / `<ConceptualNote>` / `Q-01` / `A-01` / `Synthetic sources` labels while `AST-CONCEPT-UI-*` or empty `demoEvidence.ts` slots remain rendered.
   - Do **not** alter `alwaysPreserveProductQualifications: true` in `renderConfig.ts` or suppress any **Type C** label (`Model-Only (Unverified)`, `Preliminary Keyword Topic Evidence`, `Separate Team Action`, `not an accuracy guarantee`, `Super Admin view · citations are admin-only`).
