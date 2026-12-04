# RevClyra Launch Film — Phase 14C Asset Infrastructure & Render Configuration Report

**Report ID:** `REVCLYRA-QA-14C`  
**Date:** 2026-11-28  
**Phase Completed:** Phase 14C — Asset Infrastructure Reconciliation and Production Render Configuration  
**Workspace Root:** `c:\Users\Pandav Monika\OneDrive\Desktop\launch video`  
**Prior Audit Reference:** [REVCLYRA_FINAL_ASSET_AND_PLACEHOLDER_AUDIT.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/13_Quality_Assurance/REVCLYRA_FINAL_ASSET_AND_PLACEHOLDER_AUDIT.md)

---

## 1. Executive Summary

Phase 14C implemented the minimum asset, slot-resolution, and render-mode infrastructure needed to support authentic **RevClyra** brand artwork, approved product visuals, centralized render policies, and fail-closed `FINAL_RELEASE` gating — without rebuilding the film, changing existing scene themes, altering any frame timings (`120.0 s` / `3,600` frames / `32` shots / `9` transitions), modifying Phase 14 typography/hold fixes, overwriting `12_Exports/_INTERNAL_PREVIEW/Phase14_Polish/`, or touching the read-only application repositories.

All verification gates passed after the final edit:
- `npm run verify` (`stage-assets.mjs` -> `validate-foundation.mjs` -> `tsc --noEmit` -> `remotion compositions src/index.ts`): **PASS** (`54` source hygiene checks, `23` active SHA-256 staged assets, `15` compositions listed).
- `node scripts/test-render-modes.mjs`: **PASS** (verified `INTERNAL_PREVIEW`, `DESIGN_PREVIEW`, fail-closed `FINAL_RELEASE`, obsolete `AST-MIS-LOGO-02` removal, and mandatory Type E qualification preservation).

---

## 2. Centralized Production Render Configuration

Created [renderConfig.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/data/renderConfig.ts) and wired webpack runtime-mode forwarding in [remotion.config.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/remotion.config.ts).

| Render Mode | Unresolved Placeholders / Dev Labels / Dashed Borders | Conceptual Design Mockups | Mandatory Product Qualifications | Final Release Gates (`GATE_B`, `GATE_C`, Missing Assets, Audio) |
| :--- | :--- | :--- | :--- | :--- |
| **`INTERNAL_PREVIEW`** *(default)* | Retained verbatim (`INTERNAL PLACEHOLDER — NOT FINAL · AST-MIS-*`) | Allowed (disclosed) | **Always preserved** (`alwaysPreserveProductQualifications: true`) | Advisory (unblocked for preview) |
| **`DESIGN_PREVIEW`** | Dev IDs & dashed hazard borders omitted; concise readable conceptual pill shown | Allowed (`Conceptual design illustration — not a live product capture`) | **Always preserved** | Advisory (blocks claiming conceptual assets are live captures) |
| **`FINAL_RELEASE`** | Omitted only for cleared/approved non-conceptual slots; throws if unresolved | **Prohibited** (blocked in staging & runtime) | **Always preserved** (no suppress switch exists) | **Enforced fail-closed** across `stage-assets.mjs`, `validate-foundation.mjs`, and `assertFoundationIntegrity()` |

- **No Unrestricted Hide Switch:** `RenderModePolicy` fixes `alwaysPreserveProductQualifications: true` literally; there is no `hideAllDisclosures` or equivalent override anywhere in the codebase.

---

## 3. Asset Staging & Manifest Reconciliation

Updated [REVCLYRA_ASSET_MANIFEST.json](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/08_Assets/REVCLYRA_ASSET_MANIFEST.json) (`v1.3.0-phase14c-asset-infrastructure`), [stage-assets.mjs](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/scripts/stage-assets.mjs), [assets.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/data/assets.ts), [validate-foundation.mjs](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/scripts/validate-foundation.mjs), and [validation.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/utils/validation.ts):

- **Manifest-Driven Asset Class Support:** Replaced rigid active asset-count (`active.length === 23`) and rigid audio refusal with manifest-driven validation across all required production classes:
  - Fonts (`AST-FNT-*`)
  - Graphics (`AST-GFX-*`)
  - Official Brand Artwork (`AST-LOGO-*` / `AST-BRD-LOGO-*`)
  - Product Screenshots (`AST-UI-IMG-*`)
  - Product Screen Recordings (`AST-UI-VID-*`)
  - Conceptual Design Mockups (`AST-CONCEPT-*`, blocked from `FINAL_RELEASE`)
  - Narration (`AST-AUD-VO-*`), Music (`AST-AUD-MUS-*`), and Sound Effects (`AST-AUD-SFX-*`)
- **Preserved Security & Integrity Controls:** SHA-256 verification on source and staged outputs, duplicate-ID and active/missing overlap detection, safe path normalization (`08_Assets/` and `09_Audio/` traversal guards), license/rights presence checks, privacy status verification, and hard `NEVER_RENDER` blocks keeping `AST-BRD-001`, `AST-PRV-001`, and `public/assets/Brand/` excluded from film renders.

---

## 4. Official Logo Configuration & Dependency Cleanup

Refactored [LogoSlot.tsx](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/components/LogoSlot.tsx) and reconciled [REVCLYRA_PRODUCTION_LOCK.json](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/10_Claude_Handover/REVCLYRA_PRODUCTION_LOCK.json), [REVCLYRA_ASSET_REGISTER.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/08_Assets/REVCLYRA_ASSET_REGISTER.md), [REVCLYRA_SCENE_ASSET_MAPPING.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md), and [REVCLYRA_ASSET_DEPENDENCIES.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/10_Claude_Handover/REVCLYRA_ASSET_DEPENDENCIES.md):

- **Obsolete Dependency Removed:** `AST-MIS-LOGO-02` (Dark BG lockup) moved from `unresolvedPlaceholders` to `obsoleteAssetDependencies` (`OBSOLETE_NOT_REQUIRED`) because active scenes `S02` (`lavenderReveal`) and `S10` (`offWhiteClarity`) use light canvases under `DEC-10`, and `S07` (`graphiteCinematic`) displays no logo. Active missing placeholder count reduced from `8` to **`7`**.
- **Single Approved Lockup Support:** `LogoSlot` renders approved official logo artwork (`Img`) once cleared in the manifest; a single approved light full lockup (`AST-MIS-LOGO-01`) satisfies both `S02` and `S10` without requiring separate monogram/wordmark split exports (`AST-MIS-LOGO-03`) unless split animation is explicitly needed.
- **Composite Reference Protection:** `AST-BRD-001` (`RevClyra Brand Identity_ Flat and 3D.png`) remains strictly `REFERENCE_APPROVED` / `NEVER_RENDER`; no vector tracing or logo reconstruction was performed.

---

## 5. Asset-Aware Placeholder & Component Behavior

- **Slot Resolver:** Replaced throw-on-resolution behavior in [placeholderSlots.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/scenes/placeholderSlots.ts) with `resolveAssetSlot()`, computing availability, approval, asset type, evidence status, rights status, render mode, dashed-border visibility, and truthful disclosure text.
- **Mode-Aware Disclosures & Frames:** Updated [DisclosureTab.tsx](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/components/DisclosureTab.tsx) and [PlaceholderFrame.tsx](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/components/PlaceholderFrame.tsx) to switch cleanly across `INTERNAL_PREVIEW`, `DESIGN_PREVIEW`, and fail-closed `FINAL_RELEASE`.
- **Reusable Product Visual Component:** Created [ProductVisualAsset.tsx](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/components/ProductVisualAsset.tsx) supporting `Img` and `OffthreadVideo`, consistent aspect ratios, `contain`/`cover` safe cropping, camera framing (`scale`, `translateX`, `translateY`), smooth opacity, theme borders/shadows (`SHADOWS.lightCardHero`, `SHADOWS.darkStudioRim`), evidence-aware disclosures, and permanent `QualificationBadge` overlays.
- **Minimal Scene & Composition Wiring:** Passed `renderMode` through [sceneRegistry.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/scenes/sceneRegistry.ts), [FilmTimeline.tsx](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/compositions/FilmTimeline.tsx), [SceneExcerpt.tsx](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/compositions/SceneExcerpt.tsx), [Root.tsx](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/Root.tsx), and scenes `S02`–`S10`, removing brittle throw-if-resolved module guards while keeping every mandatory Type E qualification (`Model-Only (Unverified)`, `Preliminary Keyword Topic Evidence`, `Separate Team Action`, non-guarantee grounding lines) active in all modes.

---

## 6. Latest Frontend Reconciliation (Read-Only Inspection)

Inspected the latest application checkout on disk in strictly read-only mode:

| Item | Observed Prior Audit Repo (`D:\Clyptus\SAP_BRIM_Ai`) | Observed Latest Repo (`D:\Clyptus\BRIM_Deployment-`) |
| :--- | :--- | :--- |
| **Branch / Revision** | `security-remediation-20261109-hardening` @ `2946a21` (`2026-11-21`) | `main` (`HEAD -> main, origin/main`) @ `6a6c48b` (`2026-11-27`, PR `#6`) |
| **Root Cause of Discrepancy** | Earlier Phase 0 / audit inspections targeted the legacy `SAP_BRIM_Ai` checkout | `BRIM_Deployment-` holds newer frontend UI work (light admin shell, `AdminBrimPage`, `BRIM` & `Documents & ingestion` navigation) |
| **Product Branding** | `clyptusap-logo.png`, `clyptusap-logo-darktext.png`, `"Clyptus.AI"` | Still uses `clyptusap-logo.png`, `clyptusap-logo-darktext.png`, `clyptusap-icon.png` (`BrandLogo.tsx`, `AdminBrand.tsx`) — **RevClyra** rebrand is not yet applied in code |
| **Mode Selector Labels** | `"High"` / `"Scholar"` | `ModeToggle.tsx` still displays **`"High"`** button with `Zap` icon (`ChatMode = 'sprint' | 'scholar'`); `welcomeContent.ts` labels `scholar` as `"RAG Pipeline"` and `sprint` as `"Direct LLM"` |
| **Knowledge Hub Sharing** | `SharePromptModal.tsx` + `KnowledgeHubView.tsx` | Confirmed `SharePromptModal.tsx` and `KnowledgeHubView.tsx` in `BRIM_Deployment-` (white/light cards, categories, search, likes/comments props) |
| **BRIM Knowledge Folders & Admin** | Limited / pre-PR#6 admin views | Full `AdminLayout.tsx` + `adminNav.ts` with `User & Access Management` (`Organisations`, `Individual users`, `Login lockouts`), `Knowledge & AI` (`BRIM` -> `AdminBrimPage.tsx` & `AdminBrimFolderPage.tsx`, `Documents & ingestion`, `Sources & repository`, `Retrieval sandbox`), and `Platform Management`. `AdminBrimPage.tsx` explicitly discloses `"Preliminary Topic Coverage"`. |
| **Visual Theme Tokens** | Mixed historical styles | `index.css` & `admin-shell.css`: white (`#FFFFFF`) / light neutral (`#F8FAFC`, `#F9F9F9` sidebar), soft peach (`#FFF4EB` `--orange-soft`), intentional orange (`#FF6600` `--orange`), dark ink (`#0F172A`, `6.1:1` contrast rule on `#FF6600`) |

---

## 7. Proposed Minimal Premium Peach Theme Specification

Created [REVCLYRA_MINIMAL_PEACH_THEME_PROPOSAL.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/02_Brand_Identity/REVCLYRA_MINIMAL_PEACH_THEME_PROPOSAL.md) (`PROPOSED_SPECIFICATION_ONLY`). Active scene themes in [theme.ts](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/11_Remotion/src/data/theme.ts) and [REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json) were intentionally left unchanged pending owner approval (`DEC-16`).

---

## 8. Verification Results

| Check | Command | Outcome | Notes |
| :--- | :--- | :--- | :--- |
| Asset Staging (`INTERNAL_PREVIEW`) | `npm run stage` | **PASS** | `23` active assets (`8` fonts, `15` v2 graphics) + `3` OFL notices staged; SHA-256 verified; `Brand/` excluded |
| Foundation & Hygiene Validation | `npm run validate` | **PASS** | All timeline (`3600` frames, `32` shots, `9` transitions), contrast, manifest, and `54`-file hygiene checks passed |
| TypeScript Check | `npm run typecheck` | **PASS** | `tsc --noEmit` exited `0` |
| Remotion Composition Discovery | `npm run compositions` | **PASS** | All `15` compositions bundled cleanly (`3892 ms`) |
| Render-Mode Verification Suite | `node scripts/test-render-modes.mjs` | **PASS** | Verified `INTERNAL_PREVIEW`, `DESIGN_PREVIEW`, fail-closed `FINAL_RELEASE` (staging, validation, bundle evaluation), `AST-MIS-LOGO-02` cleanup, and mandatory badge retention |

---

## 9. Remaining Gate B & Gate C Blockers

Phase 14C cleared the infrastructure prerequisites for receiving approved assets, while **Gate B** and **Gate C** remain intentionally **BLOCKED** pending owner deliverables:
1. Official **RevClyra** vector or high-resolution transparent PNG light lockup (`AST-MIS-LOGO-01`; `AST-MIS-LOGO-03` optional).
2. Live isolated synthetic product UI captures & approved evidence (`AST-MIS-UI-CHAT`, `Q-01` approval, `AST-MIS-UI-SCHOLAR` `A-01`/`CITE-01..02`, `AST-MIS-UI-MODES` + Sprint approval, `AST-MIS-UI-ADMIN`, `AST-MIS-UI-HUB`).
3. Final audio stems & licenses (`AUDIO-VO-STEMS`, `AUDIO-MUSIC-STEM`, `AUDIO-SFX-STEMS` in `09_Audio/`).
4. Owner review of [REVCLYRA_MINIMAL_PEACH_THEME_PROPOSAL.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/02_Brand_Identity/REVCLYRA_MINIMAL_PEACH_THEME_PROPOSAL.md) (`DEC-16`) and commercial SAP/brand/corpus clearance (`REVCLYRA_RELEASE_CHECKLIST.md`).
