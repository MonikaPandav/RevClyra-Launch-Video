# RevClyra — Production Asset Register (Phase 8 Master Inventory)

**Last Updated:** 2026-11-25 (`Version 2.0 — Phase 8 Asset Preparation`)  
**Completion Status:** **PARTIAL COMPLETION** — Upstream SIL OFL 1.1 fonts (`Manrope`, `DM Sans`, `JetBrains Mono`) and `15` original SVG graphics are staged; official vector **RevClyra** logos and live runtime product captures remain **MISSING / BLOCKED** pending owner authorization and isolated demo environment access.

---

## 1. Preserved Historical Inventory Context (Phase 0 / Phase 1)

- Phase 0 (`BRIM_ASSET_INVENTORY.md`) cataloged historical `Clyptus.AI` branding (`clyptusap-logo.png`, `clyptusap-icon.png`), Apache 2.0 `SAP 72` WOFF2 fonts, and **43 historical PNG screenshots** (`docs/superpowers/specs/2026-11-24-*`) that contained sample admin metrics and at least one account-like identifier (`01-brim-overview-light-1440.png`).
- Phase 1 verified that those 43 historical spec screenshots are **not present** in `D:\Clyptus\SAP_BRIM_Ai\docs\superpowers\specs\` on disk, and **none** of the legacy `Clyptus.AI` images or landing-page `.webp` files are release-approved for RevClyra.

---

## 2. Available & Staged Assets Inside `08_Assets/`

| Asset ID | Filename & Relative Path | Category | Format / Dim | Size (B) | Source & Provenance | License & Rights | Approval Status | Privacy | Classification | Intended Scenes / Shots | Notes |
|---|---|---|---|---:|---|---|---|---|---|---|---|
| `AST-BRD-001` | `RevClyra Brand Identity_ Flat and 3D.png` (`08_Assets/Brand/Brand_References/...` & root) | Brand Reference | PNG `1774×887` | `2,287,925` | Owner-supplied composite sheet | Owner-supplied; confirm public broadcast rights | **Reference Approved** (composite only) | Clear | Original Supplied Reference | `S02`, `S10` visual ref | Unmodified copy; isolated vectors missing |
| `AST-FNT-001` | `manrope-normal-latin-22.woff2` (`08_Assets/Fonts/Manrope/...`) | Font (`600,700,800`) | WOFF2 | `24,532` | `SAP_BRIM_AI_Frontend/.../public/fonts/` | **SIL OFL 1.1** (`manrope-OFL.txt`) | **Cleared (OFL 1.1)**; owner style sign-off pending | Clear | Upstream Font Asset | `S01–S10` Headlines | Plus `latin-ext-21.woff2` (`15,160 B`) |
| `AST-FNT-002` | `dm-sans-normal-latin-3.woff2` (`08_Assets/Fonts/DM_Sans/...`) | Font (`400,500,600`) | WOFF2 (var `100–1000`) | `62,724` | `SAP_BRIM_AI_Frontend/.../public/fonts/` | **SIL OFL 1.1** (`dmsans-OFL.txt`) | **Cleared (OFL 1.1)**; owner style sign-off pending | Clear | Upstream Font Asset | `S01–S10` UI, Body, Captions | Plus `latin-ext-2`, `italic-latin-1`, `italic-latin-ext-0` |
| `AST-FNT-003` | `jetbrains-mono-normal-latin-16.woff2` (`08_Assets/Fonts/JetBrains_Mono/...`) | Font (`400,500,600`) | WOFF2 | `31,432` | `SAP_BRIM_AI_Frontend/.../public/fonts/` | **SIL OFL 1.1** (`jetbrainsmono-OFL.txt`) | **Cleared (OFL 1.1)**; owner style sign-off pending | Clear | Upstream Font Asset | `S03–S08` Tech badges | Plus `latin-ext-15.woff2` (`11,624 B`) |
| `AST-LIC-001..004` | `manrope-OFL.txt`, `dmsans-OFL.txt`, `jetbrainsmono-OFL.txt`, `lucide-react-ISC-LICENSE.txt` (`08_Assets/Fonts/Licenses/`) | Licenses | TXT | `3,208–4,482` | Upstream font/icon packages | SIL OFL 1.1 / ISC | **Preserved** | Clear | License Record | All scenes | Required redistribution notices |
| `AST-GFX-001` | `doc_abstract_layer.svg` (`08_Assets/Graphics/Documents/...`) | Conceptual Graphic | SVG `340×420` | `838` | Original Phase 8 SVG | Original project asset | **Proposed** | Clear | Conceptual Cinematic Illustration | `S01-SH02..03` | Abstract doc card; zero real PDF text |
| `AST-GFX-002` | `knowledge_doc_card.svg` (`08_Assets/Graphics/Documents/...`) | Conceptual Graphic | SVG `420×260` | `748` | Original Phase 8 SVG | Original project asset | **Proposed** | Clear | Conceptual Cinematic Illustration | `S07-SH01` | Indexed corpus plane |
| `AST-GFX-003..006` | `module_som_card.svg`, `module_cc_card.svg`, `module_ci_card.svg`, `module_fica_card.svg` (`08_Assets/Graphics/BRIM_Modules/...`) | Conceptual Module Cards | SVG `400×320` | `786–789` | Original Phase 8 SVG | Original RevClyra convention | **Proposed** | Clear | Conceptual Cinematic Illustration | `S01-SH01`, `S06-SH01..03` | Lavender/Lime/Apricot/Sky Blue |
| `AST-GFX-007..010` | `knowledge_retrieval_plane.svg`, `grounding_check_plane.svg`, `citation_connection_paths.svg`, `org_knowledge_connection.svg` (`08_Assets/Graphics/Architecture/...`) | Architecture Graphics | SVG | `502–790` | Original Phase 8 SVG | Original project asset | **Proposed** | Clear | Conceptual Cinematic Illustration | `S07-SH02..03`, `S08`, `S09` | Zero NIVO pyramid geometry |
| `AST-GFX-011..012` | `diagonal_mask_45.svg`, `horizon_arc_geometry.svg` (`08_Assets/Graphics/Shapes/...`) | Transition Shapes | SVG | `251–316` | Original Phase 8 SVG | Original project asset | **Proposed** | Clear | Conceptual Cinematic Illustration | `S01->S02`, `S09->S10`, `S10` | Echoes `RC` cut & tagline underline |
| `AST-GFX-013` | `revclyra_ui_icons.svg` (`08_Assets/Graphics/Icons/...`) | Icon Set | SVG `240×80` | `1,046` | Original Phase 8 SVG | Original project asset | **Proposed** | Clear | Conceptual Cinematic Illustration | `S03–S08` | Search, check, share icons |
| `AST-GFX-014..015` | `light_pearl_gradient.svg`, `dark_ambient_teal_glow.svg` (`08_Assets/Graphics/Backgrounds/...`) | Backgrounds | SVG `1920×1080` | `408–416` | Original Phase 8 SVG | Original project asset | **Proposed** | Clear | Conceptual Cinematic Illustration | `S01–S10` | Warm Pearl & Cinematic Teal stages |
| `AST-PRV-001` | `REVCLYRA_GRAPHICS_PREVIEW_SHEET.png` (`08_Assets/Asset_Previews/...`) | Preview Sheet | PNG `1920×1080` | `124,066` | Phase 8 generated | Internal QA only | Internal Preview | Clear | Proposed Preview | Internal review | Visual index of `AST-GFX-001..015` |

*(Exact full SHA-256 checksums for all `29` staged files are recorded in `REVCLYRA_ASSET_MANIFEST.json`.)*

---

## 3. Missing / Unresolved Assets (Explicit Blockers)

| Placeholder ID | Missing Asset | Required Scenes / Shots | Replacement Dependency |
|---|---|---|---|
| `AST-MIS-LOGO-01` / `AST-MIS-LOGO-03` | Official **RevClyra** vector (`.svg`/`.ai`/`.eps`) or approved high-resolution transparent `.png` full lockup (`AST-MIS-LOGO-01` light BG; `AST-MIS-LOGO-03` optional isolated `RC`/wordmark split only if needed). `AST-MIS-LOGO-02` (dark BG) is obsolete for active light-canvas scenes `S02`/`S10`. | `S02-SH01`, `S10-SH02..03` | Brand owner supplies master logo artwork; **no tracing/recreation allowed**. |
| `AST-MIS-UI-CHAT` | Runtime **Chat Composer & Workspace** capture (`Q-01` entry) | `S02-SH02..03`, `S03-SH01..03` | Isolated synthetic demo environment + rebrand check. |
| `AST-MIS-UI-SCHOLAR` | Verified live **Scholar** streamed answer (`A-01`) + **Citation Cards** (`CITE-01/02`) | `S04-SH01..04` | Controlled demo run on cleared synthetic BRIM corpus. |
| `AST-MIS-UI-MODES` | Authentic **Mode Toggle** (`Scholar` vs `Sprint`) UI captures | `S05-SH01..02` | Owner approval for Sprint + live UI capture. |
| `AST-MIS-UI-ADMIN` | Live synthetic **Admin Document Upload SSE** + **BRIM Folders** (`ADMIN-01`) | `S07-SH04` | Isolated tenant, synthetic doc, `Preliminary Keyword Topic Evidence` intact. |
| `AST-MIS-UI-HUB` | Live two-user **ShareModal** (`SHARE-01`) + **Organisation Knowledge Hub** (`HUB-01`) | `S08-SH01..03` | Two approved synthetic demo accounts + verified permissions. |

---

## 4. Quarantined / Rejected Historical & External Assets

- **Rejected for Public RevClyra Film (`AST-REJ-001..003`):**
  1. Legacy `Clyptus.AI` logos (`D:\Clyptus\SAP_BRIM_Ai\frontend\src\assets\clyptusap-*.png`, `company-logo.png`, `hero.png`) — superseded branding (`Clyptus.AI`) and unconfirmed rights.
  2. Legacy `Clyptus_Landing_Page\dist\product\*.webp` (`8` files) — unverified historical marketing renders with legacy branding.
  3. Phase 0 `43` historical spec screenshots (absent from `D:\Clyptus\SAP_BRIM_Ai` checkout) & repository `knowledge_base/documents/*.pdf` with unresolved licenses (`README.md` / `HUMAN_ACTIONS.md`).
  4. `Introducing NIVO AI with Innovid Agents` MP4 (`03_Reference_Analysis/`) — strictly internal creative analysis only; **never** reuse frames or audio.
