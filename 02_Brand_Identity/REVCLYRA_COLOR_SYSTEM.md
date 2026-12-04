# RevClyra — Color System Specification *(Proposed Phase 3)*

**Approval Status:** Proposed System — Pending Original Vector Brand Verification & Owner Sign-Off  
**Single Source of Truth:** Synchronized with [REVCLYRA_DESIGN_TOKENS.json](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/02_Brand_Identity/REVCLYRA_DESIGN_TOKENS.json).

---

## 1. Evidence & Provenance Classification

| Classification | Status | Tokens / Values | Notes |
|---|---|---|---|
| **Proposed Primary Cinematic Palette** | **Proposed (Unapproved)** | `#073B3A`, `#FF6238`, `#9AC8B2`, `#F7F6F2`, `#FFFFFF`, `#092426` | Logo-inspired baseline recorded in Phase 1/3; retained unchanged pending vector validation. |
| **Estimated Raster-Derived Samples** | **Measured Estimate (Not Vector Truth)** | `#043331`, `#F96238`, `#9CC7AE`, `#F4F1F0`, `#122427` | Sampled from interior flat regions of `RevClyra Brand Identity_ Flat and 3D.png` via Python median/mode inspection (see Section 2). |
| **Previously Selected Supporting Palette** | **Proposed Supporting (Unapproved)** | `#C9B8FA`, `#C9E96D`, `#FFB88B`, `#A9D7FA` | Signature Multicolor accents mapped to SAP BRIM modules as an original RevClyra convention. |
| **Historical Application Palette** | **Source-Code Evidence Only** | `#FF6600`, `#FF8A38`, `#D95700`, `#F8FAFC`, `#0F172A`, `#000000` | Documented in `SAP_BRIM_Ai/frontend/src/index.css`; kept strictly separate from RevClyra launch identity. |

---

## 2. Logo Color-Sampling Evidence (`RevClyra Brand Identity_ Flat and 3D.png`, 1774×887 px)

Using Python (`PIL` + `numpy`), representative interior flat-color pixel boxes were sampled—explicitly excluding antialiased edges, drop shadows, and 3D specular highlights:

| Logo Region Sampled | Sampled Median RGB / HEX | Sampled Mode RGB / HEX | Pixel Count (`n`) | Nearest Proposed Token | Delta / Observation |
|---|---|---|---|---|---|
| **Flat `R` Monogram Interior** (`x:320..400, y:100..210`) | `(4, 51, 49)` / `#043331` | `(4, 51, 49)` / `#043331` | `6,316` | Deep Teal `#073B3A` | Slightly deeper/cooler than proposed `#073B3A` |
| **Flat Wordmark `"RevClyra"`** (`x:720..1470, y:100..255`) | `(4, 50, 49)` / `#043231` | `(4, 51, 49)` / `#043331` | `43,243` | Deep Teal `#073B3A` | Consistent with `R` monogram interior |
| **Flat `C` Arc Interior** (`x:450..590, y:45..130`) | `(249, 98, 56)` / `#F96238` | `(249, 98, 55)` / `#F96237` | `7,190` | Vibrant Orange `#FF6238` | Nearly identical (`R:249` vs `255`) |
| **Flat `"y"` Tail Accent** (`x:1185..1270, y:235..300`) | `(248, 97, 56)` / `#F86138` | `(248, 95, 54)` / `#F85F36` | `1,099` | Vibrant Orange `#FF6238` | Matches `C` arc orange |
| **Flat `R` Lower-Left Mint Leg** (`x:320..420, y:220..325`) | `(156, 199, 174)` / `#9CC7AE` | `(155, 199, 172)` / `#9BC7AC` | `4,837` | Soft Mint `#9AC8B2` | Within 2–4 RGB units of `#9AC8B2` |
| **Top Panel Upper-Center Backdrop** | `(244, 241, 240)` / `#F4F1F0` | `(244, 241, 240)` / `#F4F1F0` | `10,500` | Warm Pearl `#F7F6F2` | Subtle studio vignette shifts toward `#EAE7E6` at edges |
| **Bottom 3D Dark Teal Backdrop** | `(18, 36, 39)` / `#122427` | `(16, 35, 39)` / `#102327` | `18,927` | Cinematic Teal `#092426` | Slightly lifted due to studio ambient lighting |
| **Bottom 3D Wordmark Light Face** | `(242, 235, 228)` / `#F2EBE4` | `(255, 255, 255)` / `#FFFFFF` | `14,605` | Pure White `#FFFFFF` | Specular/warm 3D shading |

> **Governance Decision:** Keep the proposed primary hex tokens (`#073B3A`, `#FF6238`, `#9AC8B2`, `#F7F6F2`, `#FFFFFF`, `#092426`) unchanged as our clean design-system baseline until the brand owner confirms exact source values from the original vector design file.

---

## 3. Primary Color Palette & Extended Tonal System *(Proposed)*

| Token Name | Role | HEX | RGB | Status |
|---|---|---|---|---|
| `primary.deepTeal.light` | Interactive/secondary teal | `#145E5C` | `20, 94, 92` | Proposed |
| **`primary.deepTeal.standard`** | **Primary Dark Brand & Light-Mode Ink** | **`#073B3A`** | **`7, 59, 58`** | **Proposed** |
| `primary.deepTeal.deep` | High-density dark border / shadow tint | `#042524` | `4, 37, 36` | Proposed |
| `primary.vibrantOrange.light` | Soft highlight / rim accent | `#FF8D6E` | `255, 141, 110` | Proposed |
| **`primary.vibrantOrange.standard`** | **Primary Accent (CTAs, focal curves, dark-mode callouts)** | **`#FF6238`** | **`255, 98, 56`** | **Proposed** |
| `primary.vibrantOrange.deep` | Hover / high-emphasis orange | `#C93E18` | `201, 62, 24` | Proposed |
| `primary.vibrantOrange.textOnLight` | Accessible orange text on Warm Pearl / White | `#B8320E` | `184, 50, 14` | Proposed |
| `primary.softMint.surface` | Tinted evidence/citation card fill on light | `#EEF6F2` | `238, 246, 242` | Proposed |
| `primary.softMint.light` | Pill fills / subtle arcs | `#CBE5D8` | `203, 229, 216` | Proposed |
| **`primary.softMint.standard`** | **Secondary Brand Accent** | **`#9AC8B2`** | **`154, 200, 178`** | **Proposed** |
| `primary.softMint.deep` | Saturated mint stroke / icon contrast | `#5B967B` | `91, 150, 123` | Proposed |
| **`primary.warmPearl`** | **Primary Light Clarity Canvas** | **`#F7F6F2`** | **`247, 246, 242`** | **Proposed** |
| **`primary.pureWhite`** | **Elevated Light Cards & Dark-Mode Primary Text** | **`#FFFFFF`** | **`255, 255, 255`** | **Proposed** |
| **`primary.cinematicTeal`** | **Primary Dark Intelligence Canvas** | **`#092426`** | **`9, 36, 38`** | **Proposed** |

---

## 4. Neutral Surfaces, Borders & Shadows *(Proposed)*

| Context | Token | HEX | RGB | Usage |
|---|---|---|---|---|
| **Light Surface** | `neutral.light.canvas` | `#F7F6F2` | `247, 246, 242` | Warm Pearl stage background |
| **Light Surface** | `neutral.light.elevated` | `#FFFFFF` | `255, 255, 255` | Elevated UI cards & answer containers |
| **Light Surface** | `neutral.light.muted` | `#ECEBE4` | `236, 235, 228` | Inactive pills (e.g., Sprint unselected state) |
| **Light Border** | `neutral.light.borderSubtle` | `#D8DBD5` | `216, 219, 213` | Card hairlines & input outlines |
| **Light Text** | `neutral.light.textSecondary` | `#2D5453` | `45, 84, 83` | Supporting body copy on Warm Pearl |
| **Light Text** | `neutral.light.textMuted` | `#54706E` | `84, 112, 110` | Captions, metadata, disclaimers |
| **Dark Surface** | `neutral.dark.deep` | `#041617` | `4, 22, 23` | Vignette edge / deepest depth layer |
| **Dark Surface** | `neutral.dark.canvas` | `#092426` | `9, 36, 38` | Cinematic Teal studio background |
| **Dark Surface** | `neutral.dark.elevated` | `#0E3235` | `14, 50, 53` | Raised dark UI containers |
| **Dark Surface** | `neutral.dark.card` | `#123C3F` | `18, 60, 63` | Nested sub-cards inside dark stage |
| **Dark Border** | `neutral.dark.borderSubtle` | `#1E4D50` | `30, 77, 80` | Subtle structural dividers |
| **Dark Border** | `neutral.dark.borderHighlight` | `#2E6D6F` | `46, 109, 111` | Studio panel rim highlight |
| **Dark Text** | `neutral.dark.textMuted` | `#A9C5BF` | `169, 197, 191` | Secondary labels on dark teal |

---

## 5. Signature Multicolor Supporting System & SAP BRIM Module Mapping *(Proposed)*

> **Convention Notice:** Assigning Lavender, Lime, Apricot, and Sky Blue to SAP BRIM modules is an **original RevClyra visual convention**, **not** an official SAP standard. Deep Teal, Vibrant Orange, and Soft Mint must remain recognizable as the primary identity across the film.

| Color Name | Standard HEX (RGB) | Light Tint | Deep Accent | Proposed SAP BRIM Module | Required Foreground Text |
|---|---|---|---|---|---|
| **Lavender** | `#C9B8FA` (`201, 184, 250`) | `#EFE9FE` | `#6B4FD1` | **SOM** (Subscription Order Management) | `#073B3A` or `#092426` |
| **Lime** | `#C9E96D` (`201, 233, 109`) | `#F0F9D2` | `#587A0B` | **CC** (Convergent Charging) | `#073B3A` or `#092426` |
| **Apricot** | `#FFB88B` (`255, 184, 139`) | `#FFEADA` | `#A84B14` | **CI** (Convergent Invoicing) | `#073B3A` or `#092426` |
| **Sky Blue** | `#A9D7FA` (`169, 215, 250`) | `#E5F3FE` | `#1D6CA3` | **FI-CA** (Contract Accounting) | `#073B3A` or `#092426` |

---

## 6. Gradient Recipes *(Proposed — Subtle, Restrained)*

| Gradient Token | Stops & Angle | Intended Environment | Usage Constraint |
|---|---|---|---|
| `gradient.lightPearlSweep` | `135deg`, `#F7F6F2` `0%` -> `#FFFFFF` `55%` -> `#EEF6F2` `100%` | Light Clarity | Subtle ambient backdrop only; never high-saturation |
| `gradient.darkStudioGlow` | `radial`, `#144649` `0%` -> `#092426` `60%` -> `#041617` `100%` | Dark Intelligence | Centered soft studio falloff behind hero UI |
| `gradient.mintToTealFlow` | `90deg`, `#9AC8B2` `0%` -> `#145E5C` `100%` | Light / Dark Connectors | Data flow lines & progress bars |
| `gradient.orangeSignalArc` | `90deg`, `#FF6238` `0%` -> `#FF8D6E` `100%` | Accent Strokes | Selective focal curves & active CTA glow |

---

## 7. Reproducible WCAG 2.1 Contrast Test Results

Calculated directly from relative luminance `(L1 + 0.05) / (L2 + 0.05)`:

| Foreground on Background | Measured Ratio | WCAG 2.1 Rating | Guidance |
|---|---:|---|---|
| Deep Teal `#073B3A` on Warm Pearl `#F7F6F2` | **11.45:1** | **AAA** | Primary light-mode headline & body text |
| Deep Teal `#073B3A` on Pure White `#FFFFFF` | **12.38:1** | **AAA** | Card headlines & UI copy |
| Muted Slate Teal `#2D5453` on Warm Pearl `#F7F6F2` | **7.75:1** | **AAA** | Supporting descriptions |
| Muted Text `#54706E` on Warm Pearl `#F7F6F2` | **4.95:1** | **AA** | Metadata & secondary tags |
| Orange Text `#B8320E` on Warm Pearl `#F7F6F2` | **5.55:1** | **AA** | **Required** whenever orange text sits on light |
| Vibrant Orange `#FF6238` on Warm Pearl `#F7F6F2` | **2.75:1** | **FAIL** | **Prohibited** for text on light; graphics/borders only |
| Vibrant Orange `#FF6238` on Pure White `#FFFFFF` | **2.98:1** | **FAIL** | **Prohibited** for text on white; use `#B8320E` |
| Pure White `#FFFFFF` on Vibrant Orange `#FF6238` | **2.98:1** | **FAIL** | **Prohibited** for button labels; use dark teal text |
| Deep Teal `#073B3A` on Vibrant Orange `#FF6238` | **4.16:1** | **AA-Large** | Use only at bold `>= 18.66 px` (`14pt` bold) / large UI buttons (or `#092426` at `5.46:1` **AA**) |
| Pure White `#FFFFFF` on Cinematic Teal `#092426` | **16.25:1** | **AAA** | Primary dark-mode headlines & prompt text |
| Warm Pearl `#F7F6F2` on Cinematic Teal `#092426` | **15.03:1** | **AAA** | Dark-mode body copy |
| Soft Mint `#9AC8B2` on Cinematic Teal `#092426` | **8.73:1** | **AAA** | Dark-mode section tags & highlights |
| Vibrant Orange `#FF6238` on Cinematic Teal `#092426` | **5.46:1** | **AA** | Dark-mode labels & high-signal icons |
| Muted Dark `#A9C5BF` on Raised Teal `#0E3235` | **7.49:1** | **AAA** | Secondary metadata inside dark cards |
| Deep Teal `#073B3A` on Soft Mint `#9AC8B2` | **6.65:1** | **AA** | Pill badges & mint highlights |
| Deep Teal `#073B3A` on Lavender `#C9B8FA` | **6.91:1** | **AA** | SOM badge text |
| Deep Teal `#073B3A` on Lime `#C9E96D` | **9.06:1** | **AAA** | CC badge text |
| Deep Teal `#073B3A` on Apricot `#FFB88B` | **7.36:1** | **AAA** | CI badge text |
| Deep Teal `#073B3A` on Sky Blue `#A9D7FA` | **8.13:1** | **AAA** | FI-CA badge text |
| Cinematic Teal `#092426` on Pastels (`#C9B8FA`..`#A9D7FA`) | **9.07–11.89:1** | **AAA** | Highest-legibility dark ink on pastel chips |
