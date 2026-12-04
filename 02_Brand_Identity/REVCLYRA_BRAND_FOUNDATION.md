# RevClyra — Brand Foundation Document

**Status:** Phase 1 Foundation Only *(NOT the final cinematic art-direction or motion-design specification)*  
**Public Product Name:** RevClyra  
**Supplied Tagline:** *Revenue intelligence, made clear.*  
**Historical Application Branding (Codebase Only):** `Clyptus.AI` / `clyptusap-*`

---

## 1. Finalized Public Identity

- **Product Name:** **RevClyra**
- **Tagline:** **Revenue intelligence, made clear.**
- **Historical Context:** Earlier repository files (`README.md`, frontend logo assets, landing components) used **Clyptus.AI** and **BRIM**. Those names are preserved strictly as historical application branding and technical domain terminology (`SAP BRIM`), never as competing public product names.

---

## 2. Supplied Brand Reference Asset

- **File:** [RevClyra Brand Identity_ Flat and 3D.png](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/RevClyra%20Brand%20Identity_%20Flat%20and%203D.png)
- **Format & Observed Dimensions:** Composite PNG raster image, **1774 × 887 px** (2,287,925 bytes).
- **Observed Visual Structure:** The reference sheet displays two horizontal lockup presentations stacked vertically:
  1. **Top Panel — Flat Light Presentation:**
     - **Monogram Mark (`RC`):** Stylized geometric "R" in deep teal with a soft mint angled lower-left leg, paired with a bold vibrant-orange curved "C" arc wrapping the right/top-right side, separated from the wordmark by a thin vertical teal divider rule.
     - **Wordmark & Tagline:** Clean geometric sans-serif **"RevClyra"** in deep teal, featuring a subtle vibrant-orange accent on the lower-right descender/tail of the `"y"`; tagline *"Revenue intelligence, made clear."* centered/aligned beneath in smaller deep teal sans-serif, underlined by a subtle mint curved arc accent. Set against a soft warm-pearl/off-white gradient background.
  2. **Bottom Panel — 3D Dark Cinematic Presentation:**
     - Same `RC` monogram, divider rule, wordmark, tagline, and curved arc rendered with **3D metallic/extruded depth, specular highlights, and rim lighting** atop a circular dark metallic **pedestal/stage** against a moody deep-teal cinematic backdrop with subtle teal and warm-orange ambient glow.
     - Wordmark **"RevClyra"** and tagline shift to bright warm-white/pearl for high contrast on dark teal, while retaining the vibrant-orange `"y"` tail accent and soft-mint/orange 3D monogram accents.

> **Usage Constraint:** Do **not** alter, crop-fabricate as a final vector logo, or modify the supplied reference PNG. Request clean vector/transparent source files before animation production.

---

## 3. Proposed New Brand Color System *(Pending Validation — Not Formally Approved)*

The following hex values are recorded as **proposed logo-inspired color tokens** derived from the supplied RevClyra brand reference, pending validation against the original brand design source file:

| Role | Color Name | Proposed HEX | Approval Status |
|---|---|---|---|
| **Primary Dark Brand** | Deep teal | `#073B3A` | **Proposed** (pending original design-file validation) |
| **Primary Accent** | Vibrant orange | `#FF6238` | **Proposed** (pending original design-file validation) |
| **Secondary Accent** | Soft mint | `#9AC8B2` | **Proposed** (pending original design-file validation) |
| **Light Surface** | Warm pearl | `#F7F6F2` | **Proposed** (pending original design-file validation) |
| **Pure Light / Text on Dark** | Pure white | `#FFFFFF` | **Proposed** (pending original design-file validation) |
| **Dark Cinematic Surface** | Cinematic teal | `#092426` | **Proposed** (pending original design-file validation) |

### Previously Selected Supporting Palette *(Preserved as Proposed System — Not Formally Approved)*

The previously selected **Signature Multicolor** supporting palette is preserved here as a proposed secondary/accent visual system (e.g., for category coding, diagrams, or modular highlights), **not** yet formally approved alongside the new RevClyra logo palette:

| Role | Color Name | Proposed HEX | Approval Status |
|---|---|---|---|
| **Supporting Accent 1** | Lavender | `#C9B8FA` | **Proposed Supporting** (combined palette not formally approved) |
| **Supporting Accent 2** | Lime | `#C9E96D` | **Proposed Supporting** (combined palette not formally approved) |
| **Supporting Accent 3** | Apricot | `#FFB88B` | **Proposed Supporting** (combined palette not formally approved) |
| **Supporting Accent 4** | Sky blue | `#A9D7FA` | **Proposed Supporting** (combined palette not formally approved) |

> **Strict Rule:** Do **not** declare either palette or their combination formally approved until Brand Owner sign-off and original design-token verification.

---

## 4. Historical Application Brand Evidence (Read-Only Reference)

Recorded separately from `BRIM_BRAND_IDENTITY_AUDIT.md` (`SAP_BRIM_Ai/frontend/src/index.css` & `tailwind.config.js`) to explain existing UI captures and avoid accidental mixing:

- **Historical Brand Assets in Repo:** `clyptusap-logo.png` (1024×648), `clyptusap-logo-darktext.png` (1024×648), `clyptusap-icon.png` (648×648), `company-logo.png` (1024×648), `favicon.png`, `favicon.svg`, `hero.png` (343×361).
- **Historical App Color Palette:**
  - Orange ramp: `#FF6600` (`--orange` / brand 500), `#FF8A38` (400), `#D95700` (600), `#B34700` (700), `#FFF4EB`–`#FFA766` (50–300), `#8C3800`–`#3D1900` (800–950).
  - Light neutrals: `#F8FAFC` (`--paper`), `#FFFFFF` (`--surface`), `#F1F5F9` (`--raised`), `#0F172A` (ink/`--on-orange`), `#334155`, `#64748B`, `#94A3B8`, `#E2E8F0`.
  - Dark neutrals (`.dark`): `#000000`, `#0A0A0E`, `#12121A`, `#1C1C24`.
- **Historical App Typography:**
  - Global root CSS: `DM Sans` (`index.css` line 7).
  - Tailwind stacks: `DM Sans` / `Inter` / `system-ui` (sans), `Manrope` (display), `JetBrains Mono` (mono).
  - Local `@font-face`: **SAP 72** (`72-Regular.woff2`, `72-Semibold.woff2`, `72-Bold.woff2`) bundled with Apache 2.0 `NOTICE.txt` & `LICENSE.txt`.
- **Do Not Alter Application Theme:** Per strict scope exclusions, the existing `SAP_BRIM_Ai` frontend theme and branding must **not** be modified.

---

## 5. Missing Logo & Brand Assets

The following master brand deliverables are currently **missing** and required prior to Phase 4/5 production:
1. **Vector Master Logo Files:** `.svg`, `.ai`, or `.eps` for:
   - Horizontal `RC | RevClyra` lockup (flat light-background version + flat dark-background version).
   - Standalone `RC` monogram icon (flat + 3D if used).
   - Tagline lockup and no-tagline lockup variants.
2. **Transparent High-Resolution PNGs:** Isolated transparent-background exports of both flat and 3D variants (currently both are baked into a single 1774×887 composite sheet with backgrounds).
3. **Official Brand Style / Design Source File:** Exact verified color tokens (HEX/RGB/CMYK), clear-space rules, minimum sizes, and official primary/display/mono typeface specification.

---

## 6. Unresolved Decisions & Licensing Requirements

- **Palette Approval:** Confirm exact verified HEX values from the original RevClyra design file and approve whether the Signature Multicolor palette (`#C9B8FA`, `#C9E96D`, `#FFB88B`, `#A9D7FA`) will be paired with the teal/orange/mint RevClyra system.
- **Typography Decision & Font Licensing:** Identify the exact font family used in the RevClyra wordmark/tagline, select campaign display/UI/caption fonts, obtain commercial video-embedding licenses (for `DM Sans`, `Inter`, `Manrope`, `JetBrains Mono`, or chosen brand fonts), and preserve Apache 2.0 notices if `SAP 72` WOFF2 files are ever included.
- **Logo & Trademark Ownership:** Confirm legal ownership and public broadcast/exhibition usage rights for **RevClyra**, the `RC` mark, and any reference to **SAP BRIM** marks/terminology.
- **UI Rebrand Gap for Demo Captures:** Because the current `SAP_BRIM_Ai` app displays historical `Clyptus.AI` branding (`#FF6600` orange), decide in pre-production whether demo UI captures will come from an authorized future branded build or how historical UI branding is handled without falsifying app state.
