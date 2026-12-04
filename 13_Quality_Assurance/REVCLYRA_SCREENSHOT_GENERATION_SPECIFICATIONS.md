# RevClyra Launch Film — AI Image Generation Specifications (`UI-01` to `UI-13`)

**Document ID:** `REVCLYRA-UI-GEN-SPEC-2026-11-28`  
**Reference Frontend:** `D:\Clyptus\BRIM_Deployment-\frontend` (`main` @ `6a6c48b`)  
**Viewport Standard:** `1920 × 1080` (`16:9` desktop, light mode, 100% zoom, zero browser chrome, zero OS taskbar)  
**Compliance Rule:** Generated images from these specifications are **`CONCEPTUAL_DESIGN_MOCKUP`** assets (`DESIGN_PREVIEW` only) and **must not** be presented as verified runtime captures. Omit legacy `Clyptus.AI` brand names/logos; use neutral `"SAP BRIM Assistant"` / `"RevClyra"` placeholder header or clean workspace chrome where branding appears.

---

## Global Visual Baseline (Inherited Across All 13 Specifications)
- **Surfaces:** Pure white `#FFFFFF` main canvas, `#F9F9F9` light neutral sidebar (`1px solid #E5E5E5` right divider), `#F8FAFC` subtle secondary/table header fills.
- **Accents:** Intentional primary orange `#FF6600` (primary buttons, focus rings, active nav icons) with `#0F172A` dark charcoal text on primary `.adm-btn-primary`/`.org-btn-primary` pills (`6.1:1`), and restrained soft peach `#FFF4EB` highlights.
- **Typography:** `Manrope` (`700–750`) for page/card headings; `DM Sans` (`400–600`) for body/tables/buttons; `SAP 72` (`700`) for chat welcome display; `JetBrains Mono` for code, hashes, scores, and counts.
- **Strict Prohibitions:** Zero dark mode unless specified (all 13 light mode), zero decorative 3D/glass gradients, zero invented analytics charts, zero fabricated live answers/citations/statistics, zero error banners.

---

## `UI-01` — Chat Workspace Landing (`/app`)
- **Screenshot ID:** `UI-01`
- **Screen Name:** Chat Workspace Landing (`ChatPage` + `WelcomeScreen` + `ChatInput`)
- **Related Video Scene:** `S02-SH02`, `S02-SH03` (`AST-MIS-UI-CHAT`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** Main pane `#FFFFFF`; Left sidebar `#F9F9F9` (`border-right: 1px solid #E5E5E5`)
- **Sidebar Structure:** `x: 0..260`, `y: 0..1080`. Top row (`h: 46px`): brand slot left + `PanelLeftClose` icon right. Below: `"New chat"` white card button (`h: 38px`, orange `+` square, `⌘K` badge), `"Search chats..."` input (`h: 36px`, `/` badge), collapsed/clean `CHATS` & `PROJECTS` sections (`"Previous chats will appear here."`), bottom `Knowledge Hub` link + user avatar `"S"` (`#FF6600`→`#D95700` circle) with synthetic user `"SAP Consultant"`.
- **Header Structure:** `x: 260..1920`, `y: 0..46`. Translucent borderless topbar: left `"SAP BRIM Assistant"` (`14px` bold `#0F172A`) + orange pill `"ENTERPRISE AI"`; right `"+ New chat"` outline pill (`h: 30px`, `#FFFFFF`, `#E5E5E5` border).
- **Main Content Structure:** `x: 260..1920`, `y: 46..930` centered `max-w-2xl` (`672px`) vertical stack:
  - `44×44px` rounded-xl white icon card (`y ~ 225`)
  - Eyebrow `"SAP BRIM KNOWLEDGE ASSISTANT"` (`11px`, uppercase, `#64748B`)
  - Display Heading `"Welcome"` or product workspace title in `SAP 72` `30px` bold `#0F172A` *(omit `"Clyptus AI"`)*
  - Subtitle `"Ask about SAP and SAP BRIM: configuration, transactions, processes and troubleshooting."` (`14px` `#475569`)
  - Centered `ModeToggle` (`size="md"`, `h-9 px-5 rounded-full`, `#FFFFFF` border `#E2E8F0`, `"High"` + emerald `Zap` icon) + caption `"Searches curated SAP documentation and checks each claim before answering. Takes longer."`
  - Label `"TRY A RESEARCH QUESTION"` + `2×2` grid (`576px` wide, `gap: 8px`) of 4 white cards (`rounded-xl border-slate-200 p-3`): `"End-to-end process"`, `"Configuration path"`, `"Troubleshoot an issue"`, `"Reconcile postings"`, each with icon, bold title, 1-line description, and right `ArrowRight`.
  - Footer note: `"You can attach PDF, Word, text or Markdown files and ask about them."` + ShieldAlert `"AI answers can contain mistakes. Test configuration changes in a non-production system first."`
- **Component Positions & Dimensions:** Bottom composer (`y: 935..1030`, centered `x: 642..1538`, `896px` wide, `rounded-2xl`, `border: 1px solid #CBD5E1`, `bg: #FFFFFF`): textarea placeholder `"Ask about SAP BRIM: billing, invoicing, FI-CA or subscriptions…"`, bottom-left `+` button (`32×32px` `#F1F5F9`) + `ModeToggle` (`size="sm"`, `h: 28px`), bottom-right `Mic` button (`32×32px`) + disabled orange `Send` button (`32×32px`).
- **Required Qualifications:** AI mistake disclaimer visible below cards.
- **Prohibited Invented Features:** No chat history messages, no telemetry charts, no `Clyptus.AI` text.
- **Source-Code Reference:** `AppLayout.tsx`, `ChatPage.tsx:578-698`, `WelcomeScreen.tsx:15-86`, `ChatInput.tsx:510-807`.
- **Runtime Verification Status:** `UNAVAILABLE` (source-grounded specification only).

---

## `UI-02` — Question Submission (`/app/chat/demo-q01`)
- **Screenshot ID:** `UI-02`
- **Screen Name:** Question Submission (`Q-01`: `"How do SOM, CC and CI connect in SAP BRIM?"`)
- **Related Video Scene:** `S03-SH02`, `S03-SH03` (`AST-MIS-UI-CHAT`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** `#FFFFFF` main canvas, `#FBFBF9` user message row (`border-bottom: 1px solid #E8E8E3`), `#F9F9F9` sidebar.
- **Sidebar Structure:** Same `260px` sidebar with active `"Today"` entry `"How do SOM, CC and CI connect in SA..."` highlighted (`#E2E8F0` bg, orange `MessageSquare` icon).
- **Header Structure:** Same `46px` borderless topbar (`"SAP BRIM Assistant"` + `"ENTERPRISE AI"`).
- **Main Content Structure:** Two states may be generated cleanly (A: typed in composer before Send; B: submitted bubble + Thinking):
  - **Pre-Send State (`S03-SH02`):** Centered composer focused with `2px` `#FF6600` ring, textarea showing `"How do SOM, CC and CI connect in SAP BRIM?"`, active orange gradient `Send` button (`32×32px`, white `Send` icon, full opacity).
  - **Post-Send State (`S03-SH03`):** Top user row (`x: 260..1920`, `y: 46..165`) `#FBFBF9` bg; inner `896px` container (`flex-row-reverse`): right `32×32px` `#F0F0EC` rounded-xl `User` avatar, `"You"` label (`12px` semibold), soft-peach bubble (`rgba(255,244,235,0.8)`, border `rgba(254,215,170,0.7)`, `rounded-2xl rounded-tr-sm px-4 py-2.5`) containing `"How do SOM, CC and CI connect in SAP BRIM?"`. Directly below (`y: 165..245`) in `#FFFFFF` assistant row: `32×32px` orange-gradient assistant avatar, `"Assistant"` / `"RevClyra"` slot label, right `"Counting tokens…"` emerald pill, and `"Thinking..."` (`#FF6600`) with 3 orange dots.
- **Required Qualifications:** Slot note in film if shown prior to runtime capture.
- **Prohibited Invented Features:** No fabricated answer text, no fake sources, no fake streaming percentages.
- **Source-Code Reference:** `ChatPage.tsx:310-356`, `ChatInput.tsx:539-800`, `ChatMessage.tsx:222-377`.
- **Runtime Verification Status:** `UNAVAILABLE`.

---

## `UI-03` — Scholar (RAG Pipeline) Response View
- **Screenshot ID:** `UI-03`
- **Screen Name:** Scholar / RAG Pipeline Response Layout (`A-01` Structural Template)
- **Related Video Scene:** `S04-SH01`, `S04-SH02` (`AST-MIS-UI-SCHOLAR`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** `#FFFFFF` assistant row (`border-bottom: 1px solid #ECECE8`), `#FBFBF9` user prompt row above.
- **Sidebar & Header Structure:** Identical to `UI-02`.
- **Main Content Structure:** `896px` centered conversation column:
  - Top: Submitted user bubble (`"How do SOM, CC and CI connect in SAP BRIM?"`).
  - Assistant Row (`y: 170..890`): Left `32×32px` orange-gradient square avatar; Header row with assistant name + *(admin view)* `SourceTypeBadge` (`"SAP Knowledge Base"`, `Database` icon, orange-tinted pill) + `GroundingScoreBadge` + right-aligned `TokenMeterBadge`; Body area formatted in `.prose-sap` (`14px` `#1E293B` body, `h2` with bottom `#E2E8F0` hairline, `#C2410C` `h3`, `#EA580C` bullets/numbers, clean `#F8FAFC` table/code styling) — **body lines left neutral/structural unless populated from verified runtime capture**; Action icon bar (`Copy`, `ThumbsUp`, `ThumbsDown`, `Volume2`, `Share`, `RefreshCw`, `Building2 Org`); Disclaimer line (`Info` icon + `"AI answers can make mistakes. If you think this answer is not correct, click Regenerate to get a new answer."`); Admin-only `Sources (N)` pill button (`bg-orange-50/90 border-orange-200`, `Eye` icon).
- **Required Qualifications:** Disclaimer line + non-guarantee grounding treatment.
- **Prohibited Invented Features:** **Do NOT invent answer paragraphs, fake grounding percentages, or fake citation counts.** Keep A-01 / numbers neutral/conceptual in any design mockup.
- **Source-Code Reference:** `ChatMessage.tsx:222-562`, `AnswerMarkdown.tsx:12-60`, `index.css:881-1142`.
- **Runtime Verification Status:** `UNAVAILABLE` (live A-01 not captured).

---

## `UI-04` — Citations & Sources Modal (`CitationModal`)
- **Screenshot ID:** `UI-04`
- **Screen Name:** Verified Evidence Sources Modal (`CitationModal` + `GroundingScoreBadge` Tooltip)
- **Related Video Scene:** `S04-SH03`, `S04-SH04`, `S07-SH03` (`AST-MIS-UI-SCHOLAR`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** Dimmed backdrop `rgba(0,0,0,0.65)` with backdrop-blur; Modal `#FFFFFF` (`border: 1px solid #E2E8F0`, `rounded-2xl`, `shadow-2xl`); Header/Footer `#F8FAFC/90`.
- **Main Content Structure (Centered Modal `x: 576..1344`, `max-w-3xl = 768px`, `max-h: 950px`):**
  - Header (`py-4 px-6`): `40×40px` orange-soft `FileText` icon badge, `"Verified Evidence Sources"` (`16px` bold `#0F172A`), `"N Sources"` orange pill with `ShieldCheck`, subtitle `"Exact documents, manuals, and official SAP portals where this response was retrieved"`, close `X`.
  - Filter Bar (`py-3 px-6`, `#F1F5F9/50`): Segmented pill container (`All Sources`, `Internal KB` with orange `BookOpen`, `SAP Web` with cyan `Globe`) + `"Filter by keyword..."` search input (`min-w-[200px]`).
  - Body (`p-6`, `space-y-4`):
    - Section label `"SAP ENTERPRISE INTERNAL DOCUMENTATION"`.
    - Source cards (`bg-slate-50/80 border-slate-200 rounded-2xl p-5`): numbered orange badge (`1`, `2`), document title slot, `"Official Manual"` tag, section subtitle, emerald `"# Page N"` pill (`bg-emerald-100/80 text-emerald-700`), orange `"Match"` pill, `"REAL RETRIEVED PASSAGE (VERBATIM GROUNDING CHUNK)"` header + `"Copy Excerpt"` button, white `#FFFFFF` bordered monospace snippet container (`max-h-48`).
  - Footer: emerald pulse dot + `"Hybrid Dense + Lexical + Rerank Provenance"` + slate `"Done"` pill button.
- **Required Qualifications:** Modal is Admin-only in product; preserve `"Grounding check aids verification"` non-guarantee framing.
- **Prohibited Invented Features:** **Do NOT invent real-looking SAP PDF titles, page numbers, or quotes.** Use clearly neutral/conceptual placeholder slots if rendering a mockup.
- **Source-Code Reference:** `CitationModal.tsx:68-382`, `GroundingScoreBadge.tsx:47-80`.
- **Runtime Verification Status:** `UNAVAILABLE`.

---

## `UI-05` — Scholar / RAG Pipeline Mode Active (`ModeToggle` Unpressed Default)
- **Screenshot ID:** `UI-05`
- **Screen Name:** Scholar / RAG Pipeline Mode Selection State
- **Related Video Scene:** `S03-SH01`, `S05-SH01` (`AST-MIS-UI-CHAT`, `AST-MIS-UI-MODES`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** `#FFFFFF` workspace, pill button `#FFFFFF` with `#E2E8F0` border and `#475569` text.
- **Component Positions & Details:**
  - Inside `WelcomeScreen` (`y ~ 390`, centered) OR inside `ChatInput` bottom-left toolbar (`x: 696..765, y: 988..1016`): `ModeToggle` displays **`High`** + emerald `Zap` icon in its **unpressed** default state (`aria-pressed="false"`), meaning **RAG Pipeline (`scholar`)** is active.
  - Below `WelcomeScreen` toggle: `"Searches curated SAP documentation and checks each claim before answering. Takes longer."`
  - Hover tooltip note (if shown): `"Turn on High for a direct response from the configured LLM (the RAG Pipeline is the default)."`
- **Required Qualifications:** Clarify source truth vs film label ("RAG Pipeline default" vs `"High"` button in current UI).
- **Prohibited Invented Features:** Do not draw a two-segment `Scholar | Sprint` pill pretending to be a live screenshot of `BRIM_Deployment-`, since the actual component is a single `High` toggle button.
- **Source-Code Reference:** `ModeToggle.tsx:1-40`, `welcomeContent.ts:20-33`, `WelcomeScreen.tsx:37-46`.
- **Runtime Verification Status:** `UNAVAILABLE`.

---

## `UI-06` — High / Direct LLM (`sprint`) Mode Active
- **Screenshot ID:** `UI-06`
- **Screen Name:** Direct LLM (`High` / `sprint`) Mode Active & Answer Header
- **Related Video Scene:** `S05-SH01`, `S05-SH02` (`AST-MIS-UI-MODES`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** `#FFFFFF` workspace; Active `ModeToggle` pill `#FFF4EB` (`bg-orange-50`), border `1px solid #FF6600`, text `#C2410C` (`text-orange-700`), emerald `Zap` icon (`#10B981`).
- **Main Content Structure:**
  - `ModeToggle` (`aria-pressed="true"`) active with orange border & soft-peach fill.
  - `WelcomeScreen` caption updates dynamically to: `"Answers directly with the configured language model. Best for definitions and quick how-tos."` and heading changes to `"TRY A QUICK QUESTION"` with 4 quick conceptual suggestion cards (`"Explain a BRIM concept"`, `"Compare components"`, `"Find a transaction"`, `"FI-CA basics"`).
  - If showing response header (`ChatMessage.tsx`): `SourceTypeBadge` renders `"Direct LLM Answer"` (`Zap` icon, orange-tinted pill), with **zero** KB citation count, **zero** grounding score badge, and **zero** `Sources` modal evidence.
- **Required Qualifications:** **Mandatory permanent badge/qualifier: `Model-Only (Unverified)`** — fast, direct model response with no document retrieval or grounding verification (`DEC-15`).
- **Prohibited Invented Features:** Never show green verification checkmarks, KB citation pills, or grounding scores on a `sprint`/`High` answer.
- **Source-Code Reference:** `ModeToggle.tsx:16-39`, `welcomeContent.ts:28-62`, `SourceTypeBadge.tsx:47-54`.
- **Runtime Verification Status:** `UNAVAILABLE`.

---

## `UI-07` — Conversation History & Projects Sidebar (`AppLayout`)
- **Screenshot ID:** `UI-07`
- **Screen Name:** Conversation History, Search & Projects Sidebar
- **Related Video Scene:** Secondary reference context (`S02-SH02` / `S03-SH01` optional)
- **Exact Viewport Dimensions:** `1920 × 1080` (`260px` sidebar focus `x: 0..260`)
- **Background Colors:** `#F9F9F9`, `#E5E5E5` dividers, `#ECECEC` hover, `#E2E8F0` active chat row.
- **Structure:** Top logo + collapse button; `New chat ⌘K`; `Search chats... /`; `PINNED` group (orange `Pin` icon + synthetic chat & project links); `CHATS` collapsible list (`TODAY`, `YESTERDAY`, `EARLIER`, hoverable `Pencil` rename / `Pin` / `Trash2` delete icons); `PROJECTS` collapsible list + `FolderPlus` button + orange `Folder` project rows; bottom `Knowledge Hub` / `Admin Dashboard` links + profile card.
- **Prohibited Invented Features:** Do not invent an Export chat button or confidential conversation titles (use synthetic BRIM topics only).
- **Source-Code Reference:** `AppLayout.tsx:393-687`, `index.css:308-390`.
- **Runtime Verification Status:** `UNAVAILABLE`.

---

## `UI-08` — Super Admin Platform Overview Dashboard (`/admin`)
- **Screenshot ID:** `UI-08`
- **Screen Name:** Super Admin Console — Platform Overview
- **Related Video Scene:** Context baseline for `S07-SH04` (secondary)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** `#FFFFFF` main canvas, `#F9F9F9` sidebar (`x: 0..260`), `#FFFFFF` header (`y: 0..55`, border-bottom `#E6EBF3`).
- **Sidebar Structure (`260px`):** Brand logo (`max-w: 150px`), `Dashboard` (active `#E2E8F0` pill, orange icon), `USER & ACCESS MANAGEMENT` (`Organisations`, `Individual users`, `Login lockouts`), `KNOWLEDGE & AI` (`BRIM`, `Documents & ingestion`, `Sources & repository`, `Retrieval sandbox`), `PLATFORM MANAGEMENT` (`System configuration`), footer `User workspace` + Admin profile menu.
- **Header Structure (`55px`):** `"Super Admin"` (`14px` bold) + `"CONSOLE"` soft-peach badge; right `"Public sign-ups: Off"` pill switch + notification bell (`#FF6600` count badge).
- **Main Content (`x: 300..1500` centered `1200px` inside `260..1920`):**
  - `"Platform overview"` (`22px` Manrope `750`) + `"Live figures from the platform."` + `Refresh` button.
  - 5-column bordered `.adm-tiles` strip (`rounded-[10px] border-[#E6EBF3]`): `Organisations` (orange dot), `Individual users` (violet dot), `Documents` (emerald dot), `Knowledge chunks` (amber dot), `Locked accounts` (neutral/danger dot) — synthetic or empty `—` values.
  - 2-column `.adm-grid-2`: Left `"NEEDS ATTENTION"` card/empty state; Right `"ORGANISATIONS BY STATUS"` 6-row bar list (`Requested`, `Pending activation`, `Active`, `Suspended`, `Deactivated`, `Rejected`).
- **Prohibited Invented Features:** No fake customer org names, no telemetry line/area charts, no error alerts.
- **Source-Code Reference:** `AdminLayout.tsx`, `AdminSidebar.tsx`, `AdminHeader.tsx`, `AdminOverviewPage.tsx`, `admin-shell.css`.
- **Runtime Verification Status:** `UNAVAILABLE`.

---

## `UI-09` — BRIM Knowledge Folders & Preliminary Topic Coverage (`/admin/brim`)
- **Screenshot ID:** `UI-09`
- **Screen Name:** Super Admin BRIM Knowledge Folders
- **Related Video Scene:** `S07-SH04` (`AST-MIS-UI-ADMIN`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** `#FFFFFF` main canvas, `#F9F9F9` sidebar (`BRIM` active `#E2E8F0`), `#FFF4EB` folder icon squares.
- **Main Content (`max-w: 1200px` centered):**
  - Header: `"BRIM knowledge"` (`22px` Manrope `750`), description `"Uploaded documents are filed into the eight SAP BRIM folders automatically, from the text of their chunks. Open a folder to see its documents and topic evidence."`, right `Refresh` + `Reclassify all` buttons.
  - 5-Tile Strip: `Documents`, `Knowledge chunks`, `Pages`, `Stored data`, **`Preliminary Topic Coverage`** (hint: `"Keyword evidence, not verified knowledge"`).
  - Section `"FOLDERS"` + disclosure note: `"Preliminary Topic Coverage shows which checklist topics have matching keyword evidence in the library. It is not a measure of verified or complete knowledge."`
  - `.adm-folder-list` (`rounded-[10px] border-[#E6EBF3] bg-[#FFFFFF]`): 8 rows with `#FFF4EB` `32×32px` folder icon, exact folder titles (`SOM: Subscription Order Management`, `CC: Convergent Charging`, `CI: Convergent Invoicing`, `FI-CA: Contract Accounts Receivable & Payable`, `CM: Convergent Mediation`, `RAR: Revenue Accounting & Reporting`, `Cross-Module Integration`, `Unclassified Documents`), right segmented bar (`#059669` / `#D97706` / `#FBBF24`) + `"X% of topics with matching evidence"` (`"N need review"` on Unclassified), and right `ChevronRight`.
- **Required Qualifications:** Preserve **`Preliminary Topic Coverage`** and `"Keyword evidence, not verified knowledge"` / **`Preliminary Keyword Topic Evidence`**.
- **Prohibited Invented Features:** Do not rename folders to `T-Codes` or `Related Information`; do not label coverage as `"100% Complete"` or `"Verified"`.
- **Source-Code Reference:** `AdminBrimPage.tsx:66-225`, `brimFormat.ts:7-80`, `BrimCoverageBar.tsx`, `admin-shell.css:379-430`.
- **Runtime Verification Status:** `UNAVAILABLE`.

---

## `UI-10` — Documents & Ingestion (`/admin/documents`)
- **Screenshot ID:** `UI-10`
- **Screen Name:** Super Admin Documents & Ingestion
- **Related Video Scene:** `S07-SH04` (`AST-MIS-UI-ADMIN`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** `#FFFFFF` main canvas, `#F9F9F9` sidebar (`Documents & ingestion` active), `#F8FAFC/50` table controls & dropzone.
- **Main Content (`max-w: 1200px` centered):**
  - Header: `"Documents & ingestion"` + description + `Refresh` & primary orange `Process all documents` button (`#FF6600` bg, `#0F172A` text).
  - 6-Tile Strip: `Total documents`, `Completed`, `Pending`, `Processing`, `Failed`, `Total chunks`.
  - Upload Card (`rounded-2xl bg-[#FFFFFF] border-slate-200 p-5`): `"Upload New Documents to Knowledge Base"`, formats list (`PDF, DOCX, PNG/JPG (with Optical Character Recognition), Markdown, TXT, CSV, JSON`), dashed dropzone (`"Drag and drop documents or folders here, or browse files"` + `"Select a folder"` button).
  - Optional Active Queue Panel (`IngestionProgressPanel`): `Pause` / `Cancel` / `Add new uploads` / `View Live Logs`, gradient bar (`orange-500 -> amber-500 -> emerald-500`), 7 count boxes. *(For neutral conceptual mockup, show clean Ready / Pending / Synthetic sample row — avoid error alerts.)*
  - Table Card: Filter tabs (`All Documents` active `#FF6600` pill, `Pending`, `Processing`, `Completed`, `Failed`), `"Search filename or title..."`, 8-column table (`Document / Filename`, `Type & Size`, `Upload Date`, `Processing Status`, `Chunks`, `Vector Index`, `Actions` — `Eye` inspect / `Trash2` delete).
- **Required Qualifications:** Synthetic document names only (e.g., `Synthetic_BRIM_SOM_Guide.pdf`); no fabricated completion claim if unverified.
- **Prohibited Invented Features:** Never include real repo PDF names (`knowledge_base/documents/`) or personal uploads.
- **Source-Code Reference:** `DocumentManagementPage.tsx:553-1091`, `IngestionProgressPanel.tsx:1-231`.
- **Runtime Verification Status:** `UNAVAILABLE`.

---

## `UI-11` — Share to Knowledge Hub (`SharePromptModal` & `Org` Action)
- **Screenshot ID:** `UI-11`
- **Screen Name:** Share Response to Organisation Knowledge Hub
- **Related Video Scene:** `S08-SH01` (`AST-MIS-UI-HUB`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** Dimmed `rgba(0,0,0,0.4)` backdrop over `UI-03` assistant answer; Modal `#FFFFFF` (`max-w-xl = 576px`, `rounded-2xl border-slate-200 shadow-2xl`); Organisation share card soft peach `rgba(255,244,235,0.7)` (`bg-orange-50/70 border-orange-200`).
- **Modal Content (Top to Bottom):**
  - Header (`px-6 pt-5 pb-4`): `"Share response"` (`18px` semibold `#0F172A`) + `X` button.
  - **Soft-Peach Organisation Share Card (`mx-6 mb-4 rounded-2xl p-4`):**
    - `Building2` (`#D95700`) + `"Share with your organisation"` (`14px` semibold)
    - Copy: `"Members of your organisation can find the question and this answer in the Knowledge Hub."`
    - Primary CTA button: **`Share to Knowledge Hub`** (`bg-[#FF6600] text-[#0F172A] px-3 py-1.5 rounded-lg text-xs font-semibold`, `Building2` icon). *(Or post-click state: emerald check `"Shared"` + underlined `"View in Knowledge Hub"` link.)*
  - Snapshot Preview Card (`mx-6 rounded-2xl border-slate-200 p-4`): synthetic answer preview with bottom white fade gradient.
  - Public Link Section: `Globe` + `"Share a public link to this response"`, disclaimer `"Anyone with this link can read the shared prompt and answer. Attachments and internal sources are excluded."`, bottom action circles (`Copy link`, `X`, `LinkedIn`, `Reddit`).
- **Required Qualifications:** **Mandatory `Separate Team Action` qualification** — nothing is published automatically (`DEC-15`).
- **Prohibited Invented Features:** **Do NOT add an organisation selector or category dropdown inside `SharePromptModal`** (not supported by frontend).
- **Source-Code Reference:** `SharePromptModal.tsx:25-221`, `ChatMessage.tsx:466-488`.
- **Runtime Verification Status:** `UNAVAILABLE`.

---

## `UI-12` — Organisation Knowledge Hub (`/app/organisation`)
- **Screenshot ID:** `UI-12`
- **Screen Name:** Organisation Knowledge Hub List View
- **Related Video Scene:** `S08-SH02` (`AST-MIS-UI-HUB`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** `#F8FAFC` app canvas (`--paper`), `#F9F9F9` left app sidebar (`260px`), `#FFFFFF` header & cards (`--surface`), soft peach `#FFF4EB` active topic & topic pills.
- **Header (`org-app-header`, `1180px` max width inside main column):** Left `48×48px` `#FF6600` initials square + `"ORGANISATION WORKSPACE"` eyebrow (`#B34700`), synthetic org name (`"Acme Demo Corp"`), `"Member"` peach badge, `"N members"`, `"N shared answers"`; Right `Ask a question` outline button.
- **2-Column Hub Grid (`250px` left rail + `1fr` feed, `gap: 24px`):**
  - Left Sticky Rail (`org-topic-nav`, `#FFFFFF`, `rounded-[14px] border-[#E2E8F0]`): `"TOPICS"` label, active `"All topics"` (`#FFF4EB` bg, `3px` left `#FF6600` bar, `#FF6600` count pill), plus topic buttons (`SOM`, `CC`, `CI`, etc.).
  - Right Feed (`org-hub-main`): Search bar (`40px` tall, `"Search questions and answers"`) + count (`"N answers"`), vertical stack of `.org-card` (`rounded-[14px] p-5 bg-[#FFFFFF] border-[#E2E8F0]`): top row topic `.org-pill` + date, `17px` bold question button, `14px` 2-line preview, footer with `26×26px` soft-peach avatar `"Shared by Demo User"`, `Heart` count pill, `MessageCircle` count pill.
- **Required Qualifications:** Synthetic org/member names only; `"Answers appear here only when a member chooses to share them"`.
- **Prohibited Invented Features:** No invented live teammate cursors or real customer names.
- **Source-Code Reference:** `KnowledgeHubView.tsx:78-233`, `KnowledgeTopics.tsx`, `KnowledgeAnswerCard.tsx`, `organisation.css:244-301`.
- **Runtime Verification Status:** `UNAVAILABLE`.

---

## `UI-13` — Shared Answer Detail Drawer (`KnowledgeAnswerDrawer`)
- **Screenshot ID:** `UI-13`
- **Screen Name:** Shared Answer Detail Slide-Over Drawer
- **Related Video Scene:** `S08-SH03` (`AST-MIS-UI-HUB`)
- **Exact Viewport Dimensions:** `1920 × 1080`
- **Background Colors:** `UI-12` dimmed behind `rgba(2,6,23,0.5)` backdrop; Right drawer `width: 720px` (`x: 1200..1920`, `y: 0..1080`) `#F8FAFC` (`--paper`, `border-left: 1px solid #E2E8F0`, `shadow: -20px 0 60px rgba(0,0,0,0.3)`), `#FFFFFF` answer & comment cards.
- **Drawer Content (Top to Bottom):**
  - Sticky Header (`px-5 py-3.5`, border-bottom `#E2E8F0`): `"SHARED ANSWER"` orange eyebrow + `X` close button.
  - Meta Row: topic pill (`#FFF4EB` / `#B34700`) + `"Shared by Demo User · Date"`.
  - Question Heading (`22px` Manrope `750` `#0F172A`).
  - Answer Card (`#FFFFFF`, `rounded-[14px] p-5 border-[#E2E8F0]`): structured `<AnswerMarkdown />` body.
  - Likes Row: `Heart` button (`"Like · N"` or `"Liked · N"` in soft peach when pressed) + liker summary + `"LIKED BY"` rounded-full user pills.
  - Discussion Section: `"DISCUSSION · N COMMENTS"`, comment cards (`26px` avatar, author name, timestamp, body, optional `Trash2` if `can_delete`), comment form (`textarea` `"Add a comment for your team…"`, `0/1000` counter, orange `Comment` button with `Send` icon).
  - Bottom Management Bar (shown when `detail.can_edit`): `"Topic"` `<select>` dropdown + `"Remove from hub"` danger outline button (`#BE123C`).
- **Required Qualifications:** Two-user collaboration workflow not runtime-verified; do not simulate unverified live collaborator cursors.
- **Prohibited Invented Features:** **Do NOT add KB citations, grounding scores, or bookmark buttons inside `KnowledgeAnswerDrawer`** (none exist in the component).
- **Source-Code Reference:** `KnowledgeAnswerDrawer.tsx:152-334`, `organisation.css:304-326`.
- **Runtime Verification Status:** `UNAVAILABLE`.
