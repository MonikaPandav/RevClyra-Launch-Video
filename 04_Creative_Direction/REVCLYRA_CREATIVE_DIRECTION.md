# RevClyra — Creative Direction *(Recommended — Pending Owner Approval)*

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

**Status:** **Proposed Recommendation — Pending Product-Owner Approval**  
**Public Product Name:** RevClyra  
**Tagline:** *Revenue intelligence, made clear.*  
**Technical Subject Domain:** SAP Billing and Revenue Innovation Management (SAP BRIM)

---

## 1. Recommended Central Concept & Brand Message

- **Recommended Concept:** **Concept 01 — *From Complexity to Clarity***, enriched with Concept 02's intimate single-question Scholar focus and Concept 03's selective SAP BRIM knowledge-architecture clarity.
- **Central Brand Message:** Complex SAP BRIM ecosystems create fragmented technical knowledge—**RevClyra** brings clarity to every practitioner question with retrieval-grounded answers and shared team intelligence.

---

## 2. Primary Audience & Communication Objectives

- **Primary Audience *(Proposed — Pending Phase 1 Approval)*:** Enterprise **SAP BRIM solution architects, functional/technical consultants, and practice leads** across SOM, CC, CI, and FI-CA.
- **Secondary Audience:** Enterprise **IT/billing transformation directors** and SAP CoE leads evaluating team-wide knowledge continuity.

### What Viewers Must Understand, Feel, and Remember
| Communication Objective | Evidence-Grounded Message |
|---|---|
| **Problem Solved** | SAP BRIM spans tightly coupled modules (SOM, CC, CI, FI-CA) and massive technical documentation; manually hunting and synthesizing answers across scattered files slows delivery and traps expertise in silos. |
| **Why Specialist SAP BRIM Knowledge Matters** | Generic AI tools lack dedicated SAP BRIM domain structure, folder taxonomy, and curated documentation grounding. *(Avoid unsupported head-to-head claims against named competitors.)* |
| **How Conversational Discovery Helps** | Practitioners ask direct SAP BRIM questions in natural language and receive streamed, readable answers inside a clean workspace. |
| **Value of Evidence-Oriented Answers** | **Scholar** mode retrieves relevant documentation and runs answer-grounding checks with supporting citations where available—aiding human verification *(without claiming 100% accuracy or zero hallucinations)*. |
| **How Knowledge Scales Across Teams** | Separate from retrieval, members can publish helpful answers to an **Organisation Knowledge Hub** so colleagues search, read, like, and comment rather than solving the same problem twice. |
| **Final Brand Promise** | **RevClyra — *Revenue intelligence, made clear.*** |

---

## 3. Emotional & Color Progression

| Narrative Stage | Emotional Beat | Environment (Phase 3 Tokens) | Color & Lighting Feel |
|---|---|---|---|
| **Act I: Complexity** | Tension, recognition of friction | **Light Clarity** (`#F7F6F2` Warm Pearl) | Clean pearl daylight; scattered module fragments (`#C9B8FA`, `#C9E96D`, `#FFB88B`, `#A9D7FA`) against Deep Teal (`#073B3A`) type. |
| **Act II: Entry** | Intrigue, sudden focus | **Light -> Dark Polarity Flip** (`#092426`) | Diagonal cut sweeps Warm Pearl into luminous **Cinematic Teal** studio depth. |
| **Act III: Scholar Action** | Relief, trust in evidence | **Dark Intelligence** (`#092426`, `#0E3235`) | Crisp `#FFFFFF` / `#F7F6F2` prompt & answer cards; **Soft Mint (`#9AC8B2`)** & **Vibrant Orange (`#FF6238`)** citation highlights. |
| **Act IV: Connected Domains** | Breadth, team empowerment | **Multicolor Knowledge** (`#F7F6F2` + `#073B3A` Hub) | Deep Teal hub card anchored cleanly beside selective SOM/CC/CI/FI-CA accents. |
| **Act V: Built Around Knowledge** | Architectural confidence | **Dark Intelligence / Light Clarity Bridge** | Controlled teal layers showing corpus -> hybrid retrieval -> grounding -> admin curation. |
| **Act VI: Clarity Moment** | Calm assurance, memorability | **Light Clarity** (`#F7F6F2`) or **Dark Pedestal** | Unhurried `RevClyra` monogram, wordmark, horizon arc, and tagline. |

---

## 4. Product Demonstration Strategy

1. **Chatbot First:** The **Chat Composer** (`ChatPage.tsx`), **Scholar** answer stream, and **Source Citation** inspection (`CitationModal.tsx`) serve as the undisputed centerpiece of the film.
2. **Evidence Required Before Selection:** Do **not** invent final demo Q&A copy in Phase 4. During Phase 5/8, select **one reproducible synthetic SAP BRIM question** (covering cross-module interaction—e.g., *SOM subscription order -> CC rating -> CI billable items -> FI-CA posting*, or *SPRO configuration*) verified live on an approved demo deployment with cleared synthetic docs.
3. **Optional Sprint Contrast:** If **Sprint** (`ModeToggle.tsx`) is shown, include a prominent visible qualifier (*"Sprint — Fast / Model-Only / Unverified"*).
4. **Separate Collaboration & Supporting Admin Views:** Frame **Organisation Knowledge Hub** (`ShareModal.tsx`, `KnowledgeHubView.tsx`) explicitly as an optional team-sharing action, and keep **Admin Document Ingestion** (`DocumentManagementPage.tsx`) + **BRIM Knowledge Folders** (`AdminBrimPage.tsx`, preserving *"preliminary keyword evidence"*) concise and subordinate—avoiding login/settings/CRUD clutter.
5. **Strict Boundary:** Never imply RevClyra executes live SAP ERP/BRIM billing transactions.

---

## 5. Human-Centered Approach, Motion Continuity & Audio Personality

- **Human Relevance:** Frame the story around how real SAP BRIM specialists work—asking tough cross-module questions, checking source citations before trusting an answer, and sharing breakthroughs with teammates.
- **Motion Continuity:** Carry viewers forward using recurring visual motifs (question transforming into structured answer, document transforming into source card, diagonal `45°` logo cuts, subtle horizon arcs, answer card expanding into the shared hub) rather than repetitive generic zooms or floating particle noise.
- **Typography Scale Targets (`1920 × 1080` Proposed Starting Values — Subject to Rendered Readability Testing):**
  - Hero typography: `120–150 px` (`Manrope` Bold/ExtraBold, 1–3 word peaks)
  - Major statements: `96–120 px` (`Manrope` Bold)
  - Feature headlines: `64–88 px` (`Manrope` Bold)
  - Supporting statements: `36–48 px` (`DM Sans` Medium)
  - Hero chat text: `32–40 px` (`DM Sans` Regular/Medium)
  - Important citations: `26–32 px` (`DM Sans` / `JetBrains Mono`)
  - Technical labels: `24–28 px` (`JetBrains Mono` Medium/SemiBold)
  - Exhibition captions: `36–44 px` (`DM Sans` SemiBold inside bottom safe zone)
  - *(Note: These upward adjustments from Phase 3's baseline minimums optimize distance legibility on 1080p exhibition screens and will be validated via rendered frame checks in Phase 7/8.)*
- **Audio & Silent-Exhibition Personality:** Modern, restrained minimalist electronic/ambient pulse paired with a calm, technically credible narrator (clear, unhurried, international neutral English—never infomercial hype), punctuated by quiet 0.5–1.0s pauses when citations or titles land, and mirrored 100% visually for the **silent exhibition master**.
- **Closing Brand Treatment:** Clean 4–5 second lockup of **RevClyra** and *"Revenue intelligence, made clear."* without social/YouTube end-card boxes on master deliverables.
