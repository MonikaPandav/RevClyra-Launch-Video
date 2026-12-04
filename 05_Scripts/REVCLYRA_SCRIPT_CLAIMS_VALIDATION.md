# RevClyra — Script Line-by-Line Claims Validation Matrix

**Authority:** Cross-checked against [REVCLYRA_PRODUCT_CLAIMS_REGISTER.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/01_Product_Research/REVCLYRA_PRODUCT_CLAIMS_REGISTER.md).  
**Rule:** Every spoken line (`VO-01`–`VO-16`) and major on-screen message (`OS-01`–`OS-18`) is audited below. **Zero** lines contain accuracy guarantees, zero-hallucination claims, unmeasured time-savings/ROI metrics, ERP billing execution claims, or security/compliance certifications.

---

## 1. Voiceover Claims Validation (`VO-01` through `VO-16`)

| Line ID | Proposed Spoken Wording | Claim Type | Source Evidence | Runtime Status | Required Qualification | Approval Requirement | Risk | Recommended Wording / Status |
|---|---|---|---|---|---|---|---|---|
| `VO-01` | *"Enterprise subscription and usage billing leaves little room for guesswork."* | Domain context | SAP BRIM domain purpose (`README.md` lines 1–8) | N/A (Context) | None | Standard script sign-off | **Low** | **Pass as written** |
| `VO-02` | *"Across SAP BRIM, critical logic lives across dense technical manuals, configuration guides, and scattered team notes."* | Problem statement | `README.md` (1–8, 47–57) | N/A (Context) | None | Standard script sign-off | **Low** | **Pass as written** |
| `VO-03` | *"Important answers shouldn't remain buried across disconnected files."* | Problem / value intent | `README.md` (problem framing) | N/A (Intent) | Avoids time-savings metric | Standard script sign-off | **Low** | **Pass as written** |
| `VO-04` | *"Meet RevClyra—a specialized AI knowledge assistant built for SAP BRIM."* | Product identity (`C-01`) | `README.md`, `App.tsx`, Phase 1 brief | Runtime unverified | Retain SAP BRIM as domain; RevClyra confirmed name | Confirm SAP mark wording | **Low** | **Pass as written** |
| `VO-05` | *"Instead of hunting through manual folders, start with one focused conversation."* | Conversational workflow (`C-02`) | `ChatPage.tsx`, `ChatInput.tsx` | Not runtime-tested | Depends on live chat demo | Demo UI capture required | **Low** | **Pass as written** |
| `VO-06` | *"Ask a cross-module BRIM question directly in Scholar mode."* | Scholar Q&A (`C-02`, `C-03`) | `ModeToggle.tsx`, `ChatPage.tsx` | Not runtime-tested | Confirm `Q-01` live on demo build | Demo `Q-01` sign-off | **Low–Med** | **Pass (pending `Q-01` demo)** |
| `VO-07` | *"RevClyra streams a structured response drawn from indexed documentation."* | Streaming RAG (`C-05`, `C-03`) | `messages.py` `/stream`, `rag_service.py` | Not runtime-tested | Does not claim 100% accuracy | Live Scholar stream capture | **Medium** | **Pass (pending demo capture)** |
| `VO-08` | *"And surfaces supporting source citations—helping practitioners inspect the underlying evidence before acting."* | Grounding & citations (`C-03`) | `CitationModal.tsx`, `grounding_service.py` | Not runtime-tested | Explicitly frames citations as aiding human inspection, not infallible truth | Confirm citation visibility for depicted role | **Medium** | **Pass (strong guardrail phrasing)** |
| `VO-09` | *"Need an unverified, rapid model response instead? Switch to Sprint—clearly marked as model-only."* | Sprint mode (`C-04`) | `README.md` (~188), `ModeToggle.tsx` | Not runtime-tested | Mandatory *"unverified"* + *"model-only"* disclosure included verbatim | Owner approval to depict Sprint | **Medium** | **Pass (honest disclosure)** |
| `VO-10` | *"RevClyra is structured around the language of SAP BRIM: Subscription Order Management, Convergent Charging, Convergent Invoicing, and Contract Accounting."* | Domain structure (`C-01`, `C-02`) | `brim_relevance_gate.py`, `knowledge_categories.py` | Not runtime-tested | Confirm supported demo corpus spans these 4 modules | Confirm demo corpus scope | **Low–Med** | **Pass (pending corpus check)** |
| `VO-11` | *"Scholar pairs indexed documents with hybrid retrieval and answer-grounding checks."* | Architecture (`C-03`) | `rag_service.py`, `retrieval_service.py`, `grounding_service.py` | Not runtime-tested | Approachable phrasing; no accuracy/completeness guarantee | Standard script sign-off | **Low** | **Pass as written** |
| `VO-12` | *"Administrators can upload source documents and review BRIM knowledge folders with preliminary keyword topic evidence."* | Admin upload & folders (`C-07`, `C-08`) | `DocumentManagementPage.tsx`, `AdminBrimPage.tsx`, `brim_coverage_topics.py` | Not runtime-tested | Mandatory *"preliminary keyword topic evidence"* qualifier included verbatim | Synthetic upload & folder capture | **Medium** | **Pass (exact qualification preserved)** |
| `VO-13` | *"When a practitioner finds a helpful answer, they can intentionally share it to their organisation's Knowledge Hub."* | Org sharing (`C-06`) | `ShareModal.tsx`, `messages.py` (1068+) | Not runtime-tested | Explicitly calls sharing *intentional* (separate from RAG) | Two-user demo check | **Medium** | **Pass (workflow separation clear)** |
| `VO-14` | *"Colleagues can search, review, and discuss shared insights across their workspace."* | Knowledge Hub (`C-06`) | `KnowledgeHubView.tsx`, `KnowledgeAnswerCard.tsx`, `organisations.py` | Not runtime-tested | Requires verified role/visibility on demo tenant | Two-user demo capture | **Medium** | **Pass (pending runtime check)** |
| `VO-15` | *"From scattered documentation to grounded team clarity."* | Brand summary (`C-01`, `C-03`) | Consolidated positioning | N/A | Avoids ROI/time metrics | Standard script sign-off | **Low** | **Pass as written** |
| `VO-16` | *"RevClyra. Revenue intelligence, made clear."* | Brand name & tagline | Confirmed Phase 1 brief & brand sheet | N/A | Brand tagline only; not an ERP billing execution claim | Final brand sign-off | **Low** | **Pass as written** |

---

## 2. On-Screen Copy & Exhibition Captions Validation

| On-Screen Element (Beats) | Claim / Qualification Check | Status |
|---|---|---|
| `Complex billing. Fragmented knowledge.` (`B-01`) | Domain context only; zero metrics. | **Pass** |
| `Meet RevClyra / SAP BRIM AI Knowledge Assistant` (`B-04`) | Accurate source-verified category definition. | **Pass** |
| `Scholar Mode • Retrieved & Grounded` (`B-05`, `B-09`) | Avoids *"Verified Truth"* or *"100% Accurate"*. | **Pass** |
| `Grounding check aids verification` (`B-08`) | Explicit non-guarantee qualification. | **Pass** |
| `Sprint: Model-Only (Unverified)` (`B-09`) | Explicit mandatory disclaimer per `README.md` ~188. | **Pass** |
| `Preliminary keyword topic evidence` (`B-12`) | Exact mandatory qualification per `brim_coverage_topics.py`. | **Pass** |
| `Separate Team Action` (`B-13`) | Prevents misinterpreting Org Hub sharing as automatic RAG step. | **Pass** |
| `RevClyra` / `Revenue intelligence, made clear.` (`B-17`–`B-18`) | Confirmed public name & verbatim tagline. | **Pass** |
