# BRIM Cinematic Showcase Opportunities

Phase 0 discovery only. This is a ranked list of source-supported product interactions, not a storyboard, scene plan, narration, or timing proposal.

## Ranking approach

Ranking weighs business relevance, visual clarity, source-level functional confidence, and ease of showing an authentic UI interaction. A future capture must use a controlled build and approved demonstration data. “Verified outcome” below means an outcome represented by a source path, not one reproduced in a live app.

| Rank | Capability | Relevance / visual potential / confidence | Actual interaction and source-level outcome | Evidence | Capture requirements and risks |
|---:|---|---|---|---|---|
| 1 | Ask a BRIM question in Scholar and inspect supporting answer evidence | Very high / high / high | User selects Scholar, enters an SAP BRIM question, receives a streamed response and reviews available sources/grounding details. Answer code calls evidence retrieval and grounding verification. | `frontend/src/pages/ChatPage.tsx`; `components/chat/ModeToggle.tsx`, `ChatMessage.tsx`, `CitationModal.tsx`; `backend/app/api/messages.py` stream route; `backend/app/services/rag_service.py`; `grounding_service.py`. | Use a reviewed, reproducible question and corpus. Show a real answer and its evidence; no fake citations or success state. Do not imply guaranteed correctness or universal source visibility. Confirm whether evidence details are admin-only for this deployment. |
| 2 | Admin document upload and processing progress | High / high / high | Admin selects a document, submits upload, observes processing status/SSE updates. | `frontend/src/pages/DocumentManagementPage.tsx` around 138–166; `backend/app/api/documents.py` upload, status and stream routes. | Demo with a cleared, synthetic/public-domain file. Show a captured real completion. Avoid live user documents, filenames, metadata and actual corpus totals. No ingestion runtime verified. |
| 3 | Organisation member shares an answer into a team knowledge hub | High / high / medium-high | Member shares an answer, selects/sets context/category, colleagues search/list and open it, optionally like/comment. | `ShareModal.tsx`; `KnowledgeHubView.tsx`; `KnowledgeAnswerCard.tsx`; `backend/app/api/organisations.py` lines 375–542. | Requires two approved demo roles and verified visibility/access rules. Avoid employee names, customer questions and unapproved shared content. The entire cross-user journey is not runtime-confirmed. |
| 4 | Admin reviews BRIM folders and preliminary topic evidence | Medium-high / high / high | Admin opens BRIM overview, inspects folders and document/topic evidence, then opens a category. | `AdminBrimPage.tsx`, `AdminBrimFolderPage.tsx`; `backend/app/api/knowledge_categories.py`; existing screenshots in dated specs folder. | Preserve “preliminary keyword evidence” qualification. Do not show stale counts, 0% values as a product claim, completeness, or current data state. A screenshot currently includes an account-like identifier. |
| 5 | User explores chat modes and iterates on an answer | Medium / medium-high / high | User switches between Sprint and Scholar, streams a response, edits/regenerates or provides feedback. | `ChatPage.tsx`; `ModeToggle.tsx`; `backend/app/api/messages.py` lines 899 onward and edit/feedback routes. | Clearly identify Sprint output as unverified. Do not frame latency or quality comparatively without measured repeatable data. |
| 6 | Organisation onboarding and member administration | Medium / medium / medium | Request/activation, organisation login, member administration. | `frontend/src/pages/organisation/`; `backend/app/api/organisations.py` lines 109–270 and 595 onward. | Longer, admin-oriented flow with activation codes and permissions. Requires isolated demo tenant and synthetic identities; no production customer access. |

## Recommended future screen captures

1. Authenticated Scholar chat with one approved question, a readable final answer, and only the source/citation details available to the intended audience.
2. Document-management screen with a synthetic, licensed demo file and a freshly recorded processing lifecycle.
3. Organization hub showing a synthetic shared answer from one demo account and its access from a second approved account.
4. BRIM folder overview and one folder detail with deliberately approved, accurate demo content and no corpus metrics unless verified at capture time.
5. Mobile/desktop landing or onboarding screens only if they support the approved buyer/viewer narrative.

Use demo users and data only. Replace names, emails, activation codes, tokens, internal URLs, customer documents, and any real chat content. Capture current product behavior in a non-production environment; do not animate static mockups as if they were live outcomes.

## Open dependencies and claim risks

- Deployment configuration, provider status and corpus cannot be inferred from source code.
- Scholar is evidence-oriented, not a guarantee of correctness. Sprint explicitly is not verified.
- Preliminary BRIM topic evidence is not completeness or verified knowledge.
- Screenshots and existing browser result files may be stale test artifacts and can include account identifiers.
- No customer testimonials, quantified outcomes, performance measurements, production uptime evidence, regulatory compliance evidence, or release-approved third-party marks were found.


