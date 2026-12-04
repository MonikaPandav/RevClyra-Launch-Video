# RevClyra — Product Demonstration Query Plan *(Proposed Phase 5)*

**Purpose:** Define and evaluate candidate SAP BRIM demonstration queries for **Act III (`B-06`–`B-08`)**, specify exact source/runtime/citation requirements, and govern **[DEMO PLACEHOLDER]** replacement before Phase 8/10.  
**Truthfulness Notice:** RevClyra has **not** been run against a live corpus in Phases 0–5. Do **not** treat proposed questions or expected answer scopes below as observed runtime outputs or real citations.

---

## 1. Three Candidate Synthetic SAP BRIM Question Categories

### Category A — Cross-Module Order-to-Billing Data Flow (`SOM -> CC -> CI`)
- **Candidate Question:** *"How do SOM subscription provider contracts generate chargeable items in CC and billable items in CI?"*
- **Why It Fits:** Connects three core SAP BRIM modules in a single practitioner question—immediately showing why specialized SAP BRIM knowledge matters.

### Category B — Convergent Invoicing & Contract Accounting (`CI -> FI-CA`)
- **Candidate Question:** *"How do Convergent Invoicing billing documents post to FI-CA contract accounts and handle clearing?"*
- **Why It Fits:** High relevance for finance/billing operations teams, though narrower in cross-module span (2 modules vs 3).

### Category C — Single-Module Technical Configuration (`SOM` / `SPRO`)
- **Candidate Question:** *"Which SPRO configuration steps link subscription product master data to provider contract item categories?"*
- **Why It Fits:** Deep technical authenticity for SPRO configurators, but dense configuration paths and table names are harder for non-configurator buyers to scan in `3.5 s`.

---

## 2. Comparative Evaluation Matrix *(Subjective Assessment — Pending Live Test)*

| Criterion | Category A (`SOM -> CC -> CI`) | Category B (`CI -> FI-CA`) | Category C (`SOM / SPRO Config`) |
|---|---|---|---|
| **Cross-Module Relevance** | **5 / 5** (Spans SOM, CC, CI) | **4 / 5** (Spans CI & FI-CA) | **2 / 5** (Single-module SPRO focus) |
| **Technical Correctness** | **5 / 5** (Core BRIM architecture path) | **5 / 5** (Standard CI-to-FICA flow) | **5 / 5** (Valid config concept) |
| **Business Relevance** | **5 / 5** (Subscription -> usage -> bill) | **4.5 / 5** (Invoicing & collections) | **3.5 / 5** (Deep specialist config) |
| **Source Availability (Subject to License)** | **High** (Covered in SOM, CC, CI guides) | **Medium–High** (CI & FI-CA guides) | **Medium** (SPRO cookbook dependencies) |
| **Ease of Reproduction** | **High** (Canonical conceptual flow) | **High** | **Medium** (Sensitive to exact table wording) |
| **Visual Clarity** | **5 / 5** (Clear `SOM -> CC -> CI` chain) | **4 / 5** | **3 / 5** (Dense transaction/IMG codes) |
| **Answer Length (Fits 3–4 Lines)** | **4.5 / 5** (Summarizes cleanly in 3 steps) | **4 / 5** | **2.5 / 5** (Multi-step SPRO lists run long) |
| **Citation Availability** | **High** (Distinct SOM + CI chunks) | **Medium–High** | **Medium** |
| **Silent-Exhibition Readability** | **5 / 5** (Scannable at `32–40 px`) | **4.5 / 5** | **3 / 5** (Too jargon-heavy for booths) |

---

## 3. Recommended Demonstration Specification (`[DEMO PLACEHOLDER: Q-01 / A-01 / CITE-01..02]`)

- **Recommended Question (`[DEMO PLACEHOLDER: Q-01]`):** *"How do SOM subscription provider contracts generate chargeable items in CC and billable items in CI?"*
- **Expected Answer Scope *(Not Yet Runtime-Observed)*:** A concise, 3-step summary explaining the handoff from a Subscription Order Management (`SOM`) provider contract -> usage/recurring rating into Chargeable Items (`CITs`) in Convergent Charging (`CC`) -> conversion/mapping into Billable Items (`BITs`) inside Convergent Invoicing (`CI`). *(Displayed excerpt in film strictly capped at `<= 35` words / `3–4` lines so viewers read comfortably within the `3.5 s` hold.)*
- **Required Licensed Source Documents:** Cleared, customer-free synthetic or explicitly licensed SAP BRIM reference excerpts covering `SOM`, `CC`, and `CI` (excluding any `SAP_BRIM_Ai` bundled PDFs whose licensing remains unresolved per `README.md` / `HUMAN_ACTIONS.md`).
- **Required Product Mode:** **Scholar Mode** (`ModeToggle.tsx` -> `rag_service.py` hybrid retrieval + `grounding_service.py`). *(Separate optional **Sprint** contrast in `B-09` must remain explicitly labeled `Model-Only (Unverified)`.)*
- **Required Runtime Capture:** Live 1080p screen capture/recording from an isolated, non-production RevClyra demo deployment using synthetic user accounts (`demo.architect@...` synthetic alias, zero real emails/tokens/URLs).
- **Required Citation Evidence (`[DEMO PLACEHOLDER: CITE-01 / CITE-02]`):** Two authentic, reproducible source citation cards returned by the live Scholar run and confirmed visible to the depicted user role (`CitationModal.tsx`—confirming whether full citation chunks are visible to standard users vs. admins on the target build).
- **Approved Answer-Excerpt Slot (`[DEMO PLACEHOLDER: A-01]`):** Replace placeholder text in `REVCLYRA_MASTER_FILM_SCRIPT.md` and `REVCLYRA_ONSCREEN_COPY.md` **only** with verbatim or accurately trimmed output observed in the live capture.
- **Product-Owner Approval Requirement:** Written Product Owner sign-off on (1) exact question `Q-01`, (2) cleared demo corpus files, (3) observed Scholar output `A-01`, and (4) displayed citation excerpts `CITE-01/02`.

---

## 4. Placeholder Replacement Rules (Mandatory Before Phase 10 Handover)

| Placeholder ID | Beat | Current State | Replacement Gate Requirement |
|---|---|---|---|
| `[DEMO PLACEHOLDER: Q-01]` | `B-06` | Proposed wording only | Confirm exact query & reproducible live run on demo build |
| `[DEMO PLACEHOLDER: A-01]` | `B-07` | Empty excerpt slot | Populate with real captured Scholar stream (`<= 35` words visible excerpt) |
| `[DEMO PLACEHOLDER: CITE-01 / CITE-02]` | `B-08` | Empty citation slots | Populate with real retrieved chunk titles/excerpts visible to user role |
| `[DEMO PLACEHOLDER: ADMIN-01]` | `B-12` | Generic SSE/folder concept | Capture synthetic file SSE upload + BRIM folder w/ `Preliminary Keyword Topic Evidence` |
| `[DEMO PLACEHOLDER: HUB-01]` | `B-13`–`B-14` | Generic share/hub concept | Capture two-user synthetic publish (`ShareModal`) & discover/react (`KnowledgeHubView`) |
