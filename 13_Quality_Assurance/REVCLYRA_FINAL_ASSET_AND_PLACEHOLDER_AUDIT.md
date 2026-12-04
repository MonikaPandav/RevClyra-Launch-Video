# RevClyra Cinematic Launch Film — Complete Placeholder, Asset Dependency and Final Visual Readiness Audit

**Audit Date:** 2026-11-28  
**Audit Scope:** Audit-only inspection of the complete `launch video` workspace (`AGENTS.md`, `PRODUCTION_STATUS.md`, `PROJECT_BRIEF.md`, `01_Product_Research/`, `02_Brand_Identity/`, `06_Storyboard/`, `08_Assets/`, `09_Audio/`, `10_Claude_Handover/`, `11_Remotion/`, `12_Exports/`, `13_Quality_Assurance/`) and read-only verification of `D:\Clyptus\SAP_BRIM_Ai` and `D:\Clyptus\SAP_BRIM_AI_Frontend\SAP_BRIM_Ai`.  
**Modifications Performed:** None (audit-only deliverable). No scene source code, design tokens, timeline data, audio cues, exports, asset approval statuses, or `SAP_BRIM_Ai` files were altered.

---

## 1. Executive Summary

The current Phase 14 internal preview masters (`12_Exports/_INTERNAL_PREVIEW/Phase14_Polish/_INTERNAL_PREVIEW_RevClyra_MainFilm_Polished_v1.mp4` and `..._SilentExhibition_Polished_v1.mp4`) are technically assembled (`3,600` frames / `120.000 s`, `1920×1080`, `30 fps`, no audio stream), **but are strictly internal Gate A placeholder builds** and **cannot be released publicly**.

Visible development labels (`INTERNAL PLACEHOLDER — NOT FINAL`), dashed placeholder boundaries, empty evidence slots (`A-01`, `CITE-01`, `CITE-02`), conceptual UI reconstructions, and temporary `Manrope` wordmark typography (`RevClyra`) appear across **8 of the 10 implemented scenes** (`S02`, `S03`, `S04`, `S05`, `S07`, `S08`, `S09`, `S10`), plus receding transition carry-overs in `S05` and `S06`.

### Key Findings

1. **Why Placeholders Exist:** Placeholders were intentionally enforced by Gate A pre-production governance (`10_Claude_Handover/REVCLYRA_HANDOVER_READINESS.md`, `11_Remotion/src/data/productionLock.ts`) because **0 / 6** live product workflows have been runtime-verified or captured (`AST-MIS-UI-*`), **official isolated RevClyra logo files are missing** (`AST-MIS-LOGO-01`, `AST-MIS-LOGO-03`), **no cleared audio stems exist** (`09_Audio/` media folders empty), and **no verified Scholar answer or citations exist** (`A-01`, `CITE-01`, `CITE-02` are `null` in `11_Remotion/src/data/demoEvidence.ts`).
2. **Existing Assets Available vs. Blocked:**
   - **Staged and checksum-verified (`23` active files in `11_Remotion/public/assets/`):** `8` SIL OFL 1.1 `.woff2` font files (`Manrope`, `DM Sans`, `JetBrains Mono`) + `3` OFL license notices (`4` total in `08_Assets/Fonts/Licenses/` including `lucide-react-ISC-LICENSE.txt`), and `15` v2 Signature Multicolor static SVGs (`AST-GFX-001..015`). These require only owner visual/style confirmation (`DEC-02` and v2 SVG review).
   - **Composite Brand Reference (`AST-BRD-001`):** `RevClyra Brand Identity_ Flat and 3D.png` (`1774×887`, opaque PNG) is **reference-only** and explicitly blocked from rendering (`NEVER_RENDER` in `assets.ts`). It cannot replace `AST-MIS-LOGO-01` or `AST-MIS-LOGO-03`.
   - **Product Captures:** **Zero** usable product UI screenshots exist in `08_Assets/Product_Captures/` or in the read-only `SAP_BRIM_Ai` repositories. Historical `.perf/` screenshots in `D:\Clyptus\SAP_BRIM_AI_Frontend` are legacy `Clyptus.AI` landing-page captures (containing prohibited claims such as `"hallucination-free"` and `Clyptus` branding) and are rejected (`AST-REJ-002`).
3. **Critical Frontend-to-Film Discrepancies Found in Read-Only App Inspection:**
   - `D:\Clyptus\SAP_BRIM_Ai\frontend\src` still displays **`Clyptus.AI` / `Clyptusap.ai`** branding (`clyptusap-logo.png`, `clyptusap-icon.png`, `"Welcome to Clyptus AI"` in `WelcomeScreen.tsx`).
   - `ModeToggle.tsx` renders a button labelled **`"High"`** (toggling between RAG Pipeline `'scholar'` and Direct LLM `'sprint'`), **not** a `"Scholar | Sprint"` label toggle as depicted conceptually in `S05`.
   - `SharePromptModal.tsx` (`OrganisationShare`) provides a **one-click `"Share to Knowledge Hub"`** action with no category selector inside the share dialog (categories are changed later in `KnowledgeAnswerDrawer.tsx`), whereas `S08-SH01` depicts a `"CATEGORY · CHOSEN BY YOU"` dashed dropdown inside `SHARE-01`.
   - `AdminBrimPage.tsx` / `AdminBrimFolderPage.tsx` (cited in Phase 0 and `Scene07Architecture.tsx:525`) are **not present** in `D:\Clyptus\SAP_BRIM_Ai\frontend\src\pages\admin\`, where `AdminDashboard.tsx` exposes `organisations`, `individuals`, `documents` (`DocumentManagementPage`), `sources`, `sandbox`, and `system` tabs.
4. **Configuration Defects vs. Genuine Missing Assets:**
   - **Unnecessary Dependency:** `AST-MIS-LOGO-02` (dark-background logo lockup) is still listed as a blocker in `REVCLYRA_ASSET_MANIFEST.json`, `REVCLYRA_SCENE_ASSET_MAPPING.md`, and `REVCLYRA_PRODUCTION_LOCK.json`, even though `DEC-01` and `DEC-10` moved both `S02` (`env.lavenderReveal`) and `S10` (`env.offWhiteClarity`) to light backgrounds and `Scene02Introduction.tsx` / `Scene10BrandFinale.tsx` only depend on `AST-MIS-LOGO-01` and `AST-MIS-LOGO-03`.
   - **Hardcoded Placeholders & Throw-Guards:** `11_Remotion` lacks a centralized `INTERNAL_PREVIEW` vs `FINAL_RELEASE` mode switch. Scenes hardcode `<DisclosureTab />` unconditionally and several guards (`placeholderSlots.ts`, `Scene04Intelligence.tsx`, `Scene07Architecture.tsx`, `Scene08KnowledgeHub.tsx`, `Scene10BrandFinale.tsx`) throw runtime errors if missing assets or null evidence slots are resolved. `stage-assets.mjs` and `assets.ts` also reject any asset prefix outside `AST-FNT-` and `AST-GFX-`.
5. **Mandatory Qualifications Must Be Preserved:** Removing internal placeholder labels must **never** remove genuine product qualifications (`Model-Only (Unverified)` in `S05`, `Preliminary Keyword Topic Evidence` in `S07`, `Separate Team Action` in `S08`/`S09`, and non-guarantee grounding/scope wording in `S04`, `S06`, `S07`, `S08`).

---

## 2. Complete Placeholder Inventory

### Classification Key (Sections 2 & 3)
- **A** — Development-only annotation (`INTERNAL PLACEHOLDER — NOT FINAL`, dashed placeholder borders, `"not captured"`, `"pending ADMIN-01"`, internal preview banners).
- **B** — Missing logo or branding asset (`AST-MIS-LOGO-01`, `AST-MIS-LOGO-03`, temporary `Manrope` display type, absent `RC` monogram).
- **C** — Missing authentic product screenshot (`AST-MIS-UI-CHAT`, `AST-MIS-UI-SCHOLAR`, `AST-MIS-UI-MODES`, `AST-MIS-UI-ADMIN`, `AST-MIS-UI-HUB`).
- **D** — Missing answer or citation evidence (`A-01`, `CITE-01`, `CITE-02`).
- **E** — Mandatory product qualification (`Model-Only (Unverified)`, `Preliminary Keyword Topic Evidence`, `Separate Team Action`, non-guarantee grounding/scope wording). **Must remain in final film.**
- **F** — Conceptual architecture / narrative explanation (clean motion graphics with no fabricated app telemetry).
- **G** — Unverified product interaction (`Q-01` not runtime-verified, `"not runtime-verified"` disclosures, unverified two-user Hub access).
- **H** — Other (shared/internal-QA/non-film compositions or infrastructure guards).

### 2.1 Master-Film & Silent-Exhibition Scene Occurrences (`S01`–`S10`)

Both `RevClyraMainFilm` and `RevClyraSilentExhibition` mount the exact same 10 scene components in `11_Remotion/src/compositions/FilmTimeline.tsx` (L12–28). Unless noted otherwise, every visual element below appears identically in **both** the Main Film and Silent Exhibition masters.

| # | Exact File & Line | Component / Element | Scene & Shot | Master Frame Range | Visible Text / Visual Element | Type | Reason for Existence | Associated Asset ID | Main / Silent | Necessary in Final? | Exact Proposed Resolution |
|---:|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `11_Remotion/src/scenes/Scene02Introduction.tsx:251-253`, `LogoSlot.tsx:25-30` | `LogoSlot` + `Display` (`wordmarkPlaceholder`) | `S02-SH01`..`S02-SH02` | `f384–597` (dashed border & tab `f384–473`; temp wordmark `f384–597`) | `"RevClyra"` in Manrope 240 px; `2px dashed` lavender border; `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-LOGO-01 / AST-MIS-LOGO-03 · temporary display type, not the official logo` | **B** + **A** | Official vector/transparent logo masters not supplied (`DEC-11`); no `RC` monogram drawn | `AST-MIS-LOGO-01`, `AST-MIS-LOGO-03` | Both | Temp type, dashed border, & tab: **No** (replace with official logo) | Replace `LogoSlot` children with staged official light-BG logo lockup / isolated `RC` + wordmark (`<Img>`), preserving original colors; `LogoSlot` hides dashed border & `DisclosureTab` automatically when manifest status resolves |
| 2 | `11_Remotion/src/scenes/Scene02Introduction.tsx:205` | `DisclosureTab` | `S02-SH03` | `f596–749` | `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-CHAT · conceptual workspace reconstruction, not a product capture` | **A** (caused by **C**) | Marks the conceptual workspace shell as non-authentic until `AST-MIS-UI-CHAT` is captured | `AST-MIS-UI-CHAT` | Both | **No** | Gate behind `INTERNAL_PREVIEW` and replace workspace reconstruction with approved live chat capture (or owner-approved stylized UI container if kept conceptual with clear non-dev framing) |
| 3 | `11_Remotion/src/scenes/Scene02Introduction.tsx:196-213` | Conceptual Workspace + `ConceptualComposer` | `S02-SH03` | `f596–749` | White workspace shell, empty lavender glow, `Scholar` chip, caret, gray skeleton line | **C** | `AST-MIS-UI-CHAT` missing; conceptual geometry used to avoid fabricating chat UI | `AST-MIS-UI-CHAT` | Both | Replace with real capture (or approved clean UI) | Stage approved isolated `/app` chat capture (`AST-MIS-UI-CHAT`) and integrate into `L05_ProductInterfaces` |
| 4 | `11_Remotion/src/scenes/Scene03Question.tsx:219` | `DisclosureTab` | `S03-SH01`..`S03-SH03` | `f750–989` | `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-CHAT · conceptual workspace reconstruction, not a product capture` | **A** (caused by **C**) | Discloses conceptual workspace reconstruction | `AST-MIS-UI-CHAT` | Both | **No** | Remove when `AST-MIS-UI-CHAT` capture replaces the reconstruction (`FINAL_RELEASE` mode) |
| 5 | `11_Remotion/src/scenes/Scene03Question.tsx:223-230` | `ConceptualComposer` (`interaction`) | `S03-SH01`..`S03-SH03` | `f750–989` | Conceptual composer, `Scholar` chip glow, typed `Q-01`, ink send button click | **C** | `AST-MIS-UI-CHAT` not captured | `AST-MIS-UI-CHAT` | Both | Replace with real capture / verified flow | Replace with verified `/app` composer capture typing & submitting approved `Q-01` |
| 6 | `11_Remotion/src/scenes/Scene03Question.tsx:235` | `DisclosureTab` | `S03-SH02`..`S03-SH03` | `f826–989` | `INTERNAL PLACEHOLDER — NOT FINAL · Q-01 (DEC-08) · proposed demo question · not runtime-verified` | **A** (caused by **G**/**C**) | `Q-01` wording is accepted internally (`DEC-08`) but not verified in a live Scholar run | `AST-MIS-UI-CHAT` (`Q-01`) | Both | **No** | Confirm `Q-01` in live isolated Scholar demo run, update `demoQuery.ts` status to `APPROVED`, and hide `DisclosureTab` in `FINAL_RELEASE` |
| 7 | `11_Remotion/src/scenes/Scene03Question.tsx:251` | `Text` (`EVIDENCE_LINE`, L87) | `S03-SH01` | `f784–837` | `"Scholar mode · source-verified implementation · not runtime-verified"` | **G** | Truthfulness disclosure while Scholar has zero runtime verification | `AST-MIS-UI-CHAT` / `AST-MIS-UI-SCHOLAR` | Both | **Yes while unverified**; replace once runtime-verified | Run live Scholar demo on isolated build; once verified, replace with concise approved Scholar subhead (or keep guarded subtitle) |
| 8 | `11_Remotion/src/scenes/Scene04Intelligence.tsx:299` | `DisclosureTab` | `S04-SH01`..`S04-SH04` (+ receding in `S05` `f1440–1449`) | `f990–1439` (+ `f1440–1449`) | `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-CHAT · conceptual workspace reconstruction, not a product capture` | **A** (caused by **C**) | Discloses conceptual conversation container | `AST-MIS-UI-CHAT` | Both | **No** | Replace container with approved `AST-MIS-UI-SCHOLAR` capture; hide dev tab in `FINAL_RELEASE` |
| 9 | `11_Remotion/src/scenes/Scene04Intelligence.tsx:401` | `DisclosureTab` | `S04-SH01`..`S04-SH04` (+ receding in `S05` `f1440–1449`) | `f990–1439` (+ `f1440–1449`) | `INTERNAL PLACEHOLDER — NOT FINAL · Q-01 (DEC-08) · proposed demo question · not runtime-verified` | **A** (caused by **G**) | Discloses `Q-01` unverified candidate status | `AST-MIS-UI-CHAT` (`Q-01`) | Both | **No** | Remove dev tab once `Q-01` is runtime-verified and approved |
| 10 | `11_Remotion/src/scenes/Scene04Intelligence.tsx:305-323` | Answer Panel (`A-01`), `DisclosureTab` (L310), `1.5px dashed` guide (L322) | `S04-SH01`..`S04-SH04` (+ receding in `S05` `f1440–1449`) | `f990–1439` (`tab` `f1004–1439`) | `INTERNAL PLACEHOLDER — NOT FINAL · A-01 · AST-MIS-UI-SCHOLAR · answer not captured · reserved answer area`; abstract gray/lavender bars (`TOKENS`); `1.5px dashed` horizontal rule | **D** + **A** | `A-01` is `null` in `demoEvidence.ts`; abstract bars prevent fabricating an unverified answer | `AST-MIS-UI-SCHOLAR` (`A-01`) | Both | Bars/tab/dashed guide: **No** | Capture live `A-01` (`<= 35` words excerpt), get SAP BRIM reviewer sign-off, render real `A-01` text/capture, and re-verify `120 f` (`4.0 s`) reading hold `S04-SH02` |
| 11 | `11_Remotion/src/scenes/Scene04Intelligence.tsx:344-348` (`SourceSlot` L228-248) | `SourceSlot` (`CITE-01`, `CITE-02`) + `DisclosureTab` (L245) | `S04-SH03`..`S04-SH04` (+ receding in `S05` `f1440–1449`) | `f1215–1439` (+ `f1440–1449`) | `"CITE-01"` / `"CITE-02"`, `"Source slot — not yet captured"`, `INTERNAL PLACEHOLDER — NOT FINAL · CITE-01 · empty source slot` / `CITE-02 · empty source slot` | **D** + **A** | `cite01` and `cite02` are `null` in `demoEvidence.ts` | `AST-MIS-UI-SCHOLAR` (`CITE-01`, `CITE-02`) | Both | Empty slots & dev tab: **No** | Populate `CITE-01` (and `CITE-02` if returned; omit `CITE-02` if single-source) from live Scholar `CitationModal` capture on cleared corpus; implement `slot.content !== null` render branch |
| 12 | `11_Remotion/src/scenes/Scene04Intelligence.tsx:414` | `Text` (`STREAM_EVIDENCE`, L91) | `S04-SH01` | `f1018–1085` | `"Scholar streaming · source-verified implementation · not runtime-verified · pacing illustrative, not measured"` | **G** | Discloses unverified streaming behavior & pacing | `AST-MIS-UI-SCHOLAR` | Both | **Yes while unverified**; replace after live capture | Capture real Scholar SSE stream timing; replace with concise approved copy once runtime-verified |
| 13 | `11_Remotion/src/scenes/Scene04Intelligence.tsx:351-360` | Grounding Qualification Card (`BADGE_COPY` + `BADGE_QUALIFIER`, L89, L92) | `S04-SH04` (+ receding in `S05` `f1440–1449`) | `f1330–1439` (+ `f1440–1449`) | `"Grounding check aids verification"` / `"supports source review · not an accuracy guarantee"` | **E** | Mandatory claim-integrity rule (`C-03`): grounding is not an accuracy guarantee | None (Claim Governance) | Both | **YES (Mandatory)** | **Keep permanently** in final film |
| 14 | `11_Remotion/src/scenes/Scene05Modes.tsx:409` | `DisclosureTab` | `S05-SH01`..`S05-SH03` (+ receding in `S06` `f1710–1721`) | `f1448–1709` (+ `f1710–1721`) | `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-MODES · conceptual mode reconstruction, not a product capture` | **A** (caused by **C**) | `AST-MIS-UI-MODES` capture missing; also see §5 regarding `ModeToggle` `"High"` UI mismatch | `AST-MIS-UI-MODES` | Both | **No** | Capture live `ModeToggle` (`AST-MIS-UI-MODES`) or obtain explicit owner approval for `S05` conceptual split-screen motion design (`SH02`–`SH03`) paired with real `ModeToggle` in `SH01`, then hide dev tab in `FINAL_RELEASE` |
| 15 | `11_Remotion/src/scenes/Scene05Modes.tsx:362` | `Text` (`SCHOLAR_QUAL`, L76) | `S05-SH02` | `f1538–1637` | `"source-verified implementation · not runtime-verified"` | **G** | Scholar mode has not been runtime-verified | `AST-MIS-UI-SCHOLAR` / `AST-MIS-UI-MODES` | Both | **Yes while unverified** | Remove `"not runtime-verified"` only after live Scholar + Sprint runtime capture verification passes |
| 16 | `11_Remotion/src/scenes/Scene05Modes.tsx:374`, `396` | `QualificationBadge` (`modelOnlyUnverified`) | `S05-SH01`..`S05-SH03` (+ receding in `S06` `f1710–1721`) | `f1451–1709` (+ `f1710–1721`) | `"Model-Only (Unverified)"` (neutral gray pill per `DEC-15`) | **E** | Mandatory Sprint disclosure (`DEC-09`, `DEC-15`, claim `C-04`) | None (Claim Governance) | Both | **YES (Mandatory)** | **Keep permanently** in final film, continuously visible whenever Sprint appears |
| 17 | `11_Remotion/src/scenes/Scene06BrimDomains.tsx:248` | `Text` (`SCOPE_LINE`, L72) | `S06-SH01`..`S06-SH02` | `f1740–1927` | `"Specialist SAP BRIM domain focus · answers depend on the indexed documentation"` | **E** | Mandatory scope boundary (`C-02`, `C-08`, prevents implying full corpus coverage) | None (Claim Governance) | Both | **YES (Mandatory)** | **Keep permanently** (or equivalent owner/legal-approved scope line) |
| 18 | `11_Remotion/src/scenes/Scene06BrimDomains.tsx:233-237` | Held `Scene05Modes` recede during `T-05` | `S06-SH01` | `f1710–1721` | Receding `S05` `AST-MIS-UI-MODES` `DisclosureTab` + `Model-Only (Unverified)` badge | **A** + **E** (inherited from `S05`) | `S06` renders `Scene05Modes` at `f1709` for `T-05` continuity | `AST-MIS-UI-MODES` | Both | Resolved automatically when `S05` resolves | Resolving #14 in `S05` clears the receding `DisclosureTab` here while preserving the receding `Model-Only (Unverified)` badge |
| 19 | `11_Remotion/src/scenes/Scene07Architecture.tsx:451-457` | `Text` (`CONCEPT_NOTE`, L86) | `S07-SH01`..`S07-SH03` | `f2046–2359` | `"CONCEPTUAL ARCHITECTURE · illustrative, not a live retrieval trace"` | **F** | Clarifies that `AST-GFX-002/007/008/009` planes are architectural concepts, not live telemetry | None (Conceptual Graphic) | Both | **Recommended Yes (or clean subtitle)** | Keep as clean editorial footnote (already styled as subtle secondary mono text, not a hazard `INTERNAL PLACEHOLDER` bar) to protect against telemetry misinterpretation |
| 20 | `11_Remotion/src/scenes/Scene07Architecture.tsx:386-390` | Empty `CITE-01` / `CITE-02` dashed slots in `citations` Plane | `S07-SH03`..`S07-SH04` | `f2248–2362` | `2px dashed` dark border boxes reading `"CITE-01 · empty source slot"` and `"CITE-02 · empty source slot"` | **D** + **A** | `DEMO_EVIDENCE.cite01/02` are `null`; `S07` mirrors `S04` empty citation slots | `AST-MIS-UI-SCHOLAR` (`CITE-01`, `CITE-02`) | Both | Empty dashed slots: **No** | Replace with verified `CITE-01` / `CITE-02` document titles (or clean verified-source chip cards matching live Scholar output) once `A-01`/`CITE-*` are captured |
| 21 | `11_Remotion/src/scenes/Scene07Architecture.tsx:392` & `446` | `"shown where available"` (L392) & `SUB3` (L84, L446) | `S07-SH03` | `f2248–2362` & `f2258–2354` | `"shown where available"`; `"Citations where available · grounding checks support source review, not an accuracy guarantee"` | **E** | Mandatory non-guarantee & availability qualifier (`C-03`) | None (Claim Governance) | Both | **YES (Mandatory)** | **Keep permanently** in final film |
| 22 | `11_Remotion/src/scenes/Scene07Architecture.tsx:507-542` (`AdminConceptPanel` L415) | `AdminConceptPanel` + `DisclosureTab` (L508) + dashed upload zone (L514) + dashed progress bar (L523) + `"Illustrative folder labels · exact categories pending ADMIN-01"` (L539) | `S07-SH04` | `f2360–2459` | `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-ADMIN · conceptual admin view, not a product capture`; `2px dashed` upload dropzone; `2px dashed` progress bar; `"Processing status · live in product"`; `"Illustrative folder labels · exact categories pending ADMIN-01"` | **C** + **A** | `AST-MIS-UI-ADMIN` capture missing; also `AdminBrimPage.tsx` absent in current `SAP_BRIM_Ai` checkout (see §5) | `AST-MIS-UI-ADMIN` | Both | Dev tab, dashed progress bar, `"pending ADMIN-01"`: **No** | Replace `AdminConceptPanel` with approved isolated synthetic capture of `DocumentManagementPage` SSE upload + verified BRIM folder view (`ADMIN-01`); remove `DisclosureTab` & dashed progress bar in `FINAL_RELEASE` |
| 23 | `11_Remotion/src/scenes/Scene07Architecture.tsx:421` | `QualificationBadge` (`preliminaryKeywordTopicEvidence`) | `S07-SH04` | `f2360–2459` | `"Preliminary Keyword Topic Evidence"` | **E** | Mandatory claim qualification (`C-08`, `AGENTS.md §4`) | None (Claim Governance) | Both | **YES (Mandatory)** | **Keep permanently** whenever BRIM folder/topic evidence is depicted |
| 24 | `11_Remotion/src/scenes/Scene08KnowledgeHub.tsx:335` | `DisclosureTab` on Answer Card | `S08-SH01`..`S08-SH02` | `f2462–2603` | `INTERNAL PLACEHOLDER — NOT FINAL · A-01 · answer not captured · abstract lines` | **A** (caused by **D**) | `A-01` answer is `null`; answer card shows abstract gray bars | `AST-MIS-UI-SCHOLAR` (`A-01`) | Both | **No** | Populate real `A-01` answer excerpt (or approved `KnowledgeAnswerCard` capture) and remove `DisclosureTab` |
| 25 | `11_Remotion/src/scenes/Scene08KnowledgeHub.tsx:341` | `CITE-01` / `CITE-02` dashed badges on Answer Card | `S08-SH01`..`S08-SH02` | `f2462–2603` | `1.5px dashed` border pills reading `"CITE-01 · empty source slot"` and `"CITE-02 · empty source slot"` | **D** + **A** | `cite01` / `cite02` are `null` | `AST-MIS-UI-SCHOLAR` (`CITE-01`, `CITE-02`) | Both | Empty dashed pills: **No** | Populate with real verified `CITE-01/02` source titles once captured |
| 26 | `11_Remotion/src/scenes/Scene08KnowledgeHub.tsx:375-387` | Conceptual `SHARE-01` Modal + dashed field (L378) + `DisclosureTab` (L382) | `S08-SH01`..`S08-SH02` | `f2522–2599` | `1.5px dashed` `"CATEGORY · CHOSEN BY YOU"` field; `INTERNAL PLACEHOLDER — NOT FINAL · SHARE-01 · not captured` | **C** + **A** | `AST-MIS-UI-HUB` (`SHARE-01`) missing; see §5 note on `SharePromptModal` one-click UI vs category field | `AST-MIS-UI-HUB` (`SHARE-01`) | Both | Dashed field & dev tab: **No** | Capture live `SharePromptModal` (`OrganisationShare` / `"Org"` click) + `KnowledgeAnswerDrawer` category selection on demo tenant; update `S08` UI to match verified live app UX and remove `DisclosureTab` |
| 27 | `11_Remotion/src/scenes/Scene08KnowledgeHub.tsx:264-325` | Conceptual Org Hub Shell + `DisclosureTab` (L265) + dashed dock slot (L280) + dashed right slots (L283, L287) + `"not captured"` row (L154, L312) | `S08-SH02`..`S08-SH03` | `f2612–2905` (`L283` `f2612–2761`; `L154` `f2778–2905`) | `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-HUB · HUB-01 · conceptual view, not a capture` (switches at `f2750` to `HUB-01 · two-user flow not captured`); `2px dashed` apricot dock slot; two `2px dashed` slots reading `"Shared-answer slot · conceptual"`; Collaborate note `"comments and reactions · not captured"` | **C** + **A** + **G** | `AST-MIS-UI-HUB` (`HUB-01` + two-user flow) missing (`RC-P0-02`, `RC-P0-05`) | `AST-MIS-UI-HUB` (`HUB-01`) | Both | Dev tab, dashed slots, `"not captured"`: **No** | Capture two-user synthetic org Hub flow (`/app/organisation`, `KnowledgeHubView` + `KnowledgeAnswerDrawer` likes/comments); replace shell with real capture (or verified conceptual Hub with clean synthetic items) and strip dev annotations |
| 28 | `11_Remotion/src/scenes/Scene08KnowledgeHub.tsx:367`, `403`, `348`, `396-398` | `QualificationBadge` (`separateTeamAction`) & `SUB1`–`SUB3` | `S08-SH01`..`S08-SH03` | `f2470–2909` (`SUB3` `f2780–2905`) | `"Separate Team Action"`; `"You choose what to share · nothing is published automatically"`; `"Answers appear here only when a member chooses to share them"`; `"Within your organisation workspace · member access not yet runtime-verified"` | **E** (`Separate Team Action`, `SUB1`, `SUB2`) & **G** (`SUB3`) | Mandatory intentional-sharing boundary (`C-06`) + unverified member access disclosure (`RC-P0-05`) | `AST-MIS-UI-HUB` (for `SUB3`) | Both | `Separate Team Action`, `SUB1`, `SUB2`: **YES**; `SUB3` `"not yet runtime-verified"`: **Until verified** | Keep `Separate Team Action` and non-auto-share lines permanently; update `SUB3` only after two-user org access enforcement is runtime-verified |
| 29 | `11_Remotion/src/scenes/Scene09Understanding.tsx:355` | `Text` (`DISCLOSURE`, L70) | `S09-SH01`..`S09-SH03` | `f2918–3127` | `"CONCEPTUAL NARRATIVE SUMMARY · illustrative cards, not product captures"` | **A** / **F** | Defensive internal disclosure on S09's symbolic triad | None (Conceptual Scene) | Both | **No** (for final film) | Remove this dev-style uppercase disclaimer in `FINAL_RELEASE` once `CITE-01/02` in `EvidenceContent` are resolved (S09 is intentionally a conceptual brand-bridge motion graphic) |
| 30 | `11_Remotion/src/scenes/Scene09Understanding.tsx:197-199` | `CITE-01` / `CITE-02` dashed badges in `EvidenceContent` | `S09-SH01`..`S09-SH03` | `f2925–3126` | `1.5px dashed` pills reading `"CITE-01 · empty source slot"` and `"CITE-02 · empty source slot"` | **D** + **A** | `cite01` / `cite02` are `null` | `AST-MIS-UI-SCHOLAR` (`CITE-01`, `CITE-02`) | Both | Empty dashed slots: **No** | Populate with verified `CITE-01/02` document labels once Scholar evidence is approved |
| 31 | `11_Remotion/src/scenes/Scene09Understanding.tsx:213` | `QualificationBadge` (`separateTeamAction`) in `HubContent` | `S09-SH01`..`S09-SH03` | `f2910–3126` | `"Separate Team Action"` | **E** | Continues `S08` shared-card qualification across `T-08` | None (Claim Governance) | Both | **YES (Mandatory)** | **Keep permanently** |
| 32 | `11_Remotion/src/scenes/Scene10BrandFinale.tsx:196-204`, `LogoSlot.tsx:25-30` | `LogoSlot` + `wordmarkPlaceholder` (`"RevClyra"` temporary display type) | `S10-SH02`..`S10-SH03` | `f3310–3599` (static hold `f3450–3599`) | `"RevClyra"` in Manrope 188 px; `2px dashed` lavender border (`1240×250`); `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-LOGO-01 / AST-MIS-LOGO-03 · temporary display type, not the official logo`; no `RC` monogram | **B** + **A** | Official vector/transparent logo masters not supplied (`DEC-11`); `obj.s10.rcMonogram` drives slot only | `AST-MIS-LOGO-01`, `AST-MIS-LOGO-03` | Both | Temp type, dashed border, & tab: **No** (replace with official logo) | Replace `LogoSlot` children with staged official light-BG `RC` monogram + `RevClyra` wordmark (`AST-MIS-LOGO-01` / `AST-MIS-LOGO-03`), restoring `RC` monogram entrance (`f3310–3348`) -> wordmark (`f3342–3376`) -> tagline + lime inner arc (`f3380–3428`) -> 150-frame static hold (`f3450–3599`); `LogoSlot` hides dashed border & tab automatically when manifest resolves |

### 2.2 Non-Film & Internal-QA Compositions in `11_Remotion/src/`

| Exact File & Line | Component / Composition | Visible Text / Element | Type | Appears in Main / Silent? | Resolution |
|---|---|---|---|---|---|
| `11_Remotion/src/components/PlaceholderFrame.tsx:12-33` | `PlaceholderFrame` | Striped hazard frame + `INTERNAL PLACEHOLDER — NOT FINAL`, `slot · assetId`, `missing.name`, `note` | **A / H** | **No** (only mounted in `SceneScaffold` & `RevClyraFoundationPreview`) | Keep for `INTERNAL_PREVIEW` / foundation QA compositions; never mount in `FINAL_RELEASE` masters |
| `11_Remotion/src/scenes/SceneScaffold.tsx:18-48` | `SceneScaffold` | `FOUNDATION SCAFFOLD · ...` + `PlaceholderFrame` | **H** | **No** (superseded in `sceneRegistry.ts` by `Scene01`–`Scene10`) | Keep unused by master timelines or exclude from `FINAL_RELEASE` validation |
| `11_Remotion/src/compositions/RevClyraFoundationPreview.tsx:66,81,105,110,174,201,227,237` | `RevClyraFoundationPreview` + `SafeAreaGuides` | 5 `<PlaceholderFrame>` instances, `PLACEHOLDER_LABEL` text/header, `2px dashed` safe-area guides | **H** | **No** (separate composition in `Root.tsx`) | Internal dev test reel only; exclude from public release |
| `11_Remotion/src/compositions/GraphicsPreviewSheet.tsx:19,30` | `GraphicsPreviewSheet` | `INTERNAL — NOT FOR DISTRIBUTION` header + `1.5px dashed` SVG bounds outline | **H** | **No** (QA `Still` in `Root.tsx`) | Internal QA still only |

### 2.3 Placeholder Type Classification Summary

| Group | Category | Count in Master Film (`S01`–`S10`) | Examples in Current Build | Final Film Disposition |
|---|---|---:|---|---|
| **A** | Development-only annotation | 15+ elements across 8 scenes | `DisclosureTab` (`INTERNAL PLACEHOLDER — NOT FINAL`), `LogoSlot` dashed border, dashed empty slot borders, `"not captured"`, `"pending ADMIN-01"`, `S09` `"CONCEPTUAL NARRATIVE SUMMARY"` | **Remove completely** in `FINAL_RELEASE` once underlying B/C/D/G dependencies are resolved |
| **B** | Missing logo or branding asset | 2 scenes (`S02`, `S10`) | Temporary `Manrope` `"RevClyra"` display type, missing `RC` monogram | **Replace** with official brand-owner `AST-MIS-LOGO-01` & `AST-MIS-LOGO-03` |
| **C** | Missing authentic product screenshot | 5 UI slots (`CHAT`, `SCHOLAR`, `MODES`, `ADMIN`, `HUB`) across `S02`–`S05`, `S07`, `S08` | `ConceptualComposer`, `AdminConceptPanel`, conceptual `SHARE-01` modal & Hub shell | **Replace** with isolated synthetic runtime captures (or owner-approved stylized framing grounded in verified captures) |
| **D** | Missing answer or citation evidence | 3 slots (`A-01`, `CITE-01`, `CITE-02`) across `S04`, `S07`, `S08`, `S09` | Abstract gray/lavender stream bars (`A-01`), empty `CITE-01`/`CITE-02` slots | **Populate** strictly from live verified Scholar run with BRIM reviewer sign-off |
| **E** | Mandatory product qualification | 6 placements across `S04`–`S09` | `Model-Only (Unverified)`, `Preliminary Keyword Topic Evidence`, `Separate Team Action`, `"not an accuracy guarantee"`, `"shown where available"`, `"answers depend on the indexed documentation"` | **KEEP PERMANENTLY** — never classify as removable dev placeholders |
| **F** | Conceptual architecture explanation | 3 scenes (`S01`, `S06`, `S07-SH01..03`, `S09` graphics) | `DocCard`, `ModuleCard`, domain banners/paths, `AST-GFX-002/007/008/009`, `"CONCEPTUAL ARCHITECTURE · illustrative, not a live retrieval trace"`, triad convergence & horizon arc | **KEEP** (no dev hazard banner needed; `S07` subtitle protects against telemetry misinterpretation) |
| **G** | Unverified product interaction | 5 disclosures (`S03`, `S04`, `S05`, `S08`) | `Q-01` proposed candidate (`DEC-08`), `"not runtime-verified"` lines (`S03`, `S04`, `S05`), `"member access not yet runtime-verified"` (`S08`) | **KEEP while unverified**; retire individual `"not runtime-verified"` notices **only after** live runtime verification passes on isolated demo build |
| **H** | Other (non-film QA compositions) | 3 compositions (`RevClyraFoundationPreview`, `SceneScaffold`, `GraphicsPreviewSheet`) | `PlaceholderFrame`, `SafeAreaGuides` | Internal QA only; not part of Main Film or Silent Exhibition |

---
## 3. Scene-by-Scene Analysis (`S01`–`S10`)

### S01 — The Complexity (`f0–359`, `Scene01Complexity.tsx`)
- **Current Visual Theme:** `env.offWhiteClarity` (`#FCFCFD` + lavender/sky ambient light + Signature Lavender `#C9B8FA` opening band + 4 domain colors).
- **Placeholder Count:** `0`.
- **Visible Dev Annotations / Dashed Borders / Temp Branding:** None.
- **Missing Product Assets / Evidence:** None.
- **Required Permanent Qualifications:** None.
- **Existing Assets Available:** `AST-FNT-001/002`, `AST-GFX-001` (`DocCard`), `AST-GFX-003..006` (`ModuleCard`).
- **Remaining Owner Inputs:** Formal `Gate C` visual sign-off on v2 SVG colors and typography (`DEC-02`), plus decision on `RC-P2-09` (optional V2 polish).
- **Conceptual Motion Graphics (No Dev Annotation Needed):** Fragmented baseline type, 3-plane document stack (`DocCard`), and blurred-to-sheared domain tiles (`ModuleCard`).
- **Recommended Final Visual Treatment:** **Ready for `FINAL_RELEASE` as-is** (already owner-approved for internal production as S01 V2 benchmark; requires only `Gate C` typography/v2-SVG sign-off and Phase 15 audio).

### S02 — Introducing RevClyra (`f360–749`, `Scene02Introduction.tsx`)
- **Current Visual Theme:** `env.lavenderReveal` (`#F6F2FF` + white radial bloom + 45° translucent planes).
- **Placeholder Count:** `3` (`LogoSlot` temp wordmark + dashed border + tab; `AST-MIS-UI-CHAT` `DisclosureTab`; conceptual workspace + `ConceptualComposer`).
- **Visible Dev Annotations:**
  - `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-LOGO-01 / AST-MIS-LOGO-03 · temporary display type, not the official logo` (`f384–473`).
  - `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-CHAT · conceptual workspace reconstruction, not a product capture` (`f596–749`).
- **Dashed Borders:** `2px dashed` lavender border around `LogoSlot` (`f384–473`).
- **Temporary Branding Elements:** `Manrope` `240 px` `"RevClyra"` display type (`f384–597`), no `RC` monogram.
- **Missing Product Assets:** `AST-MIS-LOGO-01`, `AST-MIS-LOGO-03`, `AST-MIS-UI-CHAT`.
- **Missing Evidence:** None.
- **Required Permanent Qualifications:** None.
- **Existing Assets Available:** `AST-FNT-001/002`. (`AST-BRD-001` is reference-only and cannot be used.)
- **Remaining Owner Inputs:** Official light-BG vector/transparent logo & isolated `RC`/wordmark (`AST-MIS-LOGO-01`, `AST-MIS-LOGO-03`); isolated `/app` chat workspace capture (`AST-MIS-UI-CHAT`).
- **Recommended Final Visual Treatment:** `SH01`: reveal official `RC | RevClyra` lockup cleanly on `#F6F2FF` (add a subtle off-white plate behind the teal/orange/mint mark only if contrast check requires); `SH02`: keep 4-color `SOM/CC/CI/FI-CA` band (`SAP BRIM AI Knowledge Assistant`); `SH03`: transition into verified `/app` chat workspace/composer capture (`AST-MIS-UI-CHAT`) with `FINAL_RELEASE` mode suppressing dev tabs.

### S03 — The Question (`f750–989`, `Scene03Question.tsx`)
- **Current Visual Theme:** `env.lavenderSoft` (`#F6F2FF` surrounding white workspace window).
- **Placeholder Count:** `4` (`AST-MIS-UI-CHAT` `DisclosureTab`, `ConceptualComposer`, `Q-01` `DisclosureTab`, `EVIDENCE_LINE` unverified note).
- **Visible Dev Annotations:**
  - `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-CHAT · conceptual workspace reconstruction, not a product capture` (`f750–989`).
  - `INTERNAL PLACEHOLDER — NOT FINAL · Q-01 (DEC-08) · proposed demo question · not runtime-verified` (`f826–989`).
  - `"Scholar mode · source-verified implementation · not runtime-verified"` (`f784–837`, Type **G**).
- **Dashed Borders:** None.
- **Temporary Branding Elements:** None (workspace top strip uses 4 BRIM domain colors).
- **Missing Product Assets:** `AST-MIS-UI-CHAT`.
- **Missing Evidence:** Runtime verification of `Q-01` submission (`DEC-08`).
- **Required Permanent Qualifications:** Accurate Scholar framing (`"Scholar Mode • Retrieved & Grounded"`).
- **Existing Assets Available:** `AST-FNT-001/002/003`.
- **Remaining Owner Inputs:** Live isolated `/app` capture of Scholar selection + typing & submitting `Q-01` (`AST-MIS-UI-CHAT`); final `Q-01` runtime sign-off (`DEC-08`).
- **Recommended Final Visual Treatment:** Replace conceptual composer window with authentic `AST-MIS-UI-CHAT` capture (or keep high-legibility frameless crop of the real composer synchronized to cursor click `CUE-08` `f780` and submit `CUE-10` `f950`), remove both `DisclosureTab`s in `FINAL_RELEASE`, and retire `"not runtime-verified"` once verified live.

### S04 — Intelligence in Action (`f990–1439`, `Scene04Intelligence.tsx`)
- **Current Visual Theme:** `env.productNeutral` (`#F5F5F7` + white conversation container + lavender AI, lime evidence, sky info).
- **Placeholder Count:** `6` (`AST-MIS-UI-CHAT` `DisclosureTab`, `Q-01` `DisclosureTab`, `A-01` abstract stream + `DisclosureTab` + dashed width guide, `CITE-01/02` empty `SourceSlot`s + `DisclosureTab`s, `STREAM_EVIDENCE` unverified subline, plus permanent `BADGE_QUALIFIER`).
- **Visible Dev Annotations:**
  - `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-CHAT · ...` (`f990–1439`).
  - `INTERNAL PLACEHOLDER — NOT FINAL · Q-01 (DEC-08) · ...` (`f990–1439`).
  - `INTERNAL PLACEHOLDER — NOT FINAL · A-01 · AST-MIS-UI-SCHOLAR · answer not captured · reserved answer area` (`f1004–1439`).
  - `INTERNAL PLACEHOLDER — NOT FINAL · CITE-01 · empty source slot` & `CITE-02 · empty source slot` + `"Source slot — not yet captured"` (`f1215–1439`).
  - `"Scholar streaming · source-verified implementation · not runtime-verified · pacing illustrative, not measured"` (`f1018–1085`, Type **G**).
- **Dashed Borders:** `1.5px dashed` gray width guide inside `A-01` panel (`Scene04Intelligence.tsx:322`).
- **Temporary Branding Elements:** None.
- **Missing Product Assets:** `AST-MIS-UI-CHAT`, `AST-MIS-UI-SCHOLAR`.
- **Missing Evidence:** `Q-01` live confirmation, `A-01` verified Scholar response (`<= 35` words), `CITE-01` / `CITE-02` genuine source citations.
- **Required Permanent Qualifications:** `"Grounding check aids verification"` / `"supports source review · not an accuracy guarantee"` (`f1330–1439`, **MUST REMAIN**).
- **Existing Assets Available:** `AST-FNT-001/002/003`, `AST-GFX-009` path geometry (vectorized inline).
- **Remaining Owner Inputs:** Isolated live Scholar run with cleared synthetic BRIM corpus; SAP BRIM reviewer sign-off on `A-01` excerpt & `CITE-01/02`; screen capture of live stream & `CitationModal`; confirm non-admin visibility of citations.
- **Recommended Final Visual Treatment:** Replace abstract stream bars and empty `SourceSlot`s with verified `A-01` streamed answer & real `CITE-01/02` document cards/capture; re-verify `4.0 s` (`120 f`) reading hold `S04-SH02`; strip all `DisclosureTab`s and dashed guide in `FINAL_RELEASE`; **preserve** `"Grounding check aids verification / supports source review · not an accuracy guarantee"`.

### S05 — Scholar and Sprint (`f1440–1709`, `Scene05Modes.tsx`)
- **Current Visual Theme:** `env.offWhiteClarity` (`#FCFCFD`) expanding into full-bleed Lavender (`#E9DFFF`) Scholar vs. Lime (`#E7F5C4`) Sprint, contracting into Signature Ink (`#232323`) anchor.
- **Placeholder Count:** `3` (`AST-MIS-UI-MODES` `DisclosureTab`, `SCHOLAR_QUAL` unverified text, plus permanent `Model-Only (Unverified)` badge — and `f1440–1449` receding `S04` frame).
- **Visible Dev Annotations:**
  - `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-MODES · conceptual mode reconstruction, not a product capture` (`f1448–1709`).
  - `"source-verified implementation · not runtime-verified"` (`f1538–1637`, Type **G**).
- **Dashed Borders:** None in `S05` itself (a `dashed` stroke `strokeDasharray="4 14"` in `SprintGraphic` L222 is an intentional motion-graphic exploration arc, **Type F**, not a placeholder border).
- **Temporary Branding Elements:** None.
- **Missing Product Assets:** `AST-MIS-UI-MODES` (live `ModeToggle` capture; note `ModeToggle.tsx` currently displays `"High"` rather than `"Scholar | Sprint"`).
- **Missing Evidence:** Runtime verification of Scholar and Sprint modes.
- **Required Permanent Qualifications:** **`Model-Only (Unverified)`** neutral pill (`QualificationBadge kind="modelOnlyUnverified"`, continuously visible `f1451–1709`, `DEC-09`, `DEC-15` — **MUST REMAIN**).
- **Existing Assets Available:** `AST-FNT-001/002/003`.
- **Remaining Owner Inputs:** Resolve `ModeToggle` UI label discrepancy (`"High"` vs `"Scholar | Sprint"`) and supply `AST-MIS-UI-MODES` live capture (or formally approve `SH02`–`SH03` conceptual split-screen motion graphics once `SH01` toggle is verified).
- **Conceptual Motion Graphics (No Dev Annotation Needed):** `ScholarGraphic` (3 conceptual sheets + retrieval lens) and `SprintGraphic` (lone node + dotted exploration arc) in `SH02`, plus `SH03` ink anchor.
- **Recommended Final Visual Treatment:** Pair `SH01` with verified `ModeToggle` UI (or owner-approved clean toggle matching verified app labels), remove `AST-MIS-UI-MODES` `DisclosureTab`, retire `"not runtime-verified"` once verified, and **strictly preserve** the neutral `Model-Only (Unverified)` badge.

### S06 — SAP BRIM Knowledge Domains (`f1710–2009`, `Scene06BrimDomains.tsx`)
- **Current Visual Theme:** `env.offWhiteClarity` (`#FCFCFD`) + 4 domain banners (`SOM` lavender, `CC` lime, `CI` apricot, `FI-CA` sky).
- **Placeholder Count:** `0` scene-owned (`f1710–1721` shows receding `S05` frame during `T-05`).
- **Visible Dev Annotations / Dashed Borders / Temp Branding:** None owned by `S06`.
- **Missing Product Assets / Evidence:** None (uses staged `AST-GFX-003..006`).
- **Required Permanent Qualifications:** `"Specialist SAP BRIM domain focus · answers depend on the indexed documentation"` (`f1740–1927`, **MUST REMAIN**).
- **Existing Assets Available:** `AST-FNT-001/002/003`, `AST-GFX-003..006` (`ModuleCard`).
- **Remaining Owner Inputs:** Formal `Gate C` review of v2 module colors/SVGs (`DEC-02`, `REVCLYRA_ASSET_MANIFEST.json`).
- **Conceptual Motion Graphics (No Dev Annotation Needed):** Unfolding 4-domain banners, `ModuleCard` tiles, bundled paths into `T-06`.
- **Recommended Final Visual Treatment:** **Ready for `FINAL_RELEASE` once `S05` recedes cleanly without `DisclosureTab`** and `Gate C` v2 SVG/typography review is signed off.

### S07 — Behind the Intelligence (`f2010–2459`, `Scene07Architecture.tsx`)
- **Current Visual Theme:** `env.graphiteCinematic` (`#19191D` + subtle lavender studio bloom, selective dark scene).
- **Placeholder Count:** `4` (`CONCEPT_NOTE` architectural clarity line, empty `CITE-01/02` dashed slots in `SH03`, `AdminConceptPanel` `AST-MIS-UI-ADMIN` `DisclosureTab` + dashed dropzone/progress bar + `"pending ADMIN-01"` note in `SH04`, plus permanent `Preliminary Keyword Topic Evidence` badge and `SUB3`).
- **Visible Dev Annotations:**
  - `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-ADMIN · conceptual admin view, not a product capture` (`f2360–2459`).
  - `"Illustrative folder labels · exact categories pending ADMIN-01"` (`f2360–2459`).
  - `"CITE-01 · empty source slot"` / `"CITE-02 · empty source slot"` (`f2248–2362`).
  - `"CONCEPTUAL ARCHITECTURE · illustrative, not a live retrieval trace"` (`f2046–2359`, Type **F**).
- **Dashed Borders:** `2px dashed` borders on `CITE-01/02` slots (`L387`), upload dropzone (`L514` — dropzone UI metaphor, though empty), and empty progress bar (`L523`).
- **Temporary Branding Elements:** None.
- **Missing Product Assets:** `AST-MIS-UI-ADMIN` (`SH04`).
- **Missing Evidence:** `CITE-01/02` (`SH03`), synthetic admin SSE upload & BRIM folder verification (`SH04`).
- **Required Permanent Qualifications:**
  - **`Preliminary Keyword Topic Evidence`** badge (`f2360–2459`, **MUST REMAIN**).
  - `"Citations where available · grounding checks support source review, not an accuracy guarantee"` (`f2258–2354`, **MUST REMAIN**).
  - `"shown where available"` (`f2248–2362`, **MUST REMAIN**).
- **Existing Assets Available:** `AST-FNT-001/002/003`, `AST-GFX-002` (corpus plane), `AST-GFX-007` (retrieval plane), `AST-GFX-008` (grounding plane), `AST-GFX-015` (graphite glow).
- **Remaining Owner Inputs:** Clarify which build/branch hosts `AdminBrimPage.tsx` (absent from current `D:\Clyptus\SAP_BRIM_Ai` checkout); supply synthetic `ADMIN-01` SSE upload + BRIM folder capture; supply verified `CITE-01/02` sources.
- **Conceptual Motion Graphics (No Dev Annotation Needed):** `SH01–SH03` 2.5D pipeline (`AST-GFX-002/007/008` + spine + retrieved-context arc); keep subtle `CONCEPTUAL ARCHITECTURE` footer or approved non-telemetry phrasing.
- **Recommended Final Visual Treatment:** Keep `SH01–SH03` conceptual pipeline; populate `SH03` `CITE-01/02` slots with verified citation titles (removing dashed `"empty source slot"` text); replace `SH04` `AdminConceptPanel` with verified `ADMIN-01` capture (`DocumentManagementPage` SSE + BRIM folders), stripping `DisclosureTab` and `"pending ADMIN-01"` while **preserving** `Preliminary Keyword Topic Evidence` and non-guarantee copy.

### S08 — Knowledge, Connected (`f2460–2909`, `Scene08KnowledgeHub.tsx`)
- **Current Visual Theme:** `env.apricotCollab` (`#FFF5EE` + warm sunrise wash + white Hub cards).
- **Placeholder Count:** `6` (`A-01` `DisclosureTab`, `CITE-01/02` dashed pills, `SHARE-01` `DisclosureTab` + dashed category box, `AST-MIS-UI-HUB` `DisclosureTab` + dashed dock/right slots + `"not captured"` Collaborate note, plus permanent `Separate Team Action` & `SUB3` unverified access line).
- **Visible Dev Annotations:**
  - `INTERNAL PLACEHOLDER — NOT FINAL · A-01 · answer not captured · abstract lines` (`f2462–2603`).
  - `"CITE-01 · empty source slot"` / `"CITE-02 · empty source slot"` (`f2462–2603`).
  - `INTERNAL PLACEHOLDER — NOT FINAL · SHARE-01 · not captured` (`f2522–2599`).
  - `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-UI-HUB · HUB-01 · conceptual view, not a capture` -> `HUB-01 · two-user flow not captured` (`f2612–2905`).
  - `"Shared-answer slot · conceptual"` (`f2612–2761`).
  - `"comments and reactions · not captured"` (`f2778–2905`).
  - `"Within your organisation workspace · member access not yet runtime-verified"` (`f2780–2905`, Type **G**).
- **Dashed Borders:** `1.5px dashed` on `CITE-01/02` (`L341`) and `SHARE-01` category box (`L378`); `2px dashed` on dock slot (`L280`) and 2 right Hub slots (`L283`).
- **Temporary Branding Elements:** None.
- **Missing Product Assets:** `AST-MIS-UI-HUB` (`SHARE-01`, `HUB-01`, two-user flow), `AST-MIS-UI-SCHOLAR` (`A-01`, `CITE-01/02`).
- **Missing Evidence:** Verified `A-01` & `CITE-01/02`; two-user Knowledge Hub share, search, open, like/comment, and permission enforcement (`RC-P0-05`, `C-06`).
- **Required Permanent Qualifications:** **`Separate Team Action`** (`f2470–2909`, **MUST REMAIN**), `"You choose what to share · nothing is published automatically"`, `"Answers appear here only when a member chooses to share them"`.
- **Existing Assets Available:** `AST-FNT-001/002/003`, `AST-GFX-010` / `AST-GFX-013` geometry (inline SVG).
- **Remaining Owner Inputs:** Two synthetic org user demo accounts; live two-user capture of `SharePromptModal` / `"Org"` action (`SHARE-01`) and `/app/organisation` `KnowledgeHubView` + `KnowledgeAnswerDrawer` (`HUB-01`); align `SHARE-01` category UI with actual `SharePromptModal` behavior.
- **Recommended Final Visual Treatment:** Replace conceptual card/modal/Hub reconstructions with verified captures (`A-01`, `CITE-01/02`, `SHARE-01`, `HUB-01` two-user flow); remove all `DisclosureTab`s, dashed empty slots, and `"not captured"` labels in `FINAL_RELEASE`; **preserve** `Separate Team Action` and update `SUB3` only after two-user permission verification passes.

### S09 — Collective Understanding (`f2910–3149`, `Scene09Understanding.tsx`)
- **Current Visual Theme:** `env.spectrumConvergence` (`#FCFCFD` + `signatureSpectrum` gradient wash, wiping to `env.offWhiteClarity` via horizon arc).
- **Placeholder Count:** `2` (`DISCLOSURE` uppercase conceptual banner; `CITE-01/02` dashed empty pills in `EvidenceContent`; plus carried `Separate Team Action` badge).
- **Visible Dev Annotations:**
  - `"CONCEPTUAL NARRATIVE SUMMARY · illustrative cards, not product captures"` (`f2918–3127`, Type **A/F**).
  - `"CITE-01 · empty source slot"` / `"CITE-02 · empty source slot"` (`f2925–3126`).
- **Dashed Borders:** `1.5px dashed` around `CITE-01` and `CITE-02` pills inside `EvidenceContent` (`L197`).
- **Temporary Branding Elements:** None.
- **Missing Product Assets:** None directly (`S09` is conceptual), except `CITE-01/02` data dependency from `AST-MIS-UI-SCHOLAR`.
- **Missing Evidence:** `CITE-01/02` content (`A-01` / `Q-01` are shown as clean abstract card geometry in `QuestionContent` and `HubContent`).
- **Required Permanent Qualifications:** **`Separate Team Action`** on the `Team Hub` card (`L213`, **MUST REMAIN**).
- **Existing Assets Available:** `AST-FNT-001/002/003`, `AST-GFX-012` geometry (inline spectrum horizon arc).
- **Remaining Owner Inputs:** `CITE-01/02` verified labels (via `S04`), plus playback review (`RC-P2-11`) and `Gate C` approval of conceptual triad.
- **Conceptual Motion Graphics (No Dev Annotation Needed):** Symbolic 3-card triad (`Question`, `Evidence`, `Team Hub`), convergence fan & strands, and rising horizon arc wipe.
- **Recommended Final Visual Treatment:** Populate `CITE-01/02` labels in `EvidenceContent` (removing dashed `"empty source slot"` boxes), remove the uppercase `"CONCEPTUAL NARRATIVE SUMMARY..."` dev banner in `FINAL_RELEASE`, and **preserve** `Separate Team Action`.

### S10 — The Clarity Moment (`f3150–3599`, `Scene10BrandFinale.tsx`)
- **Current Visual Theme:** `env.offWhiteClarity` (`#FCFCFD` + `offWhiteSweep` + spectrum hairline/horizon arc + lime inner arc).
- **Placeholder Count:** `1` (`LogoSlot` wrapping temporary `Manrope` `"RevClyra"` display type with dashed border & `DisclosureTab`, missing `RC` monogram).
- **Visible Dev Annotations:**
  - `INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-LOGO-01 / AST-MIS-LOGO-03 · temporary display type, not the official logo` (`f3310–3599`, including static hold `f3450–3599`).
- **Dashed Borders:** `2px dashed` lavender border (`1240 × 250 px`) around `LogoSlot` (`f3310–3599`).
- **Temporary Branding Elements:** `Manrope 800` `188 px` `"RevClyra"` (`obj.s10.wordmarkPlaceholder`), no `RC` monogram drawn.
- **Missing Product Assets:** `AST-MIS-LOGO-01`, `AST-MIS-LOGO-03`.
- **Missing Evidence:** None.
- **Required Permanent Qualifications:** Verbatim tagline `"Revenue intelligence, made clear."`.
- **Existing Assets Available:** `AST-FNT-001` (`Complex knowledge. A clearer perspective.` & tagline), `AST-GFX-012` geometry (inline arcs). (`AST-BRD-001` reference-only, cannot render.)
- **Remaining Owner Inputs:** Official light-BG vector/transparent logo + isolated `RC` monogram & `RevClyra` wordmark (`AST-MIS-LOGO-01`, `AST-MIS-LOGO-03`); owner playback check of `RC-P2-01` (`f3152–3182` hairline timing).
- **Recommended Final Visual Treatment:** Render official `RC` monogram (`f3310–3348`) and official `RevClyra` wordmark (`f3342–3376`, `AST-MIS-LOGO-03` / `AST-MIS-LOGO-01` unchanged colors) inside `LogoSlot` with zero dashed border or `DisclosureTab`; settle tagline + lime inner arc by `f3428` and re-verify **150 / 150 byte-identical hold frames** (`f3450–3599`) in both Main and Silent masters.

---

## 4. Logo Asset Findings

### 4.1 Existing Brand & Legacy Logo Assets Inspected

| Asset ID / Source | Actual Filename | Exact Path | Format | Dimensions | Transparency | Manifest Status | Approval Status | Usable in `S02` & `S10`? | Owner Confirmation Required? |
|---|---|---|---|---|---|---|---|---|---|
| `AST-BRD-001` | `RevClyra Brand Identity_ Flat and 3D.png` | `c:\Users\Pandav Monika\OneDrive\Desktop\launch video\RevClyra Brand Identity_ Flat and 3D.png` (and identical copy at `08_Assets/Brand/Brand_References/RevClyra Brand Identity_ Flat and 3D.png`) | PNG | `1774 × 887 px` (`2,287,925 B`) | **Opaque** (baked flat light upper panel + 3D dark pedestal lower panel) | `availableAssets` (`REFERENCE_APPROVED`) | Internal reference only; public broadcast rights pending; blocked by `NEVER_RENDER` in `assets.ts:34` | **No** — cannot be cropped or traced without background contamination or violating `AGENTS.md §5` | Yes (must supply isolated vector/transparent masters + confirm broadcast rights) |
| `AST-REJ-001` | `clyptusap-logo.png`, `clyptusap-logo-darktext.png`, `clyptusap-icon.png`, `company-logo.png` | `D:\Clyptus\SAP_BRIM_Ai\frontend\src\assets\` (and `.webp` variants in `SAP_BRIM_AI_Frontend`) | PNG / WebP | `1024×648` / `648×648` (from Phase 0 audit) | Transparent | `rejectedAssets` (`REJECTED_ASSET`) | **Rejected** (superseded `Clyptus.AI` branding) | **No** (strictly prohibited) | No |

### 4.2 Missing Logo Asset Register (`AST-MIS-LOGO-01..03`)

| Missing Asset ID | Manifest Name | Intended Scenes in Manifest | Required Under Signature Multicolor (`DEC-01`, `DEC-10`)? | Audit Findings & Notes |
|---|---|---|---|---|
| **`AST-MIS-LOGO-01`** | RevClyra Vector Full Lockup (Light BG) | `S10` (and `S02` per `Scene02Introduction.tsx:88`) | **YES — Mandatory** | Both `S02` (`env.lavenderReveal`, `#F6F2FF` light stage) and `S10` (`env.offWhiteClarity`, `#FCFCFD` light stage) are light backgrounds. Primary full lockup (`RC \| RevClyra` + tagline option) with original teal `#073B3A`/orange `#FF6238`/mint `#9AC8B2` artwork (never recolored). Confirm contrast on `#F6F2FF` in `S02` (use clean white/off-white backing plate if needed per `REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md §9`). |
| **`AST-MIS-LOGO-02`** | RevClyra Vector Full Lockup (Dark BG) | Listed in manifest for `S02`, `S10` | **NO — Not currently required** | Leftover dependency from superseded Phase 3 dark-teal `S02` and `S10` stages. Neither `Scene02Introduction.tsx:88` nor `Scene10BrandFinale.tsx:57` references `AST-MIS-LOGO-02`. Only needed if the owner later restores a dark brand lockup scene or end card. |
| **`AST-MIS-LOGO-03`** | RevClyra Transparent PNG Exports & Isolated `RC` / Wordmark | `S02`, `S10` | **YES — Mandatory** | Required so `S10-SH02` can animate the `prim.brandReveal` sequence (`obj.s10.rcMonogram` -> `obj.s10.wordmarkPlaceholder` -> `obj.s10.taglineAndArc`), and `S02-SH01` can animate/dock the brand mark cleanly without tracing or approximating the `RC` monogram. |

---

## 5. Product Screenshot Findings

### 5.1 Existing Product Screenshots & Captures Found

| Location | Files Found | Associated Feature | Resolution | Availability | Approval Status | Sensitive Info / Claim Concerns | Suitable for Launch Film? | Target Scene / Shot |
|---|---|---|---|---|---|---|---|---|
| `08_Assets/Product_Captures/` | **0 files** (`Raw/`, `Approved/`, `Chat/`, `Scholar/`, `Sprint/`, `Citations/`, `Knowledge_Folders/`, `Admin/`, `Organisation_Hub/` all empty) | All UI workflows (`AST-MIS-UI-*`) | N/A | **0 / 6 captured** | Missing | N/A | **No** | `S02`–`S05`, `S07`, `S08` |
| `SAP_BRIM_Ai/docs/superpowers/specs/2026-11-24-*` (Phase 0 `43` spec PNGs) | **0 files on disk** | Historical overview / BRIM specs | N/A | **Absent** | Rejected (`AST-REJ-002`) | Account-like IDs & stale counts noted in Phase 0 | **No** | None |
| `D:\Clyptus\SAP_BRIM_AI_Frontend\.perf\` & `...\frontend\performance\results\` | `hub-1440.png`, `brim-cards-1440.png`, `baseline.png`, `info-features-1440.png`, etc. | Public marketing landing-page performance test screenshots | `1440px` / `768px` / `390px` | Exist in external repo | **Rejected (`AST-REJ-002`)** | Displays `Clyptus.AI` logo, `"Tenant #824"`, and prohibited `"hallucination-free"` marketing text | **No** (strictly prohibited) | None |
| `D:\Clyptus\Clyptus_Landing_Page\dist\product\*.webp` | `8` `.webp` marketing renders | Legacy landing page | Unknown | External | **Rejected (`AST-REJ-002`)** | Legacy `Clyptus.AI` branding & unverified renders | **No** | None |

### 5.2 Read-Only Inspection of `SAP_BRIM_Ai` Frontend Source (Capture & UI Alignment Findings)

Read-only inspection of `D:\Clyptus\SAP_BRIM_Ai\frontend\src` and `D:\Clyptus\SAP_BRIM_AI_Frontend\SAP_BRIM_Ai\frontend\src` revealed **four concrete UI-to-film mismatches** that must be accounted for before capturing or replacing conceptual scenes:

1. **Legacy Branding Active in App (`BrandLogo.tsx`, `WelcomeScreen.tsx`, `SharePromptModal.tsx`, `App.tsx`):**
   - `WelcomeScreen.tsx:31` renders `"Welcome to Clyptus AI"` with `clyptusap-icon.png`.
   - `BrandLogo.tsx:44-70` renders `clyptusap-logo.png` / `clyptusap-logo-darktext.png` (`Clyptusap.ai`).
   - `SharePromptModal.tsx:129` sets title `"SAP answer on Clyptus.AI"`.
   - **Capture Impact:** Captures from the unmodified `SAP_BRIM_Ai` repo will show `Clyptus.AI` branding unless an authorized **RevClyra-branded** isolated demo build is deployed (or the owner gives written approval to crop tightly around the composer/cards without modifying repo code).
2. **`ModeToggle.tsx` Renders `"High"` Instead of `"Scholar | Sprint"` (`S05`):**
   - `D:\Clyptus\SAP_BRIM_Ai\frontend\src\components\chat\ModeToggle.tsx:21-38` renders a single pill button labelled **`"High"`** with a `Zap` icon (`aria-label="High mode"`), toggling `ChatMode` (`'scholar' | 'sprint'`). `welcomeContent.ts:20-33` labels the two modes **`"RAG Pipeline"`** (`scholar`) and **`"Direct LLM"`** (`sprint`), whereas `LandingPage.tsx` still uses IDs `'scholar'` and `'sprint'`.
   - **Capture Impact:** A raw screenshot of `ModeToggle` in the current app will **not** show `"Scholar | Sprint"` text; the owner must clarify whether the isolated demo build will expose `"Scholar"` / `"Sprint"` labels or whether `S05` should depict the verified `"RAG Pipeline"` / `"Direct LLM"` / `"High"` control alongside conceptual explanation.
3. **`SharePromptModal.tsx` Uses One-Click Org Share Without a Category Dropdown (`S08-SH01`):**
   - `ChatMessage.tsx:472-493` has a one-click **`"Org"`** button (`Share with your organisation`), and `SharePromptModal.tsx:25-69` has a **`"Share to Knowledge Hub"`** button (`OrganisationShare`). Neither modal displays a `"CATEGORY · CHOSEN BY YOU"` dropdown at share time; category reclassification exists inside `KnowledgeAnswerDrawer.tsx:93-107` after opening the shared answer in `/app/organisation`.
   - **Capture Impact:** `S08-SH01` currently depicts a conceptual `SHARE-01` dialog with an empty dashed `"CATEGORY · CHOSEN BY YOU"` field (`Scene08KnowledgeHub.tsx:378`). Replacing it with an authentic capture requires capturing the actual `SharePromptModal` / `"Org"` action (and optionally `KnowledgeAnswerDrawer` topic assignment) and aligning `S08-SH01` copy/geometry to the real UI.
4. **`AdminBrimPage.tsx` Absent in Current Checkout (`S07-SH04`):**
   - `AdminDashboard.tsx:64-66` in `D:\Clyptus\SAP_BRIM_Ai` contains tabs `'organisations' | 'individuals' | 'documents' | 'sources' | 'sandbox' | 'system'`, with `DocumentManagementPage` mounted under `'documents'`. `AdminBrimPage.tsx` and `AdminBrimFolderPage.tsx` (documented in Phase 0 `BRIM_PRODUCT_SOURCE_AUDIT.md:53` and referenced in `Scene07Architecture.tsx:525`) are not present in `D:\Clyptus\SAP_BRIM_Ai\frontend\src\pages\admin\`, though `backend/app/api/organisations.py:298` defines `knowledge_categories`.
   - **Capture Impact:** The owner must confirm which deployed demo build/branch exposes the BRIM Knowledge Folders & `Preliminary Keyword Topic Evidence` view before `ADMIN-01` can be captured.

### 5.3 Missing Product Capture Slots Summary (`0 / 6` Captured)

| Asset ID | Feature | Required Capture / Evidence | Current Status | Sensitivity / Privacy Check Required | Target Scene / Shot |
|---|---|---|---|---|---|
| `AST-MIS-UI-CHAT` | `/app` Chat Workspace, `ChatInput`, `Q-01` entry & Submit | Empty `/app` chat + `Scholar` selected + approved `Q-01` typed & submitted | **MISSING** (`0/1`) | Scrub real emails, sidebar chat history, org names, tokens | `S02-SH02..03`, `S03-SH01..03` |
| `AST-MIS-UI-SCHOLAR` | Live `Scholar` streamed `A-01` + `CitationModal` (`CITE-01/02`) | Live SSE answer stream (`A-01` <= 35 w excerpt) + `CitationModal` / citations visible to practitioner role | **MISSING** (`0/1`) | Use cleared synthetic corpus only; verify non-admin citation visibility | `S04-SH01..04`, `S07-SH03`, `S08-SH01`, `S09-SH01` |
| `AST-MIS-UI-MODES` | `ModeToggle` (`Scholar` vs `Sprint` / `High`) | Clean UI capture of mode selection + mode descriptions | **MISSING** (`0/1`) | Confirm `"Scholar | Sprint"` vs `"High"` label on demo build | `S05-SH01..02` |
| `AST-MIS-UI-ADMIN` | `/admin` `DocumentManagementPage` SSE upload + BRIM Knowledge Folders (`ADMIN-01`) | Synthetic BRIM PDF upload -> live SSE progress -> BRIM folder view with `Preliminary Keyword Topic Evidence` | **MISSING** (`0/1`) | Synthetic doc only; zero stale counts; zero user/org PII; confirm `AdminBrimPage` availability | `S07-SH04` |
| `AST-MIS-UI-HUB` (`SHARE-01`, `HUB-01`) | `SharePromptModal` / `"Org"` button + `/app/organisation` `KnowledgeHubView` + `KnowledgeAnswerDrawer` | Two synthetic org accounts: User 1 shares `A-01`; User 2 searches, opens, likes/comments in Hub | **MISSING** (`0/2` flows) | Synthetic org & synthetic member names only; verify tenant isolation | `S08-SH01..03` |

---

## 6. Existing Asset Availability

All `25` active entries in `08_Assets/REVCLYRA_ASSET_MANIFEST.json` (`v1.2.0-phase8-partial-phase11-preview-sheet`) and `4` license records exist on disk with verified SHA-256 checksums (`23` staged into `11_Remotion/public/assets/`):

| Asset Group | Asset IDs | Location | Format & Count | Current Approval Status | Usable in Final Film? |
|---|---|---|---|---|---|
| **Display, Body & Mono Fonts** | `AST-FNT-001A/B` (`Manrope`), `AST-FNT-002A..D` (`DM Sans`), `AST-FNT-003A/B` (`JetBrains Mono`) | `08_Assets/Fonts/` & `11_Remotion/public/assets/Fonts/` | `8` `.woff2` files + `3` OFL notices (`4` total in `08_Assets/Fonts/Licenses/`) | `OFL_CLEARED_PENDING_STYLE_APPROVAL` (`DEC-02`) | **Yes** (once owner confirms `DEC-02` typography sign-off) |
| **v2 Signature Multicolor SVGs** | `AST-GFX-001..015` (`*_v2.svg`) | `08_Assets/Graphics/` & `11_Remotion/public/assets/Graphics/` | `15` static SVG files | `OWNER_CONFIRMED_PALETTE_PENDING_VISUAL_REVIEW` | **Yes** for conceptual scenes (`S01`, `S06`, `S07-SH01..03`, `S09`, `S10` arcs) after owner visual review |
| **Composite Brand Reference** | `AST-BRD-001` | `08_Assets/Brand/Brand_References/RevClyra Brand Identity_ Flat and 3D.png` | `1` opaque PNG (`1774×887`) | `REFERENCE_APPROVED` (internal reference only; `NEVER_RENDER`) | **No** (reference only; isolated vectors required) |
| **Internal QA Preview Sheet** | `AST-PRV-001` (v2) | `08_Assets/Asset_Previews/REVCLYRA_GRAPHICS_PREVIEW_SHEET_v2.png` | `1` PNG (`2400×1560`) | `INTERNAL_PREVIEW` (`NEVER_RENDER`) | **No** (internal QA only) |
| **Superseded v1 Assets** | `15` v1 SVGs + `1` v1 preview PNG | `08_Assets/Graphics/` & `Asset_Previews/` | `16` files | `SUPERSEDED_BY_SIGNATURE_MULTICOLOR_OVERRIDE` | **No** (preserved as historical record only) |

---

## 7. Missing Asset Requirements

| Missing Asset ID | Missing Item | Required Scenes / Shots | Exact Blocker |
|---|---|---|---|
| `AST-MIS-LOGO-01` | Official **RevClyra** Vector Full Lockup (Light BG) | `S02-SH01`, `S10-SH02..03` | Brand owner must deliver `.svg`/`.ai`/`.eps` + transparent `.png` (`DEC-11`) |
| `AST-MIS-LOGO-03` | Isolated `RC` Monogram & Isolated `RevClyra` Wordmark (Transparent PNG + Vector) | `S02-SH01`, `S10-SH02..03` | Brand owner must deliver separated marks so `S10` `prim.brandReveal` can animate `RC` -> wordmark -> tagline (`DEC-11`) |
| `AST-MIS-LOGO-02` | Official **RevClyra** Vector Full Lockup (Dark BG) | Listed in manifest (`S02`, `S10`) | **No longer needed** under `DEC-01`/`DEC-10` light-BG `S02`/`S10` (config cleanup item) |
| `AST-MIS-UI-CHAT` | Live `/app` Chat Workspace & `Q-01` Entry/Submit Capture | `S02-SH02..03`, `S03-SH01..03` | Isolated RevClyra-branded demo build + live `Q-01` confirmation (`DEC-08`, `DEC-12`) |
| `AST-MIS-UI-SCHOLAR` | Live Scholar Stream `A-01` (`<= 35 w`) + `CITE-01`/`CITE-02` Citations | `S04-SH01..04`, `S07-SH03`, `S08-SH01`, `S09-SH01` | Live isolated Scholar run on cleared corpus + BRIM reviewer sign-off + non-admin citation check |
| `AST-MIS-UI-MODES` | Live Mode Toggle (`Scholar` vs `Sprint` / `High`) UI Capture | `S05-SH01..02` | Resolve `ModeToggle.tsx` `"High"` vs `"Scholar \| Sprint"` UI discrepancy + capture (`DEC-09`, `DEC-12`) |
| `AST-MIS-UI-ADMIN` | Synthetic Admin Upload SSE + BRIM Knowledge Folders (`ADMIN-01`) | `S07-SH04` | Locate/deploy build with `AdminBrimPage` + synthetic doc SSE capture preserving `Preliminary Keyword Topic Evidence` |
| `AST-MIS-UI-HUB` | Two-User `SharePromptModal` (`SHARE-01`) + `/app/organisation` Hub (`HUB-01`) | `S08-SH01..03` | Two synthetic org accounts + live capture + align `SHARE-01` category UI with app flow |
| `AUDIO-VO-STEMS` | Recorded `V2` Narration (`V2-VO-01..22`, `153` words) | Main Film (`0–3599`) | `DEC-04` / `DEC-05` (`REV-kly-rah`) approval + `48 kHz / 24-bit` WAV studio stems (`DEC-13`) |
| `AUDIO-MUSIC-STEM` & `AUDIO-SFX-STEMS` | `120 s` Soundtrack + `SFX-01..16` (`CUE-01..32`) | Main Film (`0–3599`) | Commercial sync/master licenses + `48 kHz / 24-bit` WAV masters (`09_Audio/Licenses/`) |

---

## 8. Configuration Defects

| Item | Defect Type | Root Cause & Impact |
|---|---|---|
| **`AST-MIS-LOGO-02` listed as active blocker** | **Configuration Defect** (`08_Assets/`, `10_Claude_Handover/`) | Manifest & mapping still flag dark-BG lockup `AST-MIS-LOGO-02` as blocking `S02` and `S10`, even though `DEC-01`/`DEC-10` made both scenes light-background and neither scene component imports it. |
| **Throw-guards blocking asset integration** | **Code / Config Coupling** (`11_Remotion/src/`) | `placeholderSlots.ts:16`, `Scene04Intelligence.tsx:231`, `Scene07Architecture.tsx:70`, `Scene08KnowledgeHub.tsx:72`, and `Scene10BrandFinale.tsx:55` throw runtime errors as soon as a missing asset is resolved or `slot.content` is populated. |
| **Hardcoded `<DisclosureTab />` & no `ReleaseStage` switch** | **Configuration / Component Defect** (`11_Remotion/src/`) | Scenes ignore `productionLock.ts` `PLACEHOLDER_MODE` and render `<DisclosureTab />` and dashed borders unconditionally. |
| **Staging & `assetSrc()` prefix lock** | **Configuration Defect** (`stage-assets.mjs:14`, `assets.ts:35`) | `STAGE_PREFIXES` / `STAGED_PREFIXES` allow only `AST-FNT-` and `AST-GFX-`; newly delivered logos (`AST-LOGO-*`) or captures (`AST-UI-*`) cannot be staged or loaded without updating the whitelist. |
| **`validate-foundation.mjs` hardcoded counts** | **Configuration Defect** (`validate-foundation.mjs:118,124`) | Asserts `active.length === 23` and `NO_FINAL_AUDIO_RECORDED_PURCHASED_OR_GENERATED`; will fail Gate B/C builds once real assets/audio are added. |
| **`S09` dev banner on conceptual triad** | **Design/Copy Over-Annotation** (`Scene09Understanding.tsx:70,355`) | `S09` is a symbolic motion-graphic triad; once `CITE-01/02` in `EvidenceContent` are populated, the uppercase `"CONCEPTUAL NARRATIVE SUMMARY..."` dev banner is unnecessary. |
| **Official RevClyra vector/transparent logos (`AST-MIS-LOGO-01`, `-03`)** | **Genuine Missing Asset** | Only the opaque composite sheet `AST-BRD-001` exists; isolated vector & transparent PNG files have never been delivered by the brand owner. |
| **Live UI captures (`AST-MIS-UI-CHAT/SCHOLAR/MODES/ADMIN/HUB`) & `A-01` / `CITE-01/02`** | **Genuine Missing Asset + Runtime Gap** | Zero live captures exist (`0 / 6`); no isolated RevClyra-branded demo environment with cleared corpus and synthetic accounts has been stood up. |
| **Audio stems (`09_Audio/` VO, Music, SFX)** | **Genuine Missing Asset** | `0` audio files staged; `DEC-04`, `DEC-05`, `DEC-13` clearances pending. |
| **Owner visual/style/legal approvals (`DEC-02`..`09`, `DEC-13`, `RC-P0-07`)** | **Pending Owner Governance** | Existing `AST-FNT-*` and v2 `AST-GFX-*` files are staged and checksum-verified, but formal Gate C approvals and SAP mark/font/corpus clearances remain open. |

---

## 9. Required Permanent Qualifications

The following on-screen qualifications are **mandatory product-truthfulness and claim-governance elements** (`01_Product_Research/REVCLYRA_PRODUCT_CLAIMS_REGISTER.md`, `AGENTS.md §4`), **not** development placeholders:

1. **`Model-Only (Unverified)` (`QualificationBadge kind="modelOnlyUnverified"`, `S05`, `f1451–1709` + receding `S06` `f1710–1721`):** Neutral `#F5F5F7` / `#48484E` pill (`DEC-09`, `DEC-15`, claim `C-04`). Must remain continuously visible whenever Sprint mode is shown, and Sprint must never receive reference-card or evidence styling.
2. **`Preliminary Keyword Topic Evidence` (`QualificationBadge kind="preliminaryKeywordTopicEvidence"`, `S07-SH04`, `f2360–2459`):** Claim `C-08`, `AGENTS.md §4`. Must remain visible wherever BRIM Knowledge Folders / topic evidence are depicted.
3. **`Separate Team Action` (`QualificationBadge kind="separateTeamAction"`, `S08`, `f2470–2909`, and `S09`, `f2910–3126`):** Claim `C-06`. Must remain visible on the Share workflow and shared Knowledge Hub answer cards.
4. **Non-Guarantee Grounding Copy (`S04-SH04`, `f1330–1439`; `S07-SH03`, `f2248–2362`):** `"Grounding check aids verification / supports source review · not an accuracy guarantee"`, `"Citations where available · grounding checks support source review, not an accuracy guarantee"`, and `"shown where available"` (claim `C-03`).
5. **Corpus Scope Boundary (`S06-SH01..02`, `f1740–1927`):** `"Specialist SAP BRIM domain focus · answers depend on the indexed documentation"` (claims `C-02`, `C-08`).
6. **Intentional Sharing Copy (`S08-SH01..02`, `f2462–2749`):** `"Sharing is optional · it happens only when you choose Share"`, `"You choose what to share · nothing is published automatically"`, `"Answers appear here only when a member chooses to share them"`.
7. **Conditional Unverified Interaction Lines (`Type G`, Keep Until Runtime-Verified):**
   - `S03`: `"Scholar mode · source-verified implementation · not runtime-verified"`
   - `S04`: `"Scholar streaming · source-verified implementation · not runtime-verified · pacing illustrative, not measured"`
   - `S05`: `"source-verified implementation · not runtime-verified"`
   - `S08`: `"Within your organisation workspace · member access not yet runtime-verified"` (`SUB3`, `RC-P0-05`)
   - *Rule:* Retire these `"not runtime-verified"` phrases **only after** live isolated runtime verification passes for the exact depicted workflow.

---

## 10. Proposed Preview and Final-Render Configuration

### 10.1 How Modes & Placeholders Are Currently Controlled

Inspection of `11_Remotion/src/` shows the following control split:

| Concern | Current Mechanism | Location | Observation |
|---|---|---|---|
| **Main Film vs. Silent Exhibition** | Composition prop `mode: 'main' | 'silent'` | `Root.tsx:20-21`, `FilmTimeline.tsx:12-28` | Cleanly separates `AudioTrackLayer` (omitted completely when `mode === 'silent'`) and `ExhibitionCaption` (`mode === 'silent'` in scenes). |
| **Internal Preview vs. Final Release** | **No centralized render-mode switch exists.** | `productionLock.ts:16`, `sceneRegistry.ts:20-32` | `productionLock.ts` reads `GATE_B_STATUS` (`"BLOCKED"`) and exports `PLACEHOLDER_MODE = true`, **but zero scenes import or check `PLACEHOLDER_MODE`**. |
| **Placeholder Visibility (`LogoSlot`)** | Controlled by `isMissingAsset()` against `unresolvedPlaceholders` | `LogoSlot.tsx:19,23` | `LogoSlot` hides its dashed border & `DisclosureTab` automatically if `AST-MIS-LOGO-01/03` leave `unresolvedPlaceholders`—**but** `Scene10BrandFinale.tsx:55` throws an error if `LOGO_ASSET !== 'AST-MIS-LOGO-01'`, and `LogoSlot` children are still hardcoded temporary `Text`! |
| **Placeholder Visibility (`DisclosureTab` in S02–S08 & S09 banner)** | **Hardcoded unconditionally** in JSX | `Scene02`..`Scene09` | `<DisclosureTab />` and dashed `SourceSlot` / `SHARE-01` / `HUB-01` / `AdminConceptPanel` boxes are rendered unconditionally regardless of `PLACEHOLDER_MODE` or manifest status. |
| **Evidence Slots (`Q-01`, `A-01`, `CITE-01/02`)** | Controlled by `demoEvidence.ts` + hardcoded throws | `demoEvidence.ts:32-45`, `Scene04Intelligence.tsx:231` | `demoEvidence.ts` enforces `content === null` while `UNRESOLVED_PLACEHOLDER`, and `Scene04Intelligence.tsx:231` throws if `slot.content !== null`. |
| **Asset Staging & Serving** | Whitelist prefix check (`AST-FNT-`, `AST-GFX-`) | `stage-assets.mjs:14`, `assets.ts:35` | Blocks staging or serving any future `AST-LOGO-*`, `AST-UI-*`, or `AST-AUD-*` IDs. |

### 10.2 Proposed `INTERNAL_PREVIEW` vs `FINAL_RELEASE` Architecture (Design Proposal Only — Not Implemented)

To transition cleanly from Gate A internal review to Gate B/C final release without ever risking a silent bypass of mandatory product qualifications, `11_Remotion` should introduce a single centralized release configuration module (e.g., `src/data/releaseConfig.ts`) paired with build-time/bundle-time validation:

1. **Two Explicit Build Modes (`ReleaseStage`):**
   - `INTERNAL_PREVIEW` (default while Gate B/C are `BLOCKED`):
     - Permits `unresolvedPlaceholders`, `UNRESOLVED_PLACEHOLDER` / `PROPOSED_NOT_RUNTIME_VERIFIED` evidence slots, empty `CLEARED_AUDIO_BINDINGS`, and `IMPLEMENTED_INTERNAL` scenes.
     - Displays `<DisclosureTab />`, `<PlaceholderFrame />`, dashed placeholder slot boundaries, and development-only `not runtime-verified` annotations.
     - Exports must retain `_INTERNAL_PREVIEW` naming.
   - `FINAL_RELEASE` (selectable via explicit environment/input configuration such as `REMOTION_RELEASE_STAGE=FINAL_RELEASE` or composition inputProps validated at bundle evaluation in `validation.ts`):
     - **Fail-Closed Validation Gate (Bundle & `validate-foundation.mjs`):** Immediately throws and aborts rendering if **any** of the following remain true:
       - `PRODUCTION_LOCK.readinessGates.GATE_B_FINAL_SCENE_IMPLEMENTATION.status !== 'CLEARED'` or `GATE_C_PUBLIC_RELEASE.status !== 'CLEARED'` (or required `DEC-01..DEC-15` remain unapproved).
       - `unresolvedPlaceholders` contains any required film asset (`AST-MIS-LOGO-01`, `AST-MIS-LOGO-03`, `AST-MIS-UI-CHAT`, `AST-MIS-UI-SCHOLAR`, `AST-MIS-UI-MODES`, `AST-MIS-UI-ADMIN`, `AST-MIS-UI-HUB`).
       - Any entry in `DEMO_EVIDENCE` (`q01`, `a01`, `cite01`, `cite02`, `scholarUi`) has `status !== 'APPROVED'` or required `content === null`.
       - Any required film asset in `REVCLYRA_ASSET_MANIFEST.json` lacks `approvalStatus === 'APPROVED'` (or `OFL_CLEARED_APPROVED`) or fails SHA-256 staging into `public/assets/`.
       - For `RevClyraMainFilm`, `CLEARED_AUDIO_BINDINGS.length === 0` or `AUDIO_MEDIA_STATUS !== 'CLEARED_FOR_FINAL_MIX'`.
       - Any scene in `SCENE_REGISTRY` still has `status !== 'FINAL'`.
     - **Rendering Behavior in `FINAL_RELEASE`:**
       - Omission of **only** Type **A** development-only components (`<DisclosureTab />`, dashed placeholder borders, `S09` `"CONCEPTUAL NARRATIVE SUMMARY..."` dev banner, `"not captured"` / `"pending ADMIN-01"` notes).
       - Renders verified official logos (`AST-MIS-LOGO-01/03`) and verified product captures/evidence (`AST-MIS-UI-*`, `A-01`, `CITE-01/02`).
       - **NO Global "Hide All Disclosures" Switch:** `QualificationBadge` (`modelOnlyUnverified`, `preliminaryKeywordTopicEvidence`, `separateTeamAction`) and mandatory non-guarantee/scope copy (`S04` `"not an accuracy guarantee"`, `S06` `"answers depend on the indexed documentation"`, `S07` `"Citations where available..."`, `S08` `"Sharing is optional..."`) are **architecturally independent** of `ReleaseStage` and **cannot be turned off** in `FINAL_RELEASE`.

---

## 11. Exact Owner Input Checklist

### 11.1 Brand & Logo Files (Mandatory)

| # | Asset Name | Purpose | Required Format | Recommended Dimensions | Required Background | Required Content | Target Filename | Target Folder | Scene | Req? | Acceptance Criteria |
|---:|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **Official Light-BG Full Logo Lockup (`AST-MIS-LOGO-01`)** | Primary `RevClyra` brand lockup on light stages | `.svg` (master vector, outlined paths or embedded fonts) + `.png` fallback | Vector scalable; PNG `>= 2400 px` wide (`300 DPI` equiv) | **Transparent** (no white/pearl/dark rectangle baked in) | Official `RC` monogram + divider + `RevClyra` wordmark (original Deep Teal `#073B3A`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2` colors; never recolored) | `revclyra_logo_light.svg` & `revclyra_logo_light.png` | `08_Assets/Brand/Vector/` & `08_Assets/Brand/Transparent/` | `S02-SH01`, `S10-SH02..03` | **Mandatory** | Crisp vector curves, true alpha transparency, `1x` cap-height clear space, zero baked backdrop, owner broadcast rights confirmed |
| 2 | **Isolated `RC` Monogram (`AST-MIS-LOGO-03A`)** | Staged brand reveal entrance (`obj.s10.rcMonogram`) & `S02` mark motion | `.svg` + transparent `.png` | Vector; PNG `>= 1024 × 1024 px` | **Transparent** | Standalone `RC` monogram mark matching `AST-BRD-001` flat top panel | `revclyra_rc_monogram.svg` & `revclyra_rc_monogram.png` | `08_Assets/Brand/Vector/` & `08_Assets/Brand/Transparent/` | `S02-SH01`, `S10-SH02..03` | **Mandatory** | Exact geometry & colors of supplied `RC` mark; clean alpha channel |
| 3 | **Isolated `RevClyra` Wordmark (`AST-MIS-LOGO-03B`)** | Wordmark reveal (`obj.s10.wordmarkPlaceholder`) & `S02` eyebrow dock | `.svg` (outlined vector paths) + transparent `.png` | Vector; PNG `>= 2000 px` wide | **Transparent** | Exact `RevClyra` wordmark with orange `"y"` tail accent | `revclyra_wordmark_light.svg` & `revclyra_wordmark_light.png` | `08_Assets/Brand/Vector/` & `08_Assets/Brand/Transparent/` | `S02-SH01..02`, `S10-SH02..03` | **Mandatory** | Vector-outlined custom letterforms (not substitute `Manrope` text) |
| 4 | **Full Logo + Tagline Lockup (`AST-MIS-LOGO-03C`)** | Reference/alignment master for `S10` `5.0 s` final hold | `.svg` + transparent `.png` | Vector; PNG `>= 2400 px` wide | **Transparent** | Full lockup + verbatim *"Revenue intelligence, made clear."* + curved accent | `revclyra_lockup_tagline_light.svg` & `.png` | `08_Assets/Brand/Vector/` & `08_Assets/Brand/Transparent/` | `S10-SH02..03` | Optional (if `S10` composes tagline + arc natively around `LOGO-01/03`) | Matches `AST-BRD-001` top lockup proportions & verbatim tagline |
| 5 | **Dark-BG Logo Lockup (`AST-MIS-LOGO-02`)** | Dark-background variant | `.svg` + transparent `.png` | Vector; PNG `>= 2400 px` wide | **Transparent** | Light/pearl wordmark + orange `"y"` tail | `revclyra_logo_dark.svg` & `.png` | `08_Assets/Brand/Vector/` & `08_Assets/Brand/Transparent/` | None currently (`S02`/`S10` are light) | **Optional** | Needed only if a dark-BG brand card is ever reintroduced |

### 11.2 Product Environment, Captures & Evidence (Mandatory)

> **Capture Hygiene Rules:** All captures must come from an **isolated non-production demo build** using **synthetic demo accounts** (`demo.architect@...`, `demo.colleague@...`, `demo.admin@...`) and a **synthetic / explicitly licensed SAP BRIM corpus** (zero bundled repo PDFs with unresolved rights; zero `.env` secrets, URLs, or real user PII). Capture at `>= 2560 × 1440` (min `1920 × 1080`), `100%` or `125%` consistent zoom, browser chrome/tabs/bookmarks hidden.

| # | Asset / Input Name | Exact App Page & Interaction to Perform | What Must Be Visible | Format & Dimensions | Target Filename & Folder | Scene | Req? | Acceptance Criteria |
|---:|---|---|---|---|---|---|---|---|
| 6 | **Authorized Demo Build Branding Decision** | Confirm whether demo build displays **RevClyra** branding or historical `Clyptus.AI` (`WelcomeScreen.tsx` / `BrandLogo.tsx`) | Decision on RevClyra-branded demo build vs. tight UI-component crop framing | Written owner confirmation | Log in `PRODUCTION_STATUS.md` | `S02`–`S05`, `S07`, `S08` | **Mandatory** | Zero `Clyptus.AI` logos or names visible in any final frame |
| 7 | **Chat Workspace & `Q-01` Submit (`AST-MIS-UI-CHAT`)** | Open `/app` as `demo.architect`; select `Scholar` (RAG Pipeline); type `"How do SOM, CC and CI connect in SAP BRIM?"` (`Q-01`); click Send | Clean chat workspace, active `Scholar` mode indicator, full `Q-01` text, send button | Lossless `.png` + `30/60 fps` `.mp4` (`>= 1920×1080`) | `chat_workspace_empty.png`, `chat_q01_typed.png`, `chat_q01_submit.mp4` -> `08_Assets/Product_Captures/Chat/` | `S02-SH02..03`, `S03-SH01..03` | **Mandatory** | Zero real user history in sidebar; legible `Q-01` text; no `Clyptus.AI` header |
| 8 | **Verified Scholar Answer `A-01` & Citations `CITE-01/02` (`AST-MIS-UI-SCHOLAR`)** | Submit `Q-01` in `Scholar` mode on cleared synthetic BRIM corpus; record full stream; open `CitationModal` / inspect sources as non-admin practitioner | Streamed `A-01` answer + concise `12–18` word (max `35` word) verified excerpt + `1–2` real `CitationModal` sources (`CITE-01`, optional `CITE-02`) + `GroundingScoreBadge` | Lossless `.png` + `.mp4` (`>= 1920×1080`) + reviewed text excerpt | `scholar_a01_stream.mp4`, `scholar_a01_settled.png`, `scholar_citations_modal.png` -> `08_Assets/Product_Captures/Scholar/` & `Citations/` | `S04-SH01..04`, `S07-SH03`, `S08-SH01`, `S09-SH01` | **Mandatory** | Technical accuracy signed off by SAP BRIM reviewer; citations visible to depicted user role; `A-01` readable inside `4.0 s` (`120 f`) `S04-SH02` hold |
| 9 | **Mode Toggle UI (`AST-MIS-UI-MODES`)** | Open `/app` `WelcomeScreen` / `ChatInput` `ModeToggle`; toggle between `Scholar` (RAG Pipeline) and `Sprint` (Direct LLM / `High`) | Clear visual of mode control + owner confirmation on `"High"` vs `"Scholar \| Sprint"` UI wording | Lossless `.png` (`>= 1920×1080`) | `mode_toggle_scholar.png`, `mode_toggle_sprint.png` -> `08_Assets/Product_Captures/Sprint/` | `S05-SH01..02` | **Mandatory** | Honest alignment with actual UI; `Model-Only (Unverified)` badge preserved |
| 10 | **Admin Upload SSE & BRIM Folders (`AST-MIS-UI-ADMIN`)** | Log in as `demo.admin` at `/admin`; open `Documents` (`DocumentManagementPage`); upload a synthetic cleared SAP BRIM file; record SSE progress; open BRIM Knowledge Folders view (`AdminBrimPage` / `knowledge_categories` build) | Upload dropzone, live SSE processing status, clean BRIM folders with `Preliminary Keyword Topic Evidence` qualifier | Lossless `.png` + `.mp4` (`>= 1920×1080`) | `admin_upload_sse.mp4`, `admin_brim_folders.png` -> `08_Assets/Product_Captures/Admin/` & `Knowledge_Folders/` | `S07-SH04` | **Mandatory** | Confirm which branch/build hosts `AdminBrimPage`; zero stale counts; zero unresolved PDFs; `Preliminary Keyword Topic Evidence` visible |
| 11 | **Two-User Share & Org Hub (`AST-MIS-UI-HUB`: `SHARE-01`, `HUB-01`)** | User 1 (`demo.architect` in synthetic org) clicks **`Org`** / `SharePromptModal` -> **`Share to Knowledge Hub`** on `A-01`. User 2 (`demo.colleague` in same org) opens `/app/organisation` (`KnowledgeHubView`), searches/filters, opens `KnowledgeAnswerDrawer`, views/likes/comments | Share modal/action (`SHARE-01`), Hub listing (`HUB-01`), User 2 opening & reacting/commenting | Lossless `.png` + `.mp4` (`>= 1920×1080`) | `hub_share_modal.png`, `hub_listing.png`, `hub_two_user_review.mp4` -> `08_Assets/Product_Captures/Organisation_Hub/` | `S08-SH01..03` | **Mandatory** | Two separate synthetic org users; verified tenant permission scope; zero real names/emails |

### 11.3 Separate Runtime Verification Tasks (Required Before Retiring Type G Notices & Signing Gate B/C)

1. **Runtime Verification 1 — Scholar Pipeline & Non-Admin Citations:** Execute `Q-01` on the live isolated deployment as a standard practitioner/org-member account; verify retrieval, grounding score, and `CitationModal` visibility (`C-03`).
2. **Runtime Verification 2 — Sprint Direct LLM Path:** Execute a query in `Sprint` / `High` mode; confirm unverified direct-model behavior (`C-04`).
3. **Runtime Verification 3 — Admin Ingestion SSE & BRIM Folder Classification:** Upload synthetic doc and observe SSE completion + BRIM keyword-topic folder metrics (`C-07`, `C-08`).
4. **Runtime Verification 4 — Two-User Organisation Hub Permissions:** Verify User 1 share -> User 2 discovery, like, and comment inside the same org tenant (`C-06`, `RC-P0-05`), and confirm non-org or cross-org isolation if claimed.

### 11.4 Audio Media, Governance & Legal Approvals (Mandatory for Phase 15 / Gate C)

| # | Input / Decision | Purpose | Required Format / Deliverable | Target Folder / Record | Relevant Scope | Req? | Acceptance Criteria |
|---:|---|---|---|---|---|---|---|
| 12 | **Narrator Voiceover Stems (`V2-VO-01..22`)** | Spoken narration for `RevClyraMainFilm` (`153` words, `V2-VO-08a/08b` hold split) | `48 kHz / 24-bit` mono/stereo `.wav` + signed talent rights | `09_Audio/Narration/` & `09_Audio/Licenses/` | Main Film | **Mandatory** | Sign-off on `DEC-04` (`V2`), `DEC-05` (`REV-kly-rah` pronunciation), zero clipping, fits beat windows |
| 13 | **Cleared Soundtrack (`120 s`)** | Music bed across 6 acts (`CUE-31/32` finale decay) | `48 kHz / 24-bit` `.wav` + worldwide sync/master license | `09_Audio/Music/` & `09_Audio/Licenses/` | Main Film | **Mandatory** | Commercial broadcast/digital rights on file |
| 14 | **Cleared SFX Stems (`SFX-01..16`)** | 32 timeline cues (`CUE-01..32`) | `48 kHz / 24-bit` `.wav` + commercial license | `09_Audio/Sound_Effects/` & `09_Audio/Licenses/` | Main Film | **Mandatory** | Mapped to `REVCLYRA_MASTER_AUDIO_TIMELINE.json` |
| 15 | **Visual & Governance Decisions** | Playback review of Phase 14 polished MP4s (`RC-P1-07`, `P2-01`, `P2-04..07`, `P2-11`), headline scale (`RC-P2-03`), `S01` V2 polish (`RC-P2-09`), font/v2-SVG sign-off (`DEC-02`), SAP mark & corpus legal clearance (`RC-P0-07`) | Written owner & legal sign-offs | `PRODUCTION_STATUS.md`, `08_Assets/REVCLYRA_ASSET_RIGHTS_REGISTER.md`, `13_Quality_Assurance/REVCLYRA_RELEASE_CHECKLIST.md` | All (`S01`–`S10`) | **Mandatory** | All Gate B & Gate C checklist boxes cleared |

---

## 12. Recommended Implementation Sequence

### 12.1 Separation of Changes by Dependency

1. **Fixes Possible Immediately Using Existing Assets (Zero New External Media, Requires Only Owner Review):**
   - Clean up `AST-MIS-LOGO-02` as an unnecessary film blocker in `REVCLYRA_ASSET_MANIFEST.json`, `REVCLYRA_SCENE_ASSET_MAPPING.md`, and `REVCLYRA_PRODUCTION_LOCK.json` (while preserving it as optional in brand storage).
   - Design and implement `src/data/releaseConfig.ts` (`INTERNAL_PREVIEW` vs `FINAL_RELEASE`) with fail-closed validation in `validation.ts` and `validate-foundation.mjs`.
   - Remove the `S09` `"CONCEPTUAL NARRATIVE SUMMARY..."` dev banner from `FINAL_RELEASE` once `CITE-01/02` in `S09` are resolved.
   - Owner reviews Phase 14 polished MP4s (`RC-P1-07`), confirms `DEC-02` typography & v2 SVGs (`AST-GFX-001..015`), and settles `RC-P2-01`, `RC-P2-03`, `RC-P2-09`.

2. **Fixes Requiring Asset Pipeline Configuration (`11_Remotion/`):**
   - Expand `STAGE_PREFIXES` in `11_Remotion/scripts/stage-assets.mjs` and `STAGED_PREFIXES` in `11_Remotion/src/data/assets.ts` to support `AST-LOGO-*`, `AST-UI-*`, and `09_Audio/` stems.
   - Update `validate-foundation.mjs` so Gate B/C mode validates approved logos, captures, and cleared audio instead of asserting `active.length === 23` and empty audio.
   - Remove or invert the throw-guards in `placeholderSlots.ts`, `Scene04Intelligence.tsx`, `Scene07Architecture.tsx`, `Scene08KnowledgeHub.tsx`, and `Scene10BrandFinale.tsx` so approved assets switch cleanly into `FINAL_RELEASE` rendering rather than throwing.

3. **Fixes Requiring Official Logo Files (`AST-MIS-LOGO-01`, `AST-MIS-LOGO-03`):**
   - Stage approved light-BG vector/transparent logo, isolated `RC` monogram, and isolated `RevClyra` wordmark into `08_Assets/Brand/` -> `11_Remotion/public/assets/`.
   - Update `Scene02Introduction.tsx` (`SH01`) and `Scene10BrandFinale.tsx` (`SH02–SH03`) `LogoSlot` children to render the official `<Img>` assets (restoring the `RC` monogram entrance in `S10-SH02` and re-verifying the `150/150` static hold `f3450–3599`).

4. **Fixes Requiring Authentic Product Captures & Runtime Verification (`AST-MIS-UI-*`, `A-01`, `CITE-01/02`):**
   - Stand up isolated synthetic demo deployment (confirming RevClyra branding, `ModeToggle` label, `SharePromptModal` behavior, and `AdminBrimPage` availability).
   - Execute the 4 runtime verification tests and capture all 6 workflows into `08_Assets/Product_Captures/`.
   - Populate `demoQuery.ts` (`Q-01` -> `APPROVED`) and `demoEvidence.ts` (`A-01`, `CITE-01`, `CITE-02` -> `APPROVED`), and update `S02`, `S03`, `S04`, `S05`, `S07`, `S08`, `S09` to render verified UI captures/evidence in `FINAL_RELEASE` without `<DisclosureTab />` or dashed empty slots.
   - Retire `"not runtime-verified"` Type **G** lines in `S03`, `S04`, `S05`, `S08` only for verified workflows.

5. **Fixes Requiring Cleared Audio & Final Render (`Phases 15–16`):**
   - Ingest `48 kHz / 24-bit` VO, Music, and SFX stems into `09_Audio/` and bind in `AudioTrackLayer.tsx` (`CLEARED_AUDIO_BINDINGS`).
   - Run Phase 16 constant-QP (`-qp 18 -bf 0 -force_key_frames expr:eq(n,3429)`, `yuv420p`, `BT.709`) final render in `FINAL_RELEASE` mode for both Main Film (stereo AAC `-14 LUFS`) and Silent Exhibition (zero audio streams), verifying `150/150` static finale hold and `REVCLYRA_RELEASE_CHECKLIST.md` sign-off.

### 12.2 Recommended Order of Execution
1. **Step 1 (Owner):** Playback review of Phase 14 previews (`RC-P1-07`) + resolve `DEC-02`, `RC-P0-07` (SAP/font/corpus legal clearances), `RC-P2-03`, `RC-P2-09`.
2. **Step 2 (Owner):** Deliver official `AST-MIS-LOGO-01` & `AST-MIS-LOGO-03` vector/transparent files.
3. **Step 3 (Owner + Engineering):** Stand up isolated synthetic demo environment, confirm `ModeToggle` / `AdminBrimPage` / `SharePromptModal` UI scope, run 4 runtime verifications, and capture `AST-MIS-UI-*` + `A-01` + `CITE-01/02`.
4. **Step 4 (Implementation):** Update `REVCLYRA_ASSET_MANIFEST.json`, `stage-assets.mjs`, `assets.ts`, `releaseConfig.ts`, and `S02`–`S10` scene components (`Gate B` visual integration, keeping all mandatory **Type E** qualifications intact).
5. **Step 5 (Owner + Implementation — Phase 15):** Deliver cleared VO, music, and SFX WAVs; integrate `AudioTrackLayer.tsx` and mix to `-14 LUFS`.
6. **Step 6 (Implementation + Owner — Phase 16 / Gate C):** Run `FINAL_RELEASE` validation (zero unresolved placeholders, zero dev annotations, all **Type E** qualifications verified), render final masters into `12_Exports/Final/`, and obtain Product, Brand, and Legal Owner release sign-off.

---

## 13. Release Blockers

| Blocker ID | Description | Blocking Gate |
|---|---|---|
| **BLK-01 (`RC-P0-01`)** | Missing official RevClyra light-BG logo lockup, isolated `RC` monogram, and isolated wordmark (`AST-MIS-LOGO-01`, `AST-MIS-LOGO-03`) | Gate B & Gate C |
| **BLK-02 (`RC-P0-02`)** | `0 / 6` live isolated product UI captures (`AST-MIS-UI-CHAT`, `-SCHOLAR`, `-MODES`, `-ADMIN`, `-HUB`), compounded by legacy `Clyptus.AI` branding, `"High"` mode button label, one-click `SharePromptModal`, and missing `AdminBrimPage.tsx` in current app checkout | Gate B & Gate C |
| **BLK-03 (`RC-P0-03`, `04`, `05`)** | Zero runtime verification: `A-01` answer & `CITE-01/02` citations missing (`null`); `Q-01` unverified live; two-user Hub flow & access enforcement unverified | Gate B & Gate C |
| **BLK-04 (`RC-P0-06`)** | Zero cleared audio media (`09_Audio/` VO, Music, SFX); `DEC-04`, `DEC-05`, `DEC-13` pending | Phase 15 & Gate C |
| **BLK-05 (`RC-P0-07`)** | Outstanding legal/brand/licensing clearances: SAP marks/terminology, font embedding sign-off (`DEC-02`), cleared demo corpus (excluding unlicensed repo PDFs), broadcast rights for `AST-BRD-001` / official logos | Gate C |
| **BLK-06 (`RC-P1-07`)** | Owner perceptual playback review of Phase 14 polished MP4s not yet performed | Phase 14 Sign-Off / Phase 15 |
| **BLK-07 (Config)** | No centralized `INTERNAL_PREVIEW` vs `FINAL_RELEASE` switch or fail-closed release validator in `11_Remotion/`; `stage-assets.mjs` & `assets.ts` restrict prefixes to `AST-FNT-` / `AST-GFX-`; throw-guards block asset swaps | Gate B Implementation |
