# BRIM / Clyptus.AI Asset Inventory

Inventory date: 2026-11-25. Paths are relative to `SAP_BRIM_Ai/`. Raster dimensions were read from image headers. Files are inventoried, not copied. Rights/ownership status is not inferred from repository presence.

## Product and brand files

| Asset | Format / dimensions | Use / notes | Rights status |
|---|---|---|---|
| `frontend/src/assets/clyptusap-logo.png` | PNG, 1024×648, 102,780 bytes | Primary logo candidate | Owner/mark permission not documented; pending approval |
| `frontend/src/assets/clyptusap-logo-darktext.png` | PNG, 1024×648, 70,364 bytes | Dark-text variant | Pending approval |
| `frontend/src/assets/clyptusap-icon.png` | PNG, 648×648, 46,736 bytes | Icon/mark | Pending approval |
| `frontend/src/assets/company-logo.png` | PNG, 1024×648, 102,780 bytes | Same byte size/dimensions as primary logo in this checkout | Confirm whether duplicate intentionally; pending approval |
| `frontend/public/favicon.png` | PNG, 648×648, 46,736 bytes | Favicon raster; same dimensions/size as icon asset | Pending approval |
| `frontend/public/favicon.svg` | SVG, 9,522 bytes | Browser favicon | Pending approval |
| `frontend/public/icons.svg` | SVG sprite, 5,055 bytes | UI icon asset | Source/usage terms not separately recorded |
| `frontend/src/assets/hero.png` | PNG, 343×361, 13,057 bytes | Landing/hero visual; inspect provenance before reuse | Ownership/rights unclear |
| `frontend/src/assets/react.svg`, `vite.svg` | SVG, 4,126 / 8,710 bytes | Framework starter assets; not core product branding | Third-party/framework marks; do not use as product assets without approval |

## Fonts

| Asset | Format / size | Source evidence / status |
|---|---|---|
| `frontend/src/assets/fonts/72-Regular.woff2` | WOFF2, 23,756 bytes | SAP 72; Apache 2.0 stated in `NOTICE.txt`, license provided |
| `frontend/src/assets/fonts/72-Semibold.woff2` | WOFF2, 24,532 bytes | SAP 72; Apache 2.0 stated; preserve notices |
| `frontend/src/assets/fonts/72-Bold.woff2` | WOFF2, 23,684 bytes | SAP 72; Apache 2.0 stated; preserve notices |
| DM Sans, Inter, Manrope, JetBrains Mono | CSS font-family references | No font files or project-local license records found in frontend asset scan. Confirm how fonts are provided at runtime and obtain rights/embedding approval for video rendering. |

## Existing product UI screenshots

There are **43 PNG screenshots** in two dated documentation folders. They are test/redesign evidence, not verified current production captures.

- `docs/superpowers/specs/2026-11-24-brim-knowledge-folders/screenshots/` — 19 images: BRIM overview, SOM/CC/CM folder states, dark/light views, and viewport sizes 390, 1024, and 1440 pixels. Heights vary from 589 to 5,990 px; most are full-page captures.
- `docs/superpowers/specs/2026-11-24-super-admin-ui-redesign/screenshots/` — 24 images: admin dashboard, organisations, users, lockouts, documents, system, retrieval sandbox, menus and mobile drawer; viewport widths 390, 1024, 1440, and 1717 px.

Screenshot names encode state and viewport; exact per-file dimensions can be read from the PNG headers. No video or screen recording was found in the inspected frontend/public and screenshot locations. At least `01-brim-overview-light-1440.png` visibly contains an account-like identifier and sample admin values. Review every screenshot for personal information, environment details, stale numbers and unapproved content before sharing or using in a public video. The BRIM screenshot labels its metric “Preliminary Topic Coverage” and explicitly explains it is keyword evidence, not verified knowledge.

## Other media and data

- No product demo recordings or dedicated marketing video assets were found in `frontend/src/assets`, `frontend/public`, or the inspected screenshots folders.
- Repository contains PDF knowledge-base documents under `knowledge_base/documents/`; the initial Git status shows many of those paths already marked deleted in the user's working tree. Do not restore, copy, inspect customer/private documents, or use any PDF without owner approval and confirmed license. The README and `HUMAN_ACTIONS.md` identify licensing decisions as outstanding for some bundled PDFs.
- Screenshot/image files in specs may be generated test artifacts. No usage-rights metadata was found for screenshots as a distributable media library.

## Missing approved assets

- Brand owner-approved logo/source files and naming guidance.
- Cleared demo screenshots recorded from the release candidate using synthetic accounts/data.
- Approved sample BRIM source corpus with documented redistribution rights.
- Font files and explicit license/embedding review for all selected typefaces.
- Product screen recording and release-ready image/video asset folder.
- Confirmed usage rights for any third-party marks or external media.


