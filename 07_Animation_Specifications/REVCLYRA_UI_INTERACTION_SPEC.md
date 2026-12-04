# RevClyra — Product UI & Cursor Interaction Specifications

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

**Rule:** Never fabricate live runtime outcomes, fake citations, or stale counts. Distinguish **visual UI shell reconstructions** (clean vector/HTML shells for camera clarity) from **mandatory runtime captures** sourced from an isolated synthetic demo deployment.

---

## 1. Reusable Product-Interface Animation Specs (`12` Core Surfaces)

| UI Component | Source Evidence (`SAP_BRIM_Ai`) | Capture vs. Reconstruction | Starting State | Intermediate / Animated States | Ending State | Crop Boundaries (`1920×1080`) | Text Placeholders & Privacy |
|---|---|---|---|---|---|---|---|
| **Chat Composer** (`S02-SH03`..`S03`) | `ChatPage.tsx`, `ChatInput.tsx` | Clean UI shell + verified live capture styling | Centered/isolated `#0E3235` composer (`1248–1440 px` wide) | Axial focus push -> border rim glow `#9AC8B2` -> active caret | Input locks top (`y:230`) as answer expands | `[240..1680, 320..680]` (chrome stripped) | `[DEMO PLACEHOLDER: Q-01]`; zero real emails/sidebar history. |
| **Mode Control** (`S03-SH01`, `S05`) | `ModeToggle.tsx` | Clean vector recreation matching approved build | `Scholar` pill active (`#9AC8B2` / `#073B3A`) | Pill slider (`16 f`, `ease.transform`) -> dual split cards (`S05`) | Mandatory labels locked side-by-side | `[360..1560, 260..760]` (`S05`) | Must show `Sprint: Model-Only (Unverified)`. |
| **Typing & Caret** (`S03-SH02`) | `ChatInput.tsx` | Deterministic frame-driven substring reveal | Empty input + blinking caret (`15f` on/`15f` off) | `Math.floor(t * len)` chars over `84 f` (`f836–920`), `ease.linear` | Complete `Q-01` visible + `10 f` settle | Inside composer `[300..1520, 440..530]` | Pending live test of shorter `Q-01` candidate. |
| **Submit Action** (`S03-SH03`) | `ChatInput.tsx`, `messages.py` | Animated cursor + button feedback | Cursor glides to Send button (`f930–948`) | Click dip `scale 0.96 -> 1.0` (`f950–960`) + `#FF6238` ripple | Expansion trigger at `f965` | Macro focus `[1350..1620, 430..560]` | Do **not** imply measured latency speed. |
| **Answer Streaming** (`S04-SH01..02`) | `messages.py` `/stream`, `rag_service.py` | **Requires live Scholar capture**; deterministic line reveal | Collapsed panel (`h: 0`) | Container expands `h: 0 -> 340` (`24 f`) -> 3 lines stream (`75 f`) | **Settled `4.0 s` (`120 f`) reading hold** (`f1090–1209`) | `[260..1660, 380..740]` | `[DEMO PLACEHOLDER: A-01]` (`<= 35` words, verified live). |
| **Citation Cards & Evidence Modal** (`S04-SH03..04`) | `CitationModal.tsx`, `grounding_service.py` | **Requires live capture** confirming non-admin role access | Hidden drawer | Drawer slides up (`22 f`) revealing 2 light `#FFFFFF` source cards | Highlighted `CITE-01` + *"Grounding check aids verification"* | `[260..1660, 520..880]` | `[DEMO PLACEHOLDER: CITE-01/02]` from cleared synthetic docs only. |
| **Admin Upload & SSE Progress** (`S07-SH04`) | `DocumentManagementPage.tsx`, `documents.py` | **Requires live synthetic upload capture** | Clean upload row (`0%`) | Progress bar animates smoothly (`40 f`) -> `"Indexed"` state | Brief supporting glance (`55 f` hold) | Cropped card `[980..1760, 420..760]` | `[DEMO PLACEHOLDER: ADMIN-01]` synthetic filename only; no real corpus counts. |
| **BRIM Knowledge Folders** (`S07-SH04`) | `AdminBrimPage.tsx`, `knowledge_categories.py` | **Requires fresh synthetic capture** (no old screenshots!) | Folder cards (`SOM/CC/CI/FI-CA`) | Subtle highlight on folder badge | Mandatory **`Preliminary Keyword Topic Evidence`** badge steady | `[220..940, 420..760]` | Zero stale counts or `0%` metrics; zero PII (`01-brim-overview` scrubbed). |
| **Share Modal** (`S08-SH01`) | `ShareModal.tsx`, `messages.py` (1068+) | **Requires live synthetic capture** | Scholar card w/ `#FF6238` `Share` CTA | Cursor clicks `Share` (`f2510`) -> modal opens (`18 f`) -> category pick | Explicit user submit -> docks into Hub | `[260..1660, 280..820]` | Marked `Separate Team Action` (not automatic RAG). |
| **Org Knowledge Hub** (`S08-SH02..03`) | `KnowledgeHubView.tsx`, `KnowledgeAnswerCard.tsx`, `organisations.py` | **Requires live two-user synthetic demo** | Shared card docking into grid (`f2590–2640`) | Teammate cursor searches/opens card (`f2750–2830`) -> reaction/comment | Settled Hub view (`f2830–2909`) | `[200..1720, 260..840]` | `[DEMO PLACEHOLDER: HUB-01]` synthetic members only; no unrestricted access claim. |

---

## 2. Deterministic Cursor Choreography Rules

- **Pointer Visual:** Clean `28 × 32 px` dark teal `#073B3A` vector arrow with crisp `2 px` `#FFFFFF` outer stroke so it reads identically over Warm Pearl and Cinematic Teal.
- **Presence Policy:** Cursor appears **only** at 4 deliberate decision moments (`S03-SH01/03` Scholar + Submit, `S04-SH03` Citation open, `S05-SH01` Mode contrast, `S08-SH01/03` Share & Teammate open)—hidden (`opacity: 0`) during reading holds and brand reveals.
- **Trajectory:** Smooth slight quadratic arc (`10–18 px` curve offset) over `18–26` frames using `ease.transform`, pausing `4–6` frames on target before the `10`-frame click dip.
