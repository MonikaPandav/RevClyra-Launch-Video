# RevClyra — Product Capture Plan & Environment Readiness

**Status:** **PENDING ENVIRONMENT AUTHORIZATION** — No approved isolated demo deployment or synthetic accounts have been provided or started.

---

## 1. Demo Environment & Authorization Prerequisites

Before any live screenshot or screen recording may begin:
1. **Isolated Non-Production Environment:** Product owner confirms exact demo URL/build identifier and certifies zero connection to production customer databases or live user accounts.
2. **Branding Check:** Verify whether the demo build renders **RevClyra** branding or historical **Clyptus.AI** branding (`#FF6600`); if historical branding remains on-screen, obtain written direction on cropped vs. visual-shell UI framing without modifying repo code unauthorizedly.
3. **Authorized Synthetic Accounts (No Real PII):**
   - `demo.architect@...` (Individual practitioner / Org Member 1)
   - `demo.colleague@...` (Org Member 2 for Knowledge Hub discovery)
   - `demo.admin@...` (Super Admin for `ADMIN-01` upload & BRIM folder capture)
   - *(Never record real emails, passwords, tokens, activation codes, or `.env` secrets in any document or frame.)*
4. **Cleared Sample Corpus:** Index strictly synthetic or explicitly licensed SAP BRIM test documents covering SOM, CC, CI, and FI-CA (excluding any bundled PDFs with unresolved licenses).

---

## 2. Capture Technical Standards

- **Resolution:** Preferred `2560 × 1440` or higher (`>= 1920 × 1080` minimum).
- **Format:** Lossless `.png` for static states; native `30/60 fps` lossless/high-bitrate `.mp4`/`.mkv` for streaming/hover recordings.
- **Framing & Browser Hygiene:** Exclude browser URL bar, tabs, bookmarks, OS taskbar, and developer consoles; lock consistent `100%` or `125%` zoom across all captures.
- **Storage Separation:** Save untouched raw captures in `08_Assets/Product_Captures/Raw/`, anonymized/cropped derivatives in `08_Assets/Product_Captures/Approved/` and role folders (`Chat/`, `Scholar/`, `Sprint/`, `Citations/`, `Knowledge_Folders/`, `Admin/`, `Organisation_Hub/`).

---

## 3. Required UI Captures Checklist

1. **Chat & Mode Setup (`S02–S03`):** Empty `/app` chat -> `Scholar` selected -> approved `Q-01` entered -> Submit click.
2. **Scholar Stream & Evidence (`S04`):** Streamed `A-01` completion -> expanded `CitationModal` showing `CITE-01` & `CITE-02` (confirming visibility for standard practitioner role).
3. **Mode Toggle (`S05`):** Clean capture of `ModeToggle` (`Scholar` vs `Sprint`), preserving `Model-Only (Unverified)` disclosure.
4. **Admin & BRIM Folders (`S07-SH04`):** Synthetic document upload -> live SSE progress -> BRIM Knowledge Folder view preserving `Preliminary Keyword Topic Evidence` (no stale counts, no account PII).
5. **Organisation Hub (`S08`):** Member 1 clicking Share (`ShareModal`) -> Hub listing (`KnowledgeHubView`) -> Member 2 opening & reacting/commenting (verified permission scope).
