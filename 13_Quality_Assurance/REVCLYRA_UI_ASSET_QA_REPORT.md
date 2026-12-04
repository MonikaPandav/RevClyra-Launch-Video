# RevClyra Launch Film — Phase 14D Conceptual UI Asset QA Report

**Report ID:** `REVCLYRA-QA-14D-UI`
**Date:** 2026-11-28
**Scope:** The 13 owner-supplied desktop UI design images in `08_Assets/Conceptual_UI/`
**Classification of every asset:** `CONCEPTUAL_DESIGN_MOCKUP`. These are AI-generated design mockups that the owner approved visually for design purposes only. They are **not** authenticated runtime captures and **not** verified product evidence.

---

## 1. Inventory and outcome

All 13 expected images (UI-01 to UI-13) were present. None were missing, duplicated or rejected. No mobile or social-media mockups were present, so none were used.

| UI | Original file (preserved, unmodified) | Production copy (`08_Assets/Conceptual_UI/Production/`) | Asset ID | Outcome |
|---|---|---|---|---|
| UI-01 | `UI-01_Chat_Workspace.png` | `AST-CONCEPT-UI-01_Chat_Workspace_v1.png` | AST-CONCEPT-UI-01 | Accepted as-is |
| UI-02 | `UI-02_Question_Submission.png` | `AST-CONCEPT-UI-02_Question_Submission_v1.png` | AST-CONCEPT-UI-02 | Accepted as-is |
| UI-03 | `UI-03_Scholar_Response.png` | `AST-CONCEPT-UI-03_Scholar_Response_v1.png` | AST-CONCEPT-UI-03 | Accepted with corrections |
| UI-04 | `UI-04_Citations.png` | `AST-CONCEPT-UI-04_Citations_v1.png` | AST-CONCEPT-UI-04 | Accepted with corrections |
| UI-05 | `UI-05_Scholar_Mode.png` | `AST-CONCEPT-UI-05_Scholar_Mode_v1.png` | AST-CONCEPT-UI-05 | Accepted as-is |
| UI-06 | `UI-06_Sprint_Mode.png` | `AST-CONCEPT-UI-06_Sprint_Mode_v1.png` | AST-CONCEPT-UI-06 | Accepted as-is |
| UI-07 | `UI-07_Conversation_History.png` | `AST-CONCEPT-UI-07_Conversation_History_v1.png` | AST-CONCEPT-UI-07 | Accepted as-is; not used in the film (secondary reference per mapping) |
| UI-08 | `UI-08_Super_Admin_Dashboard.png` | `AST-CONCEPT-UI-08_Super_Admin_Dashboard_v1.png` | AST-CONCEPT-UI-08 | Accepted with corrections |
| UI-09 | `UI-09_BRIM_Knowledge.png` | `AST-CONCEPT-UI-09_BRIM_Knowledge_v1.png` | AST-CONCEPT-UI-09 | Accepted with substantial corrections |
| UI-10 | `UI-10_Documents_Ingestion.png` | `AST-CONCEPT-UI-10_Documents_Ingestion_v1.png` | AST-CONCEPT-UI-10 | Accepted with corrections; film framing restricted |
| UI-11 | `UI-11_Share_To_Hub.png` | `AST-CONCEPT-UI-11_Share_To_Hub_v1.png` | AST-CONCEPT-UI-11 | Accepted with corrections |
| UI-12 | `UI-12_Organisation_Knowledge_Hub.png` | `AST-CONCEPT-UI-12_Organisation_Knowledge_Hub_v1.png` | AST-CONCEPT-UI-12 | Accepted with substantial corrections |
| UI-13 | `UI-13_Shared_Answer_Detail.png` | `AST-CONCEPT-UI-13_Shared_Answer_Detail_v1.png` | AST-CONCEPT-UI-13 | Accepted with substantial corrections |

The visual comparison is in `12_Exports/_INTERNAL_PREVIEW/Phase14D_VisualIntegration/QA_Sheets/_INTERNAL_PREVIEW_P14D_UI_Asset_Inventory_ContactSheet.png`. Originals are on the left and corrected copies on the right.

## 2. Technical validation (all 13)

| Check | Result |
|---|---|
| Dimensions | All are 1672 × 941 px (aspect 1.7768, within 0.06% of 16:9). These are desktop layouts. |
| Colour mode | UI-01, 02 and 07 were RGB. The rest were RGBA with an opaque alpha channel. All production copies are RGB PNG. |
| Resampling | None. Copies keep native pixels and are never upscaled to 1920×1080 or stretched. The film scales them with preserved aspect ratio, using crops for component framing (`src/components/UiScreen.tsx`). |
| Readability | Native UI text is about 15–20 px. Full-frame views are context only. Readable exhibition moments use component-focused crops and crisp overlays from Remotion. |
| Sidebar / typography / palette | All use the same RevClyra sidebar. The palette is white, `#F9F9F9`, soft peach and `#FF6600`, consistent with the audited frontend. |
| Branding | All show the "RevClyra" sidebar wordmark, except UI-09, which carried the legacy **Clyptus** logo and has been corrected. The wordmark is plain text in the mockups and is not official logo artwork. `AST-MIS-LOGO-01` is still missing. |
| SAP terminology | Folder names match `brimFormat.ts`: SOM, CC = Convergent Charging, CI = Convergent Invoicing, FI-CA = Contract Accounts Receivable & Payable, CM, RAR. UI-12 and UI-13 had answer copy defining CC as "Contract & Contract Account" and placing rating in CI. That copy was removed (see §3). |
| Personal information | UI-09 and UI-10 exposed a personal email address in the profile footer, which has been removed. UI-13 used person-like names ("A. Kumar", "R. Mehta"), now replaced by role labels. Remaining labels are generic ("SAP Consultant", "Super Admin", "Demo User", "Acme Demo Corp"). |

## 3. Corrections applied (by `11_Remotion/scripts/normalize-conceptual-ui.py`, deterministic and re-runnable)

| UI | Issue found | Correction |
|---|---|---|
| UI-03 | "Grounded response" pill (unverified grounding claim); "~ 320 tokens" (invented count); typo "thiis" | Both pills removed; typo corrected |
| UI-04 | Subtitle "Exact documents, manuals, and official SAP portals where this response was retrieved" presents synthetic sources as retrieved evidence | Subtitle replaced with "Illustrative synthetic sources for design review — not retrieved runtime evidence". The modal title "Verified Evidence Sources" is kept because it is the real `CitationModal.tsx` title. The film shows this modal only as a **Super Admin view**. |
| UI-08 | Invented platform figures (24 organisations, 186 users, 12,430 documents, 98,512 chunks, 3 locked) and organisation status counts and bars | Every figure shows "—" and every bar is an empty track |
| UI-09 | Legacy Clyptus logo; personal email; invented tile figures; invented per-folder coverage percentages | Logo replaced with the plain RevClyra sidebar wordmark taken from the UI-10 mockup; email removed; tiles and percentages show "—" with empty bars; every folder row reads "Keyword evidence, not verified knowledge". The real Preliminary Topic Coverage disclaimer line is kept. |
| UI-10 | Personal email; invented tile, queue, progress, tab and chunk counts | Email removed and all counts neutralised. The five file rows are named `Synthetic_*` and remain as synthetic demonstration rows. The film frames only the header, tiles and upload card, not the status table, so no ingestion success is portrayed. |
| UI-11 | Question in the background was not the canonical demo question; share icons (e-mail, people, external link) not offered by the frontend | Background bubble and sidebar title now read **"How do SOM, CC and CI connect in SAP BRIM?"**; unsupported icon row removed. The real share card ("Share with your organisation" → "Share to Knowledge Hub", with no category dropdown) is kept. |
| UI-12 | Invented member and answer counts; four synthetic answer previews with incorrect SAP BRIM definitions; card 2 question not canonical | Header shows "Members" and "Shared answers" with no numbers; answer-count and topic-count pills removed; previews replaced by neutral skeleton lines; card 2 title is now the canonical question. Like and comment counts on synthetic posts remain as clearly synthetic demonstration values. |
| UI-13 | Answer defined CC as "Contract & Contract Account" (incorrect); fabricated answer and comment text; person-like names; garbled background text | Title set to the canonical question; answer rebuilt as skeleton lines under correct labels (SOM, CC (Convergent Charging), CI (Convergent Invoicing)); comment bodies replaced with skeleton lines; names changed to "Demo Member" and "Demo Reviewer"; background defocused. No citations or bookmark controls appear in the drawer. |

## 4. Registration (`08_Assets/REVCLYRA_ASSET_MANIFEST.json` v1.4.0-phase14d-conceptual-ui-integration)

Each entry records: source filename and SHA-256, normalised filename and SHA-256, dimensions, intended scenes and shots, `assetClass` / `classification` = `CONCEPTUAL_DESIGN_MOCKUP`, `evidenceStatus` = `CONCEPTUAL_ONLY`, `runtimeVerificationStatus` = `NOT_RUNTIME_VERIFIED`, `approvalStatus` = `OWNER_VISUALLY_APPROVED_DESIGN_ONLY`, `privacyReviewStatus` = `CLEAR` (after corrections), the usage-rights restriction (design preview only, prohibited in FINAL_RELEASE, AI-generated media disclosure required), and the list of corrections.

- `stage-assets.mjs` refuses conceptual mockups in `FINAL_RELEASE`, and `UiScreen` throws if one is rendered in that mode.
- The seven runtime placeholders (`AST-MIS-LOGO-01/03`, `AST-MIS-UI-CHAT/SCHOLAR/MODES/ADMIN/HUB`) stay **unresolved**. The six runtime capture workflows are **not** complete.

| UI | Original SHA-256 | Production SHA-256 |
|---|---|---|
| UI-01 | 791a236b411169c9bdf26e1e23b81305d7108295bd25ad127a07535b738812eb | 74c1a6c72e055b4b981854d65e56dbc68bb32503ec4c9579afb7365a13e6ab74 |
| UI-02 | a51cacba65a4c2fec7f1be5e0ea0831c5e13956f6f5e76989ad9a8c553cbb8bc | 93ee5a48cbfe907268dd562350d17d63e9d1b54d9b99464675c37a5dcd3fe8b6 |
| UI-03 | 452bcc4c95f5ea5c5d0bf8ac5febafd731d5637733a65e5adfd0f89d5143f175 | 0215625b87bdbead0e54f041ba1dcacf75ee9ec3eb22bb163935b0a1848d019b |
| UI-04 | bf251a96c958b724280504576900c1bc18a91c44395eaf8023fb8e28da81b60b | b2e3d4b7da6ab55495bc958cb7ae272e7aac159b6568af65276b2428dd70556d |
| UI-05 | 9e70facb63631fedf614a0cd3f46a61fe4831d1a352eef9e165ba205e9cfbc3e | 03fbde694770eb6e83c3d3cf74d19f424215c862e05d3994734fef742562fc7f |
| UI-06 | 129d8a0e9139ff3bb9dd221474b2f36a1e49344b1596f3e0fba7aa17e7ef605f | aa5c213738f989d50e14b3b1f5fe111046e683967ad6bb64e068ccdbf08ce0d4 |
| UI-07 | 8f1bcf34552740027c87843c9b2896ca7ced4b3449f81ce0d98826c4cd509a30 | ed714036b24412fc9d2fe88ef5dcc0ffa20a57c3767c10b2198b29118dc284ad |
| UI-08 | d19fd6663452a49f6d9b81c1169b01ad51690a4a555b6b3fa9c5ccc5b954cf65 | ba5fd5dfcb1bf0d5a807b74ee97e5b818baefc86685ff9f4453cf849ef3b62a8 |
| UI-09 | a72a1e1ad3258207428681a23f13ccb2b8c8d5aeb5c2fb9a3cc13ec8dd498728 | 8becdcacfcc4fb70dc0c8d95cf99d6a91b3e80948a2908dc3c37cf02ca460957 |
| UI-10 | 9ea180bcc1dc59d6506a65fecb4ff7c80595f03e10bb08c3b769bc4f9a604c83 | 9641c7d55bd8cc00acb7c5ab9245ec26fddd4e82aae47fee628a68d6c460ac0c |
| UI-11 | fbf1779cd7eb6de67b9929ee5f90b3ca6d9fe87299580e7686933c1cb52992f7 | 11bcfedce2b8f53b999075fc77684cac5a4debb9d1a9a8e9e15e927555090f2b |
| UI-12 | 4b217213e4c98ab8222e4f1b12fbe0d17404da28b2d0dd8d2fa3864737339229 | e9cd8892ef4b354567a7966e9017ff3f59f79458f3252ed342109b30bae507a5 |
| UI-13 | 62be42d97810c14c66175c330407d7b92a3ea4e973e1af90b4944d0400d7f8be | 6db8a9a050d7b599fbf69b0077ff5f05a1914af4494d021c243f0e6c0c0f53a4 |

The full normalisation log, including per-asset correction notes, is in `08_Assets/Conceptual_UI/Production/NORMALIZATION_LOG.json`.

## 5. Residual notes and dependencies

1. **Frontend label differences, kept intentionally.** The mockups show "Welcome" where the real app shows "Welcome to Clyptus AI". The topbar pill reads "Enterprise AI", which is a real frontend label and not a certification claim.
2. **Synthetic demonstration content still in the copies:** UI-10 file rows (names prefixed `Synthetic_`) and their statuses; UI-12 like and comment tallies; dates. These are disclosed as conceptual, and the film framing avoids presenting them as product outcomes.
3. **Rights.** The images are AI-generated media. Commercial use requires an AI-generated media disclosure decision and rights clearance, which remain open.
4. **Runtime evidence.** None of these assets satisfies Q-01, A-01, CITE-01/02, ADMIN-01, SHARE-01 or HUB-01. Gate B and Gate C stay blocked.
