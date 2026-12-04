# RevClyra Launch Film — Complete Frontend Visual, UI Component & Product Workflow Audit

**Audit ID:** `REVCLYRA-FE-VISUAL-AUDIT-2026-11-28`  
**Date:** 2026-11-28  
**Reference Repository:** `D:\Clyptus\BRIM_Deployment-`  
**Git Branch & Commit:** `main...origin/main` @ `6a6c48b` *(Merge pull request #6 from SAP-BRIM/feature/new-updates)*  
**Audit Scope:** Strictly read-only inspection of `D:\Clyptus\BRIM_Deployment-\frontend` + runtime check on local ports. Zero modifications were made to frontend, backend, database, `.env`, or Remotion source files.

---

## 1. Repository Identification & Runtime Environment

| Attribute | Verified Value |
| :--- | :--- |
| **Repository Name** | `BRIM_Deployment-` *(frontend package `"frontend"`)* |
| **Absolute Project Path** | `D:\Clyptus\BRIM_Deployment-` |
| **Current Git Branch** | `main` (`main...origin/main`) |
| **Current Commit Hash** | `6a6c48b` (`Merge pull request #6 from SAP-BRIM/feature/new-updates`) |
| **Working Tree State** | Clean frontend source relative to `HEAD` during inspection; unstaged `M` files exist in `DEPLOYMENT.md`, `backend/app/*`, `backend/evaluation/*`, `backend/tests/*`, `docs/engineering-memory/*` (untouched). |
| **Frontend Framework** | React `^19.2.8`, React DOM `^19.2.8`, React Router DOM `^7.18.4`, Vite `^8.3.0`, TypeScript `~6.0.2` |
| **UI & Animation Libraries** | `lucide-react` `^1.52.0`, `framer-motion` `^14.0.0`, `react-markdown` `^10.1.0`, `remark-gfm` `^4.0.1` |
| **Styling Framework** | Tailwind CSS `^4.3.3` (`@tailwindcss/postcss`), custom CSS layers in `index.css` (`1,142` lines), `admin-shell.css` (`476` lines), `organisation.css` (`405` lines), `org-console.css` (`103` lines), and `tailwind.config.js` (`44` lines) |
| **Current Application Branding** | **`Clyptus.AI` / `Clyptusap.ai`** (`index.html`, `WelcomeScreen.tsx`, `ChatInput.tsx`, `ChatMessage.tsx`, `AdminSidebar.tsx`, `OrgConsoleLayout.tsx`); logo assets: `clyptusap-logo.png` (`102,780 B`), `clyptusap-logo-darktext.png` (`70,364 B`), `clyptusap-icon.png` (`46,736 B`). **RevClyra rebrand is NOT present in application code.** |
| **Frontend Runtime Status** | **RUNNING** — Vite dev server listening on `::1:5173` (`PID 26504`: `D:\Clyptus\BRIM_Deployment-\frontend\node_modules\.bin\..\vite\bin\vite.js`) |
| **Backend Runtime Status** | **NOT RUNNING** — Port `8000` is not listening; `http://localhost:5173/api/health` returned `502 Bad Gateway` (PostgreSQL `5432` is listening, backend API is down, no cleared synthetic demo session is available). |

### Available Frontend Routes (`App.tsx`, `adminRoutes.tsx`, `OrgRoutes.tsx`)
- **Public:** `/` (`LandingPage`), `/features`, `/how-it-works`, `/login`, `/auth`, `/org`, `/org/login`, `/org/activate`, `/share/:token` (`SharedPromptPage`)
- **Authenticated User Workspace (`ProtectedRoute` + `AppLayout`):**
  - `/app` & `/app/chat/:conversationId` (`ChatPage`)
  - `/app/projects/:projectId` (`ProjectPage`)
  - `/app/profile` (`ProfilePage`)
  - `/app/settings` (`SettingsPage`)
  - `/app/organisation` (`OrgKnowledgeHubPage`)
  - `/app/organisation/admin/:section?` (`OrgAdminPage`: `Members`, `Activity`, `Settings`)
  - `/app/organisation/change-password` (`OrgChangePasswordPage`)
- **Super Admin Console (`AdminProtectedRoute` + `AdminLayout`):**
  - `/admin/login` (`AdminLoginPage`)
  - `/admin` (`AdminOverviewPage` — *Dashboard*)
  - `/admin/organisations` (`OrganisationsAdminPanel` — *Organisations*)
  - `/admin/users` (`AdminUsersPage` — *Individual users*)
  - `/admin/lockouts` (`AuthenticationControls` — *Login lockouts*)
  - `/admin/brim` (`AdminBrimPage` — *BRIM*) & `/admin/brim/:category` (`AdminBrimFolderPage`)
  - `/admin/documents` (`DocumentManagementPage` — *Documents & ingestion*)
  - `/admin/sources` (`AdminSourcesPage` — *Sources & repository*)
  - `/admin/sandbox` (`AdminSandboxPage` — *Retrieval sandbox*)
  - `/admin/profile`, `/admin/settings`

---

## 2. Global Design System Summary

*(Full structured token registry exported in [REVCLYRA_FRONTEND_DESIGN_TOKENS.json](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/13_Quality_Assurance/REVCLYRA_FRONTEND_DESIGN_TOKENS.json).)*

- **Light-First Palette:**
  - App background (`--paper` in `index.css`): `#F8FAFC`
  - Main chat & admin workspace background: `#FFFFFF`
  - Left sidebar (`AppLayout` & `AdminSidebar`): `#F9F9F9` with `1px solid #E5E5E5` right border; row hover `#ECECEC`; selected row `#E2E8F0`
  - Primary brand / CTA orange (`--orange`): `#FF6600`; hover `#FF8A38` (buttons) / `#D95700` (`--orange-dark`); accessible small text (`--orange-text`): `#B34700` (`>= 4.5:1` on white)
  - Charcoal text on white & on `#FF6600` (`--on-orange`): `#0F172A` (`6.1:1` WCAG AA contrast on `#FF6600`, documented explicitly in `index.css:35`)
  - Restrained soft peach (`--orange-soft`): `#FFF4EB` (plus `#FFE6D1` / `#FFC9A1` selection & warm border accents; user bubble `bg-orange-50/80 border-orange-200/70` inside `#FBFBF9` user row)
  - Semantic status colors: Success `#059669` (`#047857` text), Warning `#D97706` (`#B45309` text), Danger/Error `#E11D48` (`#BE123C` text), Violet `#7C3AED` (`#6D28D9` text)
- **Typography:**
  - Primary UI sans: `"DM Sans", Inter, system-ui, sans-serif`
  - Display/Page headings: `"Manrope", sans-serif` (`700`–`750` weight, `-0.02em` to `-0.073em` tracking)
  - Chat Welcome screen: `"SAP 72", Arial, sans-serif` (`.chat-welcome` rule in `index.css:400`)
  - Code / SHA / scores: `"JetBrains Mono", ui-monospace, monospace`
- **Layout Dimensions (`1920 × 1080` viewport):**
  - Sidebar width: `260px` (`64px` compact icon-only in Super Admin / Org Admin; collapsible to `0px` in Chat Workspace)
  - Chat topbar height: `46px` (translucent `rgba(255,255,255,0.7)` + `10px` backdrop blur, borderless); Admin header height: `55px` (`#FFFFFF` + `1px solid #E6EBF3` border)
  - Chat message & composer max-width: `896px` (`max-w-4xl`), centered inside `1660px` main pane (`x = 260..1920`)
  - Admin content container: `max-width: 1200px` centered inside `padding: 28px 40px 56px`
  - Knowledge Hub drawer width: `min(720px, 100%)` right slide-over

---

## 3. Navigation Structure

1. **Chat Workspace Sidebar (`260px`, top to bottom):**
   - `sidebar-top-header` (`46px`): `BrandLogo` (`size="lg"`, links to `/app`) on left; `PanelLeftClose` (`18px`) collapse button on right.
   - `New chat` button (`1px solid #E5E5E5`, `#FFFFFF`, `rounded-xl`, orange `+` icon + `New chat` + `⌘K` badge).
   - `Search chats...` input (`36px` tall, `Search` icon + `/` kbd hint).
   - Scrollable `sidebar-history-area`:
     - Optional **Pinned** section (Orange `Pin` icon + pinned chats & pinned projects).
     - Collapsible **Chats** `<details>` group: date-bucketed (`Today`, `Yesterday`, `Earlier`) chat rows with hover/active `Rename` (`Pencil`), `Pin` (`Pin`/`PinOff`), `Delete` (`Trash2`).
     - Collapsible **Projects** group with `FolderPlus` create button; project links open `/app/projects/:projectId`.
   - `sidebar-bottom-section`:
     - Org Admin shortcut (`Admin Dashboard` -> `/app/organisation/admin`) OR Org Member shortcut (`Knowledge Hub` -> `/app/organisation`).
     - Super Admin shortcut (`Admin Dashboard` amber-tinted pill -> `/admin`, strictly when `user.is_admin`).
     - User profile card (`32px` orange-gradient avatar, user name, email, upward popover with `Your Profile`, `Knowledge Hub`, `Admin Dashboard`, `Settings & Theme`, `Sign out`).
2. **Super Admin Sidebar (`260px` / `64px` compact, `adminNav.ts`):**
   - `AdminBrand`: light/dark full logo (`max-w: 150px`, `h: 40px`) + `PanelLeftClose` compact toggle.
   - Standalone top link: **Dashboard** (`/admin`).
   - Group 1 — **User & Access Management**: `Organisations` (`/admin/organisations`), `Individual users` (`/admin/users`), `Login lockouts` (`/admin/lockouts`).
   - Group 2 — **Knowledge & AI**: `BRIM` (`/admin/brim`), `Documents & ingestion` (`/admin/documents`), `Sources & repository` (`/admin/sources`), `Retrieval sandbox` (`/admin/sandbox`).
   - Group 3 — **Platform Management**: `System configuration` (`/admin/system`).
   - Footer links: `User workspace` (`/app`) + `AdminProfileMenu` (`Your Profile`, `Settings & Theme`, `Sign out`).

---

## 4. Screen-by-Screen & Workflow Audits (`UI-01` through `UI-13`)

### `UI-01` — Chat Workspace Landing (`ChatPage` + `WelcomeScreen` + `ChatInput`, `/app`)
- **Layout (`1920 × 1080`):** `260px` `#F9F9F9` sidebar on left (`x: 0..260`); `#FFFFFF` main column (`x: 260..1920`). Sticky `46px` topbar shows `"SAP BRIM Assistant"` + `"Enterprise AI"` orange pill on left, `New chat` button on right.
- **Center Canvas (`WelcomeScreen.tsx`):** Vertically centered `max-w-2xl` (`672px`) block (`SAP 72` font): `44×44px` icon badge, `"SAP BRIM KNOWLEDGE ASSISTANT"` eyebrow, `"Welcome to Clyptus AI"` (`h1`), `"Ask about SAP and SAP BRIM: configuration, transactions, processes and troubleshooting."`, `ModeToggle` (`size="md"`) + live `aria-live` mode detail paragraph, `"TRY A RESEARCH QUESTION"` (or `"TRY A QUICK QUESTION"` in `sprint`) heading + `2×2` grid of `4` prompt cards (`max-w-xl`, `576px`), attachment tip line, and `ShieldAlert` disclaimer (`"AI answers can contain mistakes. Test configuration changes in a non-production system first."`).
- **Bottom Composer (`ChatInput.tsx`):** Centered `max-w-4xl` (`896px`) white rounded box (`rounded-2xl`, `border-slate-300`), `min-h-[52px]` textarea (`"Ask Clyptus.AI about SAP BRIM: billing, invoicing, FI-CA or subscriptions…"`), bottom-left `+` attach dropdown (`Upload files`, `Upload a folder`, `Add a link`) + `ModeToggle` (`size="sm"`), bottom-right optional browser-supported `Mic` button + orange gradient `Send` button (disabled when empty). Footer hint: `"Click + to add files, folders or links (or drop them here, or paste a link or screenshot). Clyptus.AI reads them and answers from them."`
- **Runtime Capture Status:** **UNAVAILABLE** (backend offline / no authenticated demo session).

### `UI-02` — Question Submission (`"How do SOM, CC and CI connect in SAP BRIM?"`, `/app` -> `/app/chat/:id`)
- **Pre-Submission:** Textarea expands up to `max-h-48` (`192px`); Send button enables (`bg-gradient-to-r from-orange-600 to-orange-500`, white `Send` icon, full opacity). Default `chatMode` is `'scholar'` (`DEFAULT_CHAT_MODE`).
- **Submission Behavior (Source-Verified in `ChatPage.tsx`):**
  1. Optimistic user prompt renders immediately before awaiting API (`setMessages` appends `tempUserMsg`).
  2. `WelcomeScreen` unmounts; user message renders as a full-width `#FBFBF9` row (`border-b #E8E8E3`, `max-w-4xl` inner `flex-row-reverse`): right `32×32px` `#F0F0EC` `User` avatar, `"You"` label, right-aligned soft-peach bubble (`bg-orange-50/80 border-orange-200/70 rounded-2xl rounded-tr-sm px-4 py-2.5`) containing `"How do SOM, CC and CI connect in SAP BRIM?"`, and hoverable `Copy` / `Share` / `Edit` icons below.
  3. On first message without `conversationId`, calls `apiCreateChat(title)` (title truncated to 35 chars + `"..."` -> `"How do SOM, CC and CI connect in SA..."`) and navigates (`replace: true`) to `/app/chat/${newChat.id}`.
  4. Composer clears and remains anchored at bottom; Send button swaps to rose `Square` Stop button; streaming indicator displays `"Thinking..."` (for regular users; admins see backend `streamingStage` messages) with 3 bouncing orange dots + `TokenMeterBadge` (`"Counting tokens…"`).
- **Runtime Capture Status:** **UNAVAILABLE** (no live backend / runtime answer observed).

### `UI-03` — Scholar (RAG Pipeline) Response (`ChatMessage.tsx`)
- **Mode:** Default `'scholar'` mode (`"RAG Pipeline"`).
- **Assistant Message Layout:** Full-width `#FFFFFF` row (`border-b #ECECE8`), `max-w-4xl` container: left `32×32px` orange-gradient icon badge (`clyptusap-icon.png`), header showing `"Clyptus.AI"` (+ `Regeneration #N` if >0; **Admin-only badges**: `SourceTypeBadge`, `GroundingScoreBadge`, `External sources checked`, `source_scores` / `winning_score`) and right-aligned `TokenMeterBadge` (`"You used only X · Y of Z left"`).
- **Body (`AnswerMarkdown.tsx`):** `react-markdown` + `remark-gfm`; images suppressed (`img: () => null`); headings `h1`–`h4`, bordered `h2`, orange `#C2410C` `h3`, `#EA580C` list markers, horizontal-scroll tables, `#F8FAFC` `<pre>` code blocks, orange-tinted inline `<code>`.
- **Actions Row:** `Copy`, `ThumbsUp`, `ThumbsDown`, `Volume2` (Read aloud), `Share` (opens `SharePromptModal`), `RefreshCw` (Regenerate on latest answer), and for org users **`Org`** (`Building2` icon, or emerald `Shared` check + `"View in Knowledge Hub"` link).
- **Permanent Disclaimer (latest answer):** `Info` icon + `"Clyptus.AI can make mistakes. If you think this answer is not correct, click Regenerate to get a new answer."`
- **Admin-Only Provenance Row:** Below the disclaimer, **only `user.is_admin === true`** renders the `Sources (N)` button (`Eye` icon + `N KB` / `M Web` pills) opening `<CitationModal />`. Regular users never see sources, citations, or grounding scores.
- **Runtime Capture Status:** **UNAVAILABLE** (no live Scholar answer captured for `Q-01`).

### `UI-04` — Citations & Grounding (`CitationModal.tsx` & `GroundingScoreBadge.tsx`)
- **Access Scope:** Super Admin only (`isAdmin` in `ChatMessage.tsx:585`; backend strips `citations` / `source_scores` / `grounding_score` for non-admins per `AdminSystemPage.tsx:108-112`).
- **Grounding Badge (`GroundingScoreBadge.tsx`):** Pill displaying `Grounding: XX%` (`>=80%` emerald, `65–79%` orange, `50–64%` amber, `<50%` red `"Low Evidence"`). Hover/click opens `w-72` tooltip explaining `"Evidence Verification"` (`verificationStatus • pct%`).
- **Citation Modal (`CitationModal.tsx`):** `max-w-3xl` (`768px`, `max-h-[88vh]`) centered modal with:
  - Header: orange document badge, `"Verified Evidence Sources"`, `"N Sources"` shield pill, close `X`.
  - Filter Bar: `All Sources (N)` / `Internal KB (N)` / `SAP Web (N)` segmented tabs + `"Filter by keyword..."` search box (when >2 sources).
  - Body: KB cards (`rounded-2xl`, index square `1..N`, `c.document` filename, `"Official Manual"` tag, optional `Section: ...`, emerald `Page N` chip, orange `Match %` chip, monospace `"Real Retrieved Passage (Verbatim Grounding Chunk)"` excerpt with `"Copy Excerpt"`); Web cards (`w.title`, `w.domain`, `"Open in help.sap.com"` external link, snippet box).
  - Footer: emerald live dot + `"Hybrid Dense + Lexical + Rerank Provenance"` + `"Done"` button.
- **Runtime Capture Status:** **UNAVAILABLE** (zero live KB/Web citations captured).

### `UI-05` & `UI-06` — Mode Selection (`ModeToggle.tsx` & `welcomeContent.ts`)
- **Critical Source Reconciliation:**
  - **Type identifiers (`types/index.ts:84-85`):** `ChatMode = 'sprint' | 'scholar'`, `DEFAULT_CHAT_MODE = 'scholar'`.
  - **Welcome screen copy (`welcomeContent.ts:20-33`):**
    - `scholar`: title **`"RAG Pipeline"`**, summary `"Researched and verified"`, detail `"Searches curated SAP documentation and checks each claim before answering. Takes longer."`
    - `sprint`: title **`"Direct LLM"`**, summary `"Fast, direct answers"`, detail `"Answers directly with the configured language model. Best for definitions and quick how-tos."`
  - **Actual Interactive Toggle (`ModeToggle.tsx:15-39`):** Single pill button rendered both inside `WelcomeScreen` (`size="md"`, `h-9 px-5 text-sm`) and `ChatInput` bottom-left toolbar (`size="sm"`, `h-7 px-3 text-[11px]`):
    - **Visible Text:** **`High`** + `Zap` lightning icon (`text-emerald-500`).
    - **Unselected (Default `scholar` / RAG Pipeline active):** `border-slate-200 bg-white text-slate-600`, hover `border-orange-400 text-orange-600`. Tooltip: `"Turn on High for a direct response from the configured LLM (the RAG Pipeline is the default)."`
    - **Selected (`sprint` / Direct LLM active):** `border-[#ff6600] bg-orange-50 text-orange-700 shadow-sm`, `aria-pressed="true"`. Tooltip: `"High is on: direct responses from the configured LLM. Click to return to the RAG Pipeline."`
    - **Response Badge (`SourceTypeBadge.tsx:47-54`):** Direct LLM (`sprint`) responses show `Direct LLM Answer` (`Zap` icon, admin header) with zero KB document retrieval or grounding score.
  - **Film Qualification Requirement:** Any visual representation of `High` / `Direct LLM` / `Sprint` in the RevClyra film **must** preserve the permanent **`Model-Only (Unverified)`** qualification badge (`DEC-15`).
- **Runtime Capture Status:** **UNAVAILABLE**.

### `UI-07` — Conversation History & Sidebar (`AppLayout.tsx`)
- **Implemented Features:** `New chat` (`⌘K`), client-side `"Search chats..."` (`/`), `Pinned` section (`localStorage` per-user pinned chats + backend-persisted pinned projects), collapsible `Chats` grouped into `Today`, `Yesterday`, `Earlier`, inline `Rename` (`Pencil` -> inline input max 100 chars), `Pin`/`Unpin`, `Delete` (`window.confirm`), collapsible `Projects` + `Create a project` (`ProjectModal`), role-based footer shortcuts (`Knowledge Hub` / `Admin Dashboard`), and profile menu.
- **Not Implemented:** Conversation export button does **not** exist in the frontend sidebar.
- **Runtime Capture Status:** **UNAVAILABLE**.

### `UI-08` — Super Admin Dashboard (`AdminOverviewPage.tsx` + `AdminLayout.tsx`, `/admin`)
- **Shell:** `260px` `#F9F9F9` sidebar + `55px` `#FFFFFF` topbar (`"Super Admin"` + `"Console"` orange pill on left; `NewUserSignInToggle` `"Public sign-ups: On/Off"` switch + `AdminNotifications` bell with orange count badge on right).
- **Dashboard Content (`/admin`):**
  - `AdminCardHeader`: `"Platform overview"`, subtitle `"Live figures from the platform."`, `Refresh` button.
  - 5-column `.adm-tiles` summary strip (`Organisations`, `Individual users`, `Documents`, `Knowledge chunks`, `Locked accounts`), hairline-divided inside `#FFFFFF` bordered grid.
  - 2-column `.adm-grid-2`: Left `"NEEDS ATTENTION"` actionable link list (`adm-notice-list-card` or `"Nothing needs your attention"` empty state); Right `"ORGANISATIONS BY STATUS"` progress bar breakdown (`Requested`, `Pending activation`, `Active`, `Suspended`, `Deactivated`, `Rejected`).
- **Other Audited Admin Pages:** `/admin/organisations` (`OrganisationsAdminPanel` with filter pills, 5-tile strip, table, Create/Approve modals, one-time activation code), `/admin/users` (`IndividualUsersAdminPanel` with inline Create user + table), `/admin/lockouts` (`AuthenticationControls`), `/admin/sources` (`Sources & repository` with 4 tiles + `"Trigger ingestion pipeline"`), `/admin/sandbox` (`Retrieval sandbox` with query box, 4 quick test pills, Top K, web fallback toggle, chunk scores), `/admin/system` (`Access control & data isolation` checklist + live `Vector & model configuration` key-value table).
- **Runtime Capture Status:** **UNAVAILABLE** (zero invented numbers permitted).

### `UI-09` — BRIM Knowledge Management (`AdminBrimPage.tsx` & `AdminBrimFolderPage.tsx`, `/admin/brim` & `/admin/brim/:category`)
- **Exact Heading:** `"BRIM knowledge"` (`Refresh` + `Reclassify all` buttons).
- **5-Tile Summary Strip:** `Documents`, `Knowledge chunks`, `Pages`, `Stored data`, **`Preliminary Topic Coverage`** (`hint: "Keyword evidence, not verified knowledge"`).
- **Folders List (Actual Exact Names in `brimFormat.ts:9-18` — 8 folders, NOT T-Codes/Related Info):**
  1. `SOM: Subscription Order Management` (`som`)
  2. `CC: Convergent Charging` (`cc`)
  3. `CI: Convergent Invoicing` (`ci`)
  4. **`FI-CA: Contract Accounts Receivable & Payable`** (`fica`) *(Note: film S06 copy uses "Contract Accounting")*
  5. `CM: Convergent Mediation` (`cm`)
  6. `RAR: Revenue Accounting & Reporting` (`rar`)
  7. `Cross-Module Integration` (`cross_module`)
  8. `Unclassified Documents` (`unclassified`)
- **Folder Row & Coverage (`BrimCoverageBar.tsx`):** Soft-peach icon box (`#FFF4EB` / `#B34700`), folder title, document/chunk/page/size counts, segmented progress bar (`#059669` Matching evidence, `#D97706` Requires verification, `#FBBF24` Limited evidence) + `"X% of topics with matching evidence"` headline, or `"N need review"` for `Unclassified`.
- **Inside `/admin/brim/:category`:** Breadcrumb (`BRIM > FolderName`), 5 tiles, `PRELIMINARY TOPIC COVERAGE` checklist rows (`Matching evidence`, `Requires verification`, `Limited evidence`, `No matching evidence` badges + chunk/authoritative counts), and `DOCUMENTS` table with Confidence (`High`/`Medium`/`Low`), Status badges (`Automatic`, `Not chunked`, `No BRIM evidence`, `Moved`, `Duplicate`, `Awaiting classification`, `Classification failed`), and manual folder `<select>` + `Move` / `Reset` controls.
- **Runtime Capture Status:** **UNAVAILABLE**.

### `UI-10` — Documents & Ingestion (`DocumentManagementPage.tsx`, `/admin/documents`)
- **Header:** `"Documents & ingestion"` with `Refresh` and primary orange `Process all documents (N pending)` / `Resume processing` / `Processing in progress` buttons.
- **6-Tile Summary Strip (`.adm-tiles-6`):** `Total documents`, `Completed`, `Pending`, `Processing`, `Failed`, `Total chunks`.
- **Live Queue Panel (`IngestionProgressPanel.tsx`, visible while active/paused):** `Pause`/`Resume`, `Cancel`, `Add new uploads`, `View Live Logs` controls; Pages/Retrying/ETA notes; overall gradient bar; 7 mini metric cards (`Selected`, `Completed`, `Processing`, `Pending`, `Failed`, `Chunks`, `Vectors Stored`); per-document active progress bars; collapsible dark terminal logs drawer.
- **Upload Card:** `"Upload New Documents to Knowledge Base"`; accepted formats `.pdf,.docx,.png,.jpg,.jpeg,.webp,.bmp,.tiff,.txt,.md,.markdown,.csv,.tsv,.json,.log` + folder upload (`webkitdirectory`, chunked into batches via `uploadBatches.ts`); dashed dropzone `"Drag and drop documents or folders here, or browse files"` + `"Select a folder"` button; selected-files preview chips (`SELECTED_PREVIEW_LIMIT = 60`).
- **Documents Table:** Filter tabs (`All Documents`, `Pending`, `Processing`, `Completed`, `Failed`), Bulk `"Delete selected (N)"` button, `"Search filename or title..."` input, 8-column table (Checkbox, Document/Filename + Folder, Type & Size, Upload Date, Processing Status + stage/progress bar, Chunks pill, Vector Index status, Actions: `Process`/`Retry`, `Inspect` eye modal with SHA-256 & sample chunks, `Delete` trash modal).
- **Runtime Capture Status:** **UNAVAILABLE**.

### `UI-11` — Share to Knowledge Hub (`ChatMessage.tsx` & `SharePromptModal.tsx`)
- **CRITICAL WORKFLOW CORRECTION vs Prior Conceptual S08:**
  1. **Direct One-Click Action (`ChatMessage.tsx:466-488`):** Under a stored non-declined assistant answer for an Organisation user (`account_type === 'organisation'`), the action row shows a **`Building2` + `Org`** button (`"Share this answer to your organisation's Knowledge Hub"`). Clicking it immediately calls `apiOrgShareAnswer(message.id)` and transitions inline to emerald `Shared` + `"View in Knowledge Hub"` link.
  2. **Modal Action (`SharePromptModal.tsx:25-69, 140-219`):** Opening `Share` opens a `max-w-xl` (`576px`) dialog (`"Share response"`). For org users viewing an answer, the top section is a soft-peach card (`bg-orange-50/70 border-orange-200`) titled `"Share with your organisation"`, stating `"Members of your organisation can find the question and this answer in the Knowledge Hub."`, with a single orange **`Share to Knowledge Hub`** button (`bg-orange-500 text-slate-950`, transitioning to `Shared` + `View in Knowledge Hub`). Below it sit a faded answer preview card and public link controls (`Copy link`, `X`, `LinkedIn`, `Reddit`).
  3. **NO Category Dropdown on Share:** Neither `ChatMessage` nor `SharePromptModal` has an organisation selector or category selector during initial sharing. **Do not invent a category dropdown in `UI-11`.** Sharing is never automatic.
- **Runtime Capture Status:** **UNAVAILABLE**.

### `UI-12` — Organisation Knowledge Hub (`KnowledgeHubView.tsx` & `KnowledgeAnswerCard.tsx`, `/app/organisation`)
- **Header (`org-app-header`):** `48×48px` `#FF6600` initials logo square, `"ORGANISATION WORKSPACE"` eyebrow, organisation `<h1>` name, role badge (`Owner`/`Admin`/`Member`), member count, shared-answer count, and `Ask a question` (`/app`) + optional `Admin dashboard` buttons.
- **2-Column Layout (`org-hub`, `250px` + `1fr`, `24px` gap):**
  - Left sticky `Topics` card (`.org-topic-nav`, rendered in main sidebar instead for Org Admins via portal): `All topics` + server-derived topic buttons with count pills (`#FFF4EB` fill + `3px` left `#FF6600` bar when active).
  - Right main column: Search bar (`"Search questions and answers"`) + live result count (`"N answers in Topic"`), vertical list of `.org-card` cards (`topic` pill + formatted date, bold question title, plain-text answer preview, footer with `26px` soft-peach author avatar `"Shared by Name"`, `Heart` like toggle + count, `MessageCircle` comment button + count).
  - Empty state clearly lists the 3-step share workflow (`Org` button or `Share` -> `Share to Knowledge Hub`).
- **Runtime Capture Status:** **UNAVAILABLE**.

### `UI-13` — Shared Answer Detail (`KnowledgeAnswerDrawer.tsx`, right drawer on `/app/organisation`)
- **Layout:** Right-hand slide-over drawer (`width: min(720px, 100%)`), sticky header (`"SHARED ANSWER"` eyebrow + `X` close), scrollable body:
  - Topic pill + `"Shared by Name · Date"`, `22px` `h2` question, full `<AnswerMarkdown />` answer card (`prose-sap`), `Like` / `Liked · N` pill + likers summary, `"LIKED BY"` chip list (`org-likers`), `"DISCUSSION · N COMMENTS"` thread with per-comment author avatar/timestamp/`Trash2` delete (when `c.can_delete`), `"Add a comment for your team…"` textarea (`maxLength` counter + orange `Comment` button), and when `detail.can_edit`: bottom `Topic` `<select>` dropdown (`changeCategory`) + `Remove from hub` danger button (`ConfirmDialog`).
  - **Note:** `SharedAnswerDetail` does **not** render KB citations or grounding scores in the Knowledge Hub drawer.
- **Runtime Capture Status:** **UNAVAILABLE**.

---

## 5. Verified vs. Unverified Features & Audit Delta

| Category | Verified in `D:\Clyptus\BRIM_Deployment-` Source (`6a6c48b`) | Unverified at Runtime (Backend Offline) |
| :--- | :--- | :--- |
| **Brand & Palette** | Light `#FFFFFF`/`#F8FAFC`/`#F9F9F9`, soft peach `#FFF4EB`, `#FF6600` orange + `#0F172A` text (`6.1:1`), `Clyptus.AI` branding | Live theme visual render under authenticated state |
| **Chat & Modes** | `ChatMode = 'sprint' | 'scholar'`, default `scholar` (`"RAG Pipeline"`), `ModeToggle` shows `"High"` + Zap icon; `isAdmin` gates `Sources (N)` & `GroundingScoreBadge` | Live Q-01 answer, live streaming tokens, live KB/Web citations, token wallet refill behavior |
| **Super Admin** | Complete `AdminLayout`, `OrganisationsAdminPanel`, `IndividualUsersAdminPanel`, `AuthenticationControls`, `AdminSourcesPage`, `AdminSandboxPage`, `AdminSystemPage` | Live org/user counts, live similarity search results, live backend config payload |
| **BRIM & Ingestion** | 8 BRIM folders (`SOM`, `CC`, `CI`, `FI-CA`, `CM`, `RAR`, `Cross-Module Integration`, `Unclassified`), `Preliminary Topic Coverage` (`Keyword evidence, not verified knowledge`), batch upload & SSE queue UI | Live PDF chunking/OCR ingestion run, live classification percentages |
| **Knowledge Hub** | One-click `Org` share & `SharePromptModal` (`Share to Knowledge Hub`), `KnowledgeHubView`, `KnowledgeAnswerDrawer` (likes, comments, topic `<select>` in drawer, remove) | Two-user synthetic cross-account share/like/comment execution |

### Key Differences vs. Prior Placeholder Audit (`REVCLYRA_FINAL_ASSET_AND_PLACEHOLDER_AUDIT.md`)
1. **Repository & Latest Admin UI:** Prior pre-14C inspection checked `D:\Clyptus\SAP_BRIM_Ai` (`2946a21`); latest frontend is `D:\Clyptus\BRIM_Deployment-` (`6a6c48b`), adding `AdminBrimPage`, `AdminBrimFolderPage`, `BrimCoverageBar`, `AdminLayout`, and light-first styling.
2. **Mode Selector Label:** Previous audit assumed `Scholar` | `Sprint` segmented pill; actual `ModeToggle.tsx` displays a single **`High`** + lightning bolt toggle (`sprint`) over default `scholar` (`RAG Pipeline` in `welcomeContent.ts`).
3. **Knowledge Hub Share Flow:** S08 conceptual dialog previously rendered `"CATEGORY · CHOSEN BY YOU"` dropdown before sharing; actual `SharePromptModal.tsx` & `ChatMessage.tsx` perform **one-click** sharing (`Org` / `"Share to Knowledge Hub"`), with topic editing inside `KnowledgeAnswerDrawer` (`can_edit` only).
4. **Citations Access Scope:** `CitationModal` and `GroundingScoreBadge` are Super Admin-only in `ChatMessage.tsx`.
5. **BRIM Folders Count & Naming:** `8` folders (including `CM`, `RAR`, `Cross-Module Integration`, `Unclassified`) vs `4` simplified folders (`SOM`, `CC`, `CI`, `FI-CA`) in S07 conceptual graphics; `FI-CA` is `"Contract Accounts Receivable & Payable"`.

---

## 6. Recommended Cinematic Visual Direction for Mockup Generation

1. **Faithful Light-First Surface System:** Generate conceptual UI mockups strictly on `#FFFFFF` main surfaces and `#F9F9F9` light grey sidebars (`1px solid #E5E5E5` dividers), using `#0F172A` / `#1E293B` crisp charcoal text.
2. **Restrained Peach & Intentional Orange:** Keep `#FFF4EB` soft peach limited to user prompt bubbles (`UI-02`/`UI-03`), active topic rows (`UI-12`), and the `Share with your organisation` card (`UI-11`). Reserve `#FF6600` strictly for primary CTAs (`Send`, `Share to Knowledge Hub`, `Process all documents`, `Comment`, focus rings) with dark `#0F172A` button text on `.adm-btn-primary` / `.org-btn-primary` (or clean white icon on small rounded-xl chat Send button per `ChatInput.tsx:789`).
3. **Brand Slot Discipline:** Because `D:\Clyptus\BRIM_Deployment-` still carries `Clyptus.AI` assets while the launch film is **RevClyra**, conceptual mockups generated for `DESIGN_PREVIEW` must **omit `Clyptus.AI` branding** and leave clean RevClyra header/avatar slots (or `"SAP BRIM Assistant"` header bar) until `AST-MIS-LOGO-01` arrives, clearly labeled as conceptual design illustrations (never runtime captures).
4. **Preserve Film Truthfulness:** Keep `Model-Only (Unverified)` on `UI-06` / Sprint, `Preliminary Keyword Topic Evidence` on `UI-09` / BRIM coverage, `Separate Team Action` on `UI-11`, and never fabricate verified `Q-01` answers, fake citation snippets, or inflated admin metrics.
