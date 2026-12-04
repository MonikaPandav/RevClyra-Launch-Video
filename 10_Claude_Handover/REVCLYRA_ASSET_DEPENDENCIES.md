# RevClyra — Asset Readiness & Scene Dependency Matrix

**Authoritative Manifest:** `08_Assets/REVCLYRA_ASSET_MANIFEST.json` (`1.0.0-phase8-partial`) & `09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json`  
**Verification Note:** All `25` staged asset files (`SHA-256` verified on disk, `0` mismatches) + `4` license files exist inside `08_Assets/`. **Internal availability does NOT grant public-release approval.**

---

## 1. Classification 1 & 2 — Available Local Assets (`25` Files + `4` License Records)

| Group & Classification | Asset IDs | Workspace Relative Paths | Integrity Check | Scene Usage | Approval & Release Limitation |
|---|---|---|---|---|---|
| **Fonts *(1. Available — Cleared Upstream SIL OFL 1.1; Owner Typography Lock Pending)*** | `AST-FNT-001A/B` (`Manrope`), `AST-FNT-002A..D` (`DM Sans`), `AST-FNT-003A/B` (`JetBrains Mono`) | `08_Assets/Fonts/Manrope/*.woff2`, `DM_Sans/*.woff2`, `JetBrains_Mono/*.woff2` (`8` `.woff2` files + `4` license `.txt` files under `08_Assets/Fonts/Licenses/`) | `SHA-256` verified (`8/8` match) | All (`S01`–`S10`) | Safe for **Gate A** foundation & previews; requires `DEC-02` typography confirmation for public release. |
| **Composite Brand Reference *(1. Internal Reference Only)*** | `AST-BRD-001` (`RevClyra Brand Identity_ Flat and 3D.png`, `1774×887`, `2,287,925 B`) | `08_Assets/Brand/Brand_References/RevClyra Brand Identity_ Flat and 3D.png` | `SHA-256` verified (`c5c6ca7a...`) | `S02`, `S10` *(reference only)* | **Never render as final video artwork**; must stay unmodified until `AST-MIS-LOGO-01` (or `AST-MIS-LOGO-03`) approved master artwork arrives. |
| **Internal Graphics Preview Sheet *(1. Internal QA Only)*** | `AST-PRV-001` (`REVCLYRA_GRAPHICS_PREVIEW_SHEET.png`) | `08_Assets/Asset_Previews/REVCLYRA_GRAPHICS_PREVIEW_SHEET.png` | `SHA-256` verified | Internal inspection | Not rendered into final film. |
| **Original Static SVGs *(2. Available — v2 Signature Multicolor recolors, 2026-11-25)*** | `AST-GFX-001..015` now point to `*_v2.svg` recolors with the same geometry (`light_offwhite_gradient_v2`, `dark_ambient_graphite_glow_v2` replace the pearl/teal stages). The v1 files are preserved unmodified under `supersededAssets`. | `08_Assets/Graphics/Documents/`, `BRIM_Modules/`, `Architecture/`, `Shapes/`, `Icons/`, `Backgrounds/` (`15` active v2 + `15` superseded v1 SVGs) | `SHA-256` recorded in manifest `1.1.0` | `S01`–`S10` conceptual visuals & stages | Safe for **Gate A/internal previews**. `DEC-01` palette confirmed; owner visual review of the v2 recolors is needed before **Gate B/C**. |

> **4 Verified License/Notice Files (`08_Assets/Fonts/Licenses/`):** `dmsans-OFL.txt`, `jetbrainsmono-OFL.txt`, `manrope-OFL.txt`, `lucide-react-ISC-LICENSE.txt`.

---

## 2. Classification 3 — Formally Approved for Public Production

- **Visual Assets Approved for Public Release (`Gate C`):** **`0` assets.** *(Confirmed public name/tagline/terminology only; visual logo, palette, and UI runtime approvals remain open.)*

---

## 3. Classification 4 & 6 — Missing Assets & Required Runtime Product Evidence

| Missing Asset Group | Classification | Affected Scenes / Shots | Exact Missing Requirement / Blocker |
|---|---|---|---|
| **`AST-MIS-LOGO-01` / `AST-MIS-LOGO-03`** (`Light Full Lockup Vector/PNG`, optional `Isolated RC/Wordmark`; `AST-MIS-LOGO-02` dark BG obsolete under `DEC-10`) | **4. Missing** (`02` Obsolete) | `S02-SH01`, `S10-SH02`, `S10-SH03` | Brand owner must supply original vector SVG/AI/EPS or approved high-res transparent full lockup (`DEC-11`). Single full lockup suffices when split animation is unnecessary. Never trace/fake. |
| **`AST-MIS-UI-CHAT`** (`Chat Composer & Q-01 Submit`) | **4. Missing + 6. Runtime Evidence Required** | `S02-SH02..03`, `S03-SH01..03` | Approved `Q-01` wording + live capture on isolated synthetic demo build (`DEC-08`, `DEC-12`). |
| **`AST-MIS-UI-SCHOLAR`** (`Scholar A-01 & Citations CITE-01/02`) | **4. Missing + 6. Runtime Evidence Required** | `S04-SH01..04` | Live Scholar run proving real `A-01` (`<= 35 w`), `CITE-01/02` snippets, and non-admin visibility (`DEC-08`, `DEC-12`). |
| **`AST-MIS-UI-MODES`** (`Scholar vs. Sprint Split`) | **4. Missing + 6. Runtime Evidence Required** | `S05-SH01..02` | Owner Sprint approval (`DEC-09`) + live capture keeping `Model-Only (Unverified)` visible. |
| **`AST-MIS-UI-ADMIN`** (`Upload SSE & BRIM Folders`) | **4. Missing + 6. Runtime Evidence Required** | `S07-SH04` | Isolated synthetic admin capture + `Preliminary Keyword Topic Evidence` disclosure (`DEC-12`). |
| **`AST-MIS-UI-HUB`** (`ShareModal & Two-User Org Hub`) | **4. Missing + 6. Runtime Evidence Required** | `S08-SH01..03` | Two synthetic org user accounts demonstrating `SHARE-01` & `HUB-01` (`Separate Team Action`). |
| **`AUDIO-VO-STEMS`** (`V2-VO-01..22` incl. `08a`/`08b`) | **4. Missing** | All narrated beats (`09_Audio/Narration/`) | Recorded `48 kHz / 24-bit WAV` stems after `DEC-04` (`V2`) & `DEC-05` (`REV-kly-rah`) approval (`DEC-13`). |
| **`AUDIO-MUSIC-STEM` & `AUDIO-SFX-STEMS`** | **4. Missing** | `0–3599` (`09_Audio/Music/`, `Sound_Effects/`) | Cleared `120 s` instrumental track + `16` SFX assets with signed licenses staged in `09_Audio/Licenses/` (`DEC-13`). |

---

## 4. Classification 5 — Rejected Assets (Strictly Prohibited)

1. **`AST-REJ-001`:** Legacy `Clyptus.AI` logos (`clyptusap-*.png`, `hero.png` in external `SAP_BRIM_Ai` checkout).
2. **`AST-REJ-002`:** Historical 43 spec screenshots (missing on disk, stale counts, PII risk) and `Clyptus_Landing_Page` `.webp` assets.
3. **`AST-REJ-003`:** Unlicensed `knowledge_base/documents/` PDFs and proprietary `03_Reference_Analysis/*.mp4` NIVO reference frames/audio.
