# RevClyra — Product Claims Register

**Purpose:** Enforce strict truthfulness across all scripts, kinetic typography, voiceover, UI captions, and marketing materials for the RevClyra launch film.  
**Rule:** No claim may be upgraded to "Approved" without (a) explicit Product/Legal Owner sign-off and (b) runtime verification on the controlled demo build where live behavior is depicted.

---

## 1. Permitted & Conditional Product Claims Register

| ID | Candidate Claim | Supporting Evidence | Source-Level Status | Runtime Verification Status | Known Limitations | Approval Requirement | Suitability for Public Presentation |
|---|---|---|---|---|---|---|---|
| **C-01** | *"RevClyra is a knowledge assistant built for SAP BRIM."* | `README.md` (lines 1–8, 47–57); `App.tsx`; domain modules (SOM, CC, CI, FI-CA). | **Verified (Source)** | Not runtime-tested | Codebase uses historical `Clyptus.AI` name; public rebrand to `RevClyra` authorized by brief. | Product Owner sign-off on final public wording + SAP mark/name review. | **Suitable (Subject to naming/mark approval)** |
| **C-02** | *"Query SAP BRIM documentation conversationally across SOM, CC, CI, and FI-CA."* | `ChatPage.tsx`, `messages.py` (`/stream`), `rag_service.py`, `brim_relevance_gate.py`. | **Verified (Source)** | Not runtime-tested | Depends on deployed corpus content and active LLM provider. | Confirm exact supported module scope on approved demo build. | **Suitable (With live demo verification)** |
| **C-03** | *"Scholar mode retrieves documentation and checks answers against supporting evidence and citations."* | `ModeToggle.tsx`, `CitationModal.tsx`, `rag_service.py`, `retrieval_service.py`, `grounding_service.py` (`verify_answer`). | **Verified (Source)** | Not runtime-tested | Grounding is code-level evidence checking—**not** a guarantee of accuracy or zero hallucinations; check if citations are visible to non-admin roles. | Product & Legal approval on exact phrasing; runtime capture required. | **Suitable (With strict non-guarantee phrasing)** |
| **C-04** | *"Switch to Sprint mode for rapid, unverified model responses."* | `ChatPage.tsx`, `ModeToggle.tsx`, `README.md` (~line 188). | **Verified (Source)** | Not runtime-tested | `README.md` explicitly states Sprint output is **unverified**. | Product Owner must approve whether to highlight Sprint publicly and enforce clear "unverified" label. | **Conditional (Must explicitly disclose as unverified)** |
| **C-05** | *"Streamed responses with iterative message editing, regeneration, and attachments."* | `ChatPage.tsx`, `ChatInput.tsx`, `messages.py` (`/stream`, edit/feedback routes). | **Verified (Source)** (Attachments: **Partially verified**) | Not runtime-tested | Attachment/OCR parsing depends on runtime libraries/config. | Runtime check of exact attachment flow before depicting. | **Conditional (Streamed chat yes; attachments only after runtime check)** |
| **C-06** | *"Teams collaborate through Organisation Workspaces and a shared Knowledge Hub."* | `App.tsx` (40–48), `ShareModal.tsx`, `KnowledgeHubView.tsx`, `KnowledgeAnswerCard.tsx`, `organisations.py` (375–542). | **Verified (Source)** | Not runtime-tested | Cross-user visibility, moderation, and role enforcement not runtime-tested. | Verify two-user demo flow on isolated demo tenant with synthetic data. | **Suitable (After runtime demo check)** |
| **C-07** | *"Administrators upload documents and monitor ingestion progress in real time."* | `DocumentManagementPage.tsx` (138–166), `documents.py` (`/upload`, `/processing-status`, `/processing-stream`). | **Verified (Source)** | Not runtime-tested | Ingestion depends on live storage/embedding/LLM services; bundled PDFs have unresolved licenses. | Must demo only with synthetic/licensed file; verify SSE run live. | **Suitable (With synthetic cleared demo doc)** |
| **C-08** | *"Organize SAP BRIM sources into structured folders with preliminary keyword topic evidence."* | `AdminBrimPage.tsx`, `AdminBrimFolderPage.tsx`, `knowledge_categories.py`, `brim_coverage_topics.py`. | **Verified (Source)** | Not runtime-tested | Explicitly **preliminary keyword evidence**, **not** verified completeness or live corpus metrics. | Never display stale counts or imply completeness; keep "preliminary" qualifier if metric shown. | **Conditional (Strict qualifier required)** |
| **C-09** | *"Supports flexible model and search integrations (e.g., Gemini, Groq, OpenRouter, Tavily)."* | `backend/app/config.py`, `llm_service.py`, `rag_service.py`. | **Configuration-Dependent** | Not runtime-tested | `.env` not inspected; provider keys/contracts/availability unconfirmed. | Product Owner must confirm approved providers & third-party brand usage before naming any vendor. | **Hold (Do not name vendors without deployment & brand approval)** |
| **C-10** | *"Open self-registration or GitHub/multi-source code comparison."* | `config.py` (`REGISTRATION_ENABLED`), `auth.py`, `rag_service.py`. | **Configuration-Dependent / Off-by-default** | Not runtime-tested | Flag-controlled; README states GitHub/multi-source is optional/off-by-default. | Exclude unless explicitly enabled and verified for launch. | **Unsuitable (Exclude by default)** |

---

## 2. Explicitly Excluded & Prohibited Claims

The following claims have **zero substantiation** in the inspected Phase 0 documentation and **MUST NOT** appear in narration, on-screen titles, UI mockups, or marketing copy unless independent written proof and legal sign-off are supplied later:

| Excluded Claim Category | Specific Prohibited Framing | Reason for Exclusion |
|---|---|---|
| **Guaranteed Answer Accuracy** | *"100% accurate"*, *"always correct"*, *"verified truth"*, *"certified answers"* | Source contains retrieval/grounding checks (`verify_answer`), not accuracy validation or ground-truth guarantees. |
| **Zero Hallucinations** | *"Hallucination-free"*, *"eliminates AI hallucinations"* | Grounding reduces/checks claims against retrieved chunks; no model or pipeline guarantees zero hallucinations. |
| **Quantified Productivity / Speed Gains** | *"Save 10 hours a week"*, *"5x faster BRIM delivery"*, *"90% less search time"* | No benchmark studies, telemetry, or customer time-motion data exist in the audit. |
| **Customer ROI / Business Outcomes** | *"Proven ROI"*, *"boosts revenue"*, *"cuts implementation cost by X%"* | Zero customer outcome or financial ROI evidence found. |
| **Automated Revenue Operations** | *"Automates SAP BRIM billing"*, *"executes convergent charging/invoicing"*, *"runs your revenue operations"* | RevClyra is a **knowledge assistant** over documentation—not a transactional SAP ERP/BRIM execution engine. |
| **Regulatory Compliance & Security Certification** | *"SOC 2 / ISO 27001 / GDPR compliant"*, *"enterprise-grade certified security"*, *"bank-level encryption"* | Source-level auth/JWT/rate-limit code is **not** security certification or compliance evidence. |
| **Corpus Completeness / Live Metrics** | *"Complete SAP BRIM knowledge base"*, *"covers 100% of BRIM"*, or unverified document counts from old screenshots | BRIM folders explicitly measure preliminary keyword evidence only; historical screenshot numbers are stale test artifacts. |
| **Customer / Partner Endorsements** | Any named customer logo, testimonial, or deployment claim | No cleared customer references or testimonials exist in Phase 0. |

---

## 3. Mandatory Tagline & Naming Guardrails

- **Approved Tagline:** *"Revenue intelligence, made clear."* — Use as brand positioning tagline, **not** as an implied claim of automated ERP billing execution or guaranteed factual infallibility.
- **SAP Trademark Note:** Always refer accurately to **SAP BRIM** as the third-party domain subject matter; obtain legal/brand review before using SAP logos or implying SAP endorsement/certification.
