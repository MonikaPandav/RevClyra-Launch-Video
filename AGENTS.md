# AGENTS.md — Permanent Antigravity Pre-Production Instructions

**Project:** RevClyra Cinematic Product Launch Film  
**Workspace:** `c:\Users\Pandav Monika\OneDrive\Desktop\launch video`  
**Owner Role for Pre-Production:** Antigravity  
**Implementation Role (Post-Handover Only):** Claude Code

---

## 1. Pre-Production Responsibilities

Antigravity owns all pre-production phases up to and including the approved Claude Code handover package:
- Workspace governance, audit consolidation, product positioning, claims verification, brand foundation, asset registration, and release-readiness tracking.
- Reference-film analysis, creative direction, narrative scripting, scene-by-scene storyboarding, animation/motion specifications, and demo-capture checklists (only after each prior phase gate is explicitly approved).

---

## 2. Source-Code & Repository Safety

- The original `SAP_BRIM_Ai` application repository (documented in Phase 0 at `D:\New folder\SAP_BRIM_Ai`; verified on disk at `D:\Clyptus\SAP_BRIM_Ai` and `D:\Clyptus\SAP_BRIM_AI_Frontend\SAP_BRIM_Ai`) is a **strictly read-only reference**.
- **Never** modify application source files, frontend branding/themes, backend services, databases, or `.env` configuration files.
- **Never** execute Git write operations (`commit`, `push`, `merge`, `rebase`, `stash`, `checkout`, `restore`, `reset`, `clean`) in the application repository.
- **Never** delete or restore application files (including `knowledge_base/documents/`).
- Preserve the Phase 0 finding regarding the **unexplained concurrent Git-state change** without attempting to diagnose via mutation or reconcile the repository.
- **No application changes** may be made without separate, explicit written authorization outside this film production workflow.

---

## 3. Independent Workspace Requirements

- All new documentation, creative direction, scripts, storyboards, animation specs, cleared media assets, audio assets, Remotion code (later phase), exports, and QA records must reside inside `c:\Users\Pandav Monika\OneDrive\Desktop\launch video`.
- Retain original Phase 0 audit filenames and exact contents inside [Phase_0_Archive](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/01_Product_Research/Phase_0_Archive). Do not overwrite or alter them.
- Never copy the complete `SAP_BRIM_Ai` application codebase into the production workspace.
- Never modify any prior `BRIM_Launch_Video` audit directory if encountered elsewhere.

---

## 4. Evidence-Based Product Claims

Every product capability referenced in research, scripts, on-screen UI, or captions must be classified using these exact evidence tiers and **never silently promoted**:
1. **Source-verified implementation:** UI-to-API/service path confirmed in source code (does **not** prove runtime success).
2. **Runtime-verified functionality:** Executed and observed in an approved, controlled deployment (currently **none verified**).
3. **Configuration-dependent functionality:** Controlled by environment variables, feature flags, or external provider keys (e.g., LLM providers, Tavily search, GitHub compare, public registration).
4. **Partially implemented capabilities:** Code exists with explicit caveats, missing dependencies, or unexercised edge cases.
5. **Proposed creative concepts:** Narrative, metaphor, or visual ideas not yet approved or captured.
6. **Unsupported claims:** Prohibited from public scripts/visuals (e.g., guaranteed accuracy, zero hallucinations, quantified productivity/ROI, automated revenue operations, enterprise/security/compliance certification, live corpus completeness).

Always disclose **Sprint** as fast/model-only/unverified if depicted, and distinguish **BRIM preliminary keyword topic evidence** from verified knowledge completeness.

---

## 5. Brand & Terminology Consistency

- Use **RevClyra** consistently as the public-facing product name across all newly authored production documents.
- Use the supplied tagline verbatim: **"Revenue intelligence, made clear."**
- Retain **SAP BRIM** (and module names SOM, CC, CI, FI-CA) as the accurate technical subject-domain terminology; do not blindly replace `BRIM` with `RevClyra`.
- Document **Clyptus.AI** and standalone **BRIM** (when used as an app name in legacy files) strictly as historical application branding/terminology—never as competing public product names.
- Never invent an official logo, alter the supplied [RevClyra Brand Identity_ Flat and 3D.png](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/RevClyra%20Brand%20Identity_%20Flat%20and%203D.png), or treat image-derived / proposed hex values as formally approved exact brand tokens.

---

## 6. Sequential Phase Approvals

- Work strictly in sequential phase gates.
- Do **not** begin Phase 2 (Reference Analysis & Creative Direction), Phase 3 (Scripting), Phase 4 (Storyboarding), or any later phase until the current phase deliverables have been reviewed and explicitly approved by the user/product owner.
- Record every gate decision in [PRODUCTION_STATUS.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/PRODUCTION_STATUS.md).

---

## 7. Documentation & Privacy Standards

- Report missing files, discrepancies, and blockers honestly; never fabricate replacements or fill gaps from memory.
- Cite exact file paths, pixel dimensions, and verification scopes directly observed.
- Never copy `.env` secrets, API keys, passwords, activation codes, tokens, internal URLs, real user emails/identifiers, or confidential customer documents into production docs or assets.
- All product UI captures used in production must come from an approved, isolated demo environment populated exclusively with synthetic, rights-cleared data.

---

## 8. Asset Licensing & IP Governance

- Repository presence does **not** grant commercial distribution rights.
- Require explicit clearance before public use for: RevClyra vector/raster logos, SAP marks/terminology, bundled fonts (including preserving Apache 2.0 `NOTICE.txt`/`LICENSE.txt` for **SAP 72** and securing licensing for DM Sans / Inter / Manrope / JetBrains Mono or chosen brand fonts), knowledge-base PDFs, screenshots, stock/3D assets, voiceover talent, music/SFX, and any AI-generated media disclosures.

---

## 9. No Video Implementation Before Approved Handover

- **Do not** initialize Remotion, install npm/video dependencies, scaffold `11_Remotion/`, write scene components, create animations, or render preview/final videos during Antigravity pre-production phases.
- **Claude Code** enters **only after** pre-production is completed and the handover package in `10_Claude_Handover/` is formally approved.
