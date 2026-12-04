# RevClyra — Runtime Capture Execution Plan & Application Readiness Report *(Phase 14F.1)*

**Document ID:** `REVCLYRA-QA-14F-CAPTURE`  
**Date:** 2026-11-28  
**Verified App Repository:** `D:\Clyptus\BRIM_Deployment-` *(Read-Only Inspection Only)*  
**Git Branch & Commit:** `main` (`HEAD -> main, origin/main`) @ `6a6c48b` *(Merge PR #6 from SAP-BRIM/feature/new-updates)*  
**Target Canonical Query (`Q-01`):** `How do SOM, CC and CI connect in SAP BRIM?`

---

## 1. Read-Only Application Environment Verification (`2026-11-28`)

| Component | Observed Runtime Status (`2026-11-28`) | Exact Evidence Observed *(Read-Only)* | Release-Capture Readiness |
|---|---|---|---|
| **Frontend Server (`Vite`)** | **RUNNING** (`PID 27168`) | Listening on `[::1]:5173`; `GET http://localhost:5173/` -> `HTTP 200`. Currently renders legacy `Clyptus.AI` branding (`clyptusap-logo.png`, `"Welcome to Clyptus AI"`). | **Blocked for uncropped branding** until owner provides RevClyra-rebranded demo build OR approves exact crop framing (`AGENTS.md §2, §5`). |
| **Backend Server (`FastAPI`)** | **RUNNING** (`PID 12944`) | `uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload`; `GET http://127.0.0.1:8000/health` -> `HTTP 200 {"status":"healthy","database":{"status":"connected"}}`; `GET /` -> `{"service":"SAP Knowledge Assistant","version":"1.0.0","status":"running",...}`. *(Note: repo root holds unstaged dev edits in `DEPLOYMENT.md`, `SETUP.md`, `backend/app/*`, `docs/engineering-memory/*`.)* | **Running locally as dev instance**, NOT yet certified as an isolated synthetic demo environment (`REVCLYRA_PRODUCT_CAPTURE_PLAN.md §1`). |
| **PostgreSQL (`pgvector`)** | **RUNNING** (`PID 6024`) | Listening on `0.0.0.0:5432` & `[::]:5432`; connected cleanly per `/health`. | Unknown tenant/user state without querying/mutating protected DB credentials. |
| **Authorized Synthetic Accounts** | **NONE PROVIDED** | Zero owner-supplied synthetic demo logins (`demo.architect@...`, `demo.colleague@...`, `demo.admin@...`). Never inspect `.env`, brute-force passwords, extract tokens, or mutate DB users. | **BLOCKED — Owner Action Required.** |
| **Cleared Synthetic Document Corpus** | **NOT CLEARED (`91` repo PDFs present)** | `D:\Clyptus\BRIM_Deployment-\knowledge_base\documents\` contains `91` files, including SAP Education handbooks (`BR234_*`, `BR245_*`, `BRIM_AC240_*`) and third-party books (`SAP BRIM Press Book 2nd Edition - Expertsoft.pdf`, `E_Book_ABAP_RESTful_...`) whose licensing/redistribution/LLM-egress decision stays open in `D:\Clyptus\BRIM_Deployment-\HUMAN_ACTIONS.md §3`. | **BLOCKED — Cannot capture live answers/citations from un-cleared PDFs (`AGENTS.md §7–8`).** |
| **Browser Automation (`Playwright`)** | **Not Installed** | `node -e "require.resolve('playwright')"` returned `NO_PW` in workspace. Captures can be performed manually via clean Chromium at `100%` zoom + OS/OBS/browser devtools screenshot or after owner installs capture tooling in an authorized workflow. | Ready once isolated demo tenant & accounts exist. |

**Conclusion:** Even though `5173`, `8000`, and `5432` are live on `D:\Clyptus\BRIM_Deployment-`, **live capture execution is strictly BLOCKED today** by:
1. Absence of an isolated synthetic demo tenant + owner-supplied synthetic credentials (`Member 1`, `Member 2`, `Super Admin`);
2. Unresolved commercial licensing on the `91` PDFs in `knowledge_base/documents/` (`HUMAN_ACTIONS.md §3`);
3. Unconfirmed external LLM provider clearance (`HUMAN_ACTIONS.md §4`) and legacy `Clyptus.AI` visual branding on `/app` & `/admin`.

No runtime screenshots or answers were fabricated or extracted from the running dev instance.

---

## 2. Pre-Capture Hygiene & Browser Setup Checklist *(Mandatory Before Step 1)*

1. **Isolated Non-Production Build & Branding Decision:**
   - Owner starts an isolated demo deployment (fresh Postgres DB or isolated org/tenant) using **approved LLM provider keys**.
   - Owner confirms **branding handling** in writing: *(Option 1, preferred)* use a dedicated RevClyra-styled demo frontend build so official `RevClyra` logo/avatars appear organically, OR *(Option 2)* authorize tight content-region cropping (`322..1672` main pane, excluding sidebar `"Clyptus AI"` / `"Welcome to Clyptus AI"` banner via approved compositor overlays). **Never modify `D:\Clyptus\BRIM_Deployment-` unauthorizedly (`AGENTS.md §2`).**
2. **Cleared Synthetic Corpus (`<= 5–8` Clean Files, Zero Real Customer PII):**
   - Upload **only** synthetic, originally authored, or explicitly rights-cleared SAP BRIM sample PDFs/Markdown covering:
     - **SOM** (`Subscription Order Management` — subscription order, master agreement, provider contract creation);
     - **CC** (`Convergent Charging` — rate plans, usage rating, charged item export);
     - **CI** (`Convergent Invoicing` — consumption items, billable items `BITs`, billing & invoicing documents);
     - **FI-CA** (`Contract Accounts Receivable & Payable` — contract account open-item posting & settlement).
   - Include at least 1 doc per additional BRIM folder if full `AdminBrimPage` (`8` folders) counts/bars are framed cleanly.
3. **Three Strictly Synthetic Authorised Accounts (Org Workspace + Super Admin):**
   - **Account A (`Org Member 1` — Non-Admin):** `account_type = 'organisation'`, `is_admin = false`, display name `SAP Architect` (synthetic org: `Acme Demo Corp`).
   - **Account B (`Org Member 2` — Teammate, Non-Admin):** `account_type = 'organisation'`, `is_admin = false`, display name `Billing Lead` (same synthetic org: `Acme Demo Corp`).
   - **Account C (`Super Admin`):** `is_admin = true`, display name `Platform Admin`.
   - Confirm **zero** personal emails, API keys, activation codes, or test customer filenames ever appear inside visible UI regions (collapse sidebar profile footer if any email is shown, or verify synthetic `demo.*@example.invalid` only).
4. **Display & Capture Rig Standards:**
   - Desktop viewport **`2560 × 1440`** (preferred for crisp upscaled/cropped close-ups) or minimum **`1920 × 1080`**, Chrome/Edge `100%` zoom, OS scaling `100%`, full-screen viewport (`F11`) or Playwright `viewport: { width: 2560, height: 1440 }` (no browser tabs, URL bar, bookmarks, extensions, or OS taskbar).
   - Recordings: lossless or high-bitrate **`60 fps` / `30 fps` `.mp4`**; Stills: lossless **`.png`** into `08_Assets/Product_Captures/Raw/`, then reviewed & staged into `08_Assets/Product_Captures/Approved/<Workflow>/`.

---

## 3. Exact Step-by-Step Execution Procedure Across All 6 Required Workflows

### Workflow 1 — Chat Workspace, Mode Verification & Canonical Question Submission (`AST-MIS-UI-CHAT` -> `S02-SH02/03`, `S03-SH01..03`)
- **Account:** **Account A (`Org Member 1`, non-admin)**
- **Route:** `/app` -> `/app/chat/:conversationId`
- **Steps:**
  1. Sign in cleanly as Account A on `/login`; navigate to `/app` (`WelcomeScreen` visible, clean history sidebar, zero residual chats).
  2. Verify `ModeToggle` displays **`High` OFF** (white pill, slate border — Scholar / RAG Pipeline default). Capture static **`RAW-UI-01_Chat_Workspace.png`**.
  3. Record screen (`30/60 fps`) OR capture staged key states:
     - Hover pointer briefly over **`High`** pill so the native tooltip renders (`"Turn on High for a direct response from the configured LLM (the RAG Pipeline is the default)."`), without clicking (`mode` remains `scholar`). Capture **`RAW-UI-01B_High_Hover_Tooltip.png`**.
     - Type verbatim canonical question `Q-01`: **`How do SOM, CC and CI connect in SAP BRIM?`** into `ChatInput` textarea (`"Send"` orange gradient button becomes enabled). Capture **`RAW-UI-02_Question_Ready.png`**.
     - Click **Send**: record transition to right-aligned soft-peach user bubble + docked empty composer + `"Thinking..."` indicator (**`RAW-UI-02_Submit_Clip.mp4`**).
- **Acceptance Criteria:** Exact canonical question text matches `DEMO_Q01.text`; default `scholar` mode active; zero PII in sidebar/footer.

---

### Workflow 2 — Actual Scholar (RAG Pipeline) Response (`AST-MIS-UI-SCHOLAR` `A-01` -> `S04-SH01..02`)
- **Account:** **Account A (`Org Member 1`)** *(first run for clean end-user screen without admin-only header clutter)*
- **Route:** `/app/chat/:conversationId` *(continuation of Workflow 1)*
- **Steps:**
  1. Continue recording **`RAW-UI-03_Scholar_Stream.mp4`** as Scholar streams the answer to `How do SOM, CC and CI connect in SAP BRIM?`.
  2. Once streaming completes cleanly and settles with no truncation:
     - Capture static **`RAW-UI-03_Scholar_Response_Settled.png`** showing user bubble + clean top `<= 35–60` words / headings of `A-01` + action row (`Copy`, `ThumbsUp`, `ThumbsDown`, `Volume2`, `Share`, `Org`, `RefreshCw`) + standard disclaimer (`"...can make mistakes..."`).
     - *(Note: Verify whether the first clean opening paragraph reads effortlessly within `4.0 s` for `HOLD-01` `f1090–1209`!)*
  3. Extract verified verbatim excerpt `A-01` (exact generated words from the captured screen) for SAP BRIM reviewer accuracy sign-off (`REVCLYRA_PRODUCT_DEMO_EVIDENCE.md`).
- **Acceptance Criteria:** Real verified answer text (never fabricated), zero un-cleared book excerpts, clean Practitioner view (`no` admin-only pills falsely shown as user UI).

---

### Workflow 3 — Mode Comparison Capture (`AST-MIS-UI-MODES` -> `S05-SH01..02`)
- **Account:** **Account A (`Org Member 1`)**
- **Route:** `/app` (`WelcomeScreen`) + optional new chat with **`High` ON**
- **Steps:**
  1. On a clean `/app` session with `High` **OFF**, capture **`RAW-UI-05_Mode_Scholar_RAG.png`** (`WelcomeScreen` displaying `"RAG Pipeline"` / `"Researched and verified"` details).
  2. Click **`High`** toggle **ON** (`border-[#ff6600] bg-orange-50`). Capture **`RAW-UI-06_Mode_Sprint_DirectLLM.png`** (`WelcomeScreen` displaying `"Direct LLM"` / `"Fast, direct answers"` details).
  3. *(Optional validation if Sprint response badge is captured)*: In **Account C (`Super Admin`)**, test one Sprint question to verify `"Direct LLM Answer"` badge renders with zero KB citations, confirming C-04 truthfulness (`Model-Only (Unverified)` still mandatory in video regardless).

---

### Workflow 4 — Super Admin Citation Sources & Grounding Provenance (`AST-MIS-UI-SCHOLAR` `CITE-01/02` -> `S04-SH03..04`, `S07-SH03`)
- **Account:** **Account C (`Super Admin`, `is_admin = true`)** *(Mandatory because `CitationModal`, `Sources (N)`, and `GroundingScoreBadge` are Super Admin-only in `ChatMessage.tsx:585`)*
- **Route:** `/app` -> `/app/chat/:conversationId`
- **Steps:**
  1. Sign in as **Account C (`Super Admin`)**; submit the identical canonical query **`How do SOM, CC and CI connect in SAP BRIM?`** in default Scholar (`High` off) mode so it retrieves against the cleared synthetic corpus.
  2. Capture **`RAW-UI-04A_Admin_Response_Header.png`** showing `GroundingScoreBadge` (`Grounding: XX%`) + `Sources (N)` button + `Evidence Verification` tooltip hovered.
  3. Click **`Sources (N)`** to open `<CitationModal />` (`"Verified Evidence Sources"`).
  4. Capture **`RAW-UI-04_Citations_Modal.png`** framing the full modal with **authentic cleared synthetic document titles**, `Page N`, `Match %`, and verbatim `Real Retrieved Passage` snippets (`CITE-01` and optional `CITE-02`).
  5. Record exact metadata (`documentTitle`, `locator` page/section, verbatim `snippet`) into `REVCLYRA_PRODUCT_DEMO_EVIDENCE.md` and `demoEvidence.ts` (`CITE-01`, `CITE-02`).
- **Acceptance Criteria:** Zero licensed third-party textbook filenames/excerpts (`HUMAN_ACTIONS.md §3`); citations match actual retrieved chunks; film preserves `"Super Admin view · citations are admin-only"` disclosure on `S04-SH03..04`.

---

### Workflow 5 — Admin Document Ingestion & BRIM Knowledge Folders (`AST-MIS-UI-ADMIN` `ADMIN-01` -> `S07-SH04`)
- **Account:** **Account C (`Super Admin`)**
- **Routes:** `/admin/documents` (`DocumentManagementPage.tsx`) -> `/admin/brim` (`AdminBrimPage.tsx`)
- **Steps:**
  1. Navigate to **`/admin/documents`**. Stage clean synthetic demo PDFs/Markdown files (`Synthetic_SOM_Guide.pdf`, `Synthetic_CC_Guide.pdf`, `Synthetic_CI_Guide.pdf`).
  2. Capture **`RAW-UI-10A_Documents_Upload_Ready.png`** (framing `"Upload New Documents to Knowledge Base"` dropzone + selected files).
  3. Click **`Process all documents`** and record live SSE progress (`IngestionProgressPanel`: `Completed`, `Processing`, `Chunks`, `Vectors Stored`, per-file bar) as **`RAW-UI-10B_Ingestion_SSE.mp4`** and settled completion **`RAW-UI-10C_Documents_Completed.png`**.
  4. Navigate to **`/admin/brim`** (`"BRIM knowledge"`). Wait for automatic classification to settle (click `Refresh` so zero rows stay stale `"awaiting classification"`).
  5. Capture **`RAW-UI-09_BRIM_Folders.png`** showing:
     - 5 summary tiles (`Documents`, `Knowledge chunks`, `Pages`, `Stored data`, **`Preliminary Topic Coverage`** with `"Keyword evidence, not verified knowledge"`);
     - All **8 official folders** (`SOM`, `CC`, `CI`, `FI-CA`, `CM`, `RAR`, `Cross-Module Integration`, `Unclassified Documents`) with genuine live synthetic counts and `Preliminary Topic Coverage` disclaimer banner clearly legible.
- **Acceptance Criteria:** Counts match actual synthetic uploads cleanly; zero real filenames/emails; `Preliminary Keyword Topic Evidence` badge remains enforced on `S07-SH04`.

---

### Workflow 6 — Share to Knowledge Hub & Second Organisation Member Discovery (`AST-MIS-UI-HUB` `SHARE-01`, `HUB-01`, Two-User `C-06` -> `S08-SH01..03`)
- **Accounts:** **Account A (`Org Member 1`, non-admin)** -> **Account B (`Org Member 2`, non-admin)**
- **Routes:** `/app/chat/:id` -> `/app/organisation` (`KnowledgeHubView` + `KnowledgeAnswerDrawer`)
- **Steps:**
  1. **As Account A (`Org Member 1`):** Return to the Scholar `Q-01` answer from Workflow 2.
  2. Click **`Share`** in the action bar (`ChatMessage.tsx`) to open `<SharePromptModal />` (`"Share response"` -> `"Share with your organisation"` -> orange **`Share to Knowledge Hub`** button — confirming zero category dropdown exists). Capture **`RAW-UI-11_Share_To_Hub_Modal.png`**.
  3. Click **`Share to Knowledge Hub`** (wait for `Shared` + `"View in Knowledge Hub"` confirmation) and record **`RAW-UI-11_Share_Click.mp4`**.
  4. Navigate to **`/app/organisation`** as Account A (or verify card placement). Capture **`RAW-UI-12_Org_Knowledge_Hub.png`** showing the newly shared `Q-01` card in the top feed alongside authentic organisation cards (`all metrics live from synthetic tenant`).
  5. **Switch cleanly to Account B (`Org Member 2`, same synthetic org, different browser profile / incognito window):**
     - Open `/app/organisation`; confirm Account B sees the shared `Q-01` answer published by Account A.
     - Capture **`RAW-UI-12B_Member2_Hub_Discovery.png`** (plus verify non-member tenant isolation if testing out-of-org check per `C-06`).
     - Click the shared `Q-01` card to open the right-hand **`<KnowledgeAnswerDrawer />`** (`720 px`), click **`Like`**, post one short synthetic team comment (e.g., `"Helpful trace of BIT creation from CC to CI."`), and capture **`RAW-UI-13_Member2_Shared_Answer_Detail.png`** (and/or **`RAW-UI-13_Collaborate.mp4`**).
- **Acceptance Criteria:** Proves genuine cross-user organisation sharing (`SHARE-01`, `HUB-01`, `C-06`), accurate member counts, zero fabricated names, and keeps `"Separate Team Action"` qualification intact.

---

## 4. Exact Post-Capture QA & Evidence Gate Before Handover to Phase 14F.2

1. **Privacy & PII Sweep:** Verify every PNG/MP4 frame for zero real emails, API keys, internal URLs, localhost chrome, or customer names.
2. **SAP BRIM Reviewer Sign-Off:** Technical reviewer approves accuracy of captured `A-01`, `CITE-01/02`, and synthetic BRIM corpus outputs in `08_Assets/REVCLYRA_PRODUCT_DEMO_EVIDENCE.md`.
3. **Word-Count Hold Check:** Verify `A-01` visible excerpt fits cleanly above the fold for the `4.0 s` `HOLD-01` window (`f1090–1209`).
4. **Checksum & Manifest Registration:** Compute `sha256` and dimensions for every approved capture in `08_Assets/Product_Captures/Approved/`, register each as `PRODUCT_SCREENSHOT` or `PRODUCT_SCREEN_RECORDING` (`approvalStatus: "APPROVED"`, `evidenceStatus: "RUNTIME_CAPTURED"`), and retire `AST-MIS-UI-*` missing entries only for workflows 100% captured.
