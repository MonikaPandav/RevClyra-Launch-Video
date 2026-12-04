# RevClyra — Product Demonstration Evidence Record

**Runtime Verification Status:** **NONE VERIFIED (`0 / 6` live workflows captured)**  
**Rule:** Do **not** fabricate answers, source citations, document counts, or runtime outcomes. Every slot below remains an explicit **[UNRESOLVED PLACEHOLDER]** until captured on an authorized isolated demo build.

---

## 1. Hero Demonstration Evidence (`Q-01`, `A-01`, `CITE-01`, `CITE-02`)

| Evidence Slot | Status | Current Placeholder / Candidate | Requirements to Resolve |
|---|---|---|---|
| **`Q-01`** (Approved Question) | **Pending Approval & Live Run** | *Phase 6 Shorter Candidate:* `"How do SOM, CC and CI connect in SAP BRIM?"` *(vs Phase 5 `Q-01`: `"How do SOM subscription provider contracts generate chargeable items in CC and billable items in CI?"`)* | Product Owner approves final wording + confirms reproducible Scholar response on demo corpus. |
| **`A-01`** (Verified Answer Excerpt) | **Unresolved Placeholder** | `[DEMO PLACEHOLDER: A-01 — No live answer observed]` | Capture full live Scholar response; extract concise `12–18` word (or `<= 35` word) excerpt preserving exact meaning; verify technical accuracy with SAP BRIM reviewer; re-check `4.0 s` (`120 f`) reading hold in `S04-SH02`. |
| **`CITE-01`** (First Supporting Source) | **Unresolved Placeholder** | `[DEMO PLACEHOLDER: CITE-01 — No live citation observed]` | Record exact document title & retrieved snippet returned by live Scholar run; confirm document license & visibility to depicted user role. |
| **`CITE-02`** (Second Supporting Source) | **Unresolved Placeholder** | `[DEMO PLACEHOLDER: CITE-02 — Optional second genuine source]` | Same verification as `CITE-01`; omit if live run returns one primary source. |

---

## 2. Supporting Workflow Evidence (`ADMIN-01`, `SHARE-01`, `HUB-01`)

| Evidence Slot | Target Scene | Source Path | Status | Verification Criteria Before Acceptance |
|---|---|---|---|---|
| **`ADMIN-01`** | `S07-SH04` | `DocumentManagementPage.tsx`, `AdminBrimPage.tsx` | **Unresolved Placeholder** | Live upload of a synthetic/licensed BRIM file observing real SSE processing completion + clean folder view preserving `Preliminary Keyword Topic Evidence` (zero PII, zero stale counts). |
| **`SHARE-01`** | `S08-SH01` | `ShareModal.tsx`, `messages.py` (1068+) | **Unresolved Placeholder** | Live capture of synthetic User 1 clicking Share and submitting answer to a clean test category (explicit user-initiated action). |
| **`HUB-01`** | `S08-SH02..03` | `KnowledgeHubView.tsx`, `KnowledgeAnswerCard.tsx`, `organisations.py` | **Unresolved Placeholder** | Live capture of synthetic User 2 searching/opening `SHARE-01` inside the same demo org tenant, verifying visibility and commenting/reaction permissions. |
