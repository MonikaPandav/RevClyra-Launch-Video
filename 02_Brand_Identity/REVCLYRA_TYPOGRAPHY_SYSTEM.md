# RevClyra — Typography System Specification *(Proposed Phase 3)*

**Target Canvas (Provisional):** `1920 × 1080` (16:9 landscape)  
**Approval Status:** Proposed Recommendation — Pending Brand Approval & Commercial Font Licensing

---

## 1. Recommended Typeface Stack

| Role | Recommended Family | Character & Rationale | Fallback Stack |
|---|---|---|---|
| **Cinematic Headlines & Brand Statements** | **Manrope** | Crisp geometric-humanist grotesque with high stroke clarity at display scale, harmonizing with the geometric `RevClyra` wordmark. | `DM Sans`, `Inter`, system sans-serif |
| **Product Interfaces & Supporting Copy** | **DM Sans** | Matches the inspected application root stylesheet (`index.css`), ensuring seamless visual continuity between live UI captures and motion graphics. | `Inter`, system sans-serif |
| **Technical Metadata, Citations & BRIM Codes** | **JetBrains Mono** | Distinct tabular glyphs for SAP transaction/module tags (`SOM`, `CC`, `CI`, `FI-CA`), document section IDs, and technical flags. | Monospace fallback |

---

## 2. Actual Font Asset Availability & Licensing Status *(Inspected)*

> **Honest Audit Finding:** None of the three recommended fonts are pre-installed on this system or commercially licensed for Remotion video embedding yet.

| Font Family | Local System (`C:\Windows\Fonts`) | `SAP_BRIM_Ai` Repo Assets | Other Observed Files on Disk | Licensing & Clearance Status |
|---|---|---|---|---|
| **Manrope** | **Not installed** | Referenced in `tailwind.config.js` only; no `.woff2`/`.ttf` files | None found | **Unlicensed / Missing files** — acquire official OFL/commercial files & confirm video-embedding clearance before Phase 6/7. |
| **DM Sans** | **Not installed** | Referenced in `index.css` & `tailwind.config.js` only; no files in `frontend/src/assets/fonts/` | Two `.woff2` files observed in separate `D:\Clyptus\Clyptus_Landing_Page\dist\assets\` (`dm-sans-latin-wght-normal-Xz1IZZA0.woff2`, `dm-sans-latin-ext-wght-normal-BOFOeGcA.woff2`) without license text | **Unverified / Missing license record** — acquire clean font package + OFL/license documentation before use. |
| **JetBrains Mono** | **Not installed** | Referenced in `tailwind.config.js` only; no font files | None found | **Unlicensed / Missing files** — acquire official OFL/license files & verify embedding terms before use. |
| **SAP 72** *(Alternative/Repo Asset)* | **Not installed** | `72-Regular.woff2`, `72-Semibold.woff2`, `72-Bold.woff2` + `NOTICE.txt` & `LICENSE.txt` in `SAP_BRIM_Ai/frontend/src/assets/fonts/` | Same | **Apache License 2.0** documented in `NOTICE.txt` (from SAP `theming-base-content`); preserve notices if redistributed. |

*(Note: Phase 3 static Style Boards were rendered using installed Windows `Segoe UI` purely as an internal visual-study substitute and are labeled accordingly.)*

---

## 3. Cinematic Typography Hierarchy (`1920 × 1080` Canvas)

| Tier | Font & Weight | Size (`px`) | Line Height | Letter Spacing | Max Line Length | Alignment & Placement |
|---|---|---:|---:|---:|---|---|
| **Hero Brand Statement** | `Manrope` Bold (`700`) / ExtraBold (`800`) | `84 – 96 px` | `1.05` (`88–100 px`) | `-0.025 em` | `20–28` chars (`1–4` words/line) | Center or left-anchored in upper/middle safe area |
| **Section / Scene Title** | `Manrope` Bold (`700`) | `56 – 64 px` | `1.12` (`63–72 px`) | `-0.020 em` | `32–42` chars (`<= 2` lines) | Left-aligned with UI cards or centered breathing reset |
| **Supporting Statement / Subhead** | `DM Sans` Regular (`400`) / Medium (`500`) | `28 – 34 px` | `1.35` (`38–46 px`) | `-0.005 em` | `48–60` chars (`<= 3` lines) | Left-aligned beneath section title; never competing with UI |
| **UI Card Heading (Cropped Feature)** | `DM Sans` SemiBold (`600`) / Bold (`700`) | `24 – 30 px` | `1.25` | `-0.010 em` | `<= 45` chars | Left-aligned inside isolated UI cards |
| **UI Body / Scholar Answer Excerpt** | `DM Sans` Regular (`400`) | `22 – 26 px` | `1.45` | `0.000 em` | `50–65` chars (`<= 4` lines shown) | Left-aligned; high contrast `#073B3A` or `#F7F6F2` |
| **Technical Badges / Citations / Mode Tags** | `JetBrains Mono` Medium (`500`) / SemiBold (`600`) | `16 – 18 px` | `1.20` | `+0.030 em` | `<= 32` chars | Inside pill badges or citation headers (`Scholar`, `SOM`, `Sec 4.2`) |
| **Exhibition On-Screen Captions / Subtitles** | `DM Sans` Medium (`500`) / SemiBold (`600`) | `36 – 42 px` | `1.30` | `0.000 em` | `<= 42` chars (`<= 2` lines) | Bottom center inside `90 px` bottom safe zone; subtle dark scrim if over visuals |
| **Qualification / Legal Micro-Labels** | `DM Sans` Medium (`500`) | `18 – 20 px` | `1.30` | `+0.010 em` | `<= 60` chars | Visible whenever `Sprint (Unverified)` or `Preliminary Keyword Evidence` appears |

---

## 4. Safe Areas, Contrast & Kinetic Typography Guidelines

1. **1920 × 1080 Safe Display Margins:**
   - **Title-Safe Margin:** `96 px` horizontal (`5%`), `72 px` top/bottom (`6.7%`) -> active safe box `1728 × 936 px`.
   - **Exhibition Subtitle Zone:** Keep bottom `110 px` clear of permanent UI footers when rendering silent-exhibition captions or subtitles.
2. **Contrast Requirements:**
   - Light scenes: Use `Deep Teal #073B3A` (`11.45:1`) or `Muted Slate Teal #2D5453` (`7.75:1`) on `Warm Pearl #F7F6F2`. Use `#B8320E` (`5.55:1`) for orange text accents—never `#FF6238` text on light.
   - Dark scenes: Use `Pure White #FFFFFF` (`16.25:1`), `Warm Pearl #F7F6F2` (`15.03:1`), or `Soft Mint #9AC8B2` (`8.73:1`) on `Cinematic Teal #092426`.
   - Never float body copy over high-detail UI tables or bright gradients without a solid/scrimmed container.
3. **Kinetic Typography Rules (Adapted from Reference Analysis):**
   - Limit display bursts to **1–5 words per beat** with intentional line breaks matching vocal cadence.
   - Minimum hold duration: **`1.5 s` (`45 frames`)** for 1–3 word bridge headlines; **`2.5–3.5 s` (`75–105 frames`)** for multi-line supporting statements or UI answer excerpts.
   - Animate via clean opacity + subtle `16–24 px` vertical rise or horizontal mask reveal—avoid bouncy overshoot or spinning letters.
