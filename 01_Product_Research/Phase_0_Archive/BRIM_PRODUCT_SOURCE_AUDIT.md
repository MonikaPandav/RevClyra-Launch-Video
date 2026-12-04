# BRIM / Clyptus.AI Product Source Audit

Audit date: 2026-11-25  
Repository inspected: `D:\\New folder\\SAP_BRIM_Ai`  
Method: read-only source and documentation inspection. No app startup, database access, test execution, or live API calls.

## Executive summary

The inspected application brands itself as **Clyptus.AI** and describes itself as a SAP BRIM knowledge assistant. Its primary use is question answering over an indexed SAP documentation library, with a fast model-only chat mode and a more source-oriented Scholar mode. The source also contains individual accounts, organisation workspaces with a shared answer hub, and a super-admin console for managing documents and accounts.

Source inspection shows substantial implementation across frontend and backend. A UI component or endpoint proves code exists, not that the configured services work together in a live deployment. All capability confidence below is source-level unless explicitly marked otherwise. No runtime behavior was verified. The root README documents important limitations, including Sprint answers being unverified, preliminary (not completeness) topic coverage, optional integrations, and unresolved licensing decisions for some bundled PDFs.

## Product purpose and business problem

**Verified description:** Clyptus.AI is a domain-focused assistant for SAP Billing and Revenue Innovation Management (BRIM), including Subscription Order Management (SOM), Convergent Charging (CC), Convergent Invoicing (CI), Contract Accounting (FI-CA), and related SAP topics. It can search a documentation corpus, generate answers, and attach source citations/evidence in the Scholar flow. The repository README states the intended problem as making specialist SAP BRIM documentation easier to query than manually searching a large document library (`README.md`, lines 1–8, 47–57).

**Business-value inference:** The product aims to reduce the effort of finding and synthesizing BRIM documentation for consultants and teams. Source evidence supports faster access and shared knowledge as product intent, but there are no verified time-savings, accuracy, adoption, revenue, or customer outcome metrics. The intended market segment and commercial positioning beyond specialist SAP BRIM users need product-owner confirmation.

## Users and roles

| Persona / role | Evidence and boundary |
|---|---|
| Individual SAP BRIM consultant or practitioner | README identifies individual consultants as an audience; authenticated individual routes include chat, projects, profile and settings (`README.md` lines 7–8; `frontend/src/App.tsx` lines 69–118). Exact job titles are inferred. |
| Organisation workspace member | Organisation onboarding/login and protected portal routes; organisation API exposes shared knowledge and member-facing operations (`frontend/src/App.tsx` lines 40–48; `backend/app/api/organisations.py` lines 109–240, 288–297, 375–542). |
| Organisation owner/admin | Organisation member administration and settings endpoints (`backend/app/api/organisations.py` lines 595–747); role enforcement should be reviewed in a future authorization audit. |
| Super administrator | Separate admin login and protected admin routes; admin UI has user, organisation, document, BRIM knowledge and system areas (`frontend/src/App.tsx` lines 53–65; `frontend/src/pages/admin/`; `backend/app/api/admin.py`). |

Public self-registration is configuration-dependent (`backend/app/config.py`, `REGISTRATION_ENABLED`; `backend/app/api/auth.py` lines 188–232). Do not imply open sign-up in a film without checking the target deployment's approved configuration.

## Core workflows (source traced; not runtime verified)

### Ask a BRIM question and review an answer

- **Persona / objective:** Individual practitioner asks a SAP BRIM question and reviews an answer.
- **Starting point / UI:** Authenticated `/app` chat or `/app/chat/:conversationId`; chat mode control, chat input, answer cards, citations and feedback are in `frontend/src/pages/ChatPage.tsx`, `frontend/src/components/chat/ChatInput.tsx`, `frontend/src/components/chat/ChatMessage.tsx`, and `frontend/src/components/chat/ModeToggle.tsx`.
- **Interaction:** Select Sprint or Scholar, enter question (optionally attach document/image), submit, receive streamed response; inspect citation/evidence or unverified status where available; optionally edit/regenerate or give feedback.
- **Backend:** Chat/message endpoints under `/api/chats` and `/api/chats/{chat_id}/messages`; streamed message handler is `POST /stream` (`backend/app/api/messages.py` lines 119, 700–899, 899–969, 970–1067). `backend/app/services/rag_service.py` contains `process_query` and `stream_query` (around lines 1325 and 2465); grounding is in `backend/app/services/grounding_service.py` (`verify_answer`, around line 190).
- **Output / value:** Answer content, with source evidence and verification metadata for Scholar. This supports the product's core information-access story. No measured answer quality or business outcome is established here.
- **Limitations:** README says Sprint is unverified (`README.md` around line 188). The exact treatment of citations differs by mode and audience; do not portray every response as verified or sourced. Provider availability and data configuration are unverified.

### Upload and process knowledge documents (admin)

- **Persona / objective:** Super administrator adds documents to the searchable corpus.
- **UI:** Admin document management at `/admin` uses `frontend/src/pages/DocumentManagementPage.tsx` and admin navigation/layout components.
- **Interaction:** Select/upload supported files, observe processing status, inspect list and retry/process pending items.
- **Backend:** `backend/app/api/documents.py`: `GET /documents`, `/processing-status`, `/processing-stream`; `POST /upload`, `/process-all`, `/{document_id}/process`; document ingestion routes in `backend/app/api/admin.py` lines 124 onward. Frontend subscribes to SSE and has polling/error handling (`DocumentManagementPage.tsx` around lines 138–166).
- **Output / value:** Document ingestion and status are represented in code; this is a plausible setup workflow, but current live corpus size and successful processing are not established by source alone.
- **Limitations:** Some repository PDFs have unresolved licensing decisions (`README.md` around lines 539–548 and `HUMAN_ACTIONS.md`). Never expose a corpus count from a stored screenshot as live or current without runtime verification.

### Review BRIM knowledge folders and preliminary evidence

- **Persona / objective:** Super administrator reviews classifier placement and available evidence by BRIM topic.
- **UI:** Admin BRIM overview and category page (`frontend/src/pages/admin/AdminBrimPage.tsx`, `AdminBrimFolderPage.tsx`).
- **Interaction:** Inspect folder summaries, open a folder, reclassify/move document as applicable.
- **Backend:** `/api/knowledge/brim/categories`, `/categories/{category_id}`, `/documents/{document_id}/category`, `/reclassify` (`backend/app/api/knowledge_categories.py` lines 24, 47–82).
- **Output / value:** Folder categorization and preliminary topic-evidence indicators. This helps administrators see how source material is grouped.
- **Limitations:** The repository explicitly says the metric is **preliminary topic coverage based on keyword evidence, not verified or complete knowledge** (`backend/app/knowledge/brim_coverage_topics.py`; `docs/superpowers/specs/2026-11-24-brim-knowledge-folders/REPORT.md`). UI screenshot values are historical and must not be presented as current product metrics.

### Share a useful answer within an organisation

- **Persona / objective:** Organisation member publishes a helpful answer for colleagues.
- **UI:** Chat share action plus organisation knowledge hub (`frontend/src/components/chat/ShareModal.tsx`, `frontend/src/components/organisation/KnowledgeHubView.tsx`, `KnowledgeAnswerCard.tsx`). Routes include organisation portal pages (`frontend/src/App.tsx` lines 40–48).
- **Interaction:** Share answer with category and optional context, find/search hub answers, open one, like or comment.
- **Backend:** Organisation knowledge APIs list/get/create/update/delete entries and support likes/comments (`backend/app/api/organisations.py` lines 375–542); chat share endpoint exists in `backend/app/api/messages.py` lines 1068–1141.
- **Output / value:** Shared searchable organizational knowledge. Actual member access, moderation and permissions should be demonstrated only after testing the approved deployment and seeded demo accounts.
- **Limitations:** Source existence does not validate cross-member visibility, concurrency, onboarding, or deployed role boundaries.

## Technical architecture

Architecture below combines package/config/source evidence; it is not a deployment or security certification.

| Layer | Inspected implementation |
|---|---|
| Web frontend | React 19, TypeScript, Vite, React Router, Tailwind, Framer Motion, Lucide (`frontend/package.json`; routes in `frontend/src/App.tsx`). |
| API | FastAPI application and middleware in `backend/app/main.py`; routers mounted below configured API prefix, including auth, chats/messages, RAG, documents, admin, organisation, BRIM knowledge, files and projects (main around lines 227–240). |
| Persistence | PostgreSQL + pgvector, SQLAlchemy and Alembic per README and `backend/app/database.py`; models include users, organizations, chats, messages, documents, chunks, audit events and tokens under `backend/app/models/`. Actual database state was not read. |
| Authentication | Password hashing and JWT functions in `backend/app/security/auth.py`; access dependencies used by API modules; refresh-token model and refresh endpoint in `backend/app/api/auth.py`. This source review is not an authentication security audit. |
| Retrieval / answer generation | `backend/app/services/rag_service.py`, `retrieval_service.py`, `embedding_service.py`, `grounding_service.py`, `llm_service.py`. Code describes hybrid vector and lexical search with answer checking; runtime quality is unverified. |
| External services | Config supports Groq, Google Gemini, OpenRouter, Tavily and optional Redis; configuration values/credentials were not read. Optional GitHub/repository and multi-source compare functionality is controlled by flags and should not be described as enabled without checking an approved deployment (`backend/app/config.py`, `backend/app/services/rag_service.py`). |
| Deployment | Docker Compose and Caddy configuration exist (`docker-compose*.yml`, `frontend/Caddyfile`, Dockerfiles). No deployment started or inspected. |

### Feature verification matrix

“Verified implemented” means the UI-to-handler/service path was located in source. It does **not** mean the user-visible feature passed a runtime test.

| Capability | Classification | Confidence | Source evidence / limits |
|---|---|---:|---|
| Public product pages, login, chat, projects, profile/settings routes | Verified implemented (source) | High | `frontend/src/App.tsx`; page/component files exist. Runtime routing unverified. |
| Streaming chat, selectable modes, message regeneration/editing | Verified implemented (source) | High | `ChatPage.tsx`; `backend/app/api/messages.py` stream/edit handlers. Mode-specific behavior and provider success unverified. |
| Scholar retrieval, answer grounding/checking | Verified implemented (source) | High | `rag_service.py`, `retrieval_service.py`, `grounding_service.py`. Source structure is present; no accuracy or reliability claim. |
| Sprint model-only answer | Verified implemented (source), explicitly unverified output | High | README and message/RAG handlers; not a verified-answer mode. |
| Attachments/document and image intake | Partially verified (source) | Medium | Chat intake and extraction endpoints exist; supported file types and OCR dependencies documented in README; no file-level runtime exercise. |
| Admin document upload, processing progress, retry | Verified implemented (source) | High | `DocumentManagementPage.tsx`; `backend/app/api/documents.py`; ingestion services. Processing depends on live storage/model/provider configuration. |
| BRIM folder classification and preliminary evidence coverage | Verified implemented (source) | High | `AdminBrimPage.tsx`; `knowledge_categories.py`; topic classifier modules. Coverage is not verified knowledge completeness. |
| Organisation activation, login, member management and shared knowledge hub | Verified implemented (source) | Medium-high | `organisations.py`; organisation UI; roles/runtime permission matrix not independently exercised. |
| Share prompt via public token, feedback, account export/deletion | Verified implemented (source) | Medium-high | Message and auth endpoints exist (`messages.py` lines 1068 onward; `auth.py` lines 417, 510). Public behavior and privacy handling not runtime verified. |
| Optional web-search fallback and model providers | Partially implemented / configuration-dependent | Medium | Service adapters/config flags exist; secrets/config intentionally not read; external connectivity unverified. |
| GitHub source search or multi-source comparison | Configuration-dependent; not confirmed enabled | Low | README describes optional/off-by-default; `rag_service.py` checks flags. Do not feature in a launch claim until enabled and exercised. |
| Production reliability, security certification, compliance, answer accuracy | Not established by this audit | None | Configuration/source controls do not establish production readiness, compliance, or measured performance. |

## Claims register

| Proposed factual claim | Evidence / status | Limitation / approval |
|---|---|---|
| “Clyptus.AI is a knowledge assistant focused on SAP BRIM.” | Supported by `README.md` and app routes; source-documented. | Product owner to approve public product naming and market wording. |
| “Ask questions across SAP BRIM documentation.” | UI and backend path exists; source-implemented. | Runtime corpus availability and supported scope must be checked on demo deployment. |
| “Scholar answers are checked against retrieved evidence.” | Grounding service is called in RAG code. | Do not say “always correct”, “hallucination-free”, or imply independent validation. |
| “Get fast answers with Sprint.” | Mode and source path exist. | Explicitly label as unverified/model-only; approval required before public emphasis. |
| “Teams can share knowledge in an organisation hub.” | UI and API paths present. | Need approved demo account and runtime permission/visibility confirmation. |
| “BRIM document coverage” or corpus counts | A preliminary topic-evidence surface exists. | Never claim completeness, coverage percentage, corpus size, or freshness without live, approved evidence. |
| Time saved, productivity, ROI, accuracy, customer outcomes | No measured evidence found. | Unsupported; exclude unless product owner supplies substantiation and approval. |
| “Enterprise-grade”, secure, compliant, certified | Not established. | Do not use. Security configuration/source controls are not certification evidence. |
| Specific model-provider or web-search availability | Configuration-dependent. | Confirm permitted providers, contracts, settings, data handling and availability for target deployment. |

## Available visual evidence and questions

UI captures exist under `docs/superpowers/specs/2026-11-24-brim-knowledge-folders/screenshots/` and `docs/superpowers/specs/2026-11-24-super-admin-ui-redesign/screenshots/`. They are captured design/test artifacts, not proof of current runtime. At least one BRIM admin image visibly includes an account-like identifier and sample metrics. Treat all screenshots as requiring privacy, accuracy and provenance review before public reuse. See `BRIM_ASSET_INVENTORY.md`.

### Product-owner questions

1. Is the film for Clyptus.AI, BRIM, or another product name? The application repository brands it Clyptus.AI; “BRIM” also names the subject domain.
2. Who is the primary buyer and viewer: independent consultants, SAP services firms, or enterprise BRIM teams?
3. Which deployment and account can be used as a controlled demo environment, and who approves demo data?
4. Which LLM/search providers are approved for public claims and screen capture?
5. Which bundled knowledge documents are cleared for use, and is there an approved customer-free demonstration corpus?
6. Which outcome metrics, if any, have substantiation and public-use approval?
7. Which product name/logo ownership and font/brand permissions are approved for the film?


